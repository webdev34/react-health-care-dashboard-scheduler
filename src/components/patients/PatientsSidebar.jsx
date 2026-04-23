import { Search } from 'lucide-react'
import { PatientRow } from './PatientRow.jsx'

export function PatientsSidebar({
  isSearchOpen,
  searchQuery,
  setSearchQuery,
  handleSearchBlur,
  handleOpenSearch,
  searchInputRef,
  loading,
  error,
  filteredPatients,
  selectedPatientName,
  onSelectPatient,
}) {
  return (
    <aside className="order-1 rounded-2xl bg-white p-4 xl:order-1 xl:col-start-1 xl:h-full">
      <div className="mb-4 flex items-center justify-between">
        <div className="relative mb-1 min-w-0 flex-1 overflow-hidden">
          <h2
            className={`text-2xl font-extrabold transition-all duration-300 ${
              isSearchOpen ? 'translate-x-2 opacity-0' : 'translate-x-0 opacity-100'
            }`}
          >
            Patients
          </h2>
          <div
            className={`absolute inset-0 transition-all duration-300 ${
              isSearchOpen ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0 pointer-events-none'
            }`}
          >
            <input
              ref={searchInputRef}
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              onBlur={handleSearchBlur}
              placeholder="Search patients"
              aria-label="Search patients"
              className="h-[30px] w-full rounded-lg border border-[#d7dfe3] px-3 py-0 text-sm outline-none transition-all duration-300 focus:border-[#00C8A8] focus:ring-1 focus:ring-[#00C8A8]"
            />
          </div>
        </div>
        <button
          type="button"
          onClick={handleOpenSearch}
          aria-label="Open patient search"
          className="ml-3 rounded-md p-1 text-[#072635] transition hover:bg-[#f3f7f8]"
        >
          <Search size={18} />
        </button>
      </div>
      {loading ? <p className="p-3 text-sm text-[#707070]">Loading patients...</p> : null}
      {error ? <p className="px-3 pb-2 text-xs text-[#b42318]">{error}</p> : null}
      <div className="max-h-[440px] space-y-1 overflow-y-auto pr-1 xl:max-h-[460px]">
        {filteredPatients.map((patient) => (
          <PatientRow
            key={patient.name}
            patient={patient}
            active={selectedPatientName === patient.name}
            onClick={() => onSelectPatient(patient.name)}
          />
        ))}
        {!loading && !filteredPatients.length ? (
          <p className="px-3 py-2 text-sm text-[#707070]">No patients found.</p>
        ) : null}
      </div>
    </aside>
  )
}
