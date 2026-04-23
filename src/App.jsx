import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Calendar, Home } from 'lucide-react'
import { AppHeader } from './components/layout/AppHeader.jsx'
import { PatientsSidebar } from './components/patients/PatientsSidebar.jsx'
import { Loader } from './components/shared/Loader.jsx'
import { Modal } from './components/shared/Modal.jsx'
import { fallbackPatients } from './data/patientsFallback.js'
import { loadUserData, saveUserData } from './lib/userDataStorage.js'
import { fetchPatients } from './lib/patientsApi.js'

const SchedulePanel = lazy(() =>
  import('./components/scheduler/SchedulePanel.jsx').then((module) => ({ default: module.SchedulePanel })),
)
const DiagnosisSection = lazy(() => import('./components/diagnosis/DiagnosisSection.jsx'))
const PatientProfileCard = lazy(() => import('./components/patients/PatientProfileCard.jsx'))
const LabResultsCard = lazy(() => import('./components/diagnosis/LabResultsCard.jsx'))
const DiagnosticListCard = lazy(() => import('./components/diagnosis/DiagnosticListCard.jsx'))
const PatientDetailsContent = lazy(() => import('./components/patients/PatientDetailsContent.jsx'))

const API_URL = import.meta.env.VITE_PATIENT_API_URL
  ?? 'https://fedskillstest.coalitiontechnologies.workers.dev'
const API_USER = import.meta.env.VITE_PATIENT_API_USER ?? 'coalition'
const API_PASS = import.meta.env.VITE_PATIENT_API_PASS ?? 'skills-test'

const navbarItems = [
  { label: 'Overview', icon: Home },
  { label: 'Schedule', icon: Calendar },
]

const hasRealPhoto = (profilePicture) => Boolean(profilePicture && profilePicture !== '/user-placeholder.svg')

function App() {
  const [patients, setPatients] = useState([])
  const [selectedName, setSelectedName] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [historyWindowMonths, setHistoryWindowMonths] = useState(6)
  const [activeNav, setActiveNav] = useState('Overview')
  const [modalOpen, setModalOpen] = useState(null)
  const [userData, setUserData] = useState(() => loadUserData())
  const searchInputRef = useRef(null)

  useEffect(() => {
    const loadPatientsOnMount = async () => {
      setLoading(true)
      setError('')
      try {
        const payload = await fetchPatients({
          apiUrl: API_URL,
          apiUser: API_USER,
          apiPass: API_PASS,
        })
        setPatients(payload)
      } catch {
        setError('Unable to reach live API, showing fallback data.')
        setPatients(fallbackPatients)
      } finally {
        setLoading(false)
      }
    }

    loadPatientsOnMount()
  }, [])

  const addAppointment = (appt) => {
    setUserData((prev) => {
      const next = {
        ...prev,
        appointments: [...prev.appointments, appt],
      }
      saveUserData(next)
      return next
    })
  }

  const deleteAppointment = (id) => {
    setUserData((prev) => {
      const next = {
        ...prev,
        appointments: prev.appointments.filter((a) => a.id !== id),
      }
      saveUserData(next)
      return next
    })
  }

  const displayPatients = useMemo(() => {
    const seenProfilePictures = new Set()

    return patients.map((patient) => {
      if (!hasRealPhoto(patient.profile_picture)) {
        return patient
      }

      if (seenProfilePictures.has(patient.profile_picture)) {
        return { ...patient, profile_picture: '/user-placeholder.svg' }
      }

      seenProfilePictures.add(patient.profile_picture)
      return patient
    })
  }, [patients])

  const selectedPatient = useMemo(() => {
    const found = displayPatients.find((patient) => patient.name === selectedName)
    return found ?? displayPatients[0] ?? fallbackPatients[0]
  }, [displayPatients, selectedName])

  const filteredPatients = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) {
      return displayPatients
    }

    return displayPatients.filter((patient) => patient.name.toLowerCase().includes(query))
  }, [displayPatients, searchQuery])

  const handleOpenSearch = () => {
    setIsSearchOpen(true)
    setTimeout(() => searchInputRef.current?.focus(), 0)
  }

  const handleSearchBlur = () => {
    if (searchQuery.trim()) {
      return
    }

    setIsSearchOpen(false)
    setSearchQuery('')
  }
  const handleNavClick = (label) => {
    if (label === 'Schedule') {
      setModalOpen('schedule')
      return
    }
    setActiveNav(label)
  }

  if (loading && patients.length === 0) {
    return (
      <main className="min-h-screen bg-[#f6f7f8] px-3 py-4 text-[#072635] sm:px-4 lg:px-6">
        <div className="mx-auto w-full max-w-[1600px] rounded-2xl bg-white p-6">
          <Loader label="Loading patients..." />
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#f6f7f8] px-3 py-4 text-[#072635] sm:px-4 lg:px-6">
      <div className="mx-auto w-full max-w-[1600px]">
        <AppHeader
          navbarItems={navbarItems}
          activeNav={activeNav}
          onNavClick={handleNavClick}
        />

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-[280px_minmax(0,1fr)_280px]">
          <PatientsSidebar
            isSearchOpen={isSearchOpen}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            handleSearchBlur={handleSearchBlur}
            handleOpenSearch={handleOpenSearch}
            searchInputRef={searchInputRef}
            loading={loading}
            error={error}
            filteredPatients={filteredPatients}
            selectedPatientName={selectedPatient?.name}
            onSelectPatient={setSelectedName}
          />

          <Suspense fallback={<Loader label="Loading diagnosis..." />}>
            <DiagnosisSection
              selectedPatient={selectedPatient}
              historyWindowMonths={historyWindowMonths}
              setHistoryWindowMonths={setHistoryWindowMonths}
            />
            <PatientProfileCard
              selectedPatient={selectedPatient}
              onShowAllInformation={() => {
                setModalOpen('patient')
                setActiveNav('Overview')
              }}
            />
            <LabResultsCard selectedPatient={selectedPatient} />
            <DiagnosticListCard selectedPatient={selectedPatient} />
          </Suspense>
        </section>

        <Modal
          open={modalOpen === 'patient'}
          onClose={() => setModalOpen(null)}
          title={selectedPatient?.name ?? 'Patient'}
          ariaLabel="Patient full information"
          maxWidthClass="max-w-4xl"
        >
          <Suspense fallback={<Loader label="Loading patient details..." />}>
            <PatientDetailsContent selectedPatient={selectedPatient} />
          </Suspense>
        </Modal>

        <Modal
          open={modalOpen === 'schedule'}
          onClose={() => setModalOpen(null)}
          title="Schedule"
          ariaLabel="Schedule appointments"
          maxWidthClass="max-w-5xl"
        >
          <Suspense fallback={<Loader label="Loading scheduler..." />}>
            <SchedulePanel
              patients={displayPatients}
              appointments={userData.appointments}
              onAddAppointment={addAppointment}
              onDeleteAppointment={deleteAppointment}
            />
          </Suspense>
        </Modal>
      </div>
    </main>
  )
}

export default App
