import Link from 'next/link';
import { plans, planCta, planValue, planAttention } from '@/content/plans';
import { whatsappLink } from '@/lib/site';
import { Icon, Arrow } from './Icon';

/**
 * Planes por tamaño de empresa (número de trabajadores). Sin horas ni valores publicados:
 * el valor se entrega en la propuesta escrita, después del diagnóstico legal inicial gratuito.
 */
export function PlansSection({ source = 'home' }: { source?: string }) {
  return (
    <div>
      <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
        <span style={{ fontSize: 14, color: 'var(--d-text-3)' }}>
          Pago anticipado trimestral, semestral o anual · sin cláusula de permanencia
        </span>
      </div>

      <div className="plans-grid plans-grid-4">
        {plans.map((plan, i) => (
          <article key={plan.id} className="plan" data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>
            <div className="plan-name">
              <h3>{plan.name}</h3>
              <span>
                {plan.size} · {plan.employees.toLowerCase()}
              </span>
            </div>
            <p className="tagline">{plan.tagline}</p>
            <div className="price">
              <span className="amount amount-text">{planValue}</span>
              <span className="detail">{planAttention}. Diagnóstico legal inicial gratuito.</span>
            </div>
            <ul>
              {plan.highlights.map((h) => (
                <li key={h}>
                  <Icon name="check" size={16} />
                  {h}
                </li>
              ))}
            </ul>
            <div className="plan-actions">
              <a
                className="btn btn-ghost"
                href={whatsappLink({ source: `${source}-plan-${plan.id}`, plan: `${plan.name} (${plan.employees.toLowerCase()})` })}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp_click"
                data-track-label={`plan_${plan.id}`}
              >
                <Icon name="whatsapp" size={18} /> {planCta}
              </a>
              <Link href={`/soluciones/planes/${plan.id}/`} className="link-arrow" style={{ justifyContent: 'center', color: 'var(--d-text-2)' }}>
                Ver detalle del plan <Arrow />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
