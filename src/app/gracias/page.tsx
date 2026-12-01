import Link from 'next/link';
import type { Metadata } from 'next';
import { HeroBg } from '@/components/Sections';
import { Icon, Arrow } from '@/components/Icon';
import { pageMeta } from '@/lib/seo';
import { whatsappLink } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Gracias por contactarnos',
  description: 'Recibimos su solicitud. El equipo de AVENZA LEX le contactará en horas hábiles.',
  path: '/gracias/',
  noindex: true,
});

export default function Gracias() {
  return (
    <section className="hero" style={{ minHeight: '80vh', display: 'grid', alignItems: 'center' }}>
      <HeroBg />
      <div className="container" style={{ maxWidth: 760, textAlign: 'center' }}>
        <div className="stack" style={{ justifyItems: 'center' }}>
          <span className="ico-tile" style={{ width: 64, height: 64, background: 'linear-gradient(145deg,#ab1926,#7a0f1a)' }}>
            <Icon name="check" size={30} />
          </span>
          <h1 className="h-1">Recibimos su solicitud.</h1>
          <p className="lead">
            Un integrante del equipo de AVENZA LEX le contactará por WhatsApp o llamada, en horas hábiles, para su orientación
            inicial gratuita. Si es urgente, escríbanos ahora.
          </p>
          <div className="row-wrap" style={{ justifyContent: 'center' }}>
            <a className="btn btn-wa" href={whatsappLink({ source: 'gracias' })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="gracias">
              <Icon name="whatsapp" size={18} /> Escribir por WhatsApp
            </a>
            <Link href="/recursos/" className="btn btn-ghost">Mientras tanto, lea nuestras guías <Arrow /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
