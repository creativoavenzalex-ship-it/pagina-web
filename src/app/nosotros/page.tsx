import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { PageHero, CtaFinal, Steps } from '@/components/Sections';
import { Icon, Arrow } from '@/components/Icon';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Nosotros: firma de abogados en Bogotá',
  description:
    'AVENZA LEX S.A.S.: abogados en Bogotá dirigidos por sus socios. Prevenimos, negociamos y litigamos por su empresa y por usted.',
  path: '/nosotros/',
});

export default function Nosotros() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Inicio', path: '/' }, { name: 'Nosotros', path: '/nosotros/' }]}
        eyebrow="Nosotros"
        title="Somos abogados en Bogotá: prevenimos, negociamos y litigamos por su empresa y por usted."
        lead="AVENZA LEX S.A.S. es una firma de Bogotá, dirigida por sus socios, que integra lo legal, los negocios y las finanzas para empresas y personas."
      />
      <section className="section">
        <div className="container value-grid">
          <div className="stack" data-reveal>
            <span className="eyebrow">Por qué existimos</span>
            <h2 className="h-2">Prevenir cuesta menos que corregir.</h2>
            <p className="lead">
              Muchas empresas buscan un abogado cuando el problema ya llegó: una demanda, un requerimiento, un cliente que no
              paga. Creamos AVENZA LEX para que el respaldo jurídico esté presente antes, en las decisiones de todos los días.
            </p>
            <p className="muted">
              Para las empresas, planes por suscripción según su número de trabajadores, con atención directa de los socios.
              Para las personas, AVENZA PERSONAS: deudas, pensiones, trámites y reclamos, con orientación inicial gratuita y
              honorarios informados por escrito antes de empezar. Y cuando un asunto llega a un juez, lo representamos.
            </p>
          </div>
          <div className="value-cards">
            {[
              { i: 'shield' as const, t: 'Legal', d: 'Laboral, seguridad social, contratos, procesos disciplinarios, datos personales y asuntos societarios.' },
              { i: 'building' as const, t: 'Negocios', d: 'Contratos con clientes y proveedores, protección de marca y decisiones de la gerencia con soporte.' },
              { i: 'coins' as const, t: 'Finanzas', d: 'Cobro de cartera, orden en la nómina y asuntos tributarios en coordinación con su contador.' },
              { i: 'lock' as const, t: 'Reserva', d: 'La información de cada cliente se maneja con reserva profesional y conforme a la Ley 1581 de 2012.' },
            ].map((v, k) => (
              <div className="v-card" key={v.t} data-reveal style={{ ['--d' as string]: `${k * 90}ms` }}>
                <span className="ico-tile"><Icon name={v.i} size={20} /></span>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Equipo</span>
            <h2 className="h-2">Quién responde por AVENZA LEX</h2>
          </div>
          <div className="trust-grid">
            <figure className="person">
              <Image src="/img/equipo/fredy-hernandez.jpg" alt="Fredy Hernando Hernández Camacho, socio y representante legal de AVENZA LEX" width={900} height={1200} sizes="(min-width: 768px) 360px, 100vw" />
              <figcaption>
                <strong>{site.legalRep}</strong>
                <span>Socio y representante legal · Profesional en Derecho y en Relaciones Internacionales</span>
              </figcaption>
            </figure>
            <div className="trust-card span2">
              <span className="ico-tile"><Icon name="link" size={22} /></span>
              <h3>Socios que atienden cada cuenta</h3>
              <p>
                La firma está dirigida por sus dos socios, que atienden personalmente cada cuenta. Representamos a nuestros clientes
                ante jueces y autoridades, y los asuntos tributarios se coordinan con el contador de la empresa.
              </p>
              <p>
                <a className="link-arrow" href={site.google.profileUrl} target="_blank" rel="noopener noreferrer" data-track="cta_click" data-track-label="nosotros_google_reviews">
                  Ver reseñas de clientes en Google <Arrow />
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-dark">
        <div className="container on-dark">
          <div className="section-head center">
            <span className="eyebrow">Modelo de atención</span>
            <h2 className="h-2">Así trabajamos</h2>
          </div>
          <Steps />
          <div className="center" style={{ marginTop: 48 }}>
            <Link href="/soluciones/planes/" className="btn">Ver planes <Arrow /></Link>
          </div>
        </div>
      </section>
      <CtaFinal source="nosotros" />
    </>
  );
}
