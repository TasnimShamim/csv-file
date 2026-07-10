"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import FileUpload from "@/components/FileUpload";
import PreviewTable from "@/components/PreviewTable";
import ResultTable from "@/components/ResultTable";
import { CRMLead } from "@/types/lead";

export default function Home() {
  const [columns, setColumns] = useState<string[]>([]);
  const [rows, setRows] = useState<Record<string, string>[]>([]);
  const [leads, setLeads] = useState<CRMLead[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState(
    "Upload a CSV to preview rows and confirm the import."
  );
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);

  async function handleFileSelect(file: File) {
    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    setErrorMessage(null);
    setLeads([]);
    setSelectedFileName(file.name);
    setStatusMessage("Uploading CSV and generating preview...");

    try {
      const response = await api.post("/csv/preview", formData);
      setColumns(response.data.columns || []);
      setRows(response.data.rows || []);

      if (!response.data.columns?.length || !response.data.rows?.length) {
        setErrorMessage("CSV preview returned no rows. Please verify the file.");
        setStatusMessage("Upload a valid CSV to begin.");
      } else {
        setStatusMessage(
          `Previewing ${response.data.rows.length} rows from ${file.name}.`
        );
      }
    } catch (error) {
      setErrorMessage(
        "Unable to load the CSV preview. Please check the file format and try again."
      );
      setStatusMessage("Upload a CSV to preview rows and confirm the import.");
    } finally {
      setLoading(false);
    }
  }

  async function handleConfirmImport() {
    if (!rows.length) {
      setErrorMessage("No rows available to import. Upload a CSV first.");
      return;
    }

    setLoading(true);
    setErrorMessage(null);
    setStatusMessage("Importing rows into CRM lead format...");

    try {
      const response = await api.post("/csv/confirm", { rows });
      setLeads(response.data.leads || []);
      setStatusMessage(
        `Imported ${response.data.leads?.length ?? 0} leads successfully.`
      );
    } catch (error) {
      setErrorMessage(
        "Import failed. Please try again or refresh the page and retry."
      );
      setStatusMessage("Upload a CSV to preview rows and confirm the import.");
    } finally {
      setLoading(false);
    }
  }

  function handleClear() {
    setColumns([]);
    setRows([]);
    setLeads([]);
    setErrorMessage(null);
    setSelectedFileName(null);
    setStatusMessage("Upload a CSV to preview rows and confirm the import.");
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-10">
        <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/10 backdrop-blur-xl sm:p-12">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_0.9fr] lg:items-center">
            <div>
              <span className="inline-flex rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-semibold text-emerald-300">
                Modern CSV workflow
              </span>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Clean, responsive CSV import with preview and dark mode.
              </h1>
              <p className="mt-5 max-w-xl text-slate-300 sm:text-lg">
                Upload any CSV and preview the data before importing it into your CRM.
                The UI adapts to every screen and keeps the experience fast, polished,
                and easy to understand.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  "Select a CSV",
                  "Review the preview",
                  "Confirm import",
                ].map((step, index) => (
                  <div
                    key={step}
                    className="rounded-3xl border border-white/10 bg-slate-900/70 p-4"
                  >
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
                      Step {index + 1}
                    </p>
                    <p className="mt-2 text-base font-semibold text-white">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.75rem] bg-slate-900/85 p-6 shadow-xl shadow-black/20">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-300">
                Live status
              </p>
              <p className="mt-4 text-lg text-slate-100">{statusMessage}</p>

              <div className="mt-6 space-y-4">
                <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
                  <p className="text-sm text-slate-400">Selected file</p>
                  <p className="mt-2 text-base font-medium text-white">
                    {selectedFileName || "No file selected yet."}
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
                  <p className="text-sm text-slate-400">Data preview</p>
                  <p className="mt-2 text-base font-medium text-white">
                    {rows.length > 0
                      ? `${rows.length} rows ready for review.`
                      : "Upload a file to create a preview."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <FileUpload
              onFileSelect={handleFileSelect}
              loading={loading}
              selectedFileName={selectedFileName ?? undefined}
            />

            {errorMessage ? (
              <div className="rounded-3xl border border-rose-500/30 bg-rose-500/10 p-5 text-rose-100">
                <p className="font-semibold">Error</p>
                <p className="mt-1 text-sm text-rose-100/90">{errorMessage}</p>
              </div>
            ) : null}

            {loading ? (
              <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-center text-slate-300 shadow-lg shadow-black/20">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-700 bg-slate-950">
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-t-transparent border-slate-200" />
                </div>
                <p className="mt-4 text-sm text-slate-300">
                  Processing your upload. Hang tight.
                </p>
              </div>
            ) : null}

            {rows.length > 0 ? (
              <PreviewTable columns={columns} rows={rows.slice(0, 20)} totalRows={rows.length} />
            ) : null}

            {rows.length > 0 ? (
              <div className="flex flex-col gap-4 sm:flex-row">
                <button
                  type="button"
                  onClick={handleConfirmImport}
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center rounded-3xl bg-emerald-500 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  Confirm Import
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex w-full items-center justify-center rounded-3xl border border-slate-700 bg-slate-900 px-6 py-4 text-sm font-semibold text-slate-100 transition hover:border-slate-500 sm:w-auto"
                >
                  Clear Selection
                </button>
              </div>
            ) : null}
          </div>

          <aside className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-black/20 lg:p-8">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
                CSV Preview Experience
              </p>
              <h2 className="text-2xl font-semibold text-white">
                Review before import
              </h2>
              <p className="text-slate-400">
                See the first 20 rows instantly, verify your column mapping,
                and avoid unwanted imports with a preview-first workflow.
              </p>
            </div>

            <div className="grid gap-4">
              <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                <p className="text-sm text-slate-400">Responsive preview</p>
                <p className="mt-2 text-base text-slate-200">
                  The table is scrollable on smaller screens and expands for larger displays.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                <p className="text-sm text-slate-400">Safe import control</p>
                <p className="mt-2 text-base text-slate-200">
                  Confirm only after review, then inspect generated CRM leads below.
                </p>
              </div>
            </div>
          </aside>
        </div>

        {leads.length > 0 ? <ResultTable leads={leads} /> : null}
      </div>
    </main>
  );
}
