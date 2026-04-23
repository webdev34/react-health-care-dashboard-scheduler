import { useCallback, useMemo, useState } from 'react'
import { Calendar, dateFnsLocalizer, Views } from 'react-big-calendar'
import { addMinutes, differenceInMinutes, format, getDay, isSameDay, startOfWeek } from 'date-fns'
import { enUS } from 'date-fns/locale'
import { FaPlus } from 'react-icons/fa'
import 'react-big-calendar/lib/css/react-big-calendar.css'

const localizer = dateFnsLocalizer({
  format,
  startOfWeek: (date) => startOfWeek(date, { locale: enUS, weekStartsOn: 1 }),
  getDay,
  locales: { 'en-US': enUS },
})

const slotMinutes = [15, 30, 45, 60]
const ALL_PATIENTS = '__all__'
const WORKDAY_MIN = new Date(1970, 0, 1, 7, 0, 0)
const WORKDAY_MAX = new Date(1970, 0, 1, 19, 0, 0)
const SCROLL_TO_WORKDAY_START = new Date(1970, 0, 1, 7, 0, 0)

function buildAppointmentTooltip(a) {
  const start = new Date(a.start)
  const end = new Date(a.end)
  const durationMin = Math.max(0, differenceInMinutes(end, start))
  return `Patient: ${a.patientName}
Time: ${format(start, 'p')} – ${format(end, 'p')}
Duration: ${durationMin} min
Reason: ${a.title}`
}

function CalendarEventWithTooltip({ event }) {
  const a = event.resource
  if (!a) {
    return (
      <span className="block min-w-0 max-w-full truncate text-left">
        {String(event.title)}
      </span>
    )
  }
  const line = `${a.patientName} — ${a.title}`

  return (
    <span className="block min-w-0 max-w-full overflow-hidden text-ellipsis whitespace-nowrap text-left">
      {line}
    </span>
  )
}

