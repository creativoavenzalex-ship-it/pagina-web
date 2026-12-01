import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero, ComparisonTable, CtaFinal, ResourceCard } from '@/components/Sections';
import { JsonLd } from '@/components/JsonLd';
import { Icon, Arrow } from '@/components/Icon';
import { plans, cop, periods, exclusions, hoursPolicy, corporateFactors } from '@/content/plans';
import { getArticle } from '@/content/articles';
import { pageMeta, serviceSchema } from '@/lib/seo';
import { site, whatsappLink } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return plans.map((p) => ({ plan: p.id }));
}

type Props = { params: Promise<{ plan: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { plan } = await params;
  const p = plans.find((x) => x.id === plan);
  if (!p) return {};
  return pageMeta({ title: p.seo.title, description: p.seo.description, path: `/soluciones/planes/${p.id}/` });
}

const relatedByPlan: Record<string, string[]> = {
  esencial: ['abogado-de-planta-por-caso-o-suscripcion', 'contrato-prestacion-de-servicios-vs-laboral', 'proteccion-datos-personales-whatsapp-formularios'],
  empresarial: ['demanda-laboral-despidos-liquidaciones', 'reforma-laboral-nomina-jornada-recargos-horas-extras', 'descargos-proceso-disciplinario-paso-a-paso'],
  corporativo: ['responsabilidad-gerente-administradores', 'ugpp-fiscalizacion-aportes-pymes', 'clausulas-contrato-proveedores'],
};

export default async function PlanPage({ params }: Props) {
  const { plan } = await params;
  const p = plans.find((x) => x.id === plan);
  if (!p) notFound();
  const others = plans.filter((x) => x.id !== p.id);
  const related = relatedByPlan[p.id].map(getArticle).filter(Boolean);
  return (
    <>
      <JsonLd data={serviceSchema({ name: `Plan ${p.name} de asistencia jurídica`, description: p.seo.description, path: `/soluciones/planes/${p.id}/`, offers: [{ name: `Plan ${p.name}`, price: p.fromMonthly }] })} />
      <PageHero
        crumbs={[
          { name: 'Inicio', path: '/' },
          { name: 'Empresas', path: '/soluciones/' },
          { name: 'Planes', path: '/soluciones/planes/' },
          { name: `Plan ${p.name}`, path: `/soluciones/planes/${p.id}/` },
        ]}
        eyebrow={`${p.audience} · ${p.employees}`}
        title={`Plan ${p.name}: ${p.seo.keyword}`}
        lead={p.intro}
      >
        <div className="row-wrap">
          <a className="btn btn-wa" href={whatsappLink({ source: `plan-${p.id}-hero`, plan: p.name })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label={`plan_page_${p.id}`}>
            <Icon name="whatsapp" size={18} /> {p.prices ? `Quiero el plan ${p.name}` : 'Solicitar propuesta'}
          </a>
          <Link href="#formulario" className="btn btn-ghost">Solicitar información</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container split">
          <div>
            <div className="block">
              <h2>A quién está dirigido</h2>
              <ul className="ticks">
                {p.idealFor.map((x) => <li key={x}><Icon name="check" size={16} />{x}</li>)}
              </ul>
            </div>
            <div className="block">
              <h2>Qué incluye</h2>
              <ul className="ticks">
                {p.highlights.map((x) => <li key={x}><Icon name="check" size={16} />{x}</li>)}
              </ul>
            </div>
            <div className="block">
              <h2>Cómo funciona</h2>
              <ol className="how-list" style={{ padding: 0 }}>
                <li><strong>Diagnóstico inicial</strong><span>Revisamos la situación jurídica de su empresa y definimos prioridades.</span></li>
                <li><strong>Canal directo activo</strong><span>Consultas por WhatsApp, llamada y correo con respuesta en máximo {p.responseHours} horas hábiles.</span></li>
                <li><strong>{p.hours}</strong><span>Consultas, documentos y reuniones virtuales se descuentan de esas horas, en fracciones de 15 minutos.</span></li>
                <li><strong>Informe mensual</strong><span>Estado de consultas, documentos y procesos, con el detalle de las horas usadas.</span></li>
              </ol>
            </div>
            <div className="block">
              <h2>Comparación con los otros planes</h2>
              <ComparisonTable highlight={p.id} />
              <div className="row-wrap">
                {others.map((o) => (
                  <Link key={o.id} href={`/soluciones/planes/${o.id}/`} className="link-arrow">Ver plan {o.name} <Arrow /></Link>
                ))}
              </div>
            </div>
            <div className="block">
              <h2>Cómo funcionan las horas</h2>
              <p>{hoursPolicy}</p>
            </div>
            {!p.prices && (
              <div className="block">
                <h2>Cómo se define su propuesta</h2>
                <p>El plan Corporativo parte de $2.500.000 al mes + IVA con 12 horas profesionales. Después del diagnóstico legal inicial le presentamos una propuesta con el valor mensual, las horas incluidas y los frentes de trabajo priorizados, según:</p>
                <ul className="ticks">
                  {corporateFactors.map((x) => <li key={x}><Icon name="check" size={16} />{x}</li>)}
                </ul>
              </div>
            )}
            <div className="block">
              <h2>Lo que no incluye</h2>
              <ul className="ticks">
                {exclusions.map((x) => <li key={x}><Icon name="info" size={16} />{x}</li>)}
              </ul>
            </div>
          </div>
          <aside className="sticky-side stack">
            <div className="panel dark">
              <span className="eyebrow">Plan {p.name}</span>
              {site.showPrices ? (
                <>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 34, color: '#fff', fontWeight: 600, letterSpacing: '-.02em', lineHeight: 1 }}>
                    <small style={{ fontSize: 14, color: 'var(--d-text-3)' }}>Desde </small>{cop(p.fromMonthly)} <small style={{ fontSize: 14, color: 'var(--d-text-3)' }}>/ mes + IVA</small>
                  </p>
                  {p.prices ? (
                    <ul className="ticks" style={{ fontSize: 14.5 }}>
                      {periods.map((per) => (
                        <li key={per.id}><Icon name="check" size={14} />{per.label}: {cop(p.prices![per.id])} + IVA</li>
                      ))}
                    </ul>
                  ) : (
                    <p style={{ fontSize: 14.5 }}>Valor a la medida, según el diagnóstico.</p>
                  )}
                </>
              ) : (
                <p>Solicite la propuesta económica.</p>
              )}
              <span className="sla-chip"><Icon name="clock" size={14} /> {p.hours}</span>
              <span className="sla-chip"><Icon name="clock" size={14} /> Respuesta en máx. {p.responseHours} h hábiles</span>
              <a className="btn btn-wa btn-block" href={whatsappLink({ source: `plan-${p.id}-aside`, plan: p.name })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label={`plan_aside_${p.id}`}>
                <Icon name="whatsapp" size={18} /> Hablar por WhatsApp
              </a>
              <p style={{ fontSize: 13 }}>Sin cláusula de permanencia. Valores antes de IVA. Hora adicional: $200.000 + IVA.</p>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-mist">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Para leer antes de decidir</span>
              <h2 className="h-2">Guías relacionadas</h2>
            </div>
            <div className="res-grid">{related.map((a) => <ResourceCard key={a!.slug} a={a!} />)}</div>
          </div>
        </section>
      )}
      <CtaFinal source={`plan-${p.id}`} defaultInterest={`plan-${p.id}`} />
    </>
  );
}
