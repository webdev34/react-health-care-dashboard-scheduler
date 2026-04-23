import { Download } from 'lucide-react'

export default function LabResultsCard({ selectedPatient }) {
  return (
    <section className="order-4 rounded-2xl bg-white p-4 xl:order-4 xl:col-start-3 xl:row-start-2">
      <h2 className="mb-3 text-3xl font-extrabold">Lab Results</h2>
      <ul className="space-y-2 text-sm">
        {(selectedPatient?.lab_results ?? []).map((result) => (
          <li
            key={result}
            className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-[#f6f7f8]"
          >
            <span>{result}</span>
            <Download size={16} />
          </li>
        ))}
      </ul>
    </section>
  )
}
