'use client';

import Link from 'next/link';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { site } from '@/lib/site';
import { captureAttribution, track, type TrackEvent } from '@/lib/analytics';

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || site.gtmId;
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID;
type Consent = 'all' | 'necessary' | null;
/** v2: la decisión ahora cubre analítica y medición de Google Ads, por eso se pregunta de nuevo. */
const CONSENT_KEY = 'avz_consent_v2';

function readConsent(): Consent {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === 'all' || v === 'necessary' ? v : null;
  } catch {
    return null;
  }
}

const GRANTED = { analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'denied' };
const DENIED = { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };

/**
 * Google Consent Mode v2 en modo avanzado:
 * - Todo inicia en «denied» y GTM/GA4 se cargan siempre. Sin consentimiento, Google solo recibe
 *   señales sin cookies (redactadas), con las que modela las conversiones de Google Ads.
 * - Si el visitante acepta, se habilitan las cookies de analítica y de medición publicitaria.
 * - ad_personalization queda siempre en «denied»: no se usa para remarketing ni anuncios personalizados.
 */
const bootstrap = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',${JSON.stringify({ ...DENIED, wait_for_update: 500 })});
gtag('set','ads_data_redaction',true);gtag('set','url_passthrough',true);
try{if(localStorage.getItem('${CONSENT_KEY}')==='all')gtag('consent','update',${JSON.stringify(GRANTED)});}catch(e){}
${
  GTM_ID
    ? `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`
    : GA4_ID
      ? `gtag('js',new Date());gtag('config','${GA4_ID}',{anonymize_ip:true});`
      : ''
}`;

/** Consentimiento + medición (GTM/GA4) y clics en elementos con data-track. */
export function Analytics() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<Consent>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setConsent(readConsent());
    setReady(true);
    captureAttribution();
    document.documentElement.classList.remove('no-js');
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement)?.closest<HTMLElement>('[data-track]');
      if (!el) return;
      track(el.dataset.track as TrackEvent, { label: el.dataset.trackLabel, link_url: (el as HTMLAnchorElement).href });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    if (pathname?.startsWith('/soluciones/') && pathname !== '/soluciones/') track('solution_view', { solution: pathname });
  }, [pathname]);

  useEffect(() => {
    window.dataLayer?.push({ event: 'page_view_virtual', page_path: pathname });
  }, [pathname]);

  const decide = (v: 'all' | 'necessary') => {
    try {
      localStorage.setItem(CONSENT_KEY, v);
    } catch {}
    setConsent(v);
    window.gtag?.('consent', 'update', v === 'all' ? GRANTED : DENIED);
  };

  return (
    <>
      {(GTM_ID || GA4_ID) && (
        <>
          <Script id="consent-and-tags" strategy="afterInteractive">
            {bootstrap}
          </Script>
          {!GTM_ID && GA4_ID && <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} strategy="afterInteractive" />}
        </>
      )}
      {ready && consent === null && (
        <div className="consent" role="dialog" aria-live="polite" aria-label="Preferencias de cookies">
          <p>
            Usamos cookies técnicas para que el sitio funcione. Si usted lo autoriza, también usamos cookies de Google Analytics y
            Google Ads para saber qué contenidos son útiles y qué anuncios le trajeron hasta aquí. No las usamos para mostrarle
            publicidad personalizada. <Link href="/politica-de-privacidad/">Lea la política de privacidad</Link>.
          </p>
          <div className="row">
            <button className="btn btn-sm" onClick={() => decide('all')}>Aceptar</button>
            <button className="btn btn-sm btn-ghost" style={{ color: '#fff' }} onClick={() => decide('necessary')}>Solo necesarias</button>
          </div>
        </div>
      )}
    </>
  );
}
