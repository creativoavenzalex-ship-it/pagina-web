import Link from 'next/link';
import { Logo } from './Logo';
import { Icon } from './Icon';
import { site, whatsappLink } from '@/lib/site';
import { solutions } from '@/content/solutions';
import { categories } from '@/content/categories';
import { personaLines } from '@/content/personas';
import { plans } from '@/content/plans';

export function Footer() {
  const social = Object.entries(site.social).filter(([, v]) => v) as [
    'instagram' | 'linkedin' | 'facebook' | 'tiktok',
    string,
  ][];
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <Logo variant="plate" height={64} />
            <p>
              Abogados en Bogotá para empresas y personas: planes jurídicos por suscripción con atención directa de los socios,
              y servicios para deudas, pensiones y trámites. Atención presencial con cita previa y virtual.
            </p>
            <address className="footer-contact" style={{ fontStyle: 'normal' }}>
              <span>{site.legalName} · NIT {site.nit}</span>
              <span>{site.address.street}, {site.address.city} · con cita previa</span>
              <span>{site.hours}</span>
              <a href={`tel:${site.phoneE164}`}>Cel. {site.phoneDisplay}</a>
              <a href={whatsappLink({ source: 'footer' })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="footer">
                WhatsApp {site.phoneDisplay}
              </a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.google.profileUrl} target="_blank" rel="noopener noreferrer" data-track="cta_click" data-track-label="footer_google_reviews">
                ★ Reseñas en Google
              </a>
            </address>
            {social.length > 0 && (
              <div className="social">
                {social.map(([k, url]) => (
                  <a key={k} href={url} target="_blank" rel="noopener noreferrer" aria-label={k}>
                    <Icon name={k} size={18} />
                  </a>
                ))}
              </div>
            )}
          </div>
          <div>
            <h2>Empresas</h2>
            <ul>
              <li><Link href="/soluciones/planes/">Planes para empresas</Link></li>
              {plans.map((p) => (
                <li key={p.id}><Link href={`/soluciones/planes/${p.id}/`}>Plan {p.name}</Link></li>
              ))}
              {solutions.map((s) => (
                <li key={s.slug}><Link href={`/soluciones/${s.slug}/`}>{s.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Personas</h2>
            <ul>
              <li><Link href="/personas/">AVENZA PERSONAS</Link></li>
              {personaLines.map((l) => (
                <li key={l.slug}><Link href={`/personas/${l.slug}/`}>{l.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Recursos</h2>
            <ul>
              {categories.map((c) => (
                <li key={c.slug}><Link href={`/recursos/categoria/${c.slug}/`}>{c.name}</Link></li>
              ))}
              <li><Link href="/preguntas-frecuentes/">Preguntas frecuentes</Link></li>
            </ul>
          </div>
          <div>
            <h2>AVENZA LEX</h2>
            <ul>
              <li><Link href="/nosotros/">Nosotros</Link></li>
              <li><Link href="/contacto/">Contacto</Link></li>
              <li><Link href="/politica-de-privacidad/">Política de privacidad</Link></li>
              <li><Link href="/politica-de-tratamiento-de-datos/">Tratamiento de datos personales</Link></li>
              <li><Link href="/terminos-y-condiciones/">Términos y condiciones</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.legalName}. Todos los derechos reservados.</span>
          <span>La información de este sitio es general y no constituye asesoría jurídica personalizada.</span>
        </div>
      </div>
    </footer>
  );
}
