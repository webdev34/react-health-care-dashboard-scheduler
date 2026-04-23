export const fallbackPatients = [
  {
    name: 'Jessica Taylor',
    gender: 'Female',
    age: 28,
    date_of_birth: 'August 23, 1996',
    phone_number: '(415) 555-1234',
    emergency_contact: '(415) 555-5678',
    insurance_type: 'Sunrise Health Assurance',
    profile_picture:
      'https://fedskillstest.coalitiontechnologies.workers.dev/images/patients/jessica-taylor.png',
    diagnosis_history: [
      {
        month: 'March',
        year: 2024,
        blood_pressure: {
          systolic: { value: 160, levels: 'Higher than Average' },
          diastolic: { value: 78, levels: 'Lower than Average' },
        },
        respiratory_rate: { value: 20, levels: 'Normal' },
        heart_rate: { value: 78, levels: 'Lower than Average' },
        temperature: { value: 98.6, levels: 'Normal' },
      },
    ],
    diagnostic_list: [
      {
        name: 'Hypertension',
        description: 'Chronic high blood pressure',
        status: 'Under Observation',
      },
      {
        name: 'Type 2 Diabetes',
        description: 'Insulin resistance and elevated blood sugar',
        status: 'Cured',
      },
      {
        name: 'Asthma',
        description: 'Recurrent episodes of bronchial constriction',
        status: 'Inactive',
      },
    ],
    lab_results: ['Blood Tests', 'CT Scans', 'Radiology Reports', 'X-Rays'],
  },
  {
    name: 'Emily Williams',
    gender: 'Female',
    age: 18,
    date_of_birth: 'May 14, 2008',
    phone_number: '(415) 555-2044',
    emergency_contact: '(415) 555-2098',
    insurance_type: 'BlueBay Health',
    profile_picture: '/user-placeholder.svg',
    diagnosis_history: [
      {
        month: 'March',
        year: 2024,
        blood_pressure: {
          systolic: { value: 118, levels: 'Normal' },
          diastolic: { value: 74, levels: 'Normal' },
        },
        respiratory_rate: { value: 18, levels: 'Normal' },
        heart_rate: { value: 72, levels: 'Normal' },
        temperature: { value: 98.4, levels: 'Normal' },
      },
    ],
    diagnostic_list: [
      {
        name: 'Seasonal Allergies',
        description: 'Allergic rhinitis during spring months',
        status: 'Active',
      },
    ],
    lab_results: ['CBC Panel', 'Allergy Panel'],
  },
  {
    name: 'Ryan Johnson',
    gender: 'Male',
    age: 45,
    date_of_birth: 'February 2, 1981',
    phone_number: '(415) 555-5522',
    emergency_contact: '(415) 555-9942',
    insurance_type: 'HealthFirst Plus',
    profile_picture: '/user-placeholder.svg',
    diagnosis_history: [
      {
        month: 'March',
        year: 2024,
        blood_pressure: {
          systolic: { value: 142, levels: 'Higher than Average' },
          diastolic: { value: 88, levels: 'Higher than Average' },
        },
        respiratory_rate: { value: 19, levels: 'Normal' },
        heart_rate: { value: 80, levels: 'Normal' },
        temperature: { value: 98.8, levels: 'Normal' },
      },
    ],
    diagnostic_list: [
      {
        name: 'Hypertension',
        description: 'Elevated blood pressure requiring monitoring',
        status: 'Under Observation',
      },
    ],
    lab_results: ['Metabolic Panel', 'ECG'],
  },
]
