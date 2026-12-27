import logoFull from '../assets/logo2.jpg'
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SocialIconById,
} from '../Components/Icons'
import { CONTACT_INFO } from '../services/contactConfig'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <div className="footer-logo-frame">
            <img
              src={logoFull}
              alt="GL Consultoría Contable Fiscal"
              className="footer-logo-img"
            />
          </div>
          <p className="footer-desc">
            Acompañamiento contable y fiscal con rigor técnico, cercanía y
            transparencia para emprendedores, profesionistas y empresas.
          </p>
          <div className="footer-socials" aria-label="Redes sociales">
            {CONTACT_INFO.socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-pill"
                aria-label={social.name}
                title={`${social.name} — ${social.handle}`}
              >
                <SocialIconById id={social.id} size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Navegación</h3>
          <ul className="footer-links">
            <li>
              <a href="#inicio">Inicio</a>
            </li>
            <li>
              <a href="#servicios">Servicios Contables</a>
            </li>
            <li>
              <a href="#nosotros">Nuestro Despacho</a>
            </li>
            <li>
              <a href="#citas">Agendar Cita</a>
            </li>
            <li>
              <a href="#contacto">Contacto y Redes</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Contacto</h3>
          <ul className="footer-contact-list">
            <li>
              <PhoneIcon size={16} />
              <span>{CONTACT_INFO.whatsappDisplay}</span>
            </li>
            <li>
              <MailIcon size={16} />
              <span>{CONTACT_INFO.email}</span>
            </li>
            <li>
              <MapPinIcon size={16} />
              <span>{CONTACT_INFO.address}</span>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Horarios de Atención</h3>
          <ul className="footer-schedule-list">
            {CONTACT_INFO.schedule.map((item) => (
              <li key={item.days}>
                <ClockIcon size={15} />
                <div>
                  <strong>{item.days}</strong>
                  <span>{item.hours}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            © {currentYear} {CONTACT_INFO.firmName}. Todos los derechos
            reservados.
          </p>
          <p className="footer-note">
            Asesoría Contable · Estrategia Fiscal · Cumplimiento SAT
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
