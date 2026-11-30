import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero, ResourceCard, CtaFinal } from '@/components/Sections';
import { articlesByCategory } from '@/content/articles';
import { categories, getCategory } from '@/content/categories';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';

export const dynamicParams = false;
export function generateStaticParams() {
  return categories.map((c) => ({ cat: c.slug }));
}
type Props = { params: Promise<{ cat: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCategory((await params).cat);
  if (!c) return {};
  return pageMeta({ title: c.seoTitle, description: c.metaDescription, path: `/recursos/categoria/${c.slug}/` });
}

export default async function CategoryPage({ params }: Props) {
  const c = getCategory((await params).cat);
  if (!c) notFound();
  const list = articlesByCategory(c.slug);
  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Inicio', path: '/' },
          { name: 'Recursos', path: '/recursos/' },
          { name: c.name, path: `/recursos/categoria/${c.slug}/` },
        ]}
        eyebrow="Categoría"
        title={`${c.name}: guías para empresas`}
        lead={c.description}
      />
      <section className="section">
        <div className="container">
          <div className="chips" style={{ marginBottom: 32 }}>
            <Link className="chip" href="/recursos/">Todas</Link>
            {categories.map((x) => (
              <Link key={x.slug} className="chip" aria-pressed={x.slug === c.slug} href={`/recursos/categoria/${x.slug}/`}>{x.name}</Link>
            ))}
          </div>
          <div className="res-grid">{list.map((a) => <ResourceCard key={a.slug} a={a} headingLevel={2} />)}</div>
        </div>
      </section>
      <CtaFinal source={`cat-${c.slug}`} />
    </>
  );
}
