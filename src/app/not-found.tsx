import Link from 'next/link';
import { HeroBg } from '@/components/Sections';

export default function NotFound() {
  return (
    <section className="hero" style={{ minHeight: '70vh', display: 'grid', alignItems: 'center' }}>
      <HeroBg />
      <div className="container" style={{ textAlign: 'center' }}>
        <div className="stack" style={{ justifyItems: 'center' }}>
          <span className="eyebrow">Error 404</span>
          <h1 className="h-1">Esta página no existe.</h1>
          <p className="lead">Puede que el enlace haya cambiado. Te ayudamos a encontrar lo que buscas.</p>
          <div className="row-wrap" style={{ justifyContent: 'center' }}>
            <Link href="/" className="btn">Ir al inicio</Link>
            <Link href="/recursos/" className="btn btn-ghost">Ver recursos</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
