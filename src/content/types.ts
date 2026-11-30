/**
 * Tipos de contenido editorial de AVENZA LEX.
 * El texto admite **negritas** (se renderiza de forma segura, sin HTML).
 */
export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; id: string; text: string }
  | { type: 'h3'; id: string; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'callout'; tone: 'info' | 'warning' | 'example'; title: string; text: string }
  | { type: 'table'; head: string[]; rows: string[][] };

export type CategorySlug =
  | 'laboral'
  | 'seguridad-social'
  | 'tributario'
  | 'comercial-y-contratos'
  | 'societario'
  | 'propiedad-intelectual'
  | 'proteccion-de-datos'
  | 'gestion-legal-pyme';

export type SolutionSlug =
  | 'planes'
  | 'diagnostico-legal-gratuito'
  | 'auditoria-liquidaciones-metodo-m65'
  | 'cobro-de-cartera'
  | 'descargos-y-procesos-disciplinarios';

export interface Article {
  slug: string;
  category: CategorySlug;
  /** H1 */
  title: string;
  /** <= 60 caracteres */
  seoTitle: string;
  /** <= 155 caracteres */
  metaDescription: string;
  /** Resumen para tarjetas (<= 160 caracteres) */
  excerpt: string;
  keyword: string;
  relatedKeywords: string[];
  readingMinutes: number;
  publishedAt: string; // ISO yyyy-mm-dd
  updatedAt: string;
  /** Respuesta directa a la intención de búsqueda (2-3 frases) */
  intro: string;
  body: Block[];
  faqs: { q: string; a: string }[];
  /** slugs de artículos relacionados */
  related: string[];
  cta: { title: string; text: string; solution: SolutionSlug };
  /** Texto alternativo de la foto de portada (por defecto, el título) */
  imageAlt?: string;
}
