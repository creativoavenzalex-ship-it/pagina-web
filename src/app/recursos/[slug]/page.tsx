import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero, ResourceCard, CtaFinal } from '@/components/Sections';
import { ArticleBody } from '@/components/ArticleBody';
import { ArticleTools } from '@/components/ArticleTools';
import { Faq } from '@/components/Faq';
import { JsonLd } from '@/components/JsonLd';
import { Icon, Arrow } from '@/components/Icon';
import { articles, getArticle, author } from '@/content/articles';
import { getCategory } from '@/content/categories';
import { getSolution } from '@/content/solutions';
import { abs, orgId, pageMeta } from '@/lib/seo';
import { formatDate, rich } from '@/lib/text';
import { whatsappLink } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return pageMeta({
    title: a.seoTitle,
    description: a.metaDescription,
    path: `/recursos/${a.slug}/`,
    type: 'article',
    publishedTime: a.publishedAt,
    modifiedTime: a.updatedAt,
  });
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const cat = getCategory(a.category)!;
  const toc = a.body.filter((b) => b.type === 'h2' || b.type === 'h3').map((b) => ({ id: (b as { id: string }).id, text: (b as { text: string }).text, level: b.type === 'h2' ? 2 : 3 })) as { id: string; text: string; level: 2 | 3 }[];
  const related = a.related.map(getArticle).filter(Boolean);
  const sol = a.cta.solution === 'planes' ? { href: '/soluciones/planes/', name: 'Planes de asistencia jurídica' } : (() => { const s = getSolution(a.cta.solution)!; return { href: `/soluciones/${s.slug}/`, name: s.name }; })();
  const idx = articles.findIndex((x) => x.slug === a.slug);
  const prev = articles[idx - 1];
  const next = articles[idx + 1];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.metaDescription,
    datePublished: a.publishedAt,
    dateModified: a.updatedAt,
    inLanguage: 'es-CO',
    mainEntityOfPage: abs(`/recursos/${a.slug}/`),
    image: abs(`/og/?title=${encodeURIComponent(a.title)}`),
    articleSection: cat.name,
    keywords: [a.keyword, ...a.relatedKeywords].join(', '),
    author: { '@type': 'Person', name: author.fullName, jobTitle: author.role, worksFor: { '@id': orgId } },
    publisher: { '@id': orgId },
  };

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        crumbs={[
          { name: 'Inicio', path: '/' },
          { name: 'Recursos', path: '/recursos/' },
          { name: cat.name, path: `/recursos/categoria/${cat.slug}/` },
          { name: a.title, path: `/recursos/${a.slug}/` },
        ]}
        eyebrow={cat.name}
        title={a.title}
      >
        <div className="article-meta">
          <span>Publicado: <strong><time dateTime={a.publishedAt}>{formatDate(a.publishedAt)}</time></strong></span>
          <span>Actualizado: <strong><time dateTime={a.updatedAt}>{formatDate(a.updatedAt)}</time></strong></span>
          <span>{a.readingMinutes} min de lectura</span>
          <span>Por: <strong>{author.name}</strong>, socio de AVENZA LEX</span>
        </div>
      </PageHero>

      <section className="section" style={{ paddingTop: 56 }}>
        <div className="container article-layout">
          <ArticleTools toc={toc} slug={a.slug} category={a.category} />
          <article id="article-body" className="prose">
            <figure className="cover">
              <Image src={`/img/blog/${a.slug}.jpg`} alt={a.imageAlt ?? a.title} width={1200} height={675} priority sizes="(min-width: 1100px) 720px, 100vw" />
            </figure>
            <p className="answer-box">{rich(a.intro)}</p>
            <ArticleBody blocks={a.body} />

            <aside className="panel dark" style={{ marginTop: '2.4em' }}>
              <span className="eyebrow">Siguiente paso</span>
              <h2 style={{ color: '#fff', margin: 0, fontSize: 24 }}>{a.cta.title}</h2>
              <p>{a.cta.text}</p>
              <div className="row-wrap">
                <Link href={sol.href} className="btn" data-track="cta_click" data-track-label={`article_${a.slug}`}>{sol.name} <Arrow /></Link>
                <a className="btn btn-wa" href={whatsappLink({ source: `art-${a.slug}`, topic: a.title })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label={`article_${a.slug}`}>
                  <Icon name="whatsapp" size={18} /> WhatsApp
                </a>
              </div>
            </aside>

            <h2 id="preguntas-frecuentes">Preguntas frecuentes</h2>
            <Faq groups={[{ id: 'a', name: 'Preguntas', items: a.faqs }]} />

            <p className="disclaimer">
              Este contenido es informativo y general; no constituye asesoría jurídica personalizada ni crea una relación
              abogado-cliente. La normativa puede cambiar: verifique la vigencia y consulte su caso con un profesional.
            </p>
            <nav className="row-wrap" aria-label="Artículos anterior y siguiente" style={{ justifyContent: 'space-between' }}>
              {prev ? <Link className="link-arrow" href={`/recursos/${prev.slug}/`}>← {prev.title}</Link> : <span />}
              {next ? <Link className="link-arrow" href={`/recursos/${next.slug}/`}>{next.title} <Arrow /></Link> : null}
            </nav>
          </article>
          <div />
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-mist">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Sigue leyendo</span>
              <h2 className="h-2">Guías relacionadas</h2>
            </div>
            <div className="res-grid">{related.map((r) => <ResourceCard key={r!.slug} a={r!} />)}</div>
          </div>
        </section>
      )}
      <CtaFinal source={`art-${a.slug}`} />
    </>
  );
}