export function SchedulePanel({ patients, appointments, onAddAppointment, onDeleteAppointment }) {
  const [view, setView] = useState(Views.MONTH)
  const [date, setDate] = useState(new Date())
  const [appointmentModalMode, setAppointmentModalMode] = useState(null)
  const [appointmentPendingDelete, setAppointmentPendingDelete] = useState(null)
  /** Calendar + lists: all patients, or one name. */
  const [viewPatient, setViewPatient] = useState(ALL_PATIENTS)
  /** New appointment: who to book; only used when `viewPatient === ALL_PATIENTS`. */
  const [bookingPatient, setBookingPatient] = useState('')
  const [apptDate, setApptDate] = useState(() => format(new Date(), 'yyyy-MM-dd'))
  const [apptTime, setApptTime] = useState('09:00')
  const [title, setTitle] = useState('Check-up')
  const [duration, setDuration] = useState(30)
  const [appointmentError, setAppointmentError] = useState('')

  const patientNames = useMemo(() => patients.map((p) => p.name), [patients])

  const { allUpcoming, countsByPatient } = useMemo(() => {
    const now = new Date()
    let upcoming = 0
    const byPatient = Object.fromEntries(patientNames.map((name) => [name, { upcoming: 0 }]))
    for (const a of appointments) {
      const isPast = new Date(a.end) < now
      if (!isPast) upcoming += 1
      const bucket = byPatient[a.patientName]
      if (bucket && !isPast) {
        bucket.upcoming += 1
      }
    }
    return { allUpcoming: upcoming, countsByPatient: byPatient }
  }, [appointments, patientNames])

  const filteredAppointments = useMemo(() => {
    if (viewPatient === ALL_PATIENTS) {
      return appointments
    }
    return appointments.filter((a) => a.patientName === viewPatient)
  }, [appointments, viewPatient])

  const rbcEvents = useMemo(
    () =>
      filteredAppointments.map((a) => ({
        id: a.id,
        title: `${a.title} — ${a.patientName}`,
        start: new Date(a.start),
        end: new Date(a.end),
        resource: a,
      })),
    [filteredAppointments],
  )

  const upcoming = useMemo(() => {
    const n = new Date()
    const u = []
    for (const a of filteredAppointments) {
      const end = new Date(a.end)
      if (end < n) {
        continue
      } else {
        u.push(a)
      }
    }
    u.sort((a, b) => new Date(a.start) - new Date(b.start))
    return u
  }, [filteredAppointments])

  const handleSelectSlot = useCallback(
    ({ start }) => {
      setApptDate(format(start, 'yyyy-MM-dd'))
      setApptTime(format(start, 'HH:mm'))
    },
    [],
  )

  const handleSelectEvent = useCallback((event) => {
    const a = event.resource
    if (a) {
      setAppointmentError('')
      setBookingPatient(a.patientName)
      setApptDate(format(new Date(a.start), 'yyyy-MM-dd'))
      setApptTime(format(new Date(a.start), 'HH:mm'))
      setTitle(a.title)
      setDuration(Math.max(15, (new Date(a.end) - new Date(a.start)) / 60000) || 30)
      setAppointmentModalMode('view')
    }
  }, [])

  const eventTooltipAccessor = useCallback((event) => {
    const r = event.resource
    if (r?.patientName) {
      return buildAppointmentTooltip(r)
    }
    return String(event.title ?? '')
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setAppointmentError('')

    if (!bookingPatient) {
      setAppointmentError('Please select a patient before saving.')
      return
    }

    const [y, m, d] = apptDate.split('-').map(Number)
    const [hh, mm] = apptTime.split(':').map(Number)
    const start = new Date(y, m - 1, d, hh, mm, 0, 0)
    const end = addMinutes(start, Number(duration) || 30)

    const hasOverlap = appointments.some((appointment) => {
      if (appointment.patientName !== bookingPatient) {
        return false
      }
      const existingStart = new Date(appointment.start)
      const existingEnd = new Date(appointment.end)
      return start < existingEnd && end > existingStart
    })

    if (hasOverlap) {
      setAppointmentError('This patient already has an appointment during that time.')
      return
    }

    onAddAppointment({
      id: globalThis.crypto?.randomUUID?.() ?? `appt-${Date.now()}`,
      patientName: bookingPatient,
      title: title.trim() || 'Appointment',
      start: start.toISOString(),
      end: end.toISOString(),
    })
    setAppointmentModalMode(null)
  }

  const requestDeleteAppointment = (appointment) => {
    setAppointmentPendingDelete(appointment)
  }

  const cancelDeleteAppointment = () => {
    setAppointmentPendingDelete(null)
  }

  const confirmDeleteAppointment = () => {
    if (!appointmentPendingDelete) {
      return
    }
    onDeleteAppointment(appointmentPendingDelete.id)
    setAppointmentPendingDelete(null)
  }

  const openAddAppointmentModal = () => {
    setAppointmentError('')
    setBookingPatient('')
    setAppointmentModalMode('add')
  }

  const closeAppointmentModal = () => {
    setAppointmentModalMode(null)
  }

  const isReadOnlyMode = appointmentModalMode === 'view'
  const isAppointmentModalOpen = appointmentModalMode !== null

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
        <div className="w-full md:w-1/3">
          <label className="mb-1 block text-xs font-semibold text-[#707070]">Select Patient</label>
          <select
            value={viewPatient}
            onChange={(e) => {
              const v = e.target.value
              setViewPatient(v)
              if (v !== ALL_PATIENTS) {
                setBookingPatient(v)
              }
            }}
            className="h-8 w-full rounded-lg border border-[#d7dfe3] bg-white px-1 text-sm outline-none focus:border-[#00C8A8] focus:ring-1 focus:ring-[#00C8A8]"
            aria-label="Filter appointments by patient"
          >
            <option value={ALL_PATIENTS}>
            All patients ({allUpcoming} upcoming)
            </option>
            {patientNames.map((name) => {
            const c = countsByPatient[name] ?? { upcoming: 0 }
              return (
                <option key={name} value={name}>
                {name} ({c.upcoming} upcoming)
                </option>
              )
            })}
          </select>
        </div>
        <button
          type="button"
          onClick={openAddAppointmentModal}
          className="flex h-8 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#00E0C7] px-3 text-sm font-bold text-[#072635] transition hover:opacity-90 md:mt-6 md:w-auto"
          disabled={!patientNames.length}
        >
          <FaPlus size={12} />
          Add Appointment
        </button>
      </div>

      <div className="h-[min(55vh,420px)] min-h-[280px] overflow-hidden rounded-xl border border-[#e8eef0]">
        <Calendar
          localizer={localizer}
          events={rbcEvents}
          startAccessor="start"
          endAccessor="end"
          tooltipAccessor={eventTooltipAccessor}
          view={view}
          views={[Views.MONTH, Views.WORK_WEEK, Views.WEEK, Views.AGENDA]}
          date={date}
          onNavigate={setDate}
          onView={setView}
          onSelectEvent={handleSelectEvent}
          selectable
          onSelectSlot={handleSelectSlot}
          min={WORKDAY_MIN}
          max={WORKDAY_MAX}
          scrollToTime={SCROLL_TO_WORKDAY_START}
          style={{ height: '100%' }}
          eventPropGetter={(event) => {
            const isPast = new Date(event.end) < new Date()
            return {
              className: isPast ? 'rbc-event-techcare rbc-event-past' : 'rbc-event-techcare',
            }
          }}
          components={{
            event: CalendarEventWithTooltip,
          }}
        />
      </div>

      <div>
      <p className="text-xs text-[#707070] text-center">
        Click an event to view appointment details.
      </p>
        <h3 className="mb-1 text-sm font-bold text-[#0a6e88]">Upcoming Appointments</h3> 
        {upcoming.length ? (
          <ul className="grid max-h-56 grid-cols-1 gap-1 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {upcoming.map((a) => (
              (() => {
                const isCurrentDayAppointment = isSameDay(new Date(a.start), new Date())
                return (
              <li
                key={a.id}
                title={buildAppointmentTooltip(a)}
                className={`rounded-lg border p-2 text-sm ${
                  isCurrentDayAppointment
                    ? 'border-[#bdece6] bg-[#E8F9F6]'
                    : 'border-[#e3eef0] bg-white'
                }`}
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold">{a.patientName}</p>
                  <p className="truncate text-[#707070]">{a.title}</p>
                  <p className="text-xs text-[#707070]">
                    {format(new Date(a.start), 'MMM d, yyyy p')} – {format(new Date(a.end), 'p')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => requestDeleteAppointment(a)}
                  className="mt-2 cursor-pointer text-xs text-[#b42318] underline"
                >
                  Remove
                </button>
              </li>
                )
              })()
            ))}
          </ul>
        ) : (
          <p className="text-sm text-[#707070]">No upcoming appointments.</p>
        )}
      </div>

      {isAppointmentModalOpen ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#072635]/45 p-3 sm:p-4"
          onClick={closeAppointmentModal}
          role="presentation"
        >
          <section
            className="w-full max-w-xl rounded-2xl bg-white p-3 sm:p-4"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={isReadOnlyMode ? 'View appointment' : 'Add appointment'}
          >
            <div className="mb-3 flex items-start justify-between gap-2 border-b border-[#edf1f2] pb-2">
              <h3 className="text-base font-extrabold">
                {isReadOnlyMode ? 'Appointment Details' : 'Add Appointment'}
              </h3>
              <button
                type="button"
                className="cursor-pointer rounded-md p-1 text-[#072635] transition hover:bg-[#f3f7f8]"
                onClick={closeAppointmentModal}
                aria-label="Close appointment dialog"
              >
                ✕
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="grid gap-2 sm:grid-cols-2"
            >
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#707070]">
                  Patient
                </label>
                {isReadOnlyMode ? (
                  <div className="flex h-8 items-center rounded-lg border border-[#d7dfe3] bg-[#f0f4f5] px-1 text-sm font-medium">
                    {bookingPatient || '-'}
                  </div>
                ) : (
                  <select
                    value={bookingPatient}
                    onChange={(e) => setBookingPatient(e.target.value)}
                    className="h-8 w-full rounded-lg border border-[#d7dfe3] bg-white px-1 text-sm outline-none focus:border-[#00C8A8] focus:ring-1 focus:ring-[#00C8A8]"
                    required
                  >
                    <option value="">Select a patient</option>
                    {patientNames.length ? (
                      patientNames.map((name) => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ))
                    ) : (
                      <option value="">No patients loaded</option>
                    )}
                  </select>
                )}
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#707070]">Date</label>
                <input
                  type="date"
                  value={apptDate}
                  onChange={(e) => setApptDate(e.target.value)}
                  className="h-8 w-full rounded-lg border border-[#d7dfe3] px-2 text-sm outline-none focus:border-[#00C8A8] focus:ring-1 focus:ring-[#00C8A8] disabled:bg-[#f0f4f5]"
                  required
                  disabled={isReadOnlyMode}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#707070]">Time</label>
                <input
                  type="time"
                  value={apptTime}
                  onChange={(e) => setApptTime(e.target.value)}
                  className="h-8 w-full rounded-lg border border-[#d7dfe3] px-2 text-sm outline-none focus:border-[#00C8A8] focus:ring-1 focus:ring-[#00C8A8] disabled:bg-[#f0f4f5]"
                  required
                  disabled={isReadOnlyMode}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#707070]">Reason</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="h-8 w-full rounded-lg border border-[#d7dfe3] px-2 text-sm outline-none focus:border-[#00C8A8] focus:ring-1 focus:ring-[#00C8A8] disabled:bg-[#f0f4f5]"
                  placeholder="e.g. Follow-up"
                  disabled={isReadOnlyMode}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#707070]">Duration</label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="h-8 w-full rounded-lg border border-[#d7dfe3] bg-white px-2 text-sm outline-none focus:border-[#00C8A8] focus:ring-1 focus:ring-[#00C8A8] disabled:bg-[#f0f4f5]"
                  disabled={isReadOnlyMode}
                >
                  {slotMinutes.map((m) => (
                    <option key={m} value={m}>
                      {m} min
                    </option>
                  ))}
                </select>
              </div>
              {appointmentError ? (
                <p className="sm:col-span-2 text-xs font-medium text-[#b42318]">
                  {appointmentError}
                </p>
              ) : null}
              <div className="flex items-end justify-end gap-2 sm:col-span-2">
                <button
                  type="button"
                  onClick={closeAppointmentModal}
                  className="h-8 cursor-pointer rounded-lg border border-[#d7dfe3] px-4 text-sm font-semibold text-[#072635] transition hover:bg-[#f7f9fa]"
                >
                  {isReadOnlyMode ? 'Close' : 'Cancel'}
                </button>
                {!isReadOnlyMode ? (
                  <button
                    type="submit"
                    className="h-8 cursor-pointer rounded-lg bg-[#00E0C7] px-4 text-sm font-bold text-[#072635] transition hover:opacity-90"
                    disabled={!patientNames.length}
                  >
                    Save Appointment
                  </button>
                ) : null}
              </div>
            </form>
          </section>
        </div>
      ) : null}

      {appointmentPendingDelete ? (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#072635]/45 p-3 sm:p-4"
          onClick={cancelDeleteAppointment}
          role="presentation"
        >
          <section
            className="w-full max-w-md rounded-2xl bg-white p-4 sm:p-5"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Confirm remove appointment"
          >
            <h3 className="text-lg font-extrabold">Remove appointment?</h3>
            <p className="mt-2 text-sm text-[#4f636c]">
              Remove appointment for{' '}
              <span className="font-semibold text-[#072635]">
                {appointmentPendingDelete.patientName}
              </span>{' '}
              at{' '}
              <span className="font-semibold text-[#072635]">
                {format(new Date(appointmentPendingDelete.start), 'MMM d, yyyy p')}
              </span>
              ?
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={cancelDeleteAppointment}
                className="h-8 cursor-pointer rounded-lg border border-[#d7dfe3] px-4 text-sm font-semibold text-[#072635] transition hover:bg-[#f7f9fa]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteAppointment}
                className="h-8 cursor-pointer rounded-lg bg-[#b42318] px-4 text-sm font-bold text-white transition hover:opacity-90"
              >
                Remove
              </button>
            </div>
          </section>
        </div>
      ) : null}
    </div>
  )
}
