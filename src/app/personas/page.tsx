import Link from 'next/link';
import type { Metadata } from 'next';
import { PageHero, CtaFinal, Steps } from '@/components/Sections';
import { Icon, Arrow } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { LaunchPrice, HogarTable } from '@/components/PersonaBits';
import { Faq } from '@/components/Faq';
import { personaLines, startingPoint, membership, personasSteps, personasConditions, launchUntil, hogar } from '@/content/personas';
import { faqGroups } from '@/content/faqs';
import { pageMeta, serviceSchema } from '@/lib/seo';
import { whatsappLink } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Abogados para personas en Bogotá: deudas, pensiones y trámites',
  description:
    'AVENZA PERSONAS: salir de deudas, reportes en centrales de riesgo, pensiones, trámites desde el exterior, reclamos y arriendos. Consulta desde $290.990.',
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
            <Icon name="whatsapp" size={18} /> Orientación gratuita de 15 min
          </a>
          <Link href="#servicios" className="btn btn-ghost">Ver servicios y tarifas</Link>
        </div>
      </PageHero>

      <section className="section" id="servicios">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Seis frentes, un mismo equipo</span>
            <h2 className="h-2">¿En qué le ayudamos?</h2>
            <p className="lead">Tarifas de lanzamiento hasta el {launchUntil}, IVA incluido. El valor tachado es la tarifa regular.</p>
          </div>
          <div className="persona-grid">
            {personaLines.map((l, i) => (
              <article className="persona-card" key={l.slug} data-reveal style={{ ['--d' as string]: `${(i % 3) * 80}ms` }}>
                <span className="ico-tile"><Icon name={l.icon} size={22} /></span>
                <h3>
                  <Link href={`/personas/${l.slug}/`} className="stretched">{l.name}</Link>
                </h3>
                <p>{l.short}</p>
                <span className="price-tag">{l.from}</span>
                <span className="link-arrow">Ver servicios <Arrow /></span>
              </article>
            ))}
          </div>

          <div className="offer-row">
            <div className="panel">
              <span className="eyebrow">Punto de partida</span>
              <h3>Consulta y revisión de documentos</h3>
              <p><LaunchPrice regular={startingPoint.regular} price={`${startingPoint.price} IVA incluido`} /></p>
              <p className="muted">{startingPoint.text}</p>
            </div>
            <div className="panel">
              <span className="eyebrow">Membresía AVENZA PERSONAS</span>
              <h3>Alguien de confianza a la mano</h3>
              <p>
                <LaunchPrice regular={membership.monthly.regular} price={`${membership.monthly.price} al mes`} /> ·{' '}
                <LaunchPrice regular={membership.yearly.regular} price={`${membership.yearly.price} al año`} />
              </p>
              <ul className="ticks">
                {membership.benefits.map((b) => <li key={b}><Icon name="check" size={16} />{b}</li>)}
              </ul>
              <p className="muted" style={{ fontSize: 14 }}>El pago anual equivale a dos meses gratis. IVA incluido.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-mist" id="plan-hogar">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Nuevo · Plan familiar</span>
            <h2 className="h-2">AVENZA HOGAR: un solo plan para 6 personas</h2>
            <p className="lead">{hogar.members} Una mensualidad fija para orientarlos, revisar sus documentos y ayudarlos a hacer valer sus derechos.</p>
          </div>
          <HogarTable />
          <div className="row-wrap" style={{ marginTop: 20 }}>
            <Link href="/personas/plan-hogar/" className="btn">Conocer AVENZA HOGAR <Arrow /></Link>
            <a className="btn btn-ghost" href={whatsappLink({ source: 'personas-hogar', topic: 'AVENZA HOGAR' })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="personas_hogar">
              <Icon name="whatsapp" size={18} /> Preguntar por WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="section bg-dark">
        <div className="container on-dark">
          <div className="section-head center">
            <span className="eyebrow">Cómo trabajamos</span>
            <h2 className="h-2">Le decimos qué necesita, cuánto cuesta y cuánto tarda, antes de empezar.</h2>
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
            <h2 className="h-2">Claro desde el inicio</h2>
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
      <CtaFinal source="personas" defaultInterest="no-se" />
    </>
  );
}
