import type { Metadata } from 'next';
import { PageHero, ComparisonTable, CtaFinal, HeroBg } from '@/components/Sections';
import { PlansSection } from '@/components/PlansSection';
import { Faq } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { Icon } from '@/components/Icon';
import { exclusions, fairUse, valuePolicy, corporateFactors } from '@/content/plans';
import { faqGroups } from '@/content/faqs';
import { pageMeta, serviceSchema } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Planes de asesoría legal para empresas y precios',
  description:
    'Planes Esencial, Empresarial, Corporativo y Gran Empresa según su número de trabajadores, con atención directa de los socios. Valor según diagnóstico.',
  path: '/soluciones/planes/',
});

export default function Planes() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: 'Planes de asistencia jurídica empresarial por suscripción',
          description: 'Asesoría jurídica y empresarial permanente por suscripción, con atención directa de los socios. Valor según diagnóstico.',
          path: '/soluciones/planes/',
        })}
      />
      <PageHero
        crumbs={[
          { name: 'Inicio', path: '/' },
          { name: 'Empresas', path: '/soluciones/' },
          { name: 'Planes', path: '/soluciones/planes/' },
        ]}
        eyebrow="Planes para empresas"
        title="Planes de asesoría legal para empresas"
        lead="Contratar un abogado cada vez que hay un problema es la forma más cara de tener abogado. Con un plan usted tiene atención directa de los socios, que conocen su empresa. Elija su plan según su número de trabajadores; el valor se define después del diagnóstico legal inicial gratuito."
      />
      <section className="section bg-dark" style={{ paddingTop: 24, overflow: 'hidden' }}>
        <HeroBg />
        <div className="container on-dark">
          <h2 className="sr-only">Planes por tamaño de empresa</h2>
          <PlansSection source="planes" />
        </div>
      </section>

      <section className="section" id="comparar">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Comparación detallada</span>
            <h2 className="h-2">Qué incluye cada plan</h2>
            <p className="lead">Pago anticipado trimestral, semestral o anual, sin cláusula de permanencia. Terminación con aviso escrito de 30 días.</p>
          </div>
          <ComparisonTable />
          <div className="trust-grid" style={{ marginTop: 24 }}>
            <div className="panel">
              <h3><Icon name="x" size={18} /> No incluido en ningún plan</h3>
              <ul className="ticks">
                {exclusions.map((e) => <li key={e}><Icon name="info" size={16} />{e}</li>)}
              </ul>
            </div>
            <div className="panel">
              <h3><Icon name="doc" size={18} /> Cómo se define el valor</h3>
              <p className="muted">{valuePolicy}</p>
            </div>
            <div className="panel">
              <h3>Uso razonable</h3>
              <p className="muted">{fairUse}</p>
            </div>
            <div className="panel">
              <h3>Qué tenemos en cuenta en su propuesta</h3>
              <p className="muted">Después del diagnóstico legal inicial gratuito le enviamos una propuesta escrita. El valor depende de:</p>
              <ul className="ticks">
                {corporateFactors.map((f) => <li key={f}><Icon name="check" size={16} />{f}</li>)}
              </ul>
            </div>
            <div className="panel">
              <h3>Cómo se paga</h3>
              <p className="muted">Por anticipado, en periodos trimestrales, semestrales o anuales, sin cláusula de permanencia.</p>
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
