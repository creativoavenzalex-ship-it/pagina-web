import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/LegalPage';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Política de privacidad y cookies',
  description: 'Cómo AVENZA LEX S.A.S. protege la privacidad de los visitantes de su sitio web y usa cookies técnicas, analíticas y de medición publicitaria.',
  path: '/politica-de-privacidad/',
});

export default function Page() {
  return (
    <LegalPage title="Política de privacidad y cookies" path="/politica-de-privacidad/" updated="3 de diciembre de 2026">
      <h2>Aviso de privacidad</h2>
      <p>
        {site.legalName} es responsable del tratamiento de los datos personales que recoge en este sitio. Los datos se usan para
        atender su solicitud y, solo si usted lo autoriza, para enviarle información comercial. Puede ejercer sus derechos de
        conocer, actualizar, rectificar y suprimir sus datos escribiendo a {site.email}. Consulte la{' '}
        <Link href="/politica-de-tratamiento-de-datos/">Política de Tratamiento de Datos</Link>.
      </p>
      <h2>Formularios</h2>
      <p>
        El formulario solicita solo los datos necesarios para contactarle. No almacenamos la información en el servidor del sitio:
        se transmite de forma cifrada (HTTPS) al canal interno de atención de AVENZA LEX. Le pedimos no incluir datos sensibles.
      </p>
      <h2>WhatsApp</h2>
      <p>Si nos escribe por WhatsApp, el mensaje inicial se prellena con el servicio que le interesa, para atenderle mejor. WhatsApp se rige por sus propias políticas.</p>
      <h2>Cookies</h2>
      <ul>
        <li><strong>Necesarias:</strong> guardan su preferencia de cookies y la atribución de la visita durante la sesión.</li>
        <li><strong>Analíticas (opcionales):</strong> Google Analytics, a través de Google Tag Manager, para saber qué páginas y contenidos son útiles. Solo se activan si usted las acepta.</li>
        <li><strong>Medición publicitaria (opcionales):</strong> Google Ads, para saber si una visita o una solicitud de contacto llegó desde uno de nuestros anuncios. Solo se activan si usted las acepta. No las usamos para remarketing ni para mostrarle publicidad personalizada.</li>
      </ul>
      <p>
        Usamos el modo de consentimiento de Google: mientras usted no acepte, Google Analytics y Google Ads no guardan ni leen
        cookies en su navegador y solo reciben señales técnicas sin identificadores (por ejemplo, que se cargó una página o que se
        envió un formulario), que Google usa de forma agregada para estimar resultados.
      </p>
      <p>Puede cambiar su decisión borrando las cookies y el almacenamiento del sitio en su navegador; el aviso volverá a aparecer.</p>
    </LegalPage>
  );
}
