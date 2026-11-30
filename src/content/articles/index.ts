import type { Article } from '../types';
import { articlesPart1 } from './part1';
import { articlesPart2 } from './part2';
import { articlesPart3 } from './part3';

/**
 * Orden = prioridad del mapa de contenido (puntaje de tracción).
 * PENDIENTE: todos los artículos requieren revisión y aprobación de un abogado de AVENZA LEX antes de publicarse.
 */
export const articles: Article[] = [...articlesPart1, ...articlesPart2, ...articlesPart3];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const articlesByCategory = (cat: string) => articles.filter((a) => a.category === cat);

/** Responsable de revisión editorial. PENDIENTE: confirmar nombre y tarjeta profesional del abogado revisor. */
export const reviewer = {
  name: 'Equipo jurídico AVENZA LEX',
  pending: true,
};
