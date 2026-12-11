/**
 * Configuración institucional de AVENZA LEX.
 * Fuente: portafolios AVENZA LEX (Empresas, Personas y Bienestar), dic. 2026.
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
  email: 'clientes@avenzalex.com',
  /** Socio y representante legal. */
  legalRep: 'Fredy Hernando Hernández Camacho',
  /** PENDIENTE (cliente): apellido y perfil de la socia Stephanie. Se publica cuando lo envíen. */
  partner2: { name: '', role: '' },
  /** PENDIENTE: horario de atención no confirmado. */
  hours: 'Lunes a viernes · horario pendiente de confirmar',
  /** PENDIENTE: redes sociales oficiales. Deja vacío lo que no exista. */
  social: {
    instagram: '',
    linkedin: '',
    facebook: '',
    tiktok: '',
  },
  /** Contenedor de Google Tag Manager del sitio. Se puede reemplazar con NEXT_PUBLIC_GTM_ID. */
  gtmId: 'GTM-NGM3MCB6',
  /** Cuenta de Google Ads (etiqueta de Google ya cargada en el contenedor). Se puede reemplazar con NEXT_PUBLIC_ADS_ID. */
  adsId: 'AW-18607555827',
  /**
   * Etiquetas de las acciones de conversión de Google Ads (la parte después de «/» en send_to).
   * Vacío = no se envía conversión. También se pueden poner con NEXT_PUBLIC_ADS_LABEL_WHATSAPP / NEXT_PUBLIC_ADS_LABEL_LEAD.
   */
  adsLabels: {
    whatsapp: 'Pbm7CKG1r8odEPOJ46hF', // «Clic en WhatsApp» (objetivo Contacto)
    lead: 'zOk6CKS1r8odEPOJ46hF', // «Formulario enviado» (objetivo Enviar formulario de clientes potenciales)
  },
  launch: '2026-12',
  /** Mostrar precios publicados. */
  showPrices: true,
  /** Beneficio por contratación de plan (ficha AVENZA BIENESTAR, condición 9). */
  launchOffer: {
    enabled: true,
    text: 'Al contratar un plan semestral o anual, AVENZA BIENESTAR va incluido sin costo los dos primeros meses para hasta 20 de sus trabajadores.',
  },
} as const;

export type WaContext = { source: string; plan?: string; topic?: string };

/** Enlace de WhatsApp con mensaje prellenado. El origen se mide con el evento whatsapp_click. */
export function whatsappLink({ source, plan, topic }: WaContext): string {
  const parts = ['Hola, AVENZA LEX.'];
  if (plan) parts.push(`Me interesa el plan ${plan}.`);
  else if (topic) parts.push(`Quiero orientación sobre: ${topic}.`);
  else parts.push('Quiero una orientación inicial gratuita.');
  void source; // se conserva para analítica (data-track), no se muestra en el mensaje
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(parts.join(' '))}`;
}

export const nav = [
  { href: '/soluciones/', label: 'Empresas' },
  { href: '/personas/', label: 'Personas' },
  { href: '/bienestar-laboral/', label: 'Bienestar laboral' },
  { href: '/recursos/', label: 'Recursos' },
  { href: '/nosotros/', label: 'Nosotros' },
  { href: '/contacto/', label: 'Contacto' },
];
