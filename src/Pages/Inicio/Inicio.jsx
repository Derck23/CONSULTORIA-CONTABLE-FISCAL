import { useState } from 'react'
import logoBanner from '../../assets/logoback.jpg'
import logoFull from '../../assets/logo2.jpg'
import AppointmentCalendar from '../../Components/AppointmentCalendar'
import {
  ArrowRightIcon,
  BuildingIcon,
  CalculatorIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  FileTextIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldIcon,
  SocialIconById,
  TrendingUpIcon,
  UsersIcon,
  WhatsAppIcon,
} from '../../Components/Icons'
import WhatsAppFloat from '../../Components/WhatsAppFloat'
import Footer from '../../Layouts/Footer'
import Header from '../../Layouts/Header'
import { ACCOUNTING_SERVICES } from '../../services/appointmentsService'
import { buildWhatsAppUrl, CONTACT_INFO } from '../../services/contactConfig'
import './Inicio.css'

const SERVICES_CATALOG = [
  {
    title: ACCOUNTING_SERVICES[0],
    description:
      'Registro contable mensual, conciliaciones bancarias y estados financieros claros para tomar decisiones oportunas.',
    highlights: ['Contabilidad electrónica', 'Estados financieros mensuales'],
    icon: CalculatorIcon,
  },
  {
    title: ACCOUNTING_SERVICES[1],
    description:
      'Cálculo y presentación puntual de pagos provisionales, declaraciones informativas y declaración anual ante el SAT.',
    highlights: ['ISR, IVA y DIOT', 'Opinión de cumplimiento positiva'],
    icon: ShieldIcon,
  },
  {
    title: ACCOUNTING_SERVICES[2],
    description:
      'Análisis legal y preventivo para optimizar tu carga tributaria, proteger tu patrimonio y evitar contingencias.',
    highlights: ['Diagnóstico fiscal integral', 'Estrategia dentro del marco legal'],
    icon: TrendingUpIcon,
  },
  {
    title: ACCOUNTING_SERVICES[3],
    description:
      'Administración integral de nómina, timbrado CFDI 4.0 y gestión de altas, bajas y cuotas obrero-patronales.',
    highlights: ['Timbrado de recibos CFDI', 'Cálculo IMSS e INFONAVIT'],
    icon: UsersIcon,
  },
  {
    title: ACCOUNTING_SERVICES[4],
    description:
      'Acompañamiento desde el alta ante el SAT hasta la puesta al corriente de ejercicios anteriores o requerimientos.',
    highlights: ['Alta y elección de régimen', 'Atención a cartas invitación'],
    icon: BuildingIcon,
  },
  {
    title: ACCOUNTING_SERVICES[5],
    description:
      'Esquemas ágiles y transparentes diseñados para profesionistas independientes, freelancers, comercio y RESICO.',
    highlights: ['Facturación y deducciones', 'Acompañamiento cercano'],
    icon: FileTextIcon,
  },
]

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Diagnóstico inicial',
    text: 'Revisamos tu situación fiscal actual, régimen y objetivos para identificar oportunidades y riesgos.',
  },
  {
    number: '02',
    title: 'Plan a la medida',
    text: 'Definimos una estrategia contable y calendario de obligaciones claro, sin tecnicismos innecesarios.',
  },
  {
    number: '03',
    title: 'Seguimiento mensual',
    text: 'Recibes reportes claros, recordatorios puntuales y comunicación directa con tu contador asignado.',
  },
]

