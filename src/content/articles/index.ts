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

/** Autor de todas las guías (confirmado por el cliente el 15/12/2026). */
export const author = {
  name: 'Fredy Hernández',
  fullName: 'Fredy Hernando Hernández Camacho',
  role: 'Socio y representante legal de AVENZA LEX',
};
/** Se conserva por compatibilidad: la revisión la firma el mismo autor. */
export const reviewer = { name: author.name, pending: false };
