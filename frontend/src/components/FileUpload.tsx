"use client";

import { useState } from "react";

type Props = {
  onFileSelect: (file: File) => void;
  loading: boolean;
  selectedFileName?: string;
};

export default function FileUpload({
  onFileSelect,
  loading,
  selectedFileName,
}: Props) {
  const [dragActive, setDragActive] = useState(false);

  function handleFile(file: File | null) {
    if (!file || loading) return;
    onFileSelect(file);
  }

  return (
    <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-black/20 transition duration-300 hover:border-white/20">
      <div
        onDragEnter={(event) => {
          event.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={(event) => {
          event.preventDefault();
          setDragActive(false);
        }}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          setDragActive(false);
          const file = event.dataTransfer.files?.[0] ?? null;
          handleFile(file);
        }}
        className={`rounded-[1.75rem] border-2 p-8 text-center transition ${
          dragActive
            ? "border-emerald-400/60 bg-emerald-500/10"
            : "border-dashed border-slate-700 bg-slate-950/90"
        }`}
      >
        <h2 className="text-2xl font-semibold text-white">Upload CSV File</h2>
        <p className="mt-3 max-w-xl mx-auto text-sm text-slate-400">
          Drag and drop a CSV file or click the button below to select one. We preview the
          first rows and let you confirm before importing.
        </p>

        <label
          htmlFor="csv-upload"
          className="mt-8 inline-flex cursor-pointer items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Uploading..." : "Choose CSV file"}
        </label>

        <input
          id="csv-upload"
          type="file"
          accept=".csv"
          disabled={loading}
          onChange={(event) => {
            const file = event.target.files?.[0] ?? null;
            handleFile(file);
          }}
          className="hidden"
        />

        <div className="mt-6 text-left text-sm text-slate-400">
          <p>Recommended file types:</p>
          <ul className="mt-2 space-y-1">
            <li>• Standard CSV</li>
            <li>• UTF-8 encoded</li>
            <li>• Up to 20 preview rows shown</li>
          </ul>
          {selectedFileName ? (
            <p className="mt-4 text-slate-300">Selected file: {selectedFileName}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
