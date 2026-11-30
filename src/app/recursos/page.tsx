import Link from 'next/link';
import type { Metadata } from 'next';
import { PageHero, ResourceCard, CtaFinal } from '@/components/Sections';
import { ResourcesExplorer } from '@/components/ResourcesExplorer';
import { Arrow } from '@/components/Icon';
import { articles, articlesByCategory } from '@/content/articles';
import { categories } from '@/content/categories';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Recursos legales para empresas: guías prácticas',
  description:
    'Centro de conocimiento de AVENZA LEX: guías sobre despidos, liquidaciones, reforma laboral, UGPP, IVA, contratos, cobro de cartera, marcas y datos personales.',
  path: '/recursos/',
});

export default function Recursos() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Inicio', path: '/' }, { name: 'Recursos', path: '/recursos/' }]}
        eyebrow="Centro de conocimiento"
        title="Guías legales para gerentes y equipos de pymes"
        lead="Información clara sobre las decisiones laborales, comerciales, tributarias y de cumplimiento que enfrenta una empresa. Contenido general: para tu caso concreto, consulta con un abogado."
      />
      <section className="section">
        <div className="container">
          <ResourcesExplorer
            items={articles.map((a) => ({ slug: a.slug, category: a.category, title: a.title, excerpt: a.excerpt, keywords: [a.keyword, ...a.relatedKeywords].join(' ') }))}
            categories={categories.filter((c) => articlesByCategory(c.slug).length).map((c) => ({ slug: c.slug, name: c.name }))}
          >
            {articles.map((a) => (
              <div key={a.slug} data-slug={a.slug} style={{ display: 'contents' }}>
                <ResourceCard a={a} headingLevel={2} />
              </div>
            ))}
          </ResourcesExplorer>
        </div>
      </section>
      <section className="section bg-mist">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Explora por categoría</span>
            <h2 className="h-2">Temas</h2>
          </div>
          <div className="sol-list" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            {categories.map((c) => (
              <article className="sol-card" key={c.slug}>
                <h3 style={{ fontSize: 20 }}><Link className="stretched" href={`/recursos/categoria/${c.slug}/`}>{c.name}</Link></h3>
                <p style={{ fontSize: 15 }}>{c.description}</p>
                <span className="link-arrow">{articlesByCategory(c.slug).length} guías <Arrow /></span>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaFinal source="recursos" />
    </>
  );
}
