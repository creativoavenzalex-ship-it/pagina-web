import Link from 'next/link';
import type { Metadata } from 'next';
import { PageHero, CtaFinal, Steps } from '@/components/Sections';
import { NeedCard } from '@/components/NeedCard';
import { Icon, Arrow } from '@/components/Icon';
import { needs, solutions } from '@/content/solutions';
import { plans, cop } from '@/content/plans';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Soluciones jurídicas para empresas',
  description:
    'Planes de asesoría legal por suscripción, auditoría de liquidaciones M65, cobro de cartera y procesos disciplinarios. Encuentra la solución para tu empresa.',
  path: '/soluciones/',
});

export default function Soluciones() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Inicio', path: '/' }, { name: 'Soluciones', path: '/soluciones/' }]}
        eyebrow="Soluciones AVENZA LEX"
        title="Soluciones jurídicas y empresariales, organizadas para tu empresa."
        lead="Un plan de asistencia jurídica para el día a día y servicios especializados para los momentos que lo requieren. Empieza por tu situación o por el tamaño de tu empresa."
      >
        <div className="row-wrap">
          <Link href="/soluciones/planes/" className="btn">Ver planes y precios <Arrow /></Link>
          <Link href="/soluciones/diagnostico-legal-gratuito/" className="btn btn-ghost">Diagnóstico gratuito</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Por tamaño de empresa</span>
            <h2 className="h-2">Planes de asistencia jurídica</h2>
          </div>
          <div className="sol-list" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            {plans.map((p) => (
              <article className="sol-card" key={p.id} data-reveal>
                <span className="ico-tile"><Icon name="building" size={22} /></span>
                <span className="provider">{p.employees}</span>
                <h3>
                  <Link className="stretched" href={`/soluciones/planes/${p.id}/`}>Plan {p.name}</Link>
                </h3>
                <p>{p.tagline}</p>
                {site.showPrices && <p><strong>Desde {cop(p.fromMonthly)} al mes</strong> <span className="muted">+ IVA · pago anual</span></p>}
                <span className="link-arrow">Ver plan <Arrow /></span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Servicios especializados</span>
            <h2 className="h-2">Para situaciones específicas</h2>
          </div>
          <div className="sol-list">
            {solutions.map((s) => (
              <article className="sol-card" key={s.slug} data-reveal>
                <span className="ico-tile"><Icon name={s.icon} size={22} /></span>
                <span className={`provider ${s.provider}`}>{s.provider === 'propio' ? 'Servicio de AVENZA LEX' : 'Red aliada'}</span>
                <h3><Link className="stretched" href={`/soluciones/${s.slug}/`}>{s.name}</Link></h3>
                <p>{s.short}</p>
                <span className="link-arrow">Conocer más <Arrow /></span>
              </article>
            ))}
          </div>
          <div className="panel" style={{ marginTop: 24 }}>
            <h3>Servicios propios y red aliada</h3>
            <p className="muted">
              La asesoría, los documentos, la auditoría de liquidaciones, los procesos disciplinarios y el cobro de cartera los
              presta directamente AVENZA LEX. Las conciliaciones se realizan en un <strong>centro de conciliación aliado</strong>, con
              tarifa preferencial para afiliados (una al año incluida en el plan Corporativo). Los asuntos tributarios se atienden
              en coordinación con el contador de tu empresa. Los asuntos penales no están incluidos.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Por situación</span>
            <h2 className="h-2">¿Qué necesitas resolver hoy?</h2>
          </div>
          <div className="needs-grid">
            {needs.map((n, i) => <NeedCard key={n.title} n={n} i={i} />)}
          </div>
        </div>
      </section>

      <section className="section bg-dark">
        <div className="container on-dark">
          <div className="section-head center">
            <span className="eyebrow">Cómo funciona</span>
            <h2 className="h-2">Así empezamos a trabajar contigo</h2>
          </div>
          <Steps />
        </div>
      </section>
      <CtaFinal source="soluciones" />
    </>
  );
}
