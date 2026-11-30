import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { PageHero, CtaFinal, Steps } from '@/components/Sections';
import { Icon, Arrow } from '@/components/Icon';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Nosotros: firma de asesoría legal empresarial en Bogotá',
  description:
    'Conoce AVENZA LEX S.A.S.: firma bogotana de asistencia jurídica empresarial por suscripción. Legal, negocios y finanzas con un modelo de atención organizado.',
  path: '/nosotros/',
});

export default function Nosotros() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Inicio', path: '/' }, { name: 'Nosotros', path: '/nosotros/' }]}
        eyebrow="Nosotros"
        title="Conectamos las decisiones de tu empresa con el respaldo jurídico que necesitan."
        lead="AVENZA LEX S.A.S. es una firma de Bogotá que integra lo legal, los negocios y las finanzas en un modelo de asistencia jurídica por suscripción para empresas."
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
              Nuestro modelo combina un canal directo de atención, tiempos máximos de respuesta, documentos ilimitados y
              servicios especializados como la auditoría de liquidaciones con el Método M65 y el cobro de cartera por honorario
              de éxito.
            </p>
          </div>
          <div className="value-cards">
            {[
              { i: 'shield' as const, t: 'Legal', d: 'Laboral, seguridad social, contratos, procesos disciplinarios, datos personales y asuntos societarios.' },
              { i: 'building' as const, t: 'Negocios', d: 'Contratos con clientes y proveedores, protección de marca y decisiones de la gerencia con soporte.' },
              { i: 'coins' as const, t: 'Finanzas', d: 'Cobro de cartera, orden en la nómina y asuntos tributarios en coordinación con tu contador.' },
              { i: 'lock' as const, t: 'Reserva', d: 'La información de cada empresa se maneja con confidencialidad profesional.' },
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
              <Image src="/img/equipo/fredy-hernandez.jpg" alt="Fredy Hernando Hernández Camacho, representante legal de AVENZA LEX" width={900} height={1200} sizes="(min-width: 768px) 360px, 100vw" />
              <figcaption>
                <strong>{site.legalRep}</strong>
                <span>Representante legal · {site.legalName}</span>
              </figcaption>
            </figure>
            <div className="trust-card span2">
              <span className="ico-tile"><Icon name="link" size={22} /></span>
              <h3>Equipo de abogados y red aliada</h3>
              <p>
                Cada empresa afiliada cuenta con un abogado asignado y el respaldo del equipo de la firma. Las conciliaciones se
                realizan en un centro de conciliación aliado y los asuntos tributarios se coordinan con el contador de la empresa.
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
