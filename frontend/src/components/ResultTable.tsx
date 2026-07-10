"use client";

import { CRMLead } from "@/types/lead";

type Props = {
  leads: CRMLead[];
};

export default function ResultTable({ leads }: Props) {
  return (
    <div className="mt-8 rounded-2xl bg-white p-4 shadow-sm">
      <h2 className="mb-4 text-xl font-semibold text-gray-900">
        Parsed CRM Leads
      </h2>

      <div className="max-h-[400px] overflow-auto rounded-xl border border-gray-200">
        <table className="min-w-full border-collapse text-sm">
          <thead className="sticky top-0 bg-green-100">
            <tr>
              <th className="border-b px-4 py-3 text-left">Lead Name</th>
              <th className="border-b px-4 py-3 text-left">Email</th>
              <th className="border-b px-4 py-3 text-left">Phone</th>
              <th className="border-b px-4 py-3 text-left">Company</th>
              <th className="border-b px-4 py-3 text-left">Source</th>
              <th className="border-b px-4 py-3 text-left">Notes</th>
              <th className="border-b px-4 py-3 text-left">Created At</th>
            </tr>
          </thead>

          <tbody>
            {leads.map((lead, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="border-b px-4 py-3">{lead.leadName}</td>
                <td className="border-b px-4 py-3">{lead.email}</td>
                <td className="border-b px-4 py-3">{lead.phone}</td>
                <td className="border-b px-4 py-3">{lead.company}</td>
                <td className="border-b px-4 py-3">{lead.source}</td>
                <td className="border-b px-4 py-3">{lead.notes}</td>
                <td className="border-b px-4 py-3">{lead.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}