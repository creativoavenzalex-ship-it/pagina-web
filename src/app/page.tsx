import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { Icon, Arrow } from '@/components/Icon';
import { HeroBg, Steps, CtaFinal } from '@/components/Sections';
import { PlansSection } from '@/components/PlansSection';
import { Reviews } from '@/components/Reviews';
import { exclusions, valuePolicy } from '@/content/plans';
import { personaLines, startingPoint, freeOrientationCta } from '@/content/personas';
import { site, whatsappLink } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'AVENZA LEX | Abogados para empresas y personas en Bogotá',
  description:
    'Su área jurídica por suscripción, con atención directa de los socios: planes por número de trabajadores y valor según diagnóstico. También atendemos personas.',
  path: '/',
});

/*
 * Portada de 6 bloques (brief del 12/12/2026): portada con foco en empresas, planes, socios, cómo trabajamos,
 * bloque corto de personas y contacto. Las guías y las preguntas frecuentes viven en sus propias páginas.
 */

function HeroConsole() {
  return (
    <div className="hero-visual" data-reveal aria-label="Ejemplo ilustrativo del canal directo con los socios">
      <div className="console">
        <div className="console-inner">
          <div className="console-bar">
            <i /> <i /> <i />
            <span style={{ marginLeft: 10 }}>canal-directo · avenza lex</span>
            <span className="live">ejemplo</span>
          </div>
          <div className="console-body">
            <div className="c-card">
              <div className="c-row">
                <div>
                  <div className="c-label">Consulta · Laboral</div>
                  <div className="c-title">Liquidación de contrato a término fijo</div>
                </div>
              </div>
              <div className="chat" style={{ marginTop: 14 }}>
                <div className="msg out">
                  Vamos a liquidar a un trabajador el viernes. ¿Nos ayudan a revisar?
                  <small>Gerencia · 9:12</small>
                </div>
                <div className="msg in">
                  Claro. Envíenos la liquidación proyectada; la revisamos con el Método M65 antes del pago.
                  <small>AVENZA LEX · 9:40</small>
                </div>
                <div className="msg in">
                  Observación: la base debe incluir las comisiones. Le enviamos el ajuste y la carta.
                  <small>AVENZA LEX · 11:05</small>
                </div>
              </div>
            </div>
            <div className="c-card">
              <div className="c-label">Informe mensual de gestión</div>
              <ul className="checklist">
                <li><Icon name="check" size={16} className="ok" /> Consultas por WhatsApp <em>Atendidas</em></li>
                <li><Icon name="check" size={16} className="ok" /> Contrato con proveedor <em>Revisado</em></li>
                <li><Icon name="check" size={16} className="ok" /> Liquidación (Método M65) <em>Auditada</em></li>
              </ul>
            </div>
            <p className="console-note">Ejemplo ilustrativo. No corresponde a un cliente real.</p>
          </div>
        </div>
      </div>
      <div className="float-badge b1">
        <span className="ico"><Icon name="doc" size={18} /></span>
        <span><strong>Cotización escrita</strong>Antes de empezar</span>
      </div>
      <div className="float-badge b2">
        <span className="ico"><Icon name="lock" size={18} /></span>
        <span><strong>Reserva profesional</strong>Ley 1581 de 2012</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* 1 · PORTADA */}
      <section className="hero">
        <HeroBg />
        <div className="container">
          <div className="hero-inner">
            <div className="hero-copy">
              <span className="pill">
                <b>Bogotá</b> Abogados para empresas
              </span>
              <h1 className="h-display">
                Su área jurídica por suscripción, <em>con los socios al frente.</em>
              </h1>
              <p className="lead" style={{ maxWidth: 580 }}>
                Somos abogados en Bogotá: prevenimos, negociamos y litigamos por su empresa. Un plan según su número de
                trabajadores, atención directa de los socios y un valor que se define después de un diagnóstico legal gratuito.
              </p>
              <div className="hero-actions" data-reveal style={{ ['--d' as string]: '240ms' }}>
                <a className="btn" href={whatsappLink({ source: 'home-hero', topic: 'diagnóstico legal gratuito para mi empresa' })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="hero_diagnostico">
                  <Icon name="whatsapp" size={18} /> Solicitar diagnóstico gratuito
                </a>
                <Link href="#empresas" className="btn btn-ghost" data-track="cta_click" data-track-label="hero_planes">
                  Ver planes <Arrow />
                </Link>
              </div>
              <div className="hero-meta" data-reveal style={{ ['--d' as string]: '320ms' }}>
                <span><Icon name="check" size={16} /> Diagnóstico legal inicial gratuito</span>
                <span><Icon name="check" size={16} /> Sin cláusula de permanencia</span>
                <span>
                  <Icon name="users" size={16} /> ¿Es persona?{' '}
                  <Link href="#personas" style={{ textDecoration: 'underline' }}>Vea AVENZA PERSONAS</Link>
                </span>
              </div>
            </div>
            <HeroConsole />
          </div>
        </div>
      </section>

      {/* 2 · PLANES */}
      <section className="section bg-dark" id="empresas" style={{ overflow: 'hidden' }}>
        <HeroBg />
        <div className="container on-dark">
          <div className="section-head">
            <span className="eyebrow">Planes para empresas</span>
            <h2 className="h-2">Un plan al tamaño de su empresa.</h2>
            <p className="lead">
              Elija su plan por número de trabajadores. Todos tienen atención directa con los socios y su valor se define según
              diagnóstico.
            </p>
          </div>
          <PlansSection source="home" />
          <div className="plans-note">
            <span>{valuePolicy}</span>
            <span>
              No incluido: {exclusions.join(' ').toLowerCase()} Si un asunto llega a un juez, lo representamos: el proceso judicial
              se contrata aparte y las empresas con plan tienen descuento.
            </span>
            <Link href="/soluciones/planes/#comparar" className="link-arrow" style={{ color: '#fff', marginTop: 6 }}>
              Ver comparación completa <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* 3 · LOS SOCIOS */}
      <section className="section" id="confianza">
        <div className="container founder">
          <Image
            src="/img/equipo/fredy-hernandez.jpg"
            alt="Fredy Hernando Hernández Camacho, socio y representante legal de AVENZA LEX"
            width={900}
            height={1200}
            sizes="(min-width: 900px) 420px, 90vw"
            className="founder-photo"
          />
          <div className="stack">
            <span className="eyebrow">Quién responde</span>
            <h2 className="h-2">Una firma dirigida por sus socios, que atienden personalmente cada cuenta.</h2>
            <p className="lead">
              {site.legalName} es una firma de abogados de Bogotá. Prevenimos, negociamos y litigamos por su empresa y por usted,
              con una línea directa por WhatsApp con los socios.
            </p>
            <ul className="ticks">
              <li><Icon name="users" size={16} /> Atención directa de los socios en todos los planes.</li>
              <li><Icon name="shield" size={16} /> Representación ante jueces y autoridades cuando su asunto lo requiere.</li>
              <li><Icon name="doc" size={16} /> Alcance y exclusiones publicados. Propuesta o cotización escrita antes de empezar.</li>
              <li><Icon name="lock" size={16} /> Reserva profesional y tratamiento de datos conforme a la Ley 1581 de 2012.</li>
            </ul>
            <p className="founder-sign">
              <strong>{site.legalRep}</strong>
              <span>Socio y representante legal · Profesional en Derecho y en Relaciones Internacionales</span>
            </p>
            <div className="row-wrap">
              <Link href="/nosotros/" className="btn btn-ghost">Conozca la firma</Link>
              <a className="btn btn-ghost" href={site.google.profileUrl} target="_blank" rel="noopener noreferrer" data-track="cta_click" data-track-label="home_google_reviews">
                <Icon name="mark" size={18} /> Ver reseñas en Google
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3b · OPINIONES DE CLIENTES (Google) */}
      <Reviews />

      {/* 4 · CÓMO TRABAJAMOS */}
      <section className="section bg-dark" id="como-funciona">
        <div className="container on-dark">
          <div className="section-head center">
            <span className="eyebrow">Cómo trabajamos</span>
            <h2 className="h-2">De la duda al siguiente paso, en cuatro etapas.</h2>
            <p className="lead">Sin trámites innecesarios. Usted sabe qué pasa en cada momento y quién le atiende.</p>
          </div>
          <Steps />
          <div className="center" style={{ marginTop: 56 }}>
            <a className="btn btn-wa" href={whatsappLink({ source: 'home-como-funciona' })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="como_funciona">
              <Icon name="whatsapp" size={18} /> Escribir por WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* 5 · PERSONAS (bloque corto) */}
      <section className="section bg-mist" id="personas">
        <div className="container">
          <div className="row-wrap" style={{ justifyContent: 'space-between', alignItems: 'end' }}>
            <div className="section-head" style={{ marginBottom: 0 }}>
              <span className="eyebrow">AVENZA PERSONAS</span>
              <h2 className="h-2">¿Es persona? También le ayudamos.</h2>
              <p className="lead">
                {personaLines.map((l) => l.name).join(', ')}. Empiece con una orientación gratuita de 15 minutos; si su caso la
                requiere, la consulta y revisión de documentos cuesta {startingPoint.price}, IVA incluido, y en ella recibe por
                escrito la cotización de sus honorarios.
              </p>
            </div>
            <div className="row-wrap">
              <a className="btn btn-wa" href={whatsappLink({ source: 'home-personas', topic: 'AVENZA PERSONAS' })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="home_personas_wa">
                <Icon name="whatsapp" size={18} /> {freeOrientationCta}
              </a>
              <Link href="/personas/" className="btn btn-ghost" data-track="cta_click" data-track-label="home_personas">
                Ver servicios para personas <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6 · CONTACTO */}
      <CtaFinal source="home-cta" defaultInterest="no-se" />
    </>
  );
}
