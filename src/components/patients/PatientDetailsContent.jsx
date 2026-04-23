import { Calendar, Download, Phone, ShieldCheck } from 'lucide-react'
import { PatientAvatar } from './PatientAvatar.jsx'

export default function PatientDetailsContent({ selectedPatient }) {
  const latest = selectedPatient?.diagnosis_history?.[0]

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <PatientAvatar
          profilePicture={selectedPatient?.profile_picture}
          name={selectedPatient?.name}
          className="h-14 w-14 object-cover"
          iconSize={24}
        />
        <p className="text-sm text-[#707070]">
          {selectedPatient?.gender}, {selectedPatient?.age}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <article className="rounded-xl bg-[#f7fafb] p-4">
          <h3 className="mb-3 text-lg font-bold">Personal Information</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Calendar size={16} className="mt-0.5" />
              <span>Date of Birth: {selectedPatient?.date_of_birth ?? '-'}</span>
            </li>
            <li className="flex items-start gap-2">
              <Phone size={16} className="mt-0.5" />
              <span>Contact: {selectedPatient?.phone_number ?? '-'}</span>
            </li>
            <li className="flex items-start gap-2">
              <Phone size={16} className="mt-0.5" />
              <span>Emergency: {selectedPatient?.emergency_contact ?? '-'}</span>
            </li>
            <li className="flex items-start gap-2">
              <ShieldCheck size={16} className="mt-0.5" />
              <span>Insurance: {selectedPatient?.insurance_type ?? '-'}</span>
            </li>
          </ul>
        </article>

        <article className="rounded-xl bg-[#f7fafb] p-4">
          <h3 className="mb-3 text-lg font-bold">Latest Vitals</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg bg-white p-3">
              <p className="text-[#707070]">Systolic</p>
              <p className="text-xl font-bold">{latest?.blood_pressure?.systolic?.value ?? '-'}</p>
              <p className="text-xs text-[#707070]">{latest?.blood_pressure?.systolic?.levels ?? '-'}</p>
            </div>
            <div className="rounded-lg bg-white p-3">
              <p className="text-[#707070]">Diastolic</p>
              <p className="text-xl font-bold">{latest?.blood_pressure?.diastolic?.value ?? '-'}</p>
              <p className="text-xs text-[#707070]">{latest?.blood_pressure?.diastolic?.levels ?? '-'}</p>
            </div>
            <div className="rounded-lg bg-white p-3">
              <p className="text-[#707070]">Heart Rate</p>
              <p className="text-xl font-bold">{latest?.heart_rate?.value ?? '-'} bpm</p>
              <p className="text-xs text-[#707070]">{latest?.heart_rate?.levels ?? '-'}</p>
            </div>
            <div className="rounded-lg bg-white p-3">
              <p className="text-[#707070]">Temperature</p>
              <p className="text-xl font-bold">{latest?.temperature?.value ?? '-'}°F</p>
              <p className="text-xs text-[#707070]">{latest?.temperature?.levels ?? '-'}</p>
            </div>
          </div>
        </article>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <article className="rounded-xl bg-[#f7fafb] p-4">
          <h3 className="mb-3 text-lg font-bold">Diagnostic List</h3>
          <div className="space-y-2">
            {(selectedPatient?.diagnostic_list ?? []).map((item) => (
              <div key={item.name} className="rounded-lg bg-white p-3">
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-[#707070]">{item.description}</p>
                <p className="mt-1 text-xs font-semibold text-[#0a6e88]">{item.status}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-xl bg-[#f7fafb] p-4">
          <h3 className="mb-3 text-lg font-bold">Lab Results</h3>
          <ul className="space-y-2">
            {(selectedPatient?.lab_results ?? []).map((result) => (
              <li key={result} className="flex items-center justify-between rounded-lg bg-white px-3 py-2 text-sm">
                <span>{result}</span>
                <Download size={15} />
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  )
}
