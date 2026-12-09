import type { PersonaService } from '@/content/personas';
import { hogar } from '@/content/personas';

/** Precio con tarifa regular tachada (lanzamiento). */
export function LaunchPrice({ regular, price }: { regular?: string; price: string }) {
  return (
    <span className="lp">
      {regular && (
        <s className="lp-old" aria-label={`Tarifa regular ${regular}`}>
          {regular}
        </s>
      )}
      <strong>{price}</strong>
    </span>
  );
}

export function ServicesTable({ services, caption }: { services: PersonaService[]; caption: string }) {
  return (
    <div className="table-wrap" role="region" aria-label={caption} tabIndex={0}>
      <table className="compare svc-table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Servicio</th>
            <th scope="col">Qué incluye</th>
            <th scope="col">Valor (IVA incluido)</th>
          </tr>
        </thead>
        <tbody>
          {services.map((s) => (
            <tr key={s.name}>
              <th scope="row">{s.name}</th>
              <td>{s.includes}</td>
              <td>
                <LaunchPrice regular={s.regular} price={s.price} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Tabla comparativa de AVENZA HOGAR (Hogar vs. Hogar Plus). */
export function HogarTable() {
  return (
    <div className="table-wrap" role="region" aria-label="Lo que incluye cada plan AVENZA HOGAR" tabIndex={0}>
      <table className="compare hogar-table">
        <caption className="sr-only">Cupos compartidos para la familia en los planes Hogar y Hogar Plus</caption>
        <thead>
          <tr>
            <th scope="col">Cupos compartidos para la familia</th>
            <th scope="col">{hogar.tiers[0].name}</th>
            <th scope="col" className="hl">{hogar.tiers[1].name}</th>
          </tr>
        </thead>
        <tbody>
          {hogar.rows.map(([b, a, c]) => (
            <tr key={b}>
              <th scope="row">{b}</th>
              <td>{a}</td>
              <td>{c}</td>
            </tr>
          ))}
          <tr className="hogar-price">
            <th scope="row">Valor mensual (IVA incluido)</th>
            <td><strong>{hogar.tiers[0].monthly}</strong></td>
            <td><strong>{hogar.tiers[1].monthly}</strong></td>
          </tr>
          <tr className="hogar-price">
            <th scope="row">Pago anual: dos meses gratis (IVA incluido)</th>
            <td><strong>{hogar.tiers[0].yearly}</strong></td>
            <td><strong>{hogar.tiers[1].yearly}</strong></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
