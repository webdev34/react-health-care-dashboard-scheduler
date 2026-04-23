import React from 'react'
import { ChevronDown, HeartPulse, Stethoscope, Thermometer } from 'lucide-react'
import {
  CategoryScale,
  Chart as ChartJS,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip)

export default function DiagnosisSection({ selectedPatient, historyWindowMonths, setHistoryWindowMonths }) {
  const history = selectedPatient?.diagnosis_history ?? []
  const chartPoints = history.slice(0, historyWindowMonths).reverse()
  const latest = history[0]

  const bloodPressureChart = {
    labels: chartPoints.map((entry) => `${entry.month.slice(0, 3)}, ${entry.year}`),
    datasets: [
      {
        label: 'Systolic',
        data: chartPoints.map((entry) => entry.blood_pressure.systolic.value),
        borderColor: '#C26EB4',
        backgroundColor: '#C26EB4',
        borderWidth: 2,
        pointRadius: 4,
        tension: 0.4,
      },
      {
        label: 'Diastolic',
        data: chartPoints.map((entry) => entry.blood_pressure.diastolic.value),
        borderColor: '#7E6CAB',
        backgroundColor: '#7E6CAB',
        borderWidth: 2,
        pointRadius: 4,
        tension: 0.4,
      },
    ],
  }

  const chartOptions = {
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: '#072635' },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#707070' } },
      y: {
        min: 60,
        max: 180,
        ticks: { stepSize: 20, color: '#707070' },
        grid: { color: '#e5e7eb' },
      },
    },
  }

  return (
    <section className="order-3 min-w-0 xl:order-2 xl:col-start-2 xl:row-start-1 xl:h-full">
      <section className="rounded-2xl bg-white p-4 xl:h-full">
        <h2 className="mb-4 text-3xl font-extrabold">Diagnosis History</h2>
        <div className="rounded-2xl bg-[#F4F0FE] p-4">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl font-bold">Blood Pressure</h3>
            <div className="relative">
              <select
                value={historyWindowMonths}
                onChange={(event) => setHistoryWindowMonths(Number(event.target.value))}
                className="appearance-none rounded-md bg-transparent py-1 pl-2 pr-6 text-sm text-[#072635] outline-none"
                aria-label="Select blood pressure history range"
              >
                <option value={6}>Last 6 months</option>
                <option value={12}>Last 12 months</option>
              </select>
              <ChevronDown size={16} className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2" />
            </div>
          </div>
          <div>
            <div className="h-56">
              <Line data={bloodPressureChart} options={chartOptions} />
            </div>
            <div className="mt-4 flex flex-wrap gap-3 xl:flex-nowrap">
              <article className="min-w-[150px] flex-1 rounded-xl border border-[#dcd7eb] bg-white/40 p-3">
                <p className="mb-1 text-sm font-bold">Systolic</p>
                <p className="text-2xl font-extrabold">{latest?.blood_pressure?.systolic?.value ?? '-'}</p>
                <p className="text-xs text-[#707070]">{latest?.blood_pressure?.systolic?.levels ?? '-'}</p>
              </article>

              <article className="min-w-[150px] flex-1 rounded-xl border border-[#dcd7eb] bg-white/40 p-3">
                <p className="mb-1 text-sm font-bold">Diastolic</p>
                <p className="text-2xl font-extrabold">{latest?.blood_pressure?.diastolic?.value ?? '-'}</p>
                <p className="text-xs text-[#707070]">{latest?.blood_pressure?.diastolic?.levels ?? '-'}</p>
              </article>

              <article className="min-w-[150px] flex-1 rounded-xl bg-[#E0F3FA] p-3">
                <Stethoscope className="mb-2 rounded-full bg-white p-1.5" size={34} />
                <p className="text-sm">Respiratory Rate</p>
                <p className="text-2xl font-extrabold">{latest?.respiratory_rate?.value ?? '-'} bpm</p>
                <p className="text-xs text-[#707070]">{latest?.respiratory_rate?.levels ?? '-'}</p>
              </article>

              <article className="min-w-[150px] flex-1 rounded-xl bg-[#FFE6E9] p-3">
                <Thermometer className="mb-2 rounded-full bg-white p-1.5" size={34} />
                <p className="text-sm">Temperature</p>
                <p className="text-2xl font-extrabold">{latest?.temperature?.value ?? '-'}°F</p>
                <p className="text-xs text-[#707070]">{latest?.temperature?.levels ?? '-'}</p>
              </article>

              <article className="min-w-[150px] flex-1 rounded-xl bg-[#FFE6F1] p-3">
                <HeartPulse className="mb-2 rounded-full bg-white p-1.5" size={34} />
                <p className="text-sm">Heart Rate</p>
                <p className="text-2xl font-extrabold">{latest?.heart_rate?.value ?? '-'} bpm</p>
                <p className="text-xs text-[#707070]">{latest?.heart_rate?.levels ?? '-'}</p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </section>
  )
}
