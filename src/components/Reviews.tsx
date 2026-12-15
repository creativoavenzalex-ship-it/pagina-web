import { googleRating, reviews } from '@/content/reviews';
import { site } from '@/lib/site';
import { Icon, Arrow } from './Icon';

function Stars() {
  return (
    <span className="stars" aria-label="5 de 5 estrellas">
      {Array.from({ length: 5 }).map((_, i) => (
        <Icon key={i} name="mark" size={16} />
      ))}
    </span>
  );
}

/** Sección de opiniones de clientes, tomadas del Perfil de Empresa en Google. */
export function Reviews() {
  return (
    <section className="section bg-mist" id="opiniones">
      <div className="container">
        <div className="row-wrap reviews-head">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <span className="eyebrow">Opiniones en Google</span>
            <h2 className="h-2">Lo que dicen nuestros clientes</h2>
            <p className="lead">
              <strong>{googleRating.score}</strong> de 5 estrellas en Google, con {googleRating.count} opiniones de clientes.
            </p>
          </div>
          <div className="row-wrap">
            <a className="btn" href={site.google.profileUrl} target="_blank" rel="noopener noreferrer" data-track="cta_click" data-track-label="reviews_ver_google">
              Ver todas en Google <Arrow />
            </a>
            <a className="btn btn-ghost" href={site.google.profileUrl} target="_blank" rel="noopener noreferrer" data-track="cta_click" data-track-label="reviews_dejar">
              Dejar mi opinión
            </a>
          </div>
        </div>
        <ul className="reviews-grid">
          {reviews.map((r, i) => (
            <li key={r.name} className="review-card" data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
              <Stars />
              <blockquote>«{r.text}»</blockquote>
              <p className="review-by">
                <strong>{r.name}</strong>
                <span>Opinión en Google</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
