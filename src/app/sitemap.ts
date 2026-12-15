import type { MetadataRoute } from 'next';
import { abs } from '@/lib/seo';
import { articles } from '@/content/articles';
import { categories } from '@/content/categories';
import { solutions } from '@/content/solutions';
import { plans } from '@/content/plans';
import { personaLines } from '@/content/personas';

export default function sitemap(): MetadataRoute.Sitemap {
  // Fecha de la última modificación real del contenido (cambios del 15/12/2026).
  const now = new Date('2026-12-15');
  const s = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' | 'yearly' = 'monthly', lastModified = now) => ({
    url: abs(path),
    lastModified,
    changeFrequency,
    priority,
  });
  return [
    s('/', 1, 'weekly'),
    s('/soluciones/', 0.9),
    s('/soluciones/planes/', 0.95, 'weekly'),
    ...plans.map((p) => s(`/soluciones/planes/${p.id}/`, 0.85)),
    ...solutions.map((x) => s(`/soluciones/${x.slug}/`, 0.85)),
    s('/personas/', 0.95, 'weekly'),
    ...personaLines.map((l) => s(`/personas/${l.slug}/`, 0.85)),
    s('/recursos/', 0.8, 'weekly'),
    ...categories.map((c) => s(`/recursos/categoria/${c.slug}/`, 0.6, 'weekly')),
    ...articles.map((a) => s(`/recursos/${a.slug}/`, 0.7, 'monthly', new Date(a.updatedAt))),
    s('/nosotros/', 0.6),
    s('/contacto/', 0.7),
    s('/preguntas-frecuentes/', 0.6),
    s('/politica-de-privacidad/', 0.2, 'yearly'),
    s('/politica-de-tratamiento-de-datos/', 0.2, 'yearly'),
    s('/terminos-y-condiciones/', 0.2, 'yearly'),
  ];
}
