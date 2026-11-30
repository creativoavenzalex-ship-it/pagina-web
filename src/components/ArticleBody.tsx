import type { Block } from '@/content/types';
import { rich } from '@/lib/text';
import { Icon } from './Icon';

const calloutIcon = { info: 'info', warning: 'alert', example: 'bulb' } as const;

export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'p':
            return <p key={i}>{rich(b.text)}</p>;
          case 'h2':
            return <h2 key={i} id={b.id}>{b.text}</h2>;
          case 'h3':
            return <h3 key={i} id={b.id}>{b.text}</h3>;
          case 'ul':
            return <ul key={i}>{b.items.map((it, j) => <li key={j}>{rich(it)}</li>)}</ul>;
          case 'ol':
            return <ol key={i}>{b.items.map((it, j) => <li key={j}>{rich(it)}</li>)}</ol>;
          case 'callout':
            return (
              <aside key={i} className={`callout ${b.tone}`}>
                <span className="ct"><Icon name={calloutIcon[b.tone]} size={18} /> {b.title}</span>
                <p>{rich(b.text)}</p>
              </aside>
            );
          case 'table':
            return (
              <div key={i} className="table-wrap" role="region" aria-label="Tabla" tabIndex={0}>
                <table>
                  <thead>
                    <tr>{b.head.map((h, j) => <th key={j} scope="col">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j}>{r.map((c, k) => (k === 0 ? <th key={k} scope="row" style={{ fontWeight: 500 }}>{rich(c)}</th> : <td key={k}>{rich(c)}</td>))}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </>
  );
}
