import Link from 'next/link';
import type { Metadata } from 'next';
import { PageHero, CtaFinal, Steps } from '@/components/Sections';
import { Icon, Arrow } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { MembershipTable } from '@/components/PersonaBits';
import { Faq } from '@/components/Faq';
import { personaLines, startingPoint, membership, personasSteps, personasConditions, launchUntil, feesNote, freeOrientationCta } from '@/content/personas';
import { faqGroups } from '@/content/faqs';
import { pageMeta, serviceSchema } from '@/lib/seo';
import { whatsappLink } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Abogados para personas en Bogotá: deudas, pensiones y trámites',
  description:
    'AVENZA PERSONAS: deudas, reportes en centrales de riesgo, pensiones, trámites desde el exterior, reclamos y arriendos. Orientación gratuita de 15 minutos.',
  path: '/personas/',
});

export default function Personas() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: 'AVENZA PERSONAS: servicios jurídicos y financieros para personas',
          description: 'Deudas, centrales de riesgo, pensiones, trámites para colombianos en el exterior, reclamos de consumidor y arriendos.',
          path: '/personas/',
        })}
      />
      <PageHero
        crumbs={[{ name: 'Inicio', path: '/' }, { name: 'Personas', path: '/personas/' }]}
        eyebrow="AVENZA PERSONAS"
        title="Su plata, sus trámites y sus derechos."
        lead="Revisamos su caso, le explicamos las alternativas con claridad y hacemos la gestión por usted. Atención presencial en Bogotá y virtual desde cualquier ciudad o país."
      >
        <div className="row-wrap">
          <a className="btn btn-wa" href={whatsappLink({ source: 'personas-hero', topic: 'AVENZA PERSONAS' })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="personas_hero">
            <Icon name="whatsapp" size={18} /> {freeOrientationCta}
          </a>
          <Link href="#servicios" className="btn btn-ghost">Ver servicios</Link>
        </div>
      </PageHero>

      <section className="section" id="servicios">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Seis frentes, un mismo equipo</span>
            <h2 className="h-2">¿En qué le ayudamos?</h2>
            <p className="lead">Empiece con la orientación gratuita de 15 minutos. Los honorarios de su caso se informan por escrito en la consulta.</p>
          </div>
          <div className="persona-grid">
            {personaLines.map((l, i) => (
              <article className="persona-card" key={l.slug} data-reveal style={{ ['--d' as string]: `${(i % 3) * 80}ms` }}>
                <span className="ico-tile"><Icon name={l.icon} size={22} /></span>
                <h3>
                  <Link href={`/personas/${l.slug}/`} className="stretched">{l.name}</Link>
                </h3>
                <p>{l.short}</p>
                <span className="price-tag">{feesNote}</span>
                <span className="link-arrow">Ver servicios <Arrow /></span>
              </article>
            ))}
          </div>

          <div className="offer-row">
            <div className="panel">
              <span className="eyebrow">Punto de partida</span>
              <h3>Consulta y revisión de documentos: {startingPoint.price}</h3>
              <p><strong>IVA incluido.</strong> Es el único valor que publicamos por servicio.</p>
              <p className="muted">{startingPoint.text}</p>
            </div>
            <div className="panel">
              <span className="eyebrow">Membresía personal (1 persona)</span>
              <h3>Alguien de confianza a la mano</h3>
              <ul className="ticks">
                {membership.benefits.map((b) => <li key={b}><Icon name="check" size={16} />{b}</li>)}
              </ul>
              <MembershipTable />
              <p className="muted" style={{ fontSize: 14 }}>IVA incluido. Tarifa de lanzamiento para contratos pagados entre el 15 de diciembre de 2026 y el {launchUntil}.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-dark" id="como-trabajamos">
        <div className="container on-dark">
          <div className="section-head center">
            <span className="eyebrow">Cómo trabajamos</span>
            <h2 className="h-2">Cuatro pasos, en este orden.</h2>
            <p className="lead">Usted sabe cuánto cuesta su caso antes de empezar.</p>
          </div>
          <Steps
            items={personasSteps.map((s, i) => ({ icon: (['chat', 'scan', 'link', 'calendar'] as const)[i], title: s.title, text: s.text }))}
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Condiciones</span>
            <h2 className="h-2">Valores y condiciones</h2>
          </div>
          <ul className="ticks" style={{ maxWidth: 860 }}>
            {personasConditions.map((c) => <li key={c}><Icon name="info" size={16} />{c}</li>)}
          </ul>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Dudas frecuentes</span>
            <h2 className="h-2">Preguntas frecuentes</h2>
          </div>
          <Faq groups={faqGroups.filter((g) => g.id === 'personas')} />
        </div>
      </section>
      <CtaFinal source="personas" defaultInterest="persona" />
    </>
  );
}
