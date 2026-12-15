import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import { fairUse } from '@/content/plans';

export const metadata: Metadata = pageMeta({
  title: 'Términos y condiciones de uso',
  description: 'Términos y condiciones de uso del sitio web de AVENZA LEX S.A.S. y condiciones generales de los planes de asistencia jurídica.',
  path: '/terminos-y-condiciones/',
});

export default function Page() {
  return (
    <LegalPage title="Términos y condiciones" path="/terminos-y-condiciones/" updated="1 de diciembre de 2026">
      <h2>1. Uso del sitio</h2>
      <p>Este sitio es operado por {site.legalName}. Al usarlo aceptas estos términos. El contenido es informativo y general; no constituye asesoría jurídica personalizada ni crea una relación abogado-cliente.</p>
      <h2>2. Planes de asistencia jurídica</h2>
      <ul>
        <li>El valor de cada plan se define según diagnóstico, consta en la propuesta escrita y se paga por anticipado (trimestral, semestral o anual).</li>
        <li>Los planes no tienen cláusula de permanencia.</li>
        <li>Uso razonable: {fairUse}</li>
        <li>No incluyen asuntos penales, tasas y gastos oficiales, ni acompañamientos presenciales adicionales.</li>
        <li>El tiempo de respuesta se pacta en el contrato según el plan.</li>
      </ul>
      <p>Las condiciones definitivas de cada plan constan en el contrato de suscripción.</p>
      <h2>3. Resultados</h2>
      <p>Las obligaciones de AVENZA LEX son de medio y no de resultado. Ningún servicio garantiza el resultado de un proceso, una negociación o una actuación ante autoridades.</p>
      <h2>4. Propiedad intelectual</h2>
      <p>Los textos, diseños y elementos de marca de este sitio pertenecen a {site.legalName} o se usan con autorización.</p>
      <h2>5. Ley aplicable</h2>
      <p>Estos términos se rigen por las leyes de la República de Colombia.</p>
    </LegalPage>
  );
}
