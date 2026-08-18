import { API_BASE_URL, STORAGE_KEYS } from '../utils/constants.js'

export async function getUsers() {
  const response = await fetch(`${API_BASE_URL}/api/v1/users`)

  if (!response.ok) {
    throw new Error('No se pudo obtener la lista de usuarios')
  }

  const result = await response.json()
  const users = Array.isArray(result?.data) ? result.data : []

  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users))

  return users
}

export function getStoredUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]')
  } catch {
    return []
  }
}

export async function createUser(payload) {
  const response = await fetch(`${API_BASE_URL}/api/v1/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  })

  const contentType = response.headers.get('content-type') || ''
  let result = {}

  if (contentType.includes('application/json')) {
    result = await response.json()
  } else {
    const text = await response.text()
    result = { message: text || 'Error en el Form.' }
  }

  if (!response.ok) {
    throw new Error(extractApiMessage(result))
  }

  return result
}

export function extractApiMessage(result, fallback = 'Error en el Form.') {
  return (
    result?.data?.message ||
    result?.data?.error ||
    result?.message ||
    result?.error ||
    fallback
  )
}
