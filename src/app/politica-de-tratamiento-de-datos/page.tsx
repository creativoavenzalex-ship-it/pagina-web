import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Política de tratamiento de datos personales',
  description: 'Política de tratamiento de datos personales de AVENZA LEX S.A.S. conforme a la Ley 1581 de 2012 y el Decreto 1074 de 2015.',
  path: '/politica-de-tratamiento-de-datos/',
});

export default function Page() {
  return (
    <LegalPage title="Política de tratamiento de datos personales" path="/politica-de-tratamiento-de-datos/" updated="1 de diciembre de 2026">
      <h2>1. Responsable del tratamiento</h2>
      <p>
        {site.legalName}, NIT {site.nit}, con domicilio en {site.address.street}, {site.address.city}, Colombia. Correo:{' '}
        {site.email}. Teléfono: {site.phoneDisplay}.
      </p>
      <h2>2. Marco normativo</h2>
      <p>Esta política se expide en cumplimiento de la Ley Estatutaria 1581 de 2012, el Decreto 1377 de 2013 (compilado en el Decreto 1074 de 2015) y demás normas que los modifiquen o complementen.</p>
      <h2>3. Datos que tratamos</h2>
      <ul>
        <li>Datos de identificación y contacto: nombre, teléfono, correo electrónico, empresa y cargo.</li>
        <li>Información que el titular decide compartir sobre su necesidad o consulta.</li>
        <li>Datos de navegación y atribución (página de origen, parámetros UTM), sin identificar a la persona, y datos analíticos solo con consentimiento.</li>
      </ul>
      <p>No solicitamos datos sensibles a través del sitio web. Si el titular los comparte en el marco de una asesoría, se tratarán con autorización expresa y solo para esa finalidad.</p>
      <h2>4. Finalidades</h2>
      <ul>
        <li>Atender solicitudes de información, diagnóstico y cotización.</li>
        <li>Prestar los servicios contratados y gestionar la relación contractual.</li>
        <li>Enviar información comercial, alertas legales y novedades, <strong>solo si el titular lo autorizó de forma separada</strong>.</li>
        <li>Cumplir obligaciones legales, contables y tributarias.</li>
        <li>Elaborar estadísticas agregadas sobre el uso del sitio.</li>
      </ul>
      <h2>5. Derechos del titular</h2>
      <p>Conocer, actualizar y rectificar sus datos; solicitar prueba de la autorización; ser informado del uso dado a sus datos; presentar quejas ante la Superintendencia de Industria y Comercio; revocar la autorización y solicitar la supresión cuando no exista un deber legal o contractual de conservarlos; y acceder gratuitamente a sus datos.</p>
      <h2>6. Procedimiento para consultas y reclamos</h2>
      <p>
        Las solicitudes se presentan al correo {site.email}, indicando nombre, identificación, descripción de la solicitud y datos de
        contacto. Las consultas se atienden en un máximo de diez (10) días hábiles y los reclamos en un máximo de quince (15)
        días hábiles, prorrogables en los términos previstos por la ley.
      </p>
      <h2>7. Encargados y transferencias</h2>
      <p>
        Podemos apoyarnos en proveedores tecnológicos (alojamiento web, mensajería, correo y analítica) que actúan como encargados
        del tratamiento bajo acuerdos de confidencialidad.
      </p>
      <h2>8. Seguridad</h2>
      <p>Aplicamos medidas técnicas, humanas y administrativas razonables para proteger la información contra pérdida, acceso o uso no autorizado.</p>
      <h2>9. Vigencia</h2>
      <p>Esta política rige desde su publicación. Las bases de datos se conservarán mientras sea necesario para las finalidades descritas y los deberes legales aplicables.</p>
    </LegalPage>
  );
}
