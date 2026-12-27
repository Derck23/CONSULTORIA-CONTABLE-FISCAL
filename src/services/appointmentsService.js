const STORAGE_KEY = 'gl_consultoria_citas_v1'

export const ACCOUNTING_SERVICES = [
  'Contabilidad General',
  'Declaraciones y Cumplimiento SAT',
  'Planeación y Estrategia Fiscal',
  'Nómina, IMSS e INFONAVIT',
  'Constitución y Regularización de Empresas',
  'Asesoría Personas Físicas y RESICO',
]

export const WEEKDAY_SLOTS = [
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '16:00',
  '17:00',
  '18:00',
]

export const SATURDAY_SLOTS = ['09:00', '10:00', '11:00', '12:00']

export const formatDateKey = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const parseDateKey = (dateKey) => {
  const [year, month, day] = dateKey.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export const formatHumanDate = (dateKey) => {
  const date = parseDateKey(dateKey)
  return new Intl.DateTimeFormat('es-MX', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export const getSlotsForDate = (date) => {
  const dayOfWeek = date.getDay()
  if (dayOfWeek === 0) return [] // Domingo cerrado
  if (dayOfWeek === 6) return SATURDAY_SLOTS
  return WEEKDAY_SLOTS
}

export const getSimulatedBusySlots = (dateKey) => {
  const date = parseDateKey(dateKey)
  const dayOfWeek = date.getDay()
  if (dayOfWeek === 0) return []

  // Simulación determinista de horarios ya ocupados para dar realismo al calendario
  const seed = date.getDate() + date.getMonth() * 7
  if (dayOfWeek === 6) {
    return seed % 2 === 0 ? ['10:00'] : ['11:00']
  }

  const patterns = [
    ['10:00', '16:00'],
    ['11:00', '17:00'],
    ['09:00', '13:00'],
    ['12:00', '16:00'],
  ]
  return patterns[seed % patterns.length]
}

export const getStoredAppointments = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export const getOccupiedSlotsForDate = (dateKey, appointments = getStoredAppointments()) => {
  const simulated = getSimulatedBusySlots(dateKey)
  const booked = appointments
    .filter((item) => item.dateKey === dateKey)
    .map((item) => item.time)
  return Array.from(new Set([...simulated, ...booked]))
}

export const createSimulatedAppointment = (payload) => {
  const existing = getStoredAppointments()
  const folio = `GL-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`
  const appointment = {
    id: folio,
    folio,
    createdAt: new Date().toISOString(),
    ...payload,
  }

  const updated = [appointment, ...existing]
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  } catch {
    // Si localStorage no está disponible, se mantiene solo en estado de sesión
  }

  return { appointment, appointments: updated }
}

export const cancelSimulatedAppointment = (id) => {
  const existing = getStoredAppointments()
  const updated = existing.filter((item) => item.id !== id)
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  } catch {
    // Ignorar error de almacenamiento
  }
  return updated
}

export const getNextAvailableDate = () => {
  const candidate = new Date()
  candidate.setHours(0, 0, 0, 0)
  // Empieza desde el siguiente día hábil (o hoy si no es domingo)
  if (candidate.getDay() === 0) {
    candidate.setDate(candidate.getDate() + 1)
  }
  return candidate
}
