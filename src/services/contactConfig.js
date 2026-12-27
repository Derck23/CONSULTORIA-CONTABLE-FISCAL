// Centraliza aquí los datos reales de contacto y redes sociales del despacho
export const CONTACT_INFO = {
  firmName: 'GL Consultoría Contable Fiscal',
  shortName: 'GL Consultoría',
  // Formato internacional sin '+' ni espacios (ej. 521 + 10 dígitos para México)
  whatsappNumber: '5215512345678',
  whatsappDisplay: '+52 55 1234 5678',
  defaultWhatsAppMessage:
    'Hola, me gustaría solicitar información sobre los servicios de GL Consultoría Contable Fiscal.',
  email: 'contacto@glconsultoriafiscal.com',
  address: 'Queretaro, Qro.',
  schedule: [
    { days: 'Lunes a Viernes', hours: '9:00 a 18:00 hrs' },
    { days: 'Sábados', hours: '9:00 a 13:00 hrs' },
    { days: 'Domingos', hours: 'Cerrado' },
  ],
  socials: [
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      handle: 'Atención directa',
      url: 'https://wa.me/5215512345678',
    },
    {
      id: 'instagram',
      name: 'Instagram',
      handle: '@glconsultoriafiscal',
      url: 'https://instagram.com/glconsultoriafiscal',
    },
    {
      id: 'facebook',
      name: 'Facebook',
      handle: 'GL Consultoría Contable Fiscal',
      url: 'https://facebook.com/glconsultoriafiscal',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      handle: 'GL Consultoría Contable Fiscal',
      url: 'https://linkedin.com/company/glconsultoriafiscal',
    },
  ],
}

export const buildWhatsAppUrl = (message = CONTACT_INFO.defaultWhatsAppMessage) => {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encoded}`
}
