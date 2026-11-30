'use client';

import { useEffect, useRef, useState } from 'react';
import { track } from '@/lib/analytics';

/** Índice navegable con sección activa + barra de progreso + evento de lectura (75 %). */
export function ArticleTools({ toc, slug, category }: { toc: { id: string; text: string; level: 2 | 3 }[]; slug: string; category: string }) {
  const [active, setActive] = useState('');
  const bar = useRef<HTMLDivElement>(null);
  const sent = useRef<Set<number>>(new Set());

  useEffect(() => {
    const heads = toc.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: '-80px 0px -65% 0px' },
    );
    heads.forEach((h) => io.observe(h));

    const article = document.getElementById('article-body');
    const onScroll = () => {
      if (!article) return;
      const r = article.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (r.height + window.innerHeight * 0.2)));
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      for (const m of [25, 50, 75, 100]) {
        if (p * 100 >= m && !sent.current.has(m)) {
          sent.current.add(m);
          track('article_read', { article: slug, category, percent: m });
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [toc, slug, category]);

  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <nav className="toc" aria-label="Contenido del artículo">
        <details open>
          <summary>En esta guía</summary>
          <ol>
            {toc.map((t) => (
              <li key={t.id} style={{ paddingLeft: t.level === 3 ? 12 : 0 }}>
                <a href={`#${t.id}`} className={active === t.id ? 'active' : undefined}>
                  {t.text}
                </a>
              </li>
            ))}
          </ol>
        </details>
      </nav>
    </>
  );
}
