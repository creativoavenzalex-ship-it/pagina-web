import { site } from '@/lib/site';

/**
 * Capa de medición. Todos los eventos se envían a window.dataLayer (GTM/GA4).
 * Nunca se envían datos personales (nombre, teléfono, correo, descripción).
 */
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type TrackEvent =
  | 'cta_click'
  | 'whatsapp_click'
  | 'generate_lead'
  | 'form_start'
  | 'form_error'
  | 'solution_view'
  | 'article_read'
  | 'search_resources'
  | 'filter_resources'
  | 'faq_open'
  | 'plan_period_change';

export function track(event: TrackEvent, params: Record<string, string | number | boolean | undefined> = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, page_path: window.location.pathname, ...params });
  sendAdsConversion(event);
}

/** Conversiones de Google Ads: clic en WhatsApp y formulario enviado. Respeta el Consent Mode (sin cookies si no hay consentimiento). */
const ADS_ID = process.env.NEXT_PUBLIC_ADS_ID || site.adsId;
const ADS_LABELS: Partial<Record<TrackEvent, string>> = {
  whatsapp_click: process.env.NEXT_PUBLIC_ADS_LABEL_WHATSAPP || site.adsLabels.whatsapp,
  generate_lead: process.env.NEXT_PUBLIC_ADS_LABEL_LEAD || site.adsLabels.lead,
};

function sendAdsConversion(event: TrackEvent) {
  const label = ADS_LABELS[event];
  if (!ADS_ID || !label || !window.gtag) return;
  window.gtag('event', 'conversion', { send_to: `${ADS_ID}/${label}` });
}

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
export type Utm = Partial<Record<(typeof UTM_KEYS)[number], string>> & { landing?: string; referrer?: string };

/** Guarda la atribución del primer contacto de la sesión (UTM + página de entrada + referente). */
export function captureAttribution() {
  try {
    const params = new URLSearchParams(window.location.search);
    const existing = sessionStorage.getItem('avz_attr');
    const hasUtm = UTM_KEYS.some((k) => params.get(k));
    if (existing && !hasUtm) return;
    const data: Utm = { landing: window.location.pathname, referrer: document.referrer ? new URL(document.referrer).hostname : '' };
    UTM_KEYS.forEach((k) => {
      const v = params.get(k);
      if (v) data[k] = v.slice(0, 120);
    });
    sessionStorage.setItem('avz_attr', JSON.stringify(data));
  } catch {
    /* almacenamiento no disponible */
  }
}

export function getAttribution(): Utm {
  try {
    return JSON.parse(sessionStorage.getItem('avz_attr') || '{}');
  } catch {
    return {};
  }
}
