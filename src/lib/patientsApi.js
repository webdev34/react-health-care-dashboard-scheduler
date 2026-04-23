export async function fetchPatients({ apiUrl, apiUser, apiPass }) {
  const authToken = btoa(`${apiUser}:${apiPass}`)
  const response = await fetch(apiUrl, {
    headers: { Authorization: `Basic ${authToken}` },
  })

  if (!response.ok) {
    throw new Error(`Failed request (${response.status})`)
  }

  return response.json()
}
