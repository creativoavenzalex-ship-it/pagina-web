import Link from 'next/link';
import { Logo } from './Logo';
import { Icon } from './Icon';
import { site, whatsappLink } from '@/lib/site';
import { solutions } from '@/content/solutions';
import { categories } from '@/content/categories';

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
            <Logo />
            <p>
              Asistencia jurídica empresarial por suscripción. Un equipo de abogados que conoce tu empresa, con canal
              directo y tiempos de respuesta definidos.
            </p>
            <address className="footer-contact" style={{ fontStyle: 'normal' }}>
              <span>{site.legalName} · NIT {site.nit}</span>
              <span>{site.address.street}, {site.address.city}</span>
              <a href={`tel:${site.phoneE164}`}>Cel. {site.phoneDisplay}</a>
              <a href={whatsappLink({ source: 'footer' })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="footer">
                WhatsApp {site.phoneDisplay}
              </a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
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
            <h2>Soluciones</h2>
            <ul>
              <li><Link href="/soluciones/planes/">Planes y precios</Link></li>
              <li><Link href="/soluciones/planes/esencial/">Plan Esencial</Link></li>
              <li><Link href="/soluciones/planes/empresarial/">Plan Empresarial</Link></li>
              <li><Link href="/soluciones/planes/corporativo/">Plan Corporativo</Link></li>
              {solutions.map((s) => (
                <li key={s.slug}><Link href={`/soluciones/${s.slug}/`}>{s.name}</Link></li>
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
