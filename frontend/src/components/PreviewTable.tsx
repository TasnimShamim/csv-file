"use client";

type Props = {
  columns: string[];
  rows: Record<string, string>[];
};

export default function PreviewTable({ columns, rows }: Props) {
  return (
    <div className="mt-8 rounded-2xl bg-white p-4 shadow-sm">
      <h2 className="mb-4 text-xl font-semibold text-gray-900">CSV Preview</h2>

      <div className="max-h-[400px] overflow-auto rounded-xl border border-gray-200">
        <table className="min-w-full border-collapse text-sm">
          <thead className="sticky top-0 bg-gray-100">
            <tr>
              {columns.map((column) => (
                <th
                  key={column}
                  className="whitespace-nowrap border-b px-4 py-3 text-left font-semibold text-gray-700"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="hover:bg-gray-50">
                {columns.map((column) => (
                  <td
                    key={column}
                    className="whitespace-nowrap border-b px-4 py-3 text-gray-700"
                  >
                    {row[column]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}