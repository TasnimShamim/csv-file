"use client";

type Props = {
  columns: string[];
  rows: Record<string, string>[];
  totalRows: number;
};

export default function PreviewTable({ columns, rows, totalRows }: Props) {
  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/20">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white">CSV Preview</h2>
          <p className="mt-1 text-sm text-slate-400">
            Showing the first {rows.length} rows of {totalRows} rows.
          </p>
        </div>
        <span className="rounded-full bg-emerald-500/15 px-4 py-2 text-sm font-semibold text-emerald-200">
          Preview mode
        </span>
      </div>

      <div className="overflow-hidden rounded-[1.5rem] border border-white/10">
        <div className="max-h-[420px] overflow-x-auto overflow-y-auto bg-slate-950/90 p-2">
          <table className="min-w-full border-separate border-spacing-0 text-sm">
            <thead>
              <tr className="bg-slate-900/95 text-left text-xs uppercase tracking-[0.18em] text-slate-400">
                {columns.map((column) => (
                  <th key={column} className="whitespace-nowrap px-4 py-3">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index} className={index % 2 === 0 ? "bg-slate-950/80" : "bg-slate-900/80"}>
                  {columns.map((column) => (
                    <td key={column} className="whitespace-nowrap border-b border-slate-800 px-4 py-3 text-slate-200">
                      {row[column] ?? "—"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
