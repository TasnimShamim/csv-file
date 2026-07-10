"use client";

type Props = {
  onFileSelect: (file: File) => void;
};

export default function FileUpload({ onFileSelect }: Props) {
  return (
    <div className="rounded-2xl border border-dashed border-gray-400 bg-white p-8 text-center shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900">Upload CSV File</h2>

      <p className="mt-2 text-sm text-gray-500">
        Upload Facebook leads, Google Ads exports, Excel CSVs, or manual sheets.
      </p>

      <input
        type="file"
        accept=".csv"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onFileSelect(file);
        }}
        className="mt-6 block w-full cursor-pointer rounded-lg border border-gray-300 p-3 text-sm"
      />
    </div>
  );
}