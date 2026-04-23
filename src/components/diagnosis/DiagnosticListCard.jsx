import React from 'react'

export default function DiagnosticListCard({ selectedPatient }) {
  return (
    <section className="order-5 rounded-2xl bg-white p-4 md:col-span-2 xl:col-start-1 xl:col-span-2 xl:row-start-2">
      <h2 className="mb-3 text-3xl font-extrabold">Diagnostic List</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="rounded-lg bg-[#F6F7F8] text-sm">
              <th className="rounded-l-full px-4 py-3 font-semibold">Problem/Diagnosis</th>
              <th className="px-4 py-3 font-semibold">Description</th>
              <th className="rounded-r-full px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {(selectedPatient?.diagnostic_list ?? []).map((item) => (
              <tr key={item.name} className="border-b border-[#f0f0f0] text-sm">
                <td className="px-4 py-3">{item.name}</td>
                <td className="px-4 py-3">{item.description}</td>
                <td className="px-4 py-3">{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
