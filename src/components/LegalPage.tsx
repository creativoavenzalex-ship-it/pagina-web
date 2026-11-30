import { PageHero } from './Sections';

export function LegalPage({ title, path, updated, children }: { title: string; path: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero crumbs={[{ name: 'Inicio', path: '/' }, { name: title, path }]} eyebrow="Documento legal" title={title} lead={`Última actualización: ${updated}`} />
      <section className="section">
        <div className="container container-narrow prose legal">
          {children}
        </div>
      </section>
    </>
  );
}
