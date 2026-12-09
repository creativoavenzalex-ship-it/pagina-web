import Link from 'next/link';
import type { Metadata } from 'next';
import { PageHero, CtaFinal } from '@/components/Sections';
import { Icon, Arrow } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { HogarTable } from '@/components/PersonaBits';
import { hogar } from '@/content/personas';
import { pageMeta, serviceSchema } from '@/lib/seo';
import { whatsappLink } from '@/lib/site';

const path = `/personas/${hogar.slug}/`;
const description =
  'AVENZA HOGAR: plan jurídico y financiero familiar para 6 personas. Orientaciones, revisión de documentos, liquidaciones y derechos de petición. Desde $99.990 al mes, IVA incluido.';

export const metadata: Metadata = pageMeta({
  title: 'Plan jurídico familiar AVENZA HOGAR: 6 personas desde $99.990',
  description,
  path,
});

export default function PlanHogar() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: 'AVENZA HOGAR: plan jurídico y financiero familiar', description, path })} />
      <PageHero
        crumbs={[
          { name: 'Inicio', path: '/' },
          { name: 'Personas', path: '/personas/' },
          { name: 'AVENZA HOGAR', path },
        ]}
        eyebrow="AVENZA PERSONAS · Plan familiar"
        title="AVENZA HOGAR: un solo plan para usted y su familia."
        lead={hogar.intro}
      >
        <div className="row-wrap">
          <a className="btn btn-wa" href={whatsappLink({ source: 'hogar-hero', topic: 'AVENZA HOGAR' })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="hogar_hero">
            <Icon name="whatsapp" size={18} /> Quiero el plan para mi familia
          </a>
          <Link href="#planes" className="btn btn-ghost">Ver planes y valores</Link>
        </div>
      </PageHero>

      <section className="section" id="planes">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{hogar.tagline}</span>
            <h2 className="h-2">Lo que incluye cada plan</h2>
            <p className="lead"><strong>Pueden estar en el plan:</strong> {hogar.members}</p>
          </div>
          <HogarTable />
          <p className="muted" style={{ fontSize: 14, marginTop: 14 }}>
            <Icon name="info" size={15} /> Valores con IVA incluido, vigentes hasta el {hogar.validUntil}. Sin cláusula de permanencia.
          </p>
          <div className="row-wrap" style={{ marginTop: 20 }}>
            {hogar.tiers.map((t) => (
              <a key={t.id} className="btn" href={whatsappLink({ source: `hogar-${t.id}`, topic: `AVENZA HOGAR · plan ${t.name}` })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label={`hogar_${t.id}`}>
                Quiero el plan {t.name} <Arrow />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Para toda la familia</span>
            <h2 className="h-2">Ejemplos de lo que pueden consultar</h2>
          </div>
          <div className="hogar-examples">
            {hogar.examples.map((e) => (
              <div className="panel" key={e.t}>
                <h3>{e.t}</h3>
                <p className="muted">{e.d.charAt(0).toUpperCase() + e.d.slice(1)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Condiciones</span>
            <h2 className="h-2">Condiciones del plan</h2>
          </div>
          <ol className="hogar-conditions">
            {hogar.conditions.map((c) => (
              <li key={c.t}><strong>{c.t}:</strong> {c.d}</li>
            ))}
          </ol>
          <div className="row-wrap" style={{ marginTop: 28 }}>
            <Link href="/personas/" className="link-arrow">Ver todos los servicios de AVENZA PERSONAS <Arrow /></Link>
          </div>
        </div>
      </section>
      <CtaFinal source="persona-hogar" defaultInterest="persona-hogar" />
    </>
  );
}
