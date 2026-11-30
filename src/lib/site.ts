/**
 * Configuración institucional de AVENZA LEX.
 * Fuente: «Propuesta de planes empresariales AVENZA LEX» (nov. 2026).
 * Los campos marcados con PENDIENTE requieren validación de los socios antes de publicar.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.avenzalex.com').replace(/\/$/, '');

export const site = {
  name: 'AVENZA LEX',
  legalName: 'AVENZA LEX S.A.S.',
  tagline: 'Legal · Negocios · Finanzas',
  nit: '902.127.623-7',
  address: {
    street: 'Carrera 7 n.º 17-01',
    city: 'Bogotá D.C.',
    region: 'Bogotá D.C.',
    country: 'CO',
  },
  phoneDisplay: '310 408 6374',
  phoneE164: '+573104086374',
  whatsapp: '573104086374',
  email: 'notificaciones@avenzalex.com',
  /** Representante legal confirmado en la propuesta comercial. */
  legalRep: 'Fredy Hernando Hernández Camacho',
  /** PENDIENTE: horario de atención no confirmado. */
  hours: 'Lunes a viernes · horario pendiente de confirmar',
  /** PENDIENTE: redes sociales oficiales. Deja vacío lo que no exista. */
  social: {
    instagram: '',
    linkedin: '',
    facebook: '',
    tiktok: '',
  },
  /** Lanzamiento de los planes: diciembre de 2026 (propuesta). */
  launch: '2026-12',
  /** Mostrar precios publicados (propuesta pendiente de aprobación final de los socios). */
  showPrices: true,
  /** Oferta de lanzamiento (propuesta): las 10 primeras empresas pagan trimestral al precio anual. */
  launchOffer: {
    enabled: true,
    text: 'Lanzamiento: las primeras 10 empresas acceden al valor mensual del plan anual pagando de forma trimestral.',
  },
} as const;

export type WaContext = { source: string; plan?: string; topic?: string };

/** Enlace de WhatsApp con mensaje prellenado. El origen se mide con el evento whatsapp_click. */
export function whatsappLink({ source, plan, topic }: WaContext): string {
  const parts = ['Hola, AVENZA LEX.'];
  if (plan) parts.push(`Me interesa el plan ${plan}.`);
  else if (topic) parts.push(`Quiero orientación sobre: ${topic}.`);
  else parts.push('Quiero agendar el diagnóstico legal gratuito de 20 minutos.');
  void source; // se conserva para analítica (data-track), no se muestra en el mensaje
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(parts.join(' '))}`;
}

export const nav = [
  { href: '/', label: 'Inicio' },
  { href: '/nosotros/', label: 'Nosotros' },
  { href: '/soluciones/', label: 'Soluciones' },
  { href: '/recursos/', label: 'Recursos' },
  { href: '/contacto/', label: 'Contacto' },
];
