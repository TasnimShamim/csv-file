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

  async function handleFileSelect(file: File) {
    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    setLeads([]);

    try {
      const response = await api.post("/csv/preview", formData);
      setColumns(response.data.columns);
      setRows(response.data.rows);
    } catch (error) {
      alert("Failed to preview CSV");
    } finally {
      setLoading(false);
    }
  }

  async function handleConfirmImport() {
    setLoading(true);

    try {
      const response = await api.post("/csv/confirm", { rows });
      setLeads(response.data.leads);
    } catch (error) {
      alert("Failed to import CSV");
    } finally {
      setLoading(false);
    }
  }

  function handleClear() {
    setColumns([]);
    setRows([]);
    setLeads([]);
  }

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-gray-950">
            AI-Powered CSV Importer
          </h1>
          <p className="mt-3 text-gray-600">
            Upload any CSV and convert it into GrowEasy CRM lead format.
          </p>
        </div>

        <FileUpload onFileSelect={handleFileSelect} />

        {loading && (
          <p className="mt-6 text-center font-medium text-blue-600">
            Processing...
          </p>
        )}

        {rows.length > 0 && (
          <>
            <PreviewTable columns={columns} rows={rows.slice(0, 20)} />

            <div className="mt-6 flex gap-4">
              <button
                onClick={handleConfirmImport}
                className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
              >
                Confirm Import
              </button>

              <button
                onClick={handleClear}
                className="rounded-xl bg-gray-800 px-6 py-3 font-semibold text-white hover:bg-gray-900"
              >
                Clear
              </button>
            </div>
          </>
        )}

        {leads.length > 0 && <ResultTable leads={leads} />}
      </div>
    </main>
  );
}