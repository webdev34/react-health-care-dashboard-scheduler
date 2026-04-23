import React from 'react'
import { render, screen, within } from '@testing-library/react'
import DiagnosticListCard from './DiagnosticListCard.jsx'

describe('DiagnosticListCard', () => {
  it('renders diagnostic rows for the selected patient', () => {
    const selectedPatient = {
      diagnostic_list: [
        {
          name: 'Type 2 Diabetes',
          description: 'A chronic condition affecting blood sugar regulation.',
          status: 'Actively being treated',
        },
        {
          name: 'Hypertension',
          description: 'Persistently elevated blood pressure.',
          status: 'Under observation',
        },
      ],
    }

    render(<DiagnosticListCard selectedPatient={selectedPatient} />)

    expect(screen.getByRole('heading', { name: 'Diagnostic List' })).toBeInTheDocument()
    expect(screen.getByText('Type 2 Diabetes')).toBeInTheDocument()
    expect(screen.getByText('Hypertension')).toBeInTheDocument()

    const table = screen.getByRole('table')
    const rows = within(table).getAllByRole('row')
    expect(rows).toHaveLength(3)
  })

  it('keeps the intended large-screen span classes for layout', () => {
    const { container } = render(<DiagnosticListCard selectedPatient={{ diagnostic_list: [] }} />)
    const wrapper = container.firstChild

    expect(wrapper).toHaveClass('xl:col-start-1')
    expect(wrapper).toHaveClass('xl:col-span-2')
    expect(wrapper).toHaveClass('xl:row-start-2')
  })
})
