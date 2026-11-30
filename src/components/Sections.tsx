import Link from 'next/link';
import Image from 'next/image';
import { Icon, Arrow } from './Icon';
import { LeadForm } from './LeadForm';
import { JsonLd } from './JsonLd';
import { comparison, plans } from '@/content/plans';
import { getCategory } from '@/content/categories';
import type { Article } from '@/content/types';
import { breadcrumbSchema } from '@/lib/seo';
import { site, whatsappLink } from '@/lib/site';

export function HeroBg() {
  return (
    <div className="hero-bg" aria-hidden="true">
      <div className="grid" />
      <div className="glow-a" />
      <div className="glow-b" />
      <svg className="sweep" viewBox="0 0 800 400" fill="none">
        <defs>
          <linearGradient id="sw" x1="0" x2="1">
            <stop offset="0" stopColor="#c8102e" stopOpacity="0" />
            <stop offset=".6" stopColor="#ff4d63" stopOpacity=".55" />
            <stop offset="1" stopColor="#ff4d63" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 360C220 200 470 110 800 90" stroke="url(#sw)" strokeWidth="1.5" />
        <path d="M0 380C240 230 500 140 800 130" stroke="url(#sw)" strokeWidth="1" opacity=".5" />
      </svg>
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav className="crumbs" aria-label="Ruta de navegación">
      <JsonLd data={breadcrumbSchema(items)} />
      <ol>
        {items.map((it, i) => (
          <li key={it.path}>
            {i === items.length - 1 ? <span aria-current="page">{it.name}</span> : <Link href={it.path}>{it.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  children,
}: {
  crumbs: { name: string; path: string }[];
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="page-hero on-dark">
      <HeroBg />
      <div className="container">
        <div className="inner">
          <Breadcrumbs items={crumbs} />
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1 className="h-1">{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

export function Steps({
  items = [
    { icon: 'chat' as const, title: 'Nos cuentas qué necesitas', text: 'Por WhatsApp, llamada o formulario. Empezamos con un diagnóstico legal gratuito de 20 minutos.' },
    { icon: 'scan' as const, title: 'Identificamos la solución', text: 'Revisamos tu situación y te decimos qué plan o servicio corresponde, y qué no está incluido.' },
    { icon: 'link' as const, title: 'Te conectamos con tu abogado', text: 'Activamos tu canal directo y el equipo que atenderá a tu empresa con tiempos de respuesta definidos.' },
    { icon: 'calendar' as const, title: 'Conoces alcance y próximos pasos', text: 'Recibes prioridades, documentos e informe mensual de gestión para decidir con información.' },
  ],
}: {
  items?: { icon: 'chat' | 'scan' | 'link' | 'calendar'; title: string; text: string }[];
}) {
  return (
    <ol className="steps" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {items.map((s, i) => (
        <li className="step" key={s.title} data-reveal style={{ ['--d' as string]: `${i * 120}ms` }}>
          <span className="step-dot">
            <Icon name={s.icon} size={26} />
            <b>{i + 1}</b>
          </span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function ComparisonTable({ highlight }: { highlight?: string }) {
  return (
    <div className="table-wrap" role="region" aria-label="Comparación de planes" tabIndex={0}>
      <table className="compare">
        <caption className="sr-only">Qué incluye cada plan de AVENZA LEX</caption>
        <thead>
          <tr>
            <th scope="col">Servicio</th>
            {plans.map((p) => (
              <th scope="col" key={p.id} className={highlight === p.id ? 'hl' : undefined}>
                {p.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparison.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              {row.values.map((v, i) => (
                <td key={i}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ResourceCard({ a, headingLevel = 3 }: { a: Article; headingLevel?: 2 | 3 }) {
  const cat = getCategory(a.category)!;
  const H = `h${headingLevel}` as 'h2' | 'h3';
  return (
    <article className="res-card">
      <div className="res-art">
        <Image src={`/img/blog/${a.slug}.jpg`} alt={a.imageAlt ?? a.title} width={1200} height={675} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" />
      </div>
      <div className="res-body">
        <div className="res-meta">
          <span className="res-cat">{cat.name}</span>
          <span>{a.readingMinutes} min de lectura</span>
        </div>
        <H>
          <Link href={`/recursos/${a.slug}/`} className="stretched">
            {a.title}
          </Link>
        </H>
        <p>{a.excerpt}</p>
        <span className="link-arrow">
          Leer guía <Arrow />
        </span>
      </div>
    </article>
  );
}

export function CtaFinal({ source = 'cta-final', defaultInterest }: { source?: string; defaultInterest?: string }) {
  return (
    <section className="section bg-dark cta-final" id="contacto">
      <HeroBg />
      <div className="container cta-grid">
        <div className="on-dark" data-reveal>
          <span className="eyebrow">Hablemos</span>
          <h2 className="h-2" style={{ marginTop: 18 }}>
            Tu próxima decisión puede comenzar con <span className="serif-em">una conversación</span>.
          </h2>
          <p className="lead" style={{ marginTop: 18 }}>
            Cuéntanos qué necesitas. Nuestro equipo te ayudará a identificar el servicio correspondiente y los siguientes pasos.
          </p>
          <ul className="cta-points">
            <li>
              <span className="ico"><Icon name="clock" size={18} /></span>Diagnóstico legal gratuito de 20 minutos, sin compromiso.
            </li>
            <li>
              <span className="ico"><Icon name="lock" size={18} /></span>Tu información se trata con reserva profesional.
            </li>
            <li>
              <span className="ico"><Icon name="whatsapp" size={18} /></span>
              <span>
                ¿Prefieres escribir? <a href={whatsappLink({ source: `${source}-text` })} target="_blank" rel="noopener noreferrer" style={{ color: '#fff', textDecoration: 'underline' }} data-track="whatsapp_click" data-track-label={`${source}_text`}>WhatsApp {site.phoneDisplay}</a>
              </span>
            </li>
          </ul>
        </div>
        <div data-reveal style={{ ['--d' as string]: '120ms' }}>
          <LeadForm source={source} defaultInterest={defaultInterest} />
        </div>
      </div>
    </section>
  );
}
