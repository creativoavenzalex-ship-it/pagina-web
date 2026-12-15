import Link from 'next/link';
import Image from 'next/image';
import { Icon, Arrow } from './Icon';
import { LeadForm } from './LeadForm';
import { JsonLd } from './JsonLd';
import { comparison, plans } from '@/content/plans';
import { getCategory } from '@/content/categories';
import type { Article } from '@/content/types';
import { author } from '@/content/articles';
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
            <stop offset="0" stopColor="#ab1926" stopOpacity="0" />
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
    { icon: 'chat' as const, title: 'Nos escribe', text: 'Por WhatsApp, llamada o el formulario. La orientación inicial no tiene costo.' },
    { icon: 'scan' as const, title: 'Revisamos su caso', text: 'Identificamos qué plan o servicio corresponde y qué no está incluido.' },
    { icon: 'link' as const, title: 'Cotización escrita', text: 'Valor, alcance y tiempo estimado antes de empezar. Sin sorpresas.' },
    { icon: 'calendar' as const, title: 'Gestión y seguimiento', text: 'Le informamos el avance por WhatsApp o correo, con informe mensual a las empresas.' },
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
          <span>Por {author.name}</span>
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
            Cuéntenos su caso. Empezamos con <span className="serif-em">una conversación</span>.
          </h2>
          <p className="lead" style={{ marginTop: 18 }}>
            Le respondemos en horas hábiles con una orientación inicial gratuita y le decimos qué necesita, cuánto cuesta y cuánto tarda.
          </p>
          <ul className="cta-points">
            <li>
              <span className="ico"><Icon name="clock" size={18} /></span>Empresas: diagnóstico legal gratuito de 20 minutos. Personas: orientación de 15 minutos.
            </li>
            <li>
              <span className="ico"><Icon name="lock" size={18} /></span>Su información se trata con reserva profesional (Ley 1581 de 2012).
            </li>
            <li>
              <span className="ico"><Icon name="whatsapp" size={18} /></span>
              <span>
                ¿Prefiere escribir? <a href={whatsappLink({ source: `${source}-text` })} target="_blank" rel="noopener noreferrer" style={{ color: '#fff', textDecoration: 'underline' }} data-track="whatsapp_click" data-track-label={`${source}_text`}>WhatsApp {site.phoneDisplay}</a>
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
