import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero, CtaFinal, ResourceCard } from '@/components/Sections';
import { Faq } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { Icon, Arrow } from '@/components/Icon';
import { solutions, getSolution } from '@/content/solutions';
import { getArticle } from '@/content/articles';
import { pageMeta, serviceSchema } from '@/lib/seo';
import { whatsappLink } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSolution((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.seo.title, description: s.seo.description, path: `/soluciones/${s.slug}/` });
}

const interestMap: Record<string, string> = {
  'diagnostico-legal-gratuito': 'diagnostico',
  'auditoria-liquidaciones-metodo-m65': 'auditoria-m65',
  'cobro-de-cartera': 'cobro-cartera',
  'descargos-y-procesos-disciplinarios': 'disciplinario',
};

export default async function SolutionPage({ params }: Props) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  const related = s.articles.map(getArticle).filter(Boolean);
  return (
    <>
      <JsonLd data={serviceSchema({ name: s.name, description: s.seo.description, path: `/soluciones/${s.slug}/` })} />
      <PageHero
        crumbs={[
          { name: 'Inicio', path: '/' },
          { name: 'Empresas', path: '/soluciones/' },
          { name: s.name, path: `/soluciones/${s.slug}/` },
        ]}
        eyebrow={s.provider === 'propio' ? 'Servicio de AVENZA LEX' : 'Red aliada'}
        title={s.h1}
        lead={s.short}
      >
        <div className="row-wrap">
          <Link href="#formulario" className="btn" data-track="cta_click" data-track-label={`solution_${s.slug}_hero`}>
            {s.ctaLabel} <Arrow />
          </Link>
          <a className="btn btn-ghost" href={whatsappLink({ source: `sol-${s.slug}`, topic: s.name })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label={`solution_${s.slug}`}>
            <Icon name="whatsapp" size={18} /> WhatsApp
          </a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container split">
          <div>
            <div className="block">
              <div className="hook">
                <span className="k">La situación</span>
                <p>{s.hook.problem}</p>
                <span className="k">Lo que puede pasar</span>
                <p style={{ color: 'var(--d-text-2)' }}>{s.hook.consequence}</p>
                <span className="k">Cómo lo resolvemos</span>
                <p>{s.hook.solution}</p>
              </div>
            </div>
            <div className="block">
              <h2>Qué es</h2>
              <p>{s.what}</p>
            </div>
            <div className="block">
              <h2>A quién está dirigido</h2>
              <ul className="ticks">{s.forWho.map((x) => <li key={x}><Icon name="check" size={16} />{x}</li>)}</ul>
              <p><strong>Necesidad que atiende:</strong> {s.need}</p>
            </div>
            <div className="block">
              <h2>Situaciones en las que conviene</h2>
              <ul className="ticks">{s.situations.map((x) => <li key={x}><Icon name="alert" size={16} />{x}</li>)}</ul>
            </div>
            <div className="block">
              <h2>Cómo funciona</h2>
              <ol className="how-list" style={{ padding: 0 }}>
                {s.how.map((h) => <li key={h.title}><strong>{h.title}</strong><span>{h.text}</span></li>)}
              </ol>
            </div>
            <div className="block">
              <h2>Qué incluye</h2>
              <ul className="ticks">{s.includes.map((x) => <li key={x}><Icon name="check" size={16} />{x}</li>)}</ul>
            </div>
            <div className="block">
              <h2>Beneficios</h2>
              <div className="benefits">
                {s.benefits.map((b) => <div key={b.title}><strong>{b.title}</strong><span>{b.text}</span></div>)}
              </div>
            </div>
          </div>
          <aside className="sticky-side stack">
            <div className="panel dark">
              <span className="ico-tile"><Icon name={s.icon} size={22} /></span>
              <h2 style={{ color: '#fff' }}>{s.name}</h2>
              <p>{s.short}</p>
              <Link href="#formulario" className="btn btn-block">{s.ctaLabel}</Link>
              <a className="btn btn-wa btn-block" href={whatsappLink({ source: `sol-${s.slug}-aside`, topic: s.name })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label={`solution_aside_${s.slug}`}>
                <Icon name="whatsapp" size={18} /> Escribir por WhatsApp
              </a>
            </div>
            <div className="panel">
              <h3>¿Tu empresa necesita acompañamiento permanente?</h3>
              <p className="muted" style={{ fontSize: 15 }}>Los planes incluyen horas de trabajo profesional al mes para consultas y documentos, con condiciones preferenciales en este servicio.</p>
              <Link href="/soluciones/planes/" className="link-arrow">Ver planes <Arrow /></Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Preguntas frecuentes</span>
            <h2 className="h-2">Sobre {s.name.toLowerCase()}</h2>
          </div>
          <Faq groups={[{ id: s.slug, name: s.name, items: s.faqs }]} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Guías relacionadas</span>
              <h2 className="h-2">Para entender mejor su situación</h2>
            </div>
            <div className="res-grid">{related.map((a) => <ResourceCard key={a!.slug} a={a!} />)}</div>
          </div>
        </section>
      )}
      <CtaFinal source={`sol-${s.slug}`} defaultInterest={interestMap[s.slug]} />
    </>
  );
}
