import { useState } from 'react'
import logoMonogram from '../assets/logo.jpg'
import { CalendarIcon, CloseIcon, MenuIcon, WhatsAppIcon } from '../Components/Icons'
import { buildWhatsAppUrl } from '../services/contactConfig'
import './Header.css'

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#citas', label: 'Agendar Cita' },
  { href: '#contacto', label: 'Contacto' },
]

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLinkClick = () => {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#inicio" className="brand-link" aria-label="GL Consultoría Contable Fiscal">
          <img
            src={logoMonogram}
            alt="Monograma GL"
            className="brand-monogram"
          />
          <div className="brand-text">
            <span className="brand-title">GL Consultoría</span>
            <span className="brand-subtitle">Contable &amp; Fiscal</span>
          </div>
        </a>

        <nav className="desktop-nav" aria-label="Navegación principal">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="header-wa-btn"
            aria-label="Contactar por WhatsApp"
            title="Contactar por WhatsApp"
          >
            <WhatsAppIcon size={18} />
            <span>WhatsApp</span>
          </a>
          <a href="#citas" className="btn btn-primary header-cta">
            <CalendarIcon size={16} />
            <span>Agendar cita</span>
          </a>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {menuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          <div className="container mobile-drawer-inner">
            <nav className="mobile-nav" aria-label="Navegación móvil">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="mobile-nav-link"
                  onClick={handleLinkClick}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mobile-drawer-actions">
              <a
                href="#citas"
                className="btn btn-primary"
                onClick={handleLinkClick}
              >
                <CalendarIcon size={17} />
                <span>Agendar cita</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                onClick={handleLinkClick}
              >
                <WhatsAppIcon size={18} />
                <span>Escribir por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
