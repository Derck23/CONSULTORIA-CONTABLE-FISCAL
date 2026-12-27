import { useMemo, useState } from 'react'
import {
  ACCOUNTING_SERVICES,
  cancelSimulatedAppointment,
  createSimulatedAppointment,
  formatDateKey,
  formatHumanDate,
  getNextAvailableDate,
  getOccupiedSlotsForDate,
  getSlotsForDate,
  getStoredAppointments,
  parseDateKey,
} from '../services/appointmentsService'
import { buildWhatsAppUrl } from '../services/contactConfig'
import {
  CalendarIcon,
  CheckCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  TrashIcon,
  WhatsAppIcon,
} from './Icons'
import './AppointmentCalendar.css'

const WEEKDAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']

const MONTH_NAMES = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
]

const AppointmentCalendar = ({ selectedService, onServiceChange }) => {
  const today = useMemo(() => {
    const now = new Date()
    now.setHours(0, 0, 0, 0)
    return now
  }, [])

  const initialDate = useMemo(() => getNextAvailableDate(), [])

  const [viewMonth, setViewMonth] = useState(
    () => new Date(initialDate.getFullYear(), initialDate.getMonth(), 1),
  )
  const [selectedDateKey, setSelectedDateKey] = useState(() =>
    formatDateKey(initialDate),
  )
  const [selectedTime, setSelectedTime] = useState('')
  const [appointments, setAppointments] = useState(() => getStoredAppointments())
  const [modality, setModality] = useState('En línea (Videollamada)')
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    notes: '',
  })
  const [formError, setFormError] = useState('')
  const [confirmedAppointment, setConfirmedAppointment] = useState(null)

  const selectedDate = useMemo(
    () => parseDateKey(selectedDateKey),
    [selectedDateKey],
  )

  const daySlots = useMemo(() => getSlotsForDate(selectedDate), [selectedDate])

  const occupiedSlots = useMemo(
    () => getOccupiedSlotsForDate(selectedDateKey, appointments),
    [selectedDateKey, appointments],
  )

  const availableSlots = useMemo(
    () => daySlots.filter((slot) => !occupiedSlots.includes(slot)),
    [daySlots, occupiedSlots],
  )

  const activeTime = useMemo(() => {
    if (selectedTime && availableSlots.includes(selectedTime)) {
      return selectedTime
    }
    return availableSlots[0] || ''
  }, [selectedTime, availableSlots])

  const bookedDateKeys = useMemo(
    () => new Set(appointments.map((item) => item.dateKey)),
    [appointments],
  )

  const calendarCells = useMemo(() => {
    const year = viewMonth.getFullYear()
    const month = viewMonth.getMonth()
    const firstDay = new Date(year, month, 1)
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    // Ajuste para iniciar la semana en lunes (0 = Lun ... 6 = Dom)
    const startOffset = (firstDay.getDay() + 6) % 7

    const cells = []
    for (let i = 0; i < startOffset; i += 1) {
      cells.push({ type: 'empty', key: `empty-${i}` })
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = new Date(year, month, day)
      const dateKey = formatDateKey(date)
      const isPast = date < today
      const isSunday = date.getDay() === 0
      const isToday = date.getTime() === today.getTime()
      const slots = getSlotsForDate(date)
      const busy = getOccupiedSlotsForDate(dateKey, appointments)
      const isFull = slots.length > 0 && busy.length >= slots.length

      cells.push({
        type: 'day',
        key: dateKey,
        day,
        dateKey,
        disabled: isPast || isSunday || isFull,
        isSunday,
        isToday,
        isSelected: dateKey === selectedDateKey,
        hasUserBooking: bookedDateKeys.has(dateKey),
      })
    }

    return cells
  }, [viewMonth, today, appointments, selectedDateKey, bookedDateKeys])

  const canGoPrevMonth =
    viewMonth.getFullYear() > today.getFullYear() ||
    (viewMonth.getFullYear() === today.getFullYear() &&
      viewMonth.getMonth() > today.getMonth())

  const handleChangeMonth = (offset) => {
    if (offset < 0 && !canGoPrevMonth) return
    setViewMonth(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + offset, 1),
    )
  }

  const handleSelectDate = (dateKey) => {
    setSelectedDateKey(dateKey)
    setSelectedTime('')
    setFormError('')
    setConfirmedAppointment(null)
  }

  const handleInputChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (formError) setFormError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!activeTime) {
      setFormError('Por favor selecciona una fecha con horarios disponibles.')
      return
    }

    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.email.trim()) {
      setFormError('Completa tu nombre, teléfono y correo para confirmar la cita.')
      return
    }

    const { appointment, appointments: updatedList } = createSimulatedAppointment({
      dateKey: selectedDateKey,
      time: activeTime,
      service: selectedService || ACCOUNTING_SERVICES[0],
      modality,
      fullName: formData.fullName.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      notes: formData.notes.trim(),
    })

    setAppointments(updatedList)
    setConfirmedAppointment(appointment)
    setSelectedTime('')
    setFormData({ fullName: '', phone: '', email: '', notes: '' })
    setFormError('')
  }

  const handleCancelBooking = (id) => {
    const updated = cancelSimulatedAppointment(id)
    setAppointments(updated)
    if (confirmedAppointment && confirmedAppointment.id === id) {
      setConfirmedAppointment(null)
    }
  }

  const buildAppointmentWhatsApp = (appt) => {
    const msg = [
      'Hola, acabo de agendar una cita en GL Consultoría Contable Fiscal:',
      `• Folio: ${appt.folio}`,
      `• Nombre: ${appt.fullName}`,
      `• Servicio: ${appt.service}`,
      `• Fecha: ${formatHumanDate(appt.dateKey)}`,
      `• Horario: ${appt.time} hrs`,
      `• Modalidad: ${appt.modality}`,
    ].join('\n')
    return buildWhatsAppUrl(msg)
  }

  return (
    <div className="booking-wrapper">
      <div className="booking-grid">
        {/* Panel izquierdo: Calendario y horarios */}
        <div className="calendar-card">
          <div className="calendar-header">
            <div>
              <span className="calendar-step-badge">Paso 1</span>
              <h3 className="calendar-heading">Elige fecha y horario</h3>
            </div>
            <div className="month-controls">
              <button
                type="button"
                className="month-btn"
                onClick={() => handleChangeMonth(-1)}
                disabled={!canGoPrevMonth}
                aria-label="Mes anterior"
              >
                <ChevronLeftIcon size={18} />
              </button>
              <span className="month-label">
                {MONTH_NAMES[viewMonth.getMonth()]} {viewMonth.getFullYear()}
              </span>
              <button
                type="button"
                className="month-btn"
                onClick={() => handleChangeMonth(1)}
                aria-label="Mes siguiente"
              >
                <ChevronRightIcon size={18} />
              </button>
            </div>
          </div>

          <div className="weekdays-row" aria-hidden="true">
            {WEEKDAYS.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>

          <div className="days-grid" role="grid" aria-label="Calendario de citas">
            {calendarCells.map((cell) => {
              if (cell.type === 'empty') {
                return <span key={cell.key} className="day-empty" />
              }

              const classes = [
                'day-cell',
                cell.isToday ? 'is-today' : '',
                cell.isSelected ? 'is-selected' : '',
                cell.disabled ? 'is-disabled' : '',
              ]
                .filter(Boolean)
                .join(' ')

              return (
                <button
                  key={cell.key}
                  type="button"
                  className={classes}
                  disabled={cell.disabled}
                  onClick={() => handleSelectDate(cell.dateKey)}
                  aria-pressed={cell.isSelected}
                  title={
                    cell.isSunday
                      ? 'Domingos cerrado'
                      : cell.disabled
                        ? 'No disponible'
                        : `Seleccionar ${formatHumanDate(cell.dateKey)}`
                  }
                >
                  <span>{cell.day}</span>
                  {cell.hasUserBooking && (
                    <span className="day-booking-dot" aria-label="Tiene cita" />
                  )}
                </button>
              )
            })}
          </div>

          <div className="calendar-legend">
            <span>
              <i className="legend-dot legend-selected" /> Seleccionado
            </span>
            <span>
              <i className="legend-dot legend-today" /> Hoy
            </span>
            <span>
              <i className="legend-dot legend-booked" /> Tu cita
            </span>
            <span>
              <i className="legend-dot legend-closed" /> No disponible
            </span>
          </div>

          <div className="slots-block">
            <div className="slots-header">
              <ClockIcon size={17} />
              <div>
                <strong>Horarios disponibles</strong>
                <span className="selected-date-text">
                  {formatHumanDate(selectedDateKey)}
                </span>
              </div>
            </div>

            {daySlots.length === 0 ? (
              <p className="slots-empty">
                Los domingos permanecemos cerrados. Elige un día entre lunes y
                sábado.
              </p>
            ) : (
              <div className="slots-grid">
                {daySlots.map((slot) => {
                  const isOccupied = occupiedSlots.includes(slot)
                  const isActive = activeTime === slot && !isOccupied
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isOccupied}
                      onClick={() => {
                        setSelectedTime(slot)
                        setConfirmedAppointment(null)
                      }}
                      className={`slot-btn ${isActive ? 'is-active' : ''} ${
                        isOccupied ? 'is-occupied' : ''
                      }`}
                    >
                      <span>{slot} hrs</span>
                      {isOccupied && <small>Ocupado</small>}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        {/* Panel derecho: Formulario o Confirmación */}
        <div className="booking-form-card">
          {confirmedAppointment ? (
            <div className="confirmation-panel" role="status">
              <div className="confirmation-icon">
                <CheckCircleIcon size={34} />
              </div>
              <span className="confirmation-badge">
                Cita simulada confirmada
              </span>
              <h3 className="confirmation-title">¡Tu asesoría está reservada!</h3>
              <p className="confirmation-subtitle">
                Hemos bloqueado el horario en el calendario local. Puedes enviar
                este resumen directo a nuestro WhatsApp para seguimiento.
              </p>

              <dl className="confirmation-summary">
                <div>
                  <dt>Folio</dt>
                  <dd className="folio-value">{confirmedAppointment.folio}</dd>
                </div>
                <div>
                  <dt>Fecha y hora</dt>
                  <dd>
                    {formatHumanDate(confirmedAppointment.dateKey)} ·{' '}
                    <strong>{confirmedAppointment.time} hrs</strong>
                  </dd>
                </div>
                <div>
                  <dt>Servicio</dt>
                  <dd>{confirmedAppointment.service}</dd>
                </div>
                <div>
                  <dt>Modalidad</dt>
                  <dd>{confirmedAppointment.modality}</dd>
                </div>
                <div>
                  <dt>Titular</dt>
                  <dd>{confirmedAppointment.fullName}</dd>
                </div>
              </dl>

              <div className="confirmation-actions">
                <a
                  href={buildAppointmentWhatsApp(confirmedAppointment)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <WhatsAppIcon size={18} />
                  <span>Enviar confirmación por WhatsApp</span>
                </a>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setConfirmedAppointment(null)}
                >
                  Agendar otra cita
                </button>
              </div>
            </div>
          ) : (
            <form className="booking-form" onSubmit={handleSubmit} noValidate>
              <div className="form-header">
                <span className="calendar-step-badge">Paso 2</span>
                <h3 className="calendar-heading">Datos de tu asesoría</h3>
                <div className="selection-pill">
                  <CalendarIcon size={15} />
                  <span>
                    {formatHumanDate(selectedDateKey)} ·{' '}
                    <strong>
                      {activeTime ? `${activeTime} hrs` : 'Sin horario'}
                    </strong>
                  </span>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="booking-service">Tipo de asesoría</label>
                <select
                  id="booking-service"
                  value={selectedService}
                  onChange={(event) => onServiceChange(event.target.value)}
                >
                  {ACCOUNTING_SERVICES.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <span className="field-label">Modalidad preferida</span>
                <div className="modality-toggle" role="radiogroup">
                  {['En línea (Videollamada)', 'Presencial en despacho'].map(
                    (option) => (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={modality === option}
                        className={`modality-btn ${
                          modality === option ? 'is-active' : ''
                        }`}
                        onClick={() => setModality(option)}
                      >
                        {option}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="booking-name">Nombre completo *</label>
                  <input
                    id="booking-name"
                    name="fullName"
                    type="text"
                    placeholder="Ej. María Fernanda López"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="booking-phone">Teléfono / WhatsApp *</label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    placeholder="Ej. 55 1234 5678"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="booking-email">Correo electrónico *</label>
                <input
                  id="booking-email"
                  name="email"
                  type="email"
                  placeholder="correo@empresa.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="booking-notes">
                  Motivo o régimen fiscal (opcional)
                </label>
                <textarea
                  id="booking-notes"
                  name="notes"
                  rows="3"
                  placeholder="Cuéntanos brevemente si eres persona física, RESICO o persona moral..."
                  value={formData.notes}
                  onChange={handleInputChange}
                />
              </div>

              {formError && (
                <p className="form-error" role="alert">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="btn btn-primary submit-booking-btn"
                disabled={!activeTime}
              >
                <CalendarIcon size={17} />
                <span>Confirmar cita</span>
              </button>

              <p className="simulation-disclaimer">
                Simulador interactivo: tus citas se guardan en este navegador y
                bloquean el horario al instante.
              </p>
            </form>
          )}
        </div>
      </div>

      {/* Historial de citas agendadas en la simulación */}
      {appointments.length > 0 && (
        <div className="booked-list-card">
          <div className="booked-list-header">
            <div>
              <h4>Citas agendadas ({appointments.length})</h4>
              <p>
                Puedes enviar tu resumen por WhatsApp o liberar el horario en
                cualquier momento.
              </p>
            </div>
          </div>

          <div className="booked-items">
            {appointments.map((appt) => (
              <article key={appt.id} className="booked-item">
                <div className="booked-item-main">
                  <div className="booked-item-top">
                    <span className="booked-folio">{appt.folio}</span>
                    <span className="booked-modality">{appt.modality}</span>
                  </div>
                  <h5>{appt.service}</h5>
                  <p className="booked-meta">
                    {formatHumanDate(appt.dateKey)} ·{' '}
                    <strong>{appt.time} hrs</strong> · {appt.fullName}
                  </p>
                </div>

                <div className="booked-item-actions">
                  <a
                    href={buildAppointmentWhatsApp(appt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="booked-wa-link"
                    title="Enviar por WhatsApp"
                  >
                    <WhatsAppIcon size={16} />
                    <span>WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    className="booked-cancel-btn"
                    onClick={() => handleCancelBooking(appt.id)}
                    title="Cancelar cita simulada"
                  >
                    <TrashIcon size={15} />
                    <span>Cancelar</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default AppointmentCalendar
