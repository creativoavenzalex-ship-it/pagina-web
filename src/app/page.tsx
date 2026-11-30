import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { Icon, Arrow } from '@/components/Icon';
import { HeroBg, Steps, CtaFinal, ResourceCard } from '@/components/Sections';
import { NeedCard } from '@/components/NeedCard';
import { PlansSection } from '@/components/PlansSection';
import { Faq } from '@/components/Faq';
import { needs, solutions } from '@/content/solutions';
import { exclusions, fairUse } from '@/content/plans';
import { faqGroups } from '@/content/faqs';
import { articles } from '@/content/articles';
import { site, whatsappLink } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'AVENZA LEX | Asesoría legal empresarial por suscripción',
  description:
    'Tu área jurídica por suscripción: consultas y documentos ilimitados, línea directa por WhatsApp y respuesta en 48, 24 o 12 horas hábiles. Diagnóstico gratis.',
  path: '/',
});

/*
 * Titulares evaluados para el hero:
 *  A. «Las decisiones importantes de tu empresa merecen un respaldo a la altura.»  ← elegido
 *  B. «Protege lo que has construido. Decide con respaldo jurídico.»
 *  C. «No esperes a tener un problema para tener abogado.»
 * Se elige A: habla de decisiones (no de miedo), encaja con «Legal · Negocios · Finanzas»
 * y deja a B/C como ganchos secundarios en anuncios y secciones.
 */

function HeroConsole() {
  return (
    <div className="hero-visual" data-reveal>
      <div className="console">
        <div className="console-inner">
          <div className="console-bar">
            <i /> <i /> <i />
            <span style={{ marginLeft: 10 }}>canal-directo · avenza lex</span>
            <span className="live">en línea</span>
          </div>
          <div className="console-body">
            <div className="c-card">
              <div className="c-row">
                <div>
                  <div className="c-label">Consulta · Laboral</div>
                  <div className="c-title">Liquidación de contrato a término fijo</div>
                </div>
                <span className="sla-chip" style={{ fontSize: 12 }}>
                  <Icon name="clock" size={13} /> 24 h hábiles
                </span>
              </div>
              <div className="chat" style={{ marginTop: 14 }}>
                <div className="msg out">
                  Vamos a liquidar a un trabajador el viernes. ¿Nos ayudan a revisar?
                  <small>Gerencia · 9:12</small>
                </div>
                <div className="msg in">
                  Claro. Envíanos la liquidación proyectada; la revisamos con el Método M65 antes del pago.
                  <small>Abogado asignado · 9:40</small>
                </div>
                <div className="msg in">
                  Observación: la base debe incluir las comisiones. Te enviamos el ajuste y la carta.
                  <small>Abogado asignado · 11:05</small>
                </div>
              </div>
            </div>
            <div className="c-card">
              <div className="c-label">Diagnóstico inicial</div>
              <ul className="checklist">
                <li><Icon name="check" size={16} className="ok" /> Contratos laborales <em>al día</em></li>
                <li><Icon name="alert" size={16} className="warn" /> Reglamento interno <em>actualizar</em></li>
                <li><Icon name="alert" size={16} className="warn" /> Política de datos <em>pendiente</em></li>
                <li><Icon name="check" size={16} className="ok" /> Contratos con proveedores <em>revisados</em></li>
              </ul>
              <div className="bar"><i /></div>
            </div>
            <div className="sla" aria-label="Tiempo máximo de respuesta por plan">
              <div className="sla-item"><strong>48<small>h</small></strong><span>Esencial</span></div>
              <div className="sla-item hot"><strong>24<small>h</small></strong><span>Empresarial</span></div>
              <div className="sla-item"><strong>12<small>h</small></strong><span>Corporativo</span></div>
            </div>
          </div>
        </div>
      </div>
      <div className="float-badge b1">
        <span className="ico"><Icon name="doc" size={18} /></span>
        <span><strong>Documentos ilimitados</strong>Contratos, cartas y actas</span>
      </div>
      <div className="float-badge b2">
        <span className="ico"><Icon name="lock" size={18} /></span>
        <span><strong>Reserva profesional</strong>Tu información protegida</span>
      </div>
    </div>
  );
}

