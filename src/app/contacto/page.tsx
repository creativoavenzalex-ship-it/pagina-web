import type { Metadata } from 'next';
import { PageHero } from '@/components/Sections';
import { LeadForm } from '@/components/LeadForm';
import { Icon } from '@/components/Icon';
import { pageMeta } from '@/lib/seo';
import { site, whatsappLink } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Contacto: abogados en Bogotá para empresas y personas',
  description: 'Escriba a AVENZA LEX por WhatsApp (310 408 6374), llamada o formulario. Orientación inicial gratuita para empresas y personas. Bogotá, Colombia.',
  path: '/contacto/',
});

export default function Contacto() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Inicio', path: '/' }, { name: 'Contacto', path: '/contacto/' }]}
        eyebrow="Contacto"
        title="Cuéntenos su caso."
        lead="Le decimos qué necesita, cuánto cuesta y cuánto tarda, antes de empezar. Orientación inicial gratuita: 20 minutos para empresas y 15 minutos para personas."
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
                <li><Icon name="pin" size={16} />{site.address.street}, {site.address.city}</li>
                <li><Icon name="clock" size={16} />{site.hours}</li>
              </ul>
              <p className="muted" style={{ fontSize: 13 }}>{site.legalName} · NIT {site.nit}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
