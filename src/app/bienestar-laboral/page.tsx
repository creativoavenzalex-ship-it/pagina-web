import Link from 'next/link';
import type { Metadata } from 'next';
import { PageHero, CtaFinal, HeroBg } from '@/components/Sections';
import { Icon, Arrow } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { Faq } from '@/components/Faq';
import {
  bienestarTiers,
  bienestarForWorker,
  bienestarForCompany,
  bienestarTopics,
  bienestarConditions,
  bienestarPlanBonus,
  bienestarFaqs,
} from '@/content/bienestar';
import { cop } from '@/content/plans';
import { pageMeta, serviceSchema } from '@/lib/seo';
import { whatsappLink } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Bienestar laboral: orientación financiera para empleados',
  description:
    'AVENZA BIENESTAR: orientación jurídica y financiera confidencial para sus trabajadores como beneficio no salarial. Desde $19.900 por trabajador + IVA.',
  path: '/bienestar-laboral/',
});

export default function Bienestar() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: 'AVENZA BIENESTAR: orientación jurídica y financiera para trabajadores',
          description: 'Beneficio de bienestar laboral: orientación personal mensual, charla virtual, modelos de peticiones y descuentos, con confidencialidad total.',
          path: '/bienestar-laboral/',
          offers: bienestarTiers.map((t) => ({ name: t.range, price: t.price })),
          offerDescription: 'Valor por trabajador al mes, más IVA',
        })}
      />
      <PageHero
        crumbs={[{ name: 'Inicio', path: '/' }, { name: 'Bienestar laboral', path: '/bienestar-laboral/' }]}
        eyebrow="AVENZA BIENESTAR"
        title="Un beneficio que su equipo sí va a usar."
        lead="Las deudas, los reportes negativos, un arriendo sin pagar o una pensión que no llega se notan en la concentración. AVENZA BIENESTAR les da a sus trabajadores un equipo de confianza para resolver esas dudas, de forma ágil y confidencial."
      >
        <div className="row-wrap">
          <a className="btn btn-wa" href={whatsappLink({ source: 'bienestar-hero', topic: 'AVENZA BIENESTAR para mi empresa' })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="bienestar_hero">
            <Icon name="whatsapp" size={18} /> Cotizar para mi empresa
          </a>
          <Link href="#inversion" className="btn btn-ghost">Ver inversión</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container value-grid">
          <div className="stack" data-reveal>
            <span className="eyebrow">Qué recibe cada trabajador</span>
            <h2 className="h-2">Orientación jurídica y financiera, sin que la empresa sepa quién consulta.</h2>
            <p className="muted">Temas incluidos: {bienestarTopics.join(', ').toLowerCase()}.</p>
          </div>
          <div className="value-cards">
            {bienestarForWorker.map((v, i) => (
              <div className="v-card" key={v.title} data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
                <span className="num">0{i + 1}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Qué recibe la empresa</span>
            <h2 className="h-2">Bienestar de bajo costo, medible y sin carga administrativa.</h2>
          </div>
          <div className="trust-grid">
            {bienestarForCompany.map((c, i) => (
              <div className="trust-card" key={c.title} data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
                <span className="ico-tile"><Icon name={(['users', 'chart', 'doc', 'coins'] as const)[i]} size={22} /></span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-dark" id="inversion" style={{ overflow: 'hidden' }}>
        <HeroBg />
        <div className="container on-dark value-grid">
          <div className="stack">
            <span className="eyebrow">Inversión</span>
            <h2 className="h-2">Desde {cop(19900)} por trabajador al mes.</h2>
            <p className="lead">Mínimo 15 trabajadores. Sin cláusula de permanencia. Una sola factura electrónica mensual.</p>
            <div className="panel dark">
              <h3 style={{ color: '#fff' }}><Icon name="spark" size={18} /> Con un plan empresarial</h3>
              <p>{bienestarPlanBonus}</p>
              <Link href="/soluciones/planes/" className="link-arrow">Ver planes empresariales <Arrow /></Link>
            </div>
          </div>
          <div className="tier-table" role="table" aria-label="Valor por trabajador al mes">
            <div className="tier-row head" role="row">
              <span role="columnheader">Trabajadores inscritos</span>
              <span role="columnheader">Por trabajador al mes</span>
            </div>
            {bienestarTiers.map((t) => (
              <div className="tier-row" role="row" key={t.range}>
                <span role="cell">{t.range}</span>
                <strong role="cell">{cop(t.price)} <small>+ IVA</small></strong>
              </div>
            ))}
            <div className="tier-foot">Valores más IVA (19 %), vigentes hasta el 31 de diciembre de 2027.</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Condiciones del servicio</span>
            <h2 className="h-2">Alcance claro para la empresa y para el trabajador</h2>
          </div>
          <ul className="ticks" style={{ maxWidth: 860 }}>
            {bienestarConditions.map((c) => <li key={c}><Icon name="info" size={16} />{c}</li>)}
          </ul>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Dudas frecuentes</span>
            <h2 className="h-2">Preguntas sobre AVENZA BIENESTAR</h2>
          </div>
          <Faq groups={[{ id: 'bienestar', name: 'AVENZA BIENESTAR', items: bienestarFaqs }]} />
        </div>
      </section>
      <CtaFinal source="bienestar" defaultInterest="bienestar" />
    </>
  );
}
