'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from './Icon';
import { track } from '@/lib/analytics';

export type ResourceItem = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  keywords: string;
};

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/**
 * Buscador y filtros por categoría. Las tarjetas se renderizan en el servidor (indexables);
 * este componente solo las muestra u oculta en el cliente.
 */
export function ResourcesExplorer({
  items,
  categories,
  children,
}: {
  items: ResourceItem[];
  categories: { slug: string; name: string }[];
  children: React.ReactNode;
}) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const gridRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const visible = useMemo(() => {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    return new Set(
      items
        .filter((it) => (cat === 'all' || it.category === cat) && terms.every((t) => norm(`${it.title} ${it.excerpt} ${it.keywords}`).includes(t)))
        .map((it) => it.slug),
    );
  }, [q, cat, items]);

  useEffect(() => {
    gridRef.current?.querySelectorAll<HTMLElement>('[data-slug]').forEach((el) => {
      el.hidden = !visible.has(el.dataset.slug!);
    });
  }, [visible]);

  useEffect(() => {
    if (!q) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => track('search_resources', { search_term: q.slice(0, 60), results: visible.size }), 900);
  }, [q, visible.size]);

  const count = (slug: string) => items.filter((i) => i.category === slug).length;

  return (
    <div>
      <div className="explorer-bar">
        <div className="search">
          <Icon name="search" size={20} />
          <label htmlFor="res-q" className="sr-only">Buscar en recursos</label>
          <input
            id="res-q"
            type="search"
            placeholder="Busca un tema: liquidación, UGPP, marca, contrato…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            autoComplete="off"
          />
        </div>
        <div className="chips" role="group" aria-label="Filtrar por categoría">
          <button className="chip" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>
            Todas <span className="n">{items.length}</span>
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              className="chip"
              aria-pressed={cat === c.slug}
              onClick={() => {
                setCat(c.slug);
                track('filter_resources', { category: c.slug });
              }}
            >
              {c.name} <span className="n">{count(c.slug)}</span>
            </button>
          ))}
        </div>
        <p className="muted" aria-live="polite" style={{ fontSize: 14 }}>
          {visible.size} {visible.size === 1 ? 'guía encontrada' : 'guías encontradas'}
        </p>
      </div>
      <div ref={gridRef} className="res-grid">
        {children}
      </div>
      {visible.size === 0 && (
        <div className="empty">
          No encontramos guías con ese término. Pruebe con otra palabra o <a href="/contacto/" style={{ textDecoration: 'underline' }}>cuéntenos su caso</a>.
        </div>
      )}
    </div>
  );
}
