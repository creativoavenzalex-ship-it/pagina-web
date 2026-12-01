import type { PersonaService } from '@/content/personas';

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