const Inicio = () => {
  const [selectedService, setSelectedService] = useState(ACCOUNTING_SERVICES[0])

  const handleSelectServiceAndScroll = (serviceTitle) => {
    setSelectedService(serviceTitle)
    const section = document.getElementById('citas')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="page-shell">
      <Header />

      <main>
        {/* HERO */}
        <section id="inicio" className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="section-eyebrow">
                Despacho Contable &amp; Estrategia Fiscal
              </span>
              <h1 className="hero-title">
                Claridad contable y respaldo fiscal para hacer crecer tu
                patrimonio.
              </h1>
              <p className="hero-lead">
                En <strong>GL Consultoría Contable Fiscal</strong>{' '}
                acompañamos a empresas, emprendedores y profesionistas con
                cumplimiento puntual ante el SAT, planeación estratégica y
                atención cercana.
              </p>

              <div className="hero-actions">
                <a href="#citas" className="btn btn-primary">
                  <CalendarIcon size={18} />
                  <span>Agendar una cita</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <WhatsAppIcon size={18} />
                  <span>Contactar por WhatsApp</span>
                </a>
              </div>

              <ul className="hero-highlights">
                <li>
                  <CheckCircleIcon size={18} />
                  <span>Personas Físicas, RESICO y Morales</span>
                </li>
                <li>
                  <CheckCircleIcon size={18} />
                  <span>Asesoría presencial y en línea</span>
                </li>
                <li>
                  <CheckCircleIcon size={18} />
                  <span>Cumplimiento fiscal sin contratiempos</span>
                </li>
              </ul>
            </div>

            <div className="hero-visual">
              <div className="hero-banner-card">
                <img
                  src={logoBanner}
                  alt="GL Consultoría Contable Fiscal"
                  className="hero-banner-img"
                />
              </div>

              <div className="hero-metrics-strip">
                <div className="metric-item">
                  <strong>100%</strong>
                  <span>Enfoque preventivo ante el SAT</span>
                </div>
                <div className="metric-divider" aria-hidden="true" />
                <div className="metric-item">
                  <strong>Lun – Sáb</strong>
                  <span>Atención personalizada y directa</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICIOS */}
        <section id="servicios" className="services-section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Nuestros Servicios</span>
              <h2 className="section-title">
                Soluciones contables y fiscales diseñadas para cada etapa
              </h2>
              <p className="section-lead">
                Nos encargamos del orden financiero y tus obligaciones fiscales
                para que te concentres en hacer crecer tu negocio.
              </p>
            </div>

            <div className="services-grid">
              {SERVICES_CATALOG.map((service) => {
                const IconComponent = service.icon
                return (
                  <article key={service.title} className="service-card">
                    <div className="service-icon-box">
                      <IconComponent size={24} />
                    </div>
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-desc">{service.description}</p>
                    <ul className="service-tags">
                      {service.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      className="service-cta"
                      onClick={() => handleSelectServiceAndScroll(service.title)}
                    >
                      <span>Agendar asesoría</span>
                      <ArrowRightIcon size={15} />
                    </button>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* NOSOTROS */}
        <section id="nosotros" className="about-section">
          <div className="container about-grid">
            <div className="about-brand-card">
              <img
                src={logoFull}
                alt="Logotipo GL Consultoría Contable Fiscal"
                className="about-logo-img"
              />
              <div className="about-quote">
                <p>
                  &ldquo;Una contabilidad ordenada no solo cumple con la ley: te
                  da tranquilidad y visibilidad real para decidir con
                  certeza.&rdquo;
                </p>
                <span>— Equipo GL Consultoría Contable Fiscal</span>
              </div>
            </div>

            <div className="about-content">
              <span className="section-eyebrow">Nuestro Enfoque</span>
              <h2 className="section-title">
                Precisión técnica con trato humano y transparente
              </h2>
              <p className="section-lead">
                Creemos en una asesoría contable que se entiende. Explicamos tus
                números con claridad, anticipamos fechas clave y te acompañamos
                en cada paso con comunicación directa.
              </p>

              <div className="process-list">
                {PROCESS_STEPS.map((step) => (
                  <div key={step.number} className="process-item">
                    <span className="process-number">{step.number}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CALENDARIO DE CITAS */}
        <section id="citas" className="booking-section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Agenda en Línea</span>
              <h2 className="section-title">Reserva tu sesión de diagnóstico</h2>
              <p className="section-lead">
                Selecciona el día y horario que mejor se adapte a tu agenda.
                Puedes elegir modalidad en línea o presencial en nuestro
                despacho.
              </p>
            </div>

            <AppointmentCalendar
              selectedService={selectedService}
              onServiceChange={setSelectedService}
            />
          </div>
        </section>

        {/* CONTACTO Y REDES */}
        <section id="contacto" className="contact-section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Contacto Directo</span>
              <h2 className="section-title">
                Conecta con nosotros en tus canales favoritos
              </h2>
              <p className="section-lead">
                ¿Prefieres escribirnos de inmediato? Envíanos un mensaje por
                WhatsApp o síguenos en nuestras redes sociales para consejos
                fiscales y actualizaciones.
              </p>
            </div>

            <div className="contact-grid">
              {/* Tarjeta destacada WhatsApp */}
              <div className="contact-wa-card">
                <div className="contact-wa-badge">
                  <WhatsAppIcon size={18} />
                  <span>Respuesta rápida</span>
                </div>
                <h3>Atención directa por WhatsApp</h3>
                <p>
                  Resuelve dudas sobre regímenes fiscales, facturación,
                  regularización o cotiza una póliza contable mensual en
                  minutos.
                </p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp contact-wa-cta"
                >
                  <WhatsAppIcon size={20} />
                  <span>Iniciar conversación</span>
                </a>
                <span className="contact-wa-phone">
                  Línea directa: {CONTACT_INFO.whatsappDisplay}
                </span>
              </div>

              {/* Datos de oficina */}
              <div className="contact-info-card">
                <h3>Información del despacho</h3>
                <ul className="contact-details-list">
                  <li>
                    <span className="detail-icon">
                      <PhoneIcon size={18} />
                    </span>
                    <div>
                      <strong>Teléfono / WhatsApp</strong>
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {CONTACT_INFO.whatsappDisplay}
                      </a>
                    </div>
                  </li>
                  <li>
                    <span className="detail-icon">
                      <MailIcon size={18} />
                    </span>
                    <div>
                      <strong>Correo electrónico</strong>
                      <a href={`mailto:${CONTACT_INFO.email}`}>
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </li>
                  <li>
                    <span className="detail-icon">
                      <MapPinIcon size={18} />
                    </span>
                    <div>
                      <strong>Ubicación</strong>
                      <span>{CONTACT_INFO.address}</span>
                    </div>
                  </li>
                  <li>
                    <span className="detail-icon">
                      <ClockIcon size={18} />
                    </span>
                    <div>
                      <strong>Horarios</strong>
                      <span>
                        Lun–Vie 9:00–18:00 hrs · Sáb 9:00–13:00 hrs
                      </span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* Enlaces a redes sociales */}
            <div className="socials-grid" aria-label="Enlaces a redes sociales">
              {CONTACT_INFO.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`social-card social-${social.id}`}
                >
                  <span className="social-card-icon">
                    <SocialIconById id={social.id} size={22} />
                  </span>
                  <div className="social-card-text">
                    <strong>{social.name}</strong>
                    <span>{social.handle}</span>
                  </div>
                  <ArrowRightIcon size={16} className="social-card-arrow" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default Inicio
