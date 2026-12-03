import { site } from '@/lib/site';

/**
 * Etiqueta de Google (GTM) con Google Consent Mode v2 en modo avanzado.
 * Se imprime en el <head> del HTML de todas las páginas (src/app/layout.tsx), como pide Google:
 * 1) script en línea: dataLayer + consentimiento por defecto en «denied» (+ «granted» si el visitante ya aceptó);
 * 2) <script defer src="https://www.googletagmanager.com/gtm.js?id=GTM-…"> (defer: corre después del consentimiento).
 * Sin consentimiento, Google solo recibe señales sin cookies (redactadas) para modelar conversiones.
 * ad_personalization queda siempre en «denied»: no se usa para remarketing ni anuncios personalizados.
 */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || site.gtmId;
export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID;

/** v2: la decisión cubre analítica y medición de Google Ads. */
export const CONSENT_KEY = 'avz_consent_v2';
export const GRANTED = { analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'denied' };
export const DENIED = { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };

export const tagBootstrap = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',${JSON.stringify({ ...DENIED, wait_for_update: 500 })});
gtag('set','ads_data_redaction',true);gtag('set','url_passthrough',true);
try{if(localStorage.getItem('${CONSENT_KEY}')==='all')gtag('consent','update',${JSON.stringify(GRANTED)});}catch(e){}
gtag('js',new Date());
${GTM_ID ? `dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});` : GA4_ID ? `gtag('config','${GA4_ID}',{anonymize_ip:true});` : ''}`;

export const tagSrc = GTM_ID
  ? `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
  : GA4_ID
    ? `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`
    : '';
