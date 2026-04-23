import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import DiagnosisSection from './DiagnosisSection.jsx'

vi.mock('react-chartjs-2', () => ({
  Line: () => <div data-testid="bp-chart" />,
}))

const buildHistoryEntry = (month, year, systolic, diastolic) => ({
  month,
  year,
  blood_pressure: {
    systolic: { value: systolic, levels: 'Higher than Average' },
    diastolic: { value: diastolic, levels: 'Normal' },
  },
  respiratory_rate: { value: 27, levels: 'Normal' },
  temperature: { value: 103, levels: 'Higher than Average' },
  heart_rate: { value: 79, levels: 'Lower than Average' },
})

describe('DiagnosisSection', () => {
  it('renders the chart, range selector, and all five summary cards', () => {
    const selectedPatient = {
      diagnosis_history: [
        buildHistoryEntry('March', 2024, 163, 95),
        buildHistoryEntry('February', 2024, 154, 90),
      ],
    }

    render(
      <DiagnosisSection
        selectedPatient={selectedPatient}
        historyWindowMonths={6}
        setHistoryWindowMonths={() => {}}
      />,
    )

    expect(screen.getByRole('heading', { name: 'Diagnosis History' })).toBeInTheDocument()
    expect(screen.getByTestId('bp-chart')).toBeInTheDocument()

    expect(screen.getByText('Systolic')).toBeInTheDocument()
    expect(screen.getByText('Diastolic')).toBeInTheDocument()
    expect(screen.getByText('Respiratory Rate')).toBeInTheDocument()
    expect(screen.getByText('Temperature')).toBeInTheDocument()
    expect(screen.getByText('Heart Rate')).toBeInTheDocument()
  })

  it('updates the selected history window when the dropdown changes', () => {
    const selectedPatient = {
      diagnosis_history: [buildHistoryEntry('March', 2024, 163, 95)],
    }
    const setHistoryWindowMonths = vi.fn()

    render(
      <DiagnosisSection
        selectedPatient={selectedPatient}
        historyWindowMonths={6}
        setHistoryWindowMonths={setHistoryWindowMonths}
      />,
    )

    fireEvent.change(screen.getByLabelText('Select blood pressure history range'), {
      target: { value: '12' },
    })

    expect(setHistoryWindowMonths).toHaveBeenCalledWith(12)
  })
})
