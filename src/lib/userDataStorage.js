const STORAGE_KEY = 'techcare_user_data_v1'

export function defaultUserData() {
  return {
    appointments: [],
    messages: [],
    transactions: [],
  }
}

export function loadUserData() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return defaultUserData()
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return defaultUserData()
    }
    const parsed = JSON.parse(raw)
    return {
      appointments: Array.isArray(parsed.appointments) ? parsed.appointments : [],
      messages: Array.isArray(parsed.messages) ? parsed.messages : [],
      transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
    }
  } catch {
    return defaultUserData()
  }
}

export function saveUserData(data) {
  if (typeof window === 'undefined' || !window.localStorage) {
    return
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}
