import type { Metadata } from 'next';
import { PageHero, CtaFinal } from '@/components/Sections';
import { Faq } from '@/components/Faq';
import { faqGroups } from '@/content/faqs';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Preguntas frecuentes sobre asesoría legal por suscripción',
  description: 'Qué es AVENZA LEX, cómo funcionan los planes, cuánto cuestan, qué incluyen, tiempos de respuesta y confidencialidad. Respuestas claras.',
  path: '/preguntas-frecuentes/',
});

/*
 * Nota SEO: desde 2023 Google solo muestra resultados enriquecidos FAQ para sitios gubernamentales y de salud
 * reconocidos. Por eso no se incluye marcado FAQPage: el contenido se indexa igual como HTML semántico.
 */
export default function FaqPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Inicio', path: '/' }, { name: 'Preguntas frecuentes', path: '/preguntas-frecuentes/' }]}
        eyebrow="Preguntas frecuentes"
        title="Preguntas frecuentes sobre AVENZA LEX"
        lead="Cómo funciona la asesoría legal por suscripción, qué incluye cada plan y cómo protegemos tu información."
      />
      <section className="section">
        <div className="container">
          <Faq groups={faqGroups} />
        </div>
      </section>
      <CtaFinal source="faq" />
    </>
  );
}
