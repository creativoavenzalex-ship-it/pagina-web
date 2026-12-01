'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Icon } from './Icon';
import { whatsappLink } from '@/lib/site';

/** Botón flotante de WhatsApp (escritorio) y barra CTA persistente en móvil (aparece tras el hero). */
export function FloatingCta() {
  const pathname = usePathname() || '/';
  const [show, setShow] = useState(false);
  const source = `float${pathname.replace(/\/$/, '') || '/home'}`;

  useEffect(() => {
    const onScroll = () => {
      const nearBottom = window.innerHeight + window.scrollY > document.body.scrollHeight - 160;
      setShow(window.scrollY > 520 && !nearBottom);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.body.classList.add('has-mobile-cta');
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  if (pathname.startsWith('/gracias')) return null;

  return (
    <>
      <a
        className="wa-float"
        href={whatsappLink({ source })}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir a AVENZA LEX por WhatsApp"
        data-track="whatsapp_click"
        data-track-label="float"
      >
        <Icon name="whatsapp" size={28} />
      </a>
      <div className={`mobile-cta${show ? ' show' : ''}`} aria-hidden={!show}>
        <a
          className="btn btn-wa"
          href={whatsappLink({ source: `mobilebar${pathname.replace(/\/$/, '') || '/home'}` })}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={show ? 0 : -1}
          data-track="whatsapp_click"
          data-track-label="mobile_bar"
        >
          <Icon name="whatsapp" size={18} /> WhatsApp
        </a>
        <Link href="/contacto/" className="btn btn-navy" tabIndex={show ? 0 : -1} data-track="cta_click" data-track-label="mobile_bar_diagnostico">
          Orientación gratis
        </Link>
      </div>
    </>
  );
}
