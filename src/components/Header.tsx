'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Logo } from './Logo';
import { Icon, Arrow } from './Icon';
import { solutions } from '@/content/solutions';
import { categories } from '@/content/categories';
import { personaLines } from '@/content/personas';
import { nav } from '@/lib/site';

const planLinks = [
  { href: '/soluciones/planes/esencial/', name: 'Plan Esencial', desc: 'Hasta 10 trabajadores · 4 h al mes · desde $666.000' },
  { href: '/soluciones/planes/empresarial/', name: 'Plan Empresarial', desc: 'De 11 a 50 trabajadores · 6 h al mes · desde $999.000' },
  { href: '/soluciones/planes/corporativo/', name: 'Plan Corporativo', desc: 'Más de 50 trabajadores · a la medida' },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [pinned, setPinned] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const openMega = () => {
    clearTimeout(closeTimer.current);
    setMega(true);
  };
  const scheduleClose = () => {
    if (pinned) return;
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(false), 220);
  };
  const closeMega = () => {
    setPinned(false);
    setMega(false);
  };
  const [mobile, setMobile] = useState(false);
  const megaRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    closeMega();
    setMobile(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : '';
  }, [mobile]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPinned(false);
        setMega(false);
        setMobile(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setPinned(false);
        setMega(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, []);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname?.startsWith(href));

  return (
    <>
      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <div className="container header-inner">
          <Link href="/" aria-label="AVENZA LEX, ir al inicio">
            <Logo height={54} priority />
          </Link>

          <nav className="main-nav" aria-label="Principal">
            <ul>
              {nav.map((item) =>
                item.href === '/soluciones/' ? (
                  <li key={item.href} className="has-mega" ref={megaRef} onMouseEnter={openMega} onMouseLeave={scheduleClose}>
                    <button
                      className="nav-link"
                      aria-expanded={mega}
                      aria-controls="mega-soluciones"
                      onClick={() => {
                        // El clic fija el menú abierto; un segundo clic lo cierra.
                        if (pinned) closeMega();
                        else {
                          setPinned(true);
                          openMega();
                        }
                      }}
                    >
                      {item.label} <Icon name="chevron" size={14} />
                    </button>
                    <div id="mega-soluciones" className={`mega${mega ? ' open' : ''}`}>
                      <div className="mega-col">
                        <h3>Planes empresariales</h3>
                        <ul>
                          {planLinks.map((p) => (
                            <li key={p.href}>
                              <Link className="mega-item" href={p.href}>
                                <span className="mega-ico"><Icon name="building" size={18} /></span>
                                <span>
                                  <strong>{p.name}</strong>
                                  <span>{p.desc}</span>
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mega-col">
                        <h3>Servicios para empresas</h3>
                        <ul>
                          {solutions.map((s) => (
                            <li key={s.slug}>
                              <Link className="mega-item" href={`/soluciones/${s.slug}/`}>
                                <span className="mega-ico"><Icon name={s.icon} size={18} /></span>
                                <span>
                                  <strong>{s.name}</strong>
                                </span>
                              </Link>
                            </li>
                          ))}
                          <li>
                            <Link className="mega-item" href="/bienestar-laboral/">
                              <span className="mega-ico"><Icon name="heart" size={18} /></span>
                              <span>
                                <strong>AVENZA BIENESTAR</strong>
                                <span>Beneficio para sus trabajadores</span>
                              </span>
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <div className="mega-foot">
                        <span>¿No sabe cuál necesita? Empiece con un diagnóstico legal gratuito de 20 minutos.</span>
                        <Link href="/soluciones/" className="link-arrow" style={{ color: '#fff' }}>
                          Ver todo para empresas <Arrow />
                        </Link>
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link className="nav-link" href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="header-cta">
            <a className="btn btn-sm btn-wa" href="https://wa.me/573104086374?text=Hola%2C%20AVENZA%20LEX.%20Quiero%20una%20orientaci%C3%B3n%20inicial%20gratuita." target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="header_whatsapp">
              <Icon name="whatsapp" size={16} /> 310 408 6374
            </a>
          </div>

          <button
            className="menu-toggle"
            aria-label={mobile ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobile}
            aria-controls="mobile-panel"
            onClick={() => setMobile((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div id="mobile-panel" className={`mobile-panel${mobile ? ' open' : ''}`} aria-hidden={!mobile} inert={!mobile ? true : undefined}>
        <nav aria-label="Menú móvil">
          <ul>
            <li><Link className="m-link" href="/">Inicio</Link></li>
            <li>
              <details>
                <summary>
                  Empresas <Icon name="chevron" size={20} />
                </summary>
                <div className="m-sub">
                  <Link href="/soluciones/">Todo para empresas</Link>
                  <Link href="/soluciones/planes/">Planes y precios</Link>
                  {planLinks.map((p) => (
                    <Link key={p.href} href={p.href}>{p.name}</Link>
                  ))}
                  {solutions.map((s) => (
                    <Link key={s.slug} href={`/soluciones/${s.slug}/`}>{s.name}</Link>
                  ))}
                </div>
              </details>
            </li>
            <li>
              <details>
                <summary>
                  Personas <Icon name="chevron" size={20} />
                </summary>
                <div className="m-sub">
                  <Link href="/personas/">AVENZA PERSONAS: servicios y tarifas</Link>
                  <Link href="/personas/plan-hogar/">AVENZA HOGAR: plan familiar</Link>
                  {personaLines.map((l) => (
                    <Link key={l.slug} href={`/personas/${l.slug}/`}>{l.name}</Link>
                  ))}
                </div>
              </details>
            </li>
            <li><Link className="m-link" href="/bienestar-laboral/">Bienestar laboral</Link></li>
            <li>
              <details>
                <summary>
                  Recursos <Icon name="chevron" size={20} />
                </summary>
                <div className="m-sub">
                  <Link href="/recursos/">Todos los recursos</Link>
                  {categories.map((c) => (
                    <Link key={c.slug} href={`/recursos/categoria/${c.slug}/`}>{c.name}</Link>
                  ))}
                  <Link href="/preguntas-frecuentes/">Preguntas frecuentes</Link>
                </div>
              </details>
            </li>
            <li><Link className="m-link" href="/nosotros/">Nosotros</Link></li>
            <li><Link className="m-link" href="/contacto/">Contacto</Link></li>
          </ul>
        </nav>
        <div className="m-actions">
          <Link href="/contacto/" className="btn btn-block" data-track="cta_click" data-track-label="mobile_menu_contacto">
            Orientación inicial gratuita <Arrow />
          </Link>
        </div>
      </div>
    </>
  );
}
