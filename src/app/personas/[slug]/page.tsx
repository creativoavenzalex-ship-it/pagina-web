import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero, CtaFinal } from '@/components/Sections';
import { Icon, Arrow } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { LaunchPrice, ServicesTable } from '@/components/PersonaBits';
import { personaLines, getPersonaLine, startingPoint, membership, launchUntil, hogar } from '@/content/personas';
import { pageMeta, serviceSchema } from '@/lib/seo';
import { whatsappLink } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return personaLines.map((l) => ({ slug: l.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const l = getPersonaLine(slug);
  if (!l) return {};
  return pageMeta({ title: l.seo.title, description: l.seo.description, path: `/personas/${l.slug}/` });
}

const interestBySlug: Record<string, string> = {
  'deudas-y-finanzas-personales': 'persona-deudas',
  'centrales-de-riesgo': 'persona-centrales',
  pensiones: 'persona-pensiones',
  'colombianos-en-el-exterior': 'persona-exterior',
  'reclamaciones-de-consumidor': 'persona-consumidor',
  'arriendos-para-propietarios': 'persona-arriendos',
};

export default async function PersonaLinePage({ params }: Props) {
  const { slug } = await params;
  const l = getPersonaLine(slug);
  if (!l) notFound();
  const others = personaLines.filter((x) => x.slug !== l.slug);
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: l.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <>
      <JsonLd data={serviceSchema({ name: l.name, description: l.seo.description, path: `/personas/${l.slug}/` })} />
      <JsonLd data={faqSchema} />
      <PageHero
        crumbs={[
          { name: 'Inicio', path: '/' },
          { name: 'Personas', path: '/personas/' },
          { name: l.name, path: `/personas/${l.slug}/` },
        ]}
        eyebrow={`AVENZA PERSONAS · ${l.name}`}
        title={l.h1}
        lead={l.intro}
      >
        <div className="row-wrap">
          <a className="btn btn-wa" href={whatsappLink({ source: `persona-${l.slug}-hero`, topic: l.name })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label={`persona_${l.slug}`}>
            <Icon name="whatsapp" size={18} /> Orientación gratuita de 15 min
          </a>
          <Link href="#tarifas" className="btn btn-ghost">Ver tarifas</Link>
        </div>
      </PageHero>

      <section className="section" id="tarifas">
        <div className="container split">
          <div>
            <div className="block">
              <h2>Para quién es</h2>
              <p>{l.forWho}</p>
            </div>
            <div className="block">
              <h2>Servicios y tarifas</h2>
              <p className="muted">Tarifa de lanzamiento hasta el {launchUntil}, IVA incluido. El valor tachado es la tarifa regular.</p>
              <ServicesTable services={l.services} caption={`Servicios de ${l.name}`} />
              {l.note && (
                <p className="muted" style={{ fontSize: 14.5, marginTop: 14 }}>
                  <Icon name="info" size={15} /> {l.note}
                </p>
              )}
            </div>
            <div className="block">
              <h2>Preguntas frecuentes</h2>
              {l.faqs.map((f) => (
                <div key={f.q} style={{ marginBottom: 18 }}>
                  <h3 style={{ fontSize: 18, marginBottom: 6 }}>{f.q}</h3>
                  <p className="muted">{f.a}</p>
                </div>
              ))}
            </div>
            <div className="block">
              <h2>Otros servicios para personas</h2>
              <div className="row-wrap">
                {others.map((o) => (
                  <Link key={o.slug} href={`/personas/${o.slug}/`} className="link-arrow">{o.name} <Arrow /></Link>
                ))}
              </div>
            </div>
          </div>
          <aside className="sticky-side stack">
            <div className="panel dark">
              <span className="eyebrow">Punto de partida</span>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: '#fff', fontWeight: 600, lineHeight: 1.1 }}>
                <LaunchPrice regular={startingPoint.regular} price={startingPoint.price} />
              </p>
              <p style={{ fontSize: 14.5 }}>Consulta y revisión de documentos, IVA incluido. Si contrata en 15 días, el 50 % se abona a sus honorarios.</p>
              <a className="btn btn-wa btn-block" href={whatsappLink({ source: `persona-${l.slug}-aside`, topic: l.name })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label={`persona_aside_${l.slug}`}>
                <Icon name="whatsapp" size={18} /> Escribir por WhatsApp
              </a>
            </div>
            <div className="panel">
              <h3>Membresía: {membership.monthly.price} al mes</h3>
              <p className="muted" style={{ fontSize: 14.5 }}>Una orientación de 30 minutos al mes y 15 % de descuento en todos los servicios.</p>
              <Link href="/personas/#servicios" className="link-arrow">Conocer la membresía <Arrow /></Link>
            </div>
            <div className="panel">
              <h3>AVENZA HOGAR: plan para 6 personas</h3>
              <p className="muted" style={{ fontSize: 14.5 }}>Para usted y su familia, desde {hogar.tiers[0].monthly} al mes, IVA incluido.</p>
              <Link href="/personas/plan-hogar/" className="link-arrow">Conocer el plan familiar <Arrow /></Link>
            </div>
          </aside>
        </div>
      </section>
      <CtaFinal source={`persona-${l.slug}`} defaultInterest={interestBySlug[l.slug] ?? 'no-se'} />
    </>
  );
}
