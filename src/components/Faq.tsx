'use client';
import { useState } from 'react';
import { track } from '@/lib/analytics';

type Group = { id: string; name: string; items: { q: string; a: string }[] };

/** Acordeón de preguntas frecuentes por categorías. Funciona sin JS (details/summary). */
export function Faq({ groups }: { groups: Group[] }) {
  const [active, setActive] = useState('all');
  const shown = active === 'all' ? groups : groups.filter((g) => g.id === active);
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  return (
    <div className="faq-layout">
      {groups.length > 1 && (
        <div className="faq-tabs" role="group" aria-label="Categorías de preguntas">
          <button className="chip" aria-pressed={active === 'all'} onClick={() => setActive('all')}>
            Todas <span className="n">{total}</span>
          </button>
          {groups.map((g) => (
            <button key={g.id} className="chip" aria-pressed={active === g.id} onClick={() => setActive(g.id)}>
              {g.name} <span className="n">{g.items.length}</span>
            </button>
          ))}
        </div>
      )}
      <div className="faq-list">
        {shown.flatMap((g) =>
          g.items.map((it) => (
            <details
              key={it.q}
              className="faq-item"
              onToggle={(e) => {
                if ((e.currentTarget as HTMLDetailsElement).open) track('faq_open', { question: it.q.slice(0, 90) });
              }}
            >
              <summary>
                {it.q}
                <span className="plus" aria-hidden="true" />
              </summary>
              <div className="answer">{it.a}</div>
            </details>
          )),
        )}
      </div>
    </div>
  );
}
