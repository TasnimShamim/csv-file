"use client";

import { CRMLead } from "@/types/lead";

type Props = {
  leads: CRMLead[];
};

export default function ResultTable({ leads }: Props) {
  return (
    <section className="rounded-[1.75rem] border border-white/10 bg-slate-900/85 p-6 shadow-2xl shadow-black/20">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white">Parsed CRM Leads</h2>
          <p className="mt-1 text-sm text-slate-400">
            Review the generated lead objects and make sure everything looks right.
          </p>
        </div>
        <span className="inline-flex rounded-full bg-slate-800/90 px-4 py-2 text-sm font-semibold text-slate-300">
          {leads.length} leads imported
        </span>
      </div>

      <div className="overflow-hidden rounded-[1.5rem] border border-white/10">
        <div className="max-h-[440px] overflow-auto bg-slate-950/90 p-2">
          <table className="min-w-full border-separate border-spacing-0 text-sm text-slate-200">
            <thead className="bg-slate-900/90 text-left text-xs uppercase tracking-[0.2em] text-slate-500">
              <tr>
                <th className="px-4 py-3">Lead Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Company</th>
                <th className="px-4 py-3">Source</th>
                <th className="px-4 py-3">Notes</th>
                <th className="px-4 py-3">Created At</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead, index) => (
                <tr key={index} className={index % 2 === 0 ? "bg-slate-950/80" : "bg-slate-900/80"}>
                  <td className="border-b border-slate-800 px-4 py-3">{lead.leadName}</td>
                  <td className="border-b border-slate-800 px-4 py-3">{lead.email}</td>
                  <td className="border-b border-slate-800 px-4 py-3">{lead.phone}</td>
                  <td className="border-b border-slate-800 px-4 py-3">{lead.company}</td>
                  <td className="border-b border-slate-800 px-4 py-3">{lead.source}</td>
                  <td className="border-b border-slate-800 px-4 py-3">{lead.notes}</td>
                  <td className="border-b border-slate-800 px-4 py-3">{lead.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
