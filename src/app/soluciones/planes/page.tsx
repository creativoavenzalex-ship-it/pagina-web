import type { Metadata } from 'next';
import { PageHero, ComparisonTable, CtaFinal, HeroBg } from '@/components/Sections';
import { PlansSection } from '@/components/PlansSection';
import { Faq } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { Icon } from '@/components/Icon';
import { plans, exclusions, fairUse } from '@/content/plans';
import { faqGroups } from '@/content/faqs';
import { pageMeta, serviceSchema } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Planes de asesoría legal para empresas y precios',
  description:
    'Compara los planes Esencial, Empresarial y Corporativo: consultas y documentos ilimitados, respuesta en 48, 24 o 12 h hábiles. Desde $666.000/mes + IVA.',
  path: '/soluciones/planes/',
});

export default function Planes() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: 'Planes de asistencia jurídica empresarial por suscripción',
          description: 'Asesoría legal para empresas por suscripción con consultas y documentos ilimitados.',
          path: '/soluciones/planes/',
          offers: plans.map((p) => ({ name: `Plan ${p.name}`, price: p.fromMonthly })),
        })}
      />
      <PageHero
        crumbs={[
          { name: 'Inicio', path: '/' },
          { name: 'Soluciones', path: '/soluciones/' },
          { name: 'Planes', path: '/soluciones/planes/' },
        ]}
        eyebrow="Planes y precios"
        title="Planes de asesoría legal para empresas"
        lead="Contratar un abogado cada vez que hay un problema es la forma más cara de tener abogado. Con un plan mensual tienes un equipo que conoce tu empresa, tarifa fija y tiempos de respuesta definidos."
      />
      <section className="section bg-dark" style={{ paddingTop: 24, overflow: 'hidden' }}>
        <HeroBg />
        <div className="container on-dark">
          <h2 className="sr-only">Planes y precios</h2>
          <PlansSection source="planes" />
        </div>
      </section>

      <section className="section" id="comparar">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Comparación detallada</span>
            <h2 className="h-2">Qué incluye cada plan</h2>
            <p className="lead">Todos los valores son sin IVA, se pagan por anticipado y no tienen cláusula de permanencia.</p>
          </div>
          <ComparisonTable highlight="empresarial" />
          <div className="trust-grid" style={{ marginTop: 24 }}>
            <div className="panel">
              <h3><Icon name="x" size={18} /> No incluido en ningún plan</h3>
              <ul className="ticks">
                {exclusions.map((e) => <li key={e}><Icon name="info" size={16} />{e}</li>)}
              </ul>
            </div>
            <div className="panel">
              <h3>Uso razonable</h3>
              <p className="muted">{fairUse}</p>
            </div>
            <div className="panel">
              <h3>Cómo se paga</h3>
              <p className="muted">Por anticipado, en periodos trimestrales, semestrales o anuales. Mientras más largo el periodo, menor el valor mensual.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Dudas sobre los planes</span>
            <h2 className="h-2">Preguntas frecuentes</h2>
          </div>
          <Faq groups={faqGroups.filter((g) => g.id === 'planes' || g.id === 'atencion')} />
        </div>
      </section>
      <CtaFinal source="planes" />
    </>
  );
}
