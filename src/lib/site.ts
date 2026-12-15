// lib/site.ts
// Datos de contacto y marca en UN solo lugar. Completá los TODO antes de publicar.

export const SITE = {
  name: 'TuMarca.ar',
  url: 'https://www.tumarca.ar',

  // TODO: tu WhatsApp en formato internacional, sin + ni espacios. Ej: 5491123456789
  whatsapp:  '+5491141461312',

  // TODO: link para agendar una llamada (Cal.com, Calendly, Google Calendar). Opcional.
  calendarUrl: '',

  // TODO: email de contacto. Opcional.
  email: 'hola@tumarca.ar',

  // Página de contacto interna (se usa si no hay WhatsApp cargado)
  contactPath: '/contact',

  tagline: 'Sistemas web a medida para consultorios, inmobiliarias y distribuidoras',
};

/** Link de WhatsApp con mensaje precargado. Si no hay número, cae a la página de contacto. */
export function whatsappLink(message: string): string {
  if (!SITE.whatsapp) return SITE.contactPath;
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const isExternal = (href: string) => href.startsWith('http');
