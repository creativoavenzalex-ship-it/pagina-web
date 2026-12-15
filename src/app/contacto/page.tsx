import type { Metadata } from 'next';
import { PageHero } from '@/components/Sections';
import { LeadForm } from '@/components/LeadForm';
import { Icon } from '@/components/Icon';
import { pageMeta } from '@/lib/seo';
import { site, whatsappLink } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Contacto: abogados en Bogotá para empresas y personas',
  description: 'Escriba a AVENZA LEX por WhatsApp (312 374 5533), llamada o formulario. Orientación inicial gratuita para empresas y personas. Bogotá, Colombia.',
  path: '/contacto/',
});

export default function Contacto() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Inicio', path: '/' }, { name: 'Contacto', path: '/contacto/' }]}
        eyebrow="Contacto"
        title="Cuéntenos su caso."
        lead="Déjenos su nombre y su WhatsApp, y le escribimos en horas hábiles. Orientación inicial gratuita: diagnóstico legal para empresas y 15 minutos para personas."
      />
      <section className="section">
        <div className="container split">
          <LeadForm source="contacto" />
          <aside className="sticky-side stack">
            <div className="panel dark">
              <h2 style={{ color: '#fff' }}>¿Prefiere escribir ahora?</h2>
              <p>Nuestra línea directa de WhatsApp es el canal más rápido.</p>
              <a className="btn btn-wa btn-block" href={whatsappLink({ source: 'contacto-aside' })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="contacto_aside">
                <Icon name="whatsapp" size={18} /> WhatsApp {site.phoneDisplay}
              </a>
            </div>
            <div className="panel">
              <h2>Datos de contacto</h2>
              <ul className="ticks">
                <li><Icon name="phone" size={16} /><a href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a></li>
                <li><Icon name="mail" size={16} /><a href={`mailto:${site.email}`}>{site.email}</a></li>
                <li><Icon name="pin" size={16} />{site.address.street}, {site.address.city} · {site.address.note}</li>
                <li><Icon name="clock" size={16} />{site.hours}</li>
              </ul>
              <p className="muted" style={{ fontSize: 13 }}>{site.legalName} · NIT {site.nit}</p>
            </div>
            <div className="panel">
              <h2>Opiniones de clientes</h2>
              <p className="muted" style={{ fontSize: 15 }}>Lea las reseñas de AVENZA LEX en Google o deje la suya si ya trabajó con nosotros.</p>
              <ul className="ticks">
                <li>
                  <Icon name="mark" size={16} />
                  <a href={site.google.profileUrl} target="_blank" rel="noopener noreferrer" data-track="cta_click" data-track-label="contacto_google_reviews">
                    Ver y dejar reseñas en Google
                  </a>
                </li>
                <li>
                  <Icon name="instagram" size={16} />
                  <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" data-track="cta_click" data-track-label="contacto_instagram">
                    Instagram @avenzalex
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
