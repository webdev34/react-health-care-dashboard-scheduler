import { Ellipsis } from 'lucide-react'
import { PatientAvatar } from './PatientAvatar.jsx'

export function PatientRow({ patient, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${
        active ? 'bg-[#D8FCF7]' : 'hover:bg-[#f3f7f8]'
      }`}
    >
      <PatientAvatar
        profilePicture={patient.profile_picture}
        name={patient.name}
        className="h-10 w-10 object-cover"
        iconSize={16}
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold text-[#072635]">{patient.name}</p>
        <p className="text-xs text-[#707070]">
          {patient.gender}, {patient.age}
        </p>
      </div>
      <Ellipsis size={18} className="text-[#072635]" />
    </button>
  )
}
