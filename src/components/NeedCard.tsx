'use client';
import Link from 'next/link';
import { Icon, Arrow } from './Icon';
import type { needs } from '@/content/solutions';

/** Tarjeta interactiva con foco de luz que sigue el cursor. */
export function NeedCard({ n, i }: { n: (typeof needs)[number]; i: number }) {
  return (
    <article
      className="need-card"
      data-reveal
      style={{ ['--d' as string]: `${(i % 4) * 70}ms` }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}
    >
      <div className="need-top">
        <span className="ico-tile"><Icon name={n.icon} size={22} /></span>
        <span className="tag">{n.tag}</span>
      </div>
      <h3>
        <Link href={n.href} className="stretched" data-track="cta_click" data-track-label={`need_${i}`}>
          {n.title}
        </Link>
      </h3>
      <p className="problem">{n.problem}</p>
      <p>{n.text}</p>
      <div className="benefit">
        <Icon name="check" size={16} /> {n.benefit}
        <span style={{ marginLeft: 'auto' }} className="link-arrow" aria-hidden="true"><Arrow /></span>
      </div>
    </article>
  );
}
