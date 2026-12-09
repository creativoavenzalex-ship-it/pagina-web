import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { Icon, Arrow } from '@/components/Icon';
import { HeroBg, Steps, CtaFinal, ResourceCard } from '@/components/Sections';
import { PlansSection } from '@/components/PlansSection';
import { LaunchPrice } from '@/components/PersonaBits';
import { Faq } from '@/components/Faq';
import { solutions } from '@/content/solutions';
import { exclusions, hoursPolicy, cop } from '@/content/plans';
import { personaLines, startingPoint, membership, launchUntil, hogar } from '@/content/personas';
import { bienestarTiers, bienestarPlanBonus } from '@/content/bienestar';
import { faqGroups } from '@/content/faqs';
import { articles } from '@/content/articles';
import { site, whatsappLink } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'AVENZA LEX | Abogados para empresas y personas en Bogotá',
  description:
    'Asesoría jurídica por suscripción para empresas desde $666.000 + IVA y soluciones para personas: deudas, pensiones y trámites. Orientación inicial gratis.',
  path: '/',
});

/*
 * Titular: «Asesoría jurídica y empresarial para empresas y personas en Bogotá D.C.» (ajuste del cliente, dic. 2026).
 * Presenta las dos audiencias desde el H1; el title SEO conserva «Abogados ... en Bogotá».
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
              <div className="c-label">Informe mensual · horas del plan</div>
              <ul className="checklist">
                <li><Icon name="check" size={16} className="ok" /> Consultas por WhatsApp <em>1 h 15 min</em></li>
                <li><Icon name="check" size={16} className="ok" /> Contrato con proveedor <em>1 h 30 min</em></li>
                <li><Icon name="check" size={16} className="ok" /> Reunión virtual <em>45 min</em></li>
                <li><Icon name="alert" size={16} className="warn" /> Disponible este mes <em>2 h 30 min</em></li>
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
        <span><strong>Cotización escrita</strong>Antes de empezar</span>
      </div>
      <div className="float-badge b2">
        <span className="ico"><Icon name="lock" size={18} /></span>
        <span><strong>Reserva profesional</strong>Ley 1581 de 2012</span>
      </div>
    </div>
  );
}

const lineCards = [
  {
    href: '/soluciones/',
    k: 'Para empresas',
    t: 'Su área jurídica por suscripción',
    d: 'Laboral, contratos, cartera y procesos disciplinarios, con horas de trabajo profesional al mes y tiempos de respuesta definidos.',
    from: 'Desde $666.000 al mes + IVA',
    note: 'Planes Esencial, Empresarial y Corporativo',
    icon: 'building' as const,
  },
  {
    href: '/personas/',
    k: 'Para personas',
    t: 'AVENZA PERSONAS',
    d: 'Deudas, centrales de riesgo, pensiones, trámites desde el exterior, reclamos de consumidor y arriendos.',
    from: `Consulta desde ${startingPoint.price}`,
    note: 'IVA incluido · tarifa de lanzamiento',
    icon: 'users' as const,
  },
  {
    href: '/bienestar-laboral/',
    k: 'Para sus trabajadores',
    t: 'AVENZA BIENESTAR',
    d: 'Orientación jurídica y financiera confidencial como beneficio laboral para su equipo.',
    from: 'Desde $19.900 por trabajador al mes + IVA',
    note: 'Mínimo 15 trabajadores',
    icon: 'heart' as const,
  },
];

export default function Home() {
  const featured = articles.slice(0, 3);
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <HeroBg />
        <div className="container">
          <div className="hero-inner">
            <div className="hero-copy">
              <span className="pill">
                <b>Bogotá</b> Atención presencial y virtual
              </span>
              <h1 className="h-display">
                Asesoría jurídica y empresarial para empresas y personas <em>en Bogotá D.C.</em>
              </h1>
              <p className="lead" style={{ maxWidth: 580 }}>
                Asesoría jurídica permanente para su empresa y soluciones claras para sus deudas, su pensión y sus trámites. Le
                decimos qué necesita, cuánto cuesta y cuánto tarda, antes de empezar.
              </p>
              <div className="hero-actions" data-reveal style={{ ['--d' as string]: '240ms' }}>
                <Link href="#empresas" className="btn" data-track="cta_click" data-track-label="hero_empresa">
                  Soy empresa <Arrow />
                </Link>
                <Link href="#personas" className="btn btn-ghost" data-track="cta_click" data-track-label="hero_persona">
                  Soy persona <Arrow />
                </Link>
              </div>
              <div className="hero-meta" data-reveal style={{ ['--d' as string]: '320ms' }}>
                <span><Icon name="check" size={16} /> Orientación inicial gratuita</span>
                <span><Icon name="check" size={16} /> Sin cláusula de permanencia</span>
                <span><Icon name="check" size={16} /> Factura electrónica</span>
              </div>
            </div>
            <HeroConsole />
          </div>

          <div className="trust-strip" data-reveal>
            <div><strong>12–48 h</strong><span>Tiempo máximo de respuesta a empresas, según el plan (horas hábiles)</span></div>
            <div><strong>4 · 6 · 12+</strong><span>Horas profesionales al mes en los planes empresariales</span></div>
            <div><strong>0</strong><span>Cláusulas de permanencia: se paga por periodos</span></div>
            <div><strong>Gratis</strong><span>Orientación inicial: 20 min a empresas, 15 min a personas</span></div>
          </div>
        </div>
      </section>

      {/* TRES LÍNEAS */}
      <section className="section bg-mist" id="lineas">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Tres líneas de servicio</span>
            <h2 className="h-2">¿Qué necesita resolver?</h2>
            <p className="lead">Elija la suya. Cada línea tiene alcance, tarifas y condiciones publicadas.</p>
          </div>
          <div className="lines-grid">
            {lineCards.map((c, i) => (
              <article className="line-card" key={c.t} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>
                <span className="ico-tile"><Icon name={c.icon} size={22} /></span>
                <span className="kicker">{c.k}</span>
                <h3>
                  <Link href={c.href} className="stretched">{c.t}</Link>
                </h3>
                <p>{c.d}</p>
                <span className="from">
                  {c.from}
                  <small>{c.note}</small>
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EMPRESAS · PLANES */}
      <section className="section bg-dark" id="empresas" style={{ overflow: 'hidden' }}>
        <HeroBg />
        <div className="container on-dark">
          <div className="section-head">
            <span className="eyebrow">Planes empresariales</span>
            <h2 className="h-2">Un plan al tamaño de su empresa.</h2>
            <p className="lead">
              Cada plan incluye horas de trabajo profesional al mes para consultas, documentos y reuniones. Pago anticipado,
              sin permanencia. Valores antes de IVA.
            </p>
          </div>
          <PlansSection source="home" />
          <div className="plans-note">
            <span>{hoursPolicy}</span>
            <span>
              No incluido: {exclusions.join(' ').toLowerCase()} Si un asunto llega a un juez, se atiende con contrato y honorarios
              propios, con el descuento de su plan (20, 30 o 40 %).
            </span>
            <Link href="/soluciones/planes/#comparar" className="link-arrow" style={{ color: '#fff', marginTop: 6 }}>
              Ver comparación completa <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* EMPRESAS · SERVICIOS */}
      <section className="section" id="servicios">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Servicios para empresas</span>
            <h2 className="h-2">Soluciones concretas para situaciones concretas.</h2>
            <p className="lead">Incluidas o con condiciones preferenciales en los planes, y disponibles para empresas sin plan.</p>
          </div>
          <div className="sol-list">
            {solutions.map((s, i) => (
              <article className="sol-card" key={s.slug} data-reveal style={{ ['--d' as string]: `${(i % 2) * 90}ms` }}>
                <svg className="corner" viewBox="0 0 180 180" aria-hidden="true">
                  <circle cx="120" cy="60" r="80" fill="none" stroke="#e3e7f6" />
                  <circle cx="120" cy="60" r="55" fill="none" stroke="#e3e7f6" />
                  <path d="M40 150C80 100 120 80 180 74" stroke="#ab1926" strokeWidth="2" fill="none" opacity=".5" />
                </svg>
                <span className="ico-tile"><Icon name={s.icon} size={22} /></span>
                <span className={`provider ${s.provider}`}>{s.provider === 'propio' ? 'Servicio de AVENZA LEX' : 'Red aliada'}</span>
                <h3>
                  <Link href={`/soluciones/${s.slug}/`} className="stretched">
                    {s.name}
                  </Link>
                </h3>
                <p>{s.short}</p>
                <span className="link-arrow">
                  Conocer más <Arrow />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PERSONAS */}
      <section className="section bg-mist" id="personas">
        <div className="container">
          <div className="row-wrap" style={{ justifyContent: 'space-between', alignItems: 'end', marginBottom: 40 }}>
            <div className="section-head" style={{ marginBottom: 0 }}>
              <span className="eyebrow">AVENZA PERSONAS</span>
              <h2 className="h-2">Su plata, sus trámites y sus derechos.</h2>
              <p className="lead">
                Revisamos su caso, le explicamos las alternativas y hacemos la gestión por usted, en Bogotá o desde cualquier
                país. Tarifas de lanzamiento hasta el {launchUntil}, IVA incluido.
              </p>
            </div>
            <Link href="/personas/" className="btn btn-ghost" data-track="cta_click" data-track-label="home_personas">
              Ver servicios y tarifas <Arrow />
            </Link>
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
              </article>
            ))}
          </div>
          <div className="offer-row">
            <div className="panel">
              <h3>Punto de partida: consulta y revisión de documentos</h3>
              <p><LaunchPrice regular={startingPoint.regular} price={`${startingPoint.price} IVA incluido`} /></p>
              <p className="muted">Le entregamos por escrito sus alternativas y la cotización. Si contrata dentro de los 15 días siguientes, abonamos el 50 % de la consulta a sus honorarios.</p>
            </div>
            <div className="panel">
              <h3>Membresía: {membership.monthly.price} al mes o {membership.yearly.price} al año</h3>
              <p className="muted">Una orientación de 30 minutos al mes, 15 % de descuento en todos los servicios y una revisión anual de su historial en centrales de riesgo.</p>
            </div>
          </div>
          <div className="panel hogar-home" style={{ marginTop: 16 }}>
            <span className="eyebrow">Nuevo · Plan familiar</span>
            <h3>AVENZA HOGAR: un solo plan para 6 personas, desde {hogar.tiers[0].monthly} al mes</h3>
            <p className="muted">
              Usted y hasta cinco miembros de su familia comparten orientaciones, revisión de documentos, cálculo de liquidaciones
              laborales, derechos de petición y revisión en centrales de riesgo. Hogar {hogar.tiers[0].monthly} o Hogar Plus{' '}
              {hogar.tiers[1].monthly} al mes, IVA incluido.
            </p>
            <Link href="/personas/plan-hogar/" className="link-arrow">Conocer AVENZA HOGAR <Arrow /></Link>
          </div>
          <p className="muted" style={{ fontSize: 14, marginTop: 18, maxWidth: 820 }}>
            No garantizamos descuentos, eliminaciones de reportes, puntajes crediticios ni aprobaciones: la decisión final es de la
            entidad. Solo pedimos eliminar un reporte cuando existe una causal legal.
          </p>
        </div>
      </section>

      {/* BIENESTAR */}
      <section className="section bg-dark" id="bienestar" style={{ overflow: 'hidden' }}>
        <HeroBg />
        <div className="container on-dark value-grid">
          <div className="stack" data-reveal>
            <span className="eyebrow">AVENZA BIENESTAR</span>
            <h2 className="h-2">Un beneficio que su equipo sí va a usar.</h2>
            <p className="lead">
              Las deudas y los trámites pendientes se notan en la concentración. Cada trabajador inscrito recibe una orientación
              personal de 20 minutos al mes, una charla virtual mensual, modelos de peticiones y 15 % de descuento en AVENZA
              PERSONAS.
            </p>
            <p>
              La empresa recibe un informe trimestral sin datos personales, una sola factura y la cláusula modelo para pactarlo
              como beneficio no salarial (art. 128 CST). Nadie en la empresa sabe quién consulta ni sobre qué.
            </p>
            <div className="row-wrap">
              <Link href="/bienestar-laboral/" className="btn" data-track="cta_click" data-track-label="home_bienestar">
                Conocer AVENZA BIENESTAR <Arrow />
              </Link>
            </div>
          </div>
          <div className="tier-table" role="table" aria-label="Valor de AVENZA BIENESTAR por trabajador al mes" data-reveal>
            <div className="tier-row head" role="row">
              <span role="columnheader">Trabajadores</span>
              <span role="columnheader">Por trabajador al mes</span>
            </div>
            {bienestarTiers.map((t) => (
              <div className="tier-row" role="row" key={t.range}>
                <span role="cell">{t.range}</span>
                <strong role="cell">{cop(t.price)} <small>+ IVA</small></strong>
              </div>
            ))}
            <div className="tier-foot">Mínimo 15 trabajadores. Sin permanencia. {bienestarPlanBonus}</div>
          </div>
        </div>
      </section>

      {/* QUIÉN RESPONDE */}
      <section className="section" id="confianza">
        <div className="container founder">
          <Image
            src="/img/equipo/fredy-hernandez.jpg"
            alt="Fredy Hernando Hernández Camacho, socio y representante legal de AVENZA LEX"
            width={900}
            height={1200}
            sizes="(min-width: 900px) 420px, 100vw"
            className="founder-photo"
          />
          <div className="stack">
            <span className="eyebrow">Quién responde</span>
            <h2 className="h-2">Una firma dirigida por sus socios, que atienden personalmente cada cuenta.</h2>
            <p className="lead">
              {site.legalName} es una firma de Bogotá. Somos facilitadores: analizamos cada situación, proponemos alternativas y
              acompañamos su ejecución, con respuesta rápida y una línea directa por WhatsApp.
            </p>
            <ul className="ticks">
              <li><Icon name="clock" size={16} /> Tiempos máximos de respuesta por plan: 48, 24 o 12 horas hábiles.</li>
              <li><Icon name="chart" size={16} /> Informe mensual de gestión con el detalle de las horas usadas.</li>
              <li><Icon name="doc" size={16} /> Alcance, exclusiones y tarifas publicados. Cotización escrita antes de empezar.</li>
              <li><Icon name="lock" size={16} /> Reserva profesional y tratamiento de datos conforme a la Ley 1581 de 2012.</li>
            </ul>
            <p className="founder-sign">
              <strong>{site.legalRep}</strong>
              <span>Socio y representante legal · Profesional en Derecho y en Relaciones Internacionales</span>
            </p>
            <div className="row-wrap">
              <Link href="/nosotros/" className="btn btn-ghost">Conozca la firma</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CÓMO TRABAJAMOS */}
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

      {/* CENTRO DE CONOCIMIENTO */}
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

      {/* FAQ */}
      <section className="section bg-mist" id="preguntas">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Preguntas frecuentes</span>
            <h2 className="h-2">Lo que suelen preguntarnos antes de empezar.</h2>
          </div>
          <Faq groups={faqGroups} />
        </div>
      </section>

      <CtaFinal source="home-cta" defaultInterest="no-se" />
    </>
  );
}
