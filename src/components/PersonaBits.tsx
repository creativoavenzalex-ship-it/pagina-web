import type { PersonaService } from '@/content/personas';
import { feesNote, freeOrientationCta, membership } from '@/content/personas';
import { whatsappLink } from '@/lib/site';
import { Icon } from './Icon';

/**
 * Servicios de AVENZA PERSONAS sin honorarios publicados: cada servicio dice
 * «Honorarios: se informan en la consulta» y lleva a la orientación gratuita por WhatsApp.
 */
export function ServicesTable({ services, caption, source }: { services: PersonaService[]; caption: string; source: string }) {
  return (
    <div className="table-wrap" role="region" aria-label={caption} tabIndex={0}>
      <table className="compare svc-table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Servicio</th>
            <th scope="col">Qué incluye</th>
            <th scope="col">Honorarios</th>
          </tr>
        </thead>
        <tbody>
          {services.map((s) => (
            <tr key={s.name}>
              <th scope="row">{s.name}</th>
              <td>{s.includes}</td>
              <td>
                <span className="svc-fee">
                  <strong>{feesNote}</strong>
                  <a
                    className="link-arrow"
                    href={whatsappLink({ source: `${source}-svc`, topic: s.name })}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="whatsapp_click"
                    data-track-label={`${source}_svc`}
                  >
                    <Icon name="whatsapp" size={15} /> {freeOrientationCta}
                  </a>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Tabla de la membresía personal: lanzamiento, regular y ahorro (sin precios tachados ni «antes»). */
export function MembershipTable() {
  const rows = [
    { k: 'Mensual', v: membership.monthly },
    { k: 'Anual (2 meses gratis)', v: membership.yearly },
  ];
  return (
    <div className="table-wrap" role="region" aria-label="Valores de la membresía personal" tabIndex={0}>
      <table className="compare">
        <caption className="sr-only">Membresía personal de AVENZA PERSONAS (1 persona), IVA incluido</caption>
        <thead>
          <tr>
            <th scope="col">Pago</th>
            <th scope="col">Lanzamiento</th>
            <th scope="col">Regular desde el 1 de mayo de 2027</th>
            <th scope="col">Ahorra</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.k}>
              <th scope="row">{r.k}</th>
              <td><strong>{r.v.launch}</strong></td>
              <td>{r.v.regular}</td>
              <td>{r.v.save}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
