import { HeartPulse, MoreVertical } from 'lucide-react'
import { FaUserMd } from 'react-icons/fa'

export function AppHeader({ navbarItems, activeNav, onNavClick }) {
  return (
    <header className="mb-5 flex w-full flex-col gap-3 rounded-3xl bg-white p-3 sm:p-4 lg:flex-row lg:items-center lg:justify-between lg:rounded-full lg:px-6 lg:py-3">
      <div className="flex items-center gap-2">
        <HeartPulse className="text-[#00C8A8]" />
        <span className="text-3xl font-extrabold tracking-tight">Tech.Care</span>
      </div>

      <nav className="flex w-full flex-wrap items-center gap-2 lg:w-auto">
        {navbarItems.map((item) => (
          <button
            key={item.label}
            className={`flex cursor-pointer items-center gap-1 rounded-full px-4 py-2 text-sm font-bold ${
              activeNav === item.label && item.label !== 'Schedule'
                ? 'bg-[#00F0D0]'
                : 'text-[#072635]'
            }`}
            type="button"
            onClick={() => onNavClick(item.label)}
          >
            <item.icon size={15} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="flex w-full min-w-0 items-center gap-3 rounded-full border border-[#f1f1f1] px-3 py-1 sm:w-auto">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e8f1f4] text-[#0a6e88]"
          aria-label="Doctor avatar icon"
        >
          <FaUserMd size={20} />
        </div>
        <div className="text-xs">
          <p className="font-bold">Dr. Jose Simmons</p>
          <p className="text-[#707070]">General Practitioner</p>
        </div>
        <button type="button" className="text-[#072635]">
          <MoreVertical size={18} />
        </button>
      </div>
    </header>
  )
}