export default function Home() {
  const featured = articles.slice(0, 6);
  return (
    <>
      {/* 2 · HERO */}
      <section className="hero">
        <HeroBg />
        <div className="container">
          <div className="hero-inner">
            <div className="hero-copy">
              <span className="pill">
                <b>Nuevo</b> Planes de asistencia jurídica para empresas
              </span>
              <h1 className="h-display">
                Las decisiones importantes de tu empresa merecen <em>un respaldo a la altura.</em>
              </h1>
              <p className="lead" style={{ maxWidth: 580 }}>
                AVENZA LEX es tu área jurídica por suscripción: abogados que conocen tu empresa, consultas y documentos
                ilimitados y una línea directa por WhatsApp con tiempos de respuesta definidos.
              </p>
              <div className="hero-actions" data-reveal style={{ ['--d' as string]: '240ms' }}>
                <Link href="#necesidades" className="btn" data-track="cta_click" data-track-label="hero_primary">
                  Encuentra la solución que necesitas <Arrow />
                </Link>
                <Link href="#como-funciona" className="btn btn-ghost" data-track="cta_click" data-track-label="hero_secondary">
                  Conoce cómo podemos ayudarte
                </Link>
              </div>
              <div className="hero-meta" data-reveal style={{ ['--d' as string]: '320ms' }}>
                <span><Icon name="check" size={16} /> Diagnóstico legal gratuito de 20 min</span>
                <span><Icon name="check" size={16} /> Sin cláusula de permanencia</span>
              </div>
            </div>
            <HeroConsole />
          </div>

          <div className="trust-strip" data-reveal>
            <div><strong>12–48 h</strong><span>Tiempo máximo de respuesta según tu plan (horas hábiles)</span></div>
            <div><strong>Ilimitadas</strong><span>Consultas por WhatsApp, llamada y correo</span></div>
            <div><strong>0</strong><span>Cláusulas de permanencia: pagas por periodos</span></div>
            <div><strong>20 min</strong><span>Diagnóstico legal inicial sin costo</span></div>
          </div>
        </div>
      </section>

      {/* 3 · IDENTIFICACIÓN DE NECESIDADES */}
      <section className="section bg-mist" id="necesidades">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Empieza por tu situación</span>
            <h2 className="h-2">¿Qué necesitas resolver hoy?</h2>
            <p className="lead">
              Elige la situación que más se parece a la tuya. Te mostramos qué la origina, cómo se atiende y qué ganas al
              resolverla a tiempo.
            </p>
          </div>
          <div className="needs-grid">
            {needs.map((n, i) => (
              <NeedCard key={n.title} n={n} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 4 · PROPUESTA DE VALOR */}
      <section className="section" id="por-que">
        <div className="container value-grid">
          <div className="stack" data-reveal>
            <span className="eyebrow">Por qué existe AVENZA LEX</span>
            <h2 className="h-2">
              Un abogado no debería aparecer solo cuando <span className="serif-em accent">el problema ya creció.</span>
            </h2>
            <div className="pas">
              <div className="pas-item">
                <span className="k">El problema</span>
                <p>Hay decisiones que parecen sencillas hasta que descubres sus implicaciones: una liquidación, un contrato, una base de datos.</p>
              </div>
              <div className="pas-item">
                <span className="k">Lo que suele pasar</span>
                <p>Pagas por caso, llegas tarde y nadie conoce tu empresa. Un abogado de planta, en cambio, es un costo fijo que pocas pymes sostienen.</p>
              </div>
              <div className="pas-item">
                <span className="k">Nuestra respuesta</span>
                <p>Una estructura de acompañamiento por suscripción: el respaldo jurídico que necesitas, organizado, con alcance claro y tarifa fija.</p>
              </div>
            </div>
            <div className="row-wrap" style={{ marginTop: 8 }}>
              <Link href="/soluciones/planes/" className="btn btn-navy" data-track="cta_click" data-track-label="value_planes">
                Conoce tus alternativas <Arrow />
              </Link>
            </div>
          </div>
          <div className="value-cards">
            {[
              { t: 'Respaldo para decisiones importantes', d: 'Antes de despedir, firmar, contratar o responder a una autoridad, consultas con quien conoce tu empresa.' },
              { t: 'Todo en un mismo lugar', d: 'Laboral, contratos, cartera, datos personales y temas societarios sin buscar cada servicio por separado.' },
              { t: 'Atención organizada', d: 'Canal directo, tiempos máximos de respuesta e informe mensual de gestión y procesos.' },
              { t: 'Alcance claro desde el inicio', d: 'Sabes qué incluye tu plan, qué no y cuánto cuesta lo adicional. Sin letra pequeña.' },
            ].map((v, i) => (
              <div className="v-card" key={v.t} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>
                <span className="num">0{i + 1}</span>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 · SOLUCIONES: PLANES */}
      <section className="section bg-dark" id="planes" style={{ overflow: 'hidden' }}>
        <HeroBg />
        <div className="container on-dark">
          <div className="section-head">
            <span className="eyebrow">Planes de asistencia jurídica</span>
            <h2 className="h-2">Tu área jurídica, al tamaño de tu empresa.</h2>
            <p className="lead">
              Tres planes con consultas, documentos y reuniones virtuales ilimitadas. Cambia la velocidad de respuesta, el
              acompañamiento presencial y los servicios especializados.
            </p>
          </div>
          <PlansSection source="home" />
          <div className="plans-note">
            <span>No incluido en ningún plan: {exclusions.join(' ').toLowerCase()}</span>
            <span>Uso razonable: {fairUse}</span>
            <Link href="/soluciones/planes/#comparar" className="link-arrow" style={{ color: '#fff', marginTop: 6 }}>
              Comparar todos los beneficios <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* 5b · SOLUCIONES ESPECIALIZADAS */}
      <section className="section" id="servicios">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Servicios especializados</span>
            <h2 className="h-2">Soluciones concretas para situaciones concretas.</h2>
            <p className="lead">Incluidas o con tarifa preferencial en los planes, y disponibles para empresas que aún no están afiliadas.</p>
          </div>
          <div className="sol-list">
            {solutions.map((s, i) => (
              <article className="sol-card" key={s.slug} data-reveal style={{ ['--d' as string]: `${(i % 2) * 90}ms` }}>
                <svg className="corner" viewBox="0 0 180 180" aria-hidden="true">
                  <circle cx="120" cy="60" r="80" fill="none" stroke="#e3e7f6" />
                  <circle cx="120" cy="60" r="55" fill="none" stroke="#e3e7f6" />
                  <path d="M40 150C80 100 120 80 180 74" stroke="#c8102e" strokeWidth="2" fill="none" opacity=".5" />
                </svg>
                <span className="ico-tile"><Icon name={s.icon} size={22} /></span>
                <span className={`provider ${s.provider}`}>{s.provider === 'propio' ? 'Servicio de AVENZA LEX' : 'Red aliada'}</span>
                <h3>
                  <Link href={`/soluciones/${s.slug}/`} className="stretched">
                    {s.name}
                  </Link>
                </h3>
                <p>{s.short}</p>
                <dl>
                  <div>
                    <dt>Para quién</dt>
                    <dd>{s.forWho[0]}</dd>
                  </div>
                  <div>
                    <dt>Qué ganas</dt>
                    <dd>{s.benefits[0].title}: {s.benefits[0].text}</dd>
                  </div>
                </dl>
                <span className="link-arrow">
                  Conocer más <Arrow />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6 · CÓMO FUNCIONA */}
      <section className="section bg-dark" id="como-funciona">
        <div className="container on-dark">
          <div className="section-head center">
            <span className="eyebrow">Cómo funciona</span>
            <h2 className="h-2">De la duda al siguiente paso, en cuatro etapas.</h2>
            <p className="lead">Sin trámites innecesarios. Sabes qué pasa en cada momento y quién te atiende.</p>
          </div>
          <Steps />
          <div className="center" style={{ marginTop: 56 }}>
            <a className="btn btn-wa" href={whatsappLink({ source: 'home-como-funciona' })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="como_funciona">
              <Icon name="whatsapp" size={18} /> Empezar por WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* 7 · CONFIANZA */}
      <section className="section bg-mist" id="confianza">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Confianza</span>
            <h2 className="h-2">¿Por qué confiar en AVENZA LEX?</h2>
            <p className="lead">Porque te mostramos, por escrito, cómo trabajamos: tiempos, alcance, exclusiones y quién responde por la firma.</p>
          </div>
          <div className="trust-grid">
            <div className="trust-card span2" data-reveal>
              <span className="ico-tile"><Icon name="clock" size={22} /></span>
              <h3>Tiempos de respuesta comprometidos</h3>
              <p>
                Cada plan define un tiempo máximo de respuesta en horas hábiles: 48 (Esencial), 24 (Empresarial) y 12
                (Corporativo). Sabes cuándo vas a tener una respuesta antes de preguntar.
              </p>
            </div>
            <div className="trust-card" data-reveal style={{ ['--d' as string]: '90ms' }}>
              <span className="ico-tile"><Icon name="lock" size={22} /></span>
              <h3>Confidencialidad</h3>
              <p>La información de tu empresa se maneja con reserva profesional y conforme a la Ley 1581 de 2012.</p>
            </div>
            <div className="trust-card" data-reveal>
              <span className="ico-tile"><Icon name="doc" size={22} /></span>
              <h3>Alcance transparente</h3>
              <p>Publicamos qué incluye cada plan, qué no incluye y el uso razonable de los servicios ilimitados.</p>
            </div>
            <div className="trust-card" data-reveal style={{ ['--d' as string]: '90ms' }}>
              <span className="ico-tile"><Icon name="chart" size={22} /></span>
              <h3>Informe mensual de gestión</h3>
              <p>Cada mes recibes el estado de tus consultas, documentos y procesos. En el plan Corporativo, con reunión de cierre.</p>
            </div>
            <div className="trust-card" data-reveal style={{ ['--d' as string]: '180ms' }}>
              <span className="ico-tile"><Icon name="link" size={22} /></span>
              <h3>Red aliada identificada</h3>
              <p>Te decimos qué presta AVENZA LEX directamente y qué un aliado, como el centro de conciliación con tarifa preferencial.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7b · QUIÉN RESPONDE */}
      <section className="section">
        <div className="container founder">
          <Image
            src="/img/equipo/fredy-hernandez.jpg"
            alt="Fredy Hernando Hernández Camacho, representante legal de AVENZA LEX"
            width={900}
            height={1200}
            sizes="(min-width: 900px) 420px, 100vw"
            className="founder-photo"
          />
          <div className="stack">
            <span className="eyebrow">Quién responde por la firma</span>
            <h2 className="h-2">Detrás de cada respuesta hay una persona que da la cara.</h2>
            <p className="lead">
              AVENZA LEX nació para que las empresas tengan a quién llamar antes de tomar una decisión importante, no después.
              Cada plan tiene un abogado asignado y la firma responde por el trabajo de su equipo.
            </p>
            <p className="founder-sign">
              <strong>{site.legalRep}</strong>
              <span>Representante legal, {site.legalName}</span>
            </p>
            <div className="row-wrap">
              <Link href="/nosotros/" className="btn btn-ghost">Conoce la firma</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8 · CENTRO DE CONOCIMIENTO */}
      <section className="section" id="recursos">
        <div className="container">
          <div className="row-wrap" style={{ justifyContent: 'space-between', alignItems: 'end', marginBottom: 48 }}>
            <div className="section-head" style={{ marginBottom: 0 }}>
              <span className="eyebrow">Centro de conocimiento</span>
              <h2 className="h-2">Guías claras para decidir mejor.</h2>
              <p className="lead">Temas laborales, comerciales, tributarios y de cumplimiento, explicados sin tecnicismos.</p>
            </div>
            <Link href="/recursos/" className="btn btn-ghost" data-track="cta_click" data-track-label="home_recursos">
              Ver todas las guías <Arrow />
            </Link>
          </div>
          <div className="res-grid">
            {featured.map((a) => (
              <ResourceCard key={a.slug} a={a} />
            ))}
          </div>
        </div>
      </section>

      {/* 9 · FAQ */}
      <section className="section bg-mist" id="preguntas">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Preguntas frecuentes</span>
            <h2 className="h-2">Lo que suelen preguntarnos antes de empezar.</h2>
          </div>
          <Faq groups={faqGroups} />
        </div>
      </section>

      {/* 10 · CONVERSIÓN FINAL */}
      <CtaFinal source="home-cta" />
    </>
  );
}
