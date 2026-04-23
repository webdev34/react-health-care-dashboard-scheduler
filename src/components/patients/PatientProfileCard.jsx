import { Calendar, Phone, ShieldCheck, UserRound } from 'lucide-react'
import { PatientAvatar } from './PatientAvatar.jsx'

export default function PatientProfileCard({ selectedPatient, onShowAllInformation }) {
  return (
    <section className="order-2 rounded-2xl bg-white p-4 text-center xl:order-3 xl:col-start-3 xl:row-start-1 xl:h-full">
      <PatientAvatar
        profilePicture={selectedPatient?.profile_picture}
        name={selectedPatient?.name}
        className="mx-auto mb-2 h-24 w-24 object-cover sm:h-28 sm:w-28"
        iconClassName="sm:scale-105"
        iconSize={34}
      />
      <h2 className="mb-3 text-[2rem] font-extrabold">{selectedPatient?.name}</h2>
      <ul className="space-y-2.5 text-left">
        <li className="flex items-start gap-3">
          <Calendar className="mt-1" size={18} />
          <div>
            <p className="text-xs text-[#707070]">Date Of Birth</p>
            <p className="font-bold">{selectedPatient?.date_of_birth}</p>
          </div>
        </li>
        <li className="flex items-start gap-3">
          <UserRound className="mt-1" size={18} />
          <div>
            <p className="text-xs text-[#707070]">Gender</p>
            <p className="font-bold">{selectedPatient?.gender}</p>
          </div>
        </li>
        <li className="flex items-start gap-3">
          <Phone className="mt-1" size={18} />
          <div>
            <p className="text-xs text-[#707070]">Contact Info.</p>
            <p className="font-bold">{selectedPatient?.phone_number}</p>
          </div>
        </li>
        <li className="flex items-start gap-3">
          <Phone className="mt-1" size={18} />
          <div>
            <p className="text-xs text-[#707070]">Emergency Contacts</p>
            <p className="font-bold">{selectedPatient?.emergency_contact}</p>
          </div>
        </li>
        <li className="flex items-start gap-3">
          <ShieldCheck className="mt-1" size={18} />
          <div>
            <p className="text-xs text-[#707070]">Insurance Provider</p>
            <p className="font-bold">{selectedPatient?.insurance_type}</p>
          </div>
        </li>
      </ul>
      <button
        type="button"
        onClick={onShowAllInformation}
        className="mt-6 cursor-pointer rounded-full bg-[#00E0C7] px-6 py-3 text-sm font-bold"
      >
        Show All Information
      </button>
    </section>
  )
}
