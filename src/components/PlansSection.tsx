'use client';

import Link from 'next/link';
import { useState } from 'react';
import { plans, periods, cop, type Period } from '@/content/plans';
import { site, whatsappLink } from '@/lib/site';
import { track } from '@/lib/analytics';
import { Icon, Arrow } from './Icon';

export function PlansSection({ source = 'home' }: { source?: string }) {
  const [period, setPeriod] = useState<Period>('anual');
  const months = periods.find((p) => p.id === period)!.months;

  return (
    <div>
      <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
        <div className="period-toggle" role="group" aria-label="Periodo de pago">
          {periods.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={period === p.id}
              onClick={() => {
                setPeriod(p.id);
                track('plan_period_change', { period: p.id });
              }}
            >
              {p.label}
              {p.id === 'anual' && <span className="save">mejor valor</span>}
            </button>
          ))}
        </div>
        <span style={{ fontSize: 14, color: 'var(--d-text-3)' }}>Valores antes de IVA · prepagados · sin permanencia</span>
      </div>

      <div className="plans-grid">
        {plans.map((plan, i) => {
          const total = plan.prices ? plan.prices[period] : null;
          const monthly = total ? Math.round(total / months / 1000) * 1000 : plan.fromMonthly;
          return (
            <article key={plan.id} className={`plan${plan.featured ? ' featured' : ''}`} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>
              {plan.featured && <span className="ribbon">Más elegido por pymes</span>}
              <div className="plan-name">
                <h3>{plan.name}</h3>
                <span>{plan.employees}</span>
              </div>
              <p className="tagline">{plan.tagline}</p>
              {site.showPrices && (
                <div className="price">
                  <span className="amount" aria-live="polite">
                    {total ? null : <small style={{ marginRight: 6 }}>Desde</small>}
                    {cop(monthly)} <small>/ mes + IVA</small>
                  </span>
                  <span className="detail">
                    {total ? <>Pago {period}: {cop(total)} + IVA</> : 'Valor a la medida, según el diagnóstico'}
                  </span>
                </div>
              )}
              <span className="sla-chip">
                <Icon name="clock" size={15} /> {plan.hours.replace(' profesionales', '')} · respuesta en {plan.responseHours} h hábiles
              </span>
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
                  className={`btn ${plan.featured ? '' : 'btn-ghost'}`}
                  href={whatsappLink({ source: `${source}-plan-${plan.id}-${period}`, plan: `${plan.name} (${period})` })}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="whatsapp_click"
                  data-track-label={`plan_${plan.id}`}
                >
                  <Icon name="whatsapp" size={18} /> {plan.prices ? `Quiero el plan ${plan.name}` : 'Solicitar propuesta'}
                </a>
                <Link href={`/soluciones/planes/${plan.id}/`} className="link-arrow" style={{ justifyContent: 'center', color: 'var(--d-text-2)' }}>
                  Ver detalle del plan <Arrow />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {site.launchOffer.enabled && (
        <div className="launch-banner">
          <Icon name="spark" size={20} />
          <span>{site.launchOffer.text}</span>
        </div>
      )}
    </div>
  );
}
