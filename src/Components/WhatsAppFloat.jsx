import { WhatsAppIcon } from './Icons'
import { buildWhatsAppUrl } from '../services/contactConfig'
import './WhatsAppFloat.css'

const WhatsAppFloat = () => {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Chatear por WhatsApp con GL Consultoría Contable Fiscal"
    >
      <span className="wa-float-label">¿Dudas? Escríbenos</span>
      <span className="wa-float-circle">
        <WhatsAppIcon size={24} />
      </span>
    </a>
  )
}

export default WhatsAppFloat
