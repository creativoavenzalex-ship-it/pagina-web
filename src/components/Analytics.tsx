'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CONSENT_KEY, DENIED, GRANTED } from '@/lib/tags';
import { captureAttribution, track, type TrackEvent } from '@/lib/analytics';

type Consent = 'all' | 'necessary' | null;

function readConsent(): Consent {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === 'all' || v === 'necessary' ? v : null;
  } catch {
    return null;
  }
}

/** Banner de consentimiento y clics en elementos con data-track. La etiqueta de Google va en el <head> (layout.tsx). */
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
