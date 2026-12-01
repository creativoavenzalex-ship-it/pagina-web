import type { Metadata } from 'next';
import { PageHero, ComparisonTable, CtaFinal, HeroBg } from '@/components/Sections';
import { PlansSection } from '@/components/PlansSection';
import { Faq } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { Icon } from '@/components/Icon';
import { plans, exclusions, fairUse, hoursPolicy, corporateFactors } from '@/content/plans';
import { faqGroups } from '@/content/faqs';
import { pageMeta, serviceSchema } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Planes de asesoría legal para empresas y precios',
  description:
    'Planes Esencial, Empresarial y Corporativo: horas profesionales al mes, respuesta en 48, 24 o 12 h hábiles y sin permanencia. Desde $666.000/mes + IVA.',
  path: '/soluciones/planes/',
});

export default function Planes() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: 'Planes de asistencia jurídica empresarial por suscripción',
          description: 'Asesoría jurídica y empresarial permanente por suscripción, con horas de trabajo profesional al mes y tiempos de respuesta definidos.',
          path: '/soluciones/planes/',
          offers: plans.map((p) => ({ name: `Plan ${p.name}`, price: p.fromMonthly })),
        })}
      />
      <PageHero
        crumbs={[
          { name: 'Inicio', path: '/' },
          { name: 'Empresas', path: '/soluciones/' },
          { name: 'Planes', path: '/soluciones/planes/' },
        ]}
        eyebrow="Planes y precios"
        title="Planes de asesoría legal para empresas"
        lead="Contratar un abogado cada vez que hay un problema es la forma más cara de tener abogado. Con un plan mensual usted tiene un equipo que conoce su empresa, horas de trabajo profesional al mes y tiempos de respuesta definidos."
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
            <p className="lead">Valores antes de IVA (19 %), pagados por anticipado y sin cláusula de permanencia. Terminación con aviso escrito de 30 días.</p>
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
              <h3><Icon name="clock" size={18} /> Cómo funcionan las horas</h3>
              <p className="muted">{hoursPolicy}</p>
            </div>
            <div className="panel">
              <h3>Uso razonable</h3>
              <p className="muted">{fairUse}</p>
            </div>
            <div className="panel">
              <h3>Plan Corporativo a la medida</h3>
              <p className="muted">Parte de $2.500.000 al mes + IVA con 12 horas. El valor final se define después del diagnóstico, según:</p>
              <ul className="ticks">
                {corporateFactors.map((f) => <li key={f}><Icon name="check" size={16} />{f}</li>)}
              </ul>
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
          <Faq groups={faqGroups.filter((g) => g.id === 'planes')} />
        </div>
      </section>
      <CtaFinal source="planes" />
    </>
  );
}
