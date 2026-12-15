import Link from 'next/link';
import type { Metadata } from 'next';
import { PageHero, CtaFinal, Steps } from '@/components/Sections';
import { NeedCard } from '@/components/NeedCard';
import { Icon, Arrow } from '@/components/Icon';
import { needs, solutions } from '@/content/solutions';
import { plans, planValue } from '@/content/plans';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Abogados para empresas en Bogotá: planes y servicios',
  description:
    'Su área jurídica por suscripción, con atención directa de los socios: planes por número de trabajadores, auditoría de liquidaciones M65, cobro de cartera y procesos disciplinarios.',
  path: '/soluciones/',
});

export default function Soluciones() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Inicio', path: '/' }, { name: 'Empresas', path: '/soluciones/' }]}
        eyebrow="AVENZA LEX para empresas"
        title="Su área jurídica por suscripción, al tamaño de su empresa."
        lead="Laboral, contratos, cartera y procesos disciplinarios, con atención directa de los socios. Empiece por su situación o por el tamaño de su empresa."
      >
        <div className="row-wrap">
          <Link href="/soluciones/planes/" className="btn">Ver planes <Arrow /></Link>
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
                <span className="provider">{p.size} · {p.employees}</span>
                <h3>
                  <Link className="stretched" href={`/soluciones/planes/${p.id}/`}>Plan {p.name}</Link>
                </h3>
                <p>{p.tagline}</p>
                <p><strong>{planValue}</strong> <span className="muted">· atención directa con los socios</span></p>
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
                <span className={`provider ${s.provider}`}>Servicio de AVENZA LEX</span>
                <h3><Link className="stretched" href={`/soluciones/${s.slug}/`}>{s.name}</Link></h3>
                <p>{s.short}</p>
                <span className="link-arrow">Conocer más <Arrow /></span>
              </article>
            ))}
          </div>
          <div className="panel" style={{ marginTop: 24 }}>
            <h3>Servicios que presta directamente AVENZA LEX</h3>
            <p className="muted">
              La asesoría, los documentos, la auditoría de liquidaciones, los procesos disciplinarios, el cobro de cartera y la
              representación ante jueces y autoridades los presta directamente AVENZA LEX. Los asuntos tributarios se atienden en
              coordinación con el contador de su empresa. Los asuntos penales no están incluidos.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Por situación</span>
            <h2 className="h-2">¿Qué necesita resolver hoy?</h2>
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
            <h2 className="h-2">Así empezamos a trabajar con su empresa</h2>
          </div>
          <Steps />
        </div>
      </section>
      <CtaFinal source="soluciones" />
    </>
  );
}
