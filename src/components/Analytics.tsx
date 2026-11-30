'use client';

import Link from 'next/link';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { captureAttribution, track, type TrackEvent } from '@/lib/analytics';

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID;
type Consent = 'granted' | 'denied' | null;

function readConsent(): Consent {
  try {
    const v = localStorage.getItem('avz_consent');
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

/**
 * Consentimiento + carga diferida de GTM/GA4.
 * - Google Consent Mode v2 inicia en «denied».
 * - Los scripts de medición solo se cargan si el visitante acepta.
 * - Escucha clics en elementos con data-track para medir CTA y WhatsApp.
 */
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
    if (consent === 'granted') window.dataLayer?.push({ event: 'page_view_virtual', page_path: pathname });
  }, [pathname, consent]);

  const decide = (v: 'granted' | 'denied') => {
    try {
      localStorage.setItem('avz_consent', v);
    } catch {}
    setConsent(v);
    window.gtag?.('consent', 'update', {
      analytics_storage: v,
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  };

  return (
    <>
      <Script id="consent-default" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});`}
      </Script>
      {consent === 'granted' && GTM_ID && (
        <Script id="gtm" strategy="afterInteractive">
          {`gtag('consent','update',{analytics_storage:'granted'});(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      )}
      {consent === 'granted' && !GTM_ID && GA4_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`gtag('consent','update',{analytics_storage:'granted'});gtag('js',new Date());gtag('config','${GA4_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      {ready && consent === null && (
        <div className="consent" role="dialog" aria-live="polite" aria-label="Preferencias de cookies">
          <p>
            Usamos cookies técnicas para que el sitio funcione y, solo si lo autorizas, cookies analíticas para entender qué
            contenidos son útiles. No usamos cookies publicitarias. <Link href="/politica-de-privacidad/">Lee la política de privacidad</Link>.
          </p>
          <div className="row">
            <button className="btn btn-sm" onClick={() => decide('granted')}>Aceptar analíticas</button>
            <button className="btn btn-sm btn-ghost" style={{ color: '#fff' }} onClick={() => decide('denied')}>Solo necesarias</button>
          </div>
        </div>
      )}
    </>
  );
}
