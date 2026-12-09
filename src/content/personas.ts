/**
 * AVENZA PERSONAS: línea de AVENZA LEX para personas naturales.
 * Fuente: «Portafolio AVENZA PERSONAS» + ajustes del cliente (maqueta dic. 2026).
 * Valores con IVA incluido. `regular` = tarifa regular (se muestra tachada);
 * `launch` = tarifa de lanzamiento vigente hasta el 30 de abril de 2027.
 * La «Síntesis de historial crediticio» no tiene valor en el portafolio: se publica «según diagnóstico»
 * (el $149.990 del portafolio corresponde al Seguimiento mensual de deudas).
 * AVENZA HOGAR: fuente «Avenza Hogar Plan Familiar» (PDF, dic. 2026), valores vigentes hasta el 31/12/2027.
 */
import type { AnyIcon } from '@/components/Icon';

export const launchUntil = '30 de abril de 2027';

export interface PersonaService {
  name: string;
  includes: string;
  /** Tarifa regular (tachada). */
  regular?: string;
  /** Tarifa de lanzamiento o valor vigente. */
  price: string;
}

export interface PersonaLine {
  slug: string;
  name: string;
  icon: AnyIcon;
  /** Frase corta para tarjetas. */
  short: string;
  /** Precio de entrada para tarjetas. */
  from: string;
  forWho: string;
  h1: string;
  seo: { title: string; description: string; keyword: string };
  intro: string;
  services: PersonaService[];
  note?: string;
  faqs: { q: string; a: string }[];
}

export const startingPoint = {
  regular: '$350.000',
  price: '$290.990',
  text: 'Revisamos sus documentos, analizamos su situación y le explicamos por escrito las alternativas que tiene. Con base en esa revisión le presentamos la cotización de honorarios. Si decide continuar dentro de los 15 días siguientes, el 50 % del valor de la consulta se abona a sus honorarios.',
};

export const membership = {
  monthly: { regular: '$59.990', price: '$49.990' },
  yearly: { regular: '$599.990', price: '$499.990' },
  benefits: [
    'Una orientación de 30 minutos al mes por WhatsApp o videollamada.',
    '15 % de descuento en todos los servicios de AVENZA PERSONAS.',
    'Una revisión al año de su historial en centrales de riesgo.',
  ],
};

export const personasSteps = [
  { title: 'Orientación inicial gratuita', text: '15 minutos por WhatsApp, llamada o videollamada para entender su caso y decirle qué servicio necesita.' },
  { title: 'Consulta y revisión de documentos', text: 'Cuando el caso lo requiere, revisamos sus documentos y definimos los honorarios.' },
  { title: 'Cotización escrita', text: 'Con el valor, lo que incluye y el tiempo estimado, antes de empezar.' },
  { title: 'Gestión y seguimiento', text: 'Pago 50 % al iniciar y 50 % al entregar. Le informamos el avance por WhatsApp o correo.' },
];

export const personasConditions = [
  `Todos los valores incluyen IVA. Las tarifas de lanzamiento aplican a servicios contratados hasta el ${launchUntil}; desde el 1 de mayo de 2027 aplica la tarifa regular (valor tachado), vigente hasta el 31 de diciembre de 2027.`,
  'Los honorarios «según diagnóstico» se definen después de la consulta, según la complejidad del caso, el número de entidades o acreedores, los montos y el tiempo de gestión.',
  'No incluyen derechos notariales, de registro o de la Cancillería, tarifas de centros de conciliación, traducciones oficiales, envíos ni otros costos de terceros. Se informan antes de pagarlos.',
  'Gestionamos cada caso con diligencia, pero la decisión final es de la entidad, el acreedor o la autoridad. No garantizamos descuentos, eliminaciones de reportes, puntajes crediticios, pensiones ni aprobaciones.',
  'Si un asunto llega a un proceso judicial, se atiende con contrato y honorarios propios, y se lo decimos desde el inicio.',
  'Tratamos su información con reserva, conforme a la Ley 1581 de 2012.',
];

export const personaLines: PersonaLine[] = [
  {
    slug: 'deudas-y-finanzas-personales',
    name: 'Deudas y finanzas personales',
    icon: 'coins',
    short: 'Diagnóstico financiero, negociación de deudas e insolvencia de persona natural.',
    from: 'Diagnóstico $290.990',
    forWho: 'Para quien tiene deudas que ya no puede manejar o quiere ordenar su dinero.',
    h1: 'Asesoría para salir de deudas y ordenar sus finanzas',
    seo: {
      title: 'Asesoría para salir de deudas en Bogotá',
      description:
        'Diagnóstico financiero, negociación de deudas con bancos e insolvencia de persona natural no comerciante. Atención en Bogotá y virtual. Desde $290.990.',
      keyword: 'asesoría para salir de deudas',
    },
    intro:
      'Si las cuotas ya no le alcanzan, lo primero es saber cuánto debe, a quién y qué puede pagar de verdad. Revisamos sus ingresos, gastos y deudas, le proponemos un plan por escrito y, si hace falta, negociamos con sus acreedores o preparamos su solicitud de insolvencia.',
    services: [
      { name: 'Diagnóstico financiero personal', includes: 'Revisión de ingresos, gastos y deudas, consulta del historial en centrales de riesgo, y presupuesto y plan de pagos por escrito.', regular: '$350.000', price: '$290.990' },
      { name: 'Negociación de deudas', includes: 'Contacto con los acreedores, propuesta de acuerdo de pago o de descuento, y revisión del acuerdo antes de firmarlo.', price: 'Según diagnóstico' },
      { name: 'Insolvencia de persona natural no comerciante', includes: 'Estudio de viabilidad, inventario de deudas y bienes, solicitud y propuesta de pago, y acompañamiento en las audiencias ante el centro de conciliación o la notaría.', price: 'Según diagnóstico' },
      { name: 'Seguimiento mensual', includes: 'Revisión del presupuesto y del cumplimiento de los acuerdos de pago, con una reunión virtual al mes.', regular: '$180.000', price: '$149.990 al mes' },
    ],
    note: 'Las tarifas del centro de conciliación o de la notaría en la insolvencia no están incluidas y las paga el deudor directamente.',
    faqs: [
      { q: '¿Pueden lograr que el banco me haga un descuento?', a: 'Preparamos y presentamos una propuesta sustentada, pero la decisión es del acreedor. No garantizamos descuentos; sí le decimos con claridad qué es realista en su caso.' },
      { q: '¿Qué es la insolvencia de persona natural no comerciante?', a: 'Es un trámite legal que permite a quien no puede pagar sus deudas negociar un acuerdo con todos sus acreedores ante un centro de conciliación o una notaría. Primero estudiamos si su caso es viable.' },
    ],
  },
  {
    slug: 'centrales-de-riesgo',
    name: 'Centrales de riesgo',
    icon: 'scan',
    short: 'Síntesis de Datacrédito y TransUnion, reclamos por reportes, castigos, permanencias y plan de mejoramiento.',
    from: 'Reclamo desde $490.990 por obligación',
    forWho: 'Para quien tiene reportes negativos o no entiende por qué le niegan un crédito.',
    h1: 'Reportes negativos en Datacrédito y TransUnion: revisión y reclamo',
    seo: {
      title: 'Reportes negativos en Datacrédito: revisión y reclamo',
      description:
        'Revisamos su historial en Datacrédito y TransUnion y, si hay causal legal, reclamamos la eliminación del reporte negativo con seguimiento. Desde $490.990 por obligación.',
      keyword: 'eliminar reporte negativo Datacrédito',
    },
    intro:
      'Un reporte negativo puede cerrarle la puerta a un crédito, un arriendo o incluso un empleo. Analizamos su historial en Datacrédito y TransUnion, le explicamos qué significa cada reporte (moras, castigos, permanencias, embargos) y, solo si existe una causal legal, presentamos el reclamo ante la entidad y la central de riesgo.',
    services: [
      { name: 'Síntesis de su historial crediticio', includes: 'Lectura de su reporte en Datacrédito y TransUnion explicada en lenguaje claro: obligaciones, moras, castigos, permanencias y embargos, con un plan de mejoramiento del historial.', price: 'Según diagnóstico' },
      { name: 'Revisión y eliminación de reportes negativos', includes: 'Análisis del reporte y, si existe una causal legal, reclamo ante la entidad y la central de riesgo, con seguimiento hasta la respuesta.', regular: '$590.000', price: 'Desde $490.990 por obligación' },
    ],
    note: 'La gestión de eliminación solo se cotiza si la consulta identifica una causal legal. No garantizamos eliminaciones ni puntajes crediticios: la decisión es de la entidad.',
    faqs: [
      { q: '¿Pueden borrar cualquier reporte negativo?', a: 'No. Solo pedimos eliminar un reporte cuando existe una causal legal, por ejemplo, falta de aviso previo, información errada o un término de permanencia ya cumplido. Si no hay causal, se lo decimos y le proponemos un plan para mejorar su historial.' },
      { q: '¿Cuánto tiempo dura un reporte negativo?', a: 'Depende de cuánto duró la mora y de cuándo se pagó. En la síntesis de su historial le explicamos los términos que aplican a cada obligación.' },
    ],
  },
  {
    slug: 'pensiones',
    name: 'Pensiones y seguridad social',
    icon: 'shield',
    short: 'Historia laboral, corrección de semanas, proyección y solicitud de pensión.',
    from: 'Revisión $290.990',
    forWho: 'Para quien está cerca de pensionarse, tiene semanas perdidas o no sabe cuánto le falta.',
    h1: 'Asesoría en pensiones: semanas, historia laboral y solicitud',
    seo: {
      title: 'Asesoría en pensiones en Bogotá: Colpensiones y fondos',
      description:
        'Revisión y corrección de historia laboral, proyección pensional y solicitud de pensión ante Colpensiones o fondos privados. Revisión desde $290.990.',
      keyword: 'asesoría en pensiones Bogotá',
    },
    intro:
      'Muchas personas descubren tarde que les faltan semanas o que su historia laboral tiene periodos sin reportar. Revisamos su historia en Colpensiones o en el fondo privado, contamos sus semanas, corregimos lo que falte y le decimos cuándo y con cuánto podría pensionarse.',
    services: [
      { name: 'Revisión de historia laboral', includes: 'Análisis de la historia laboral en Colpensiones o en el fondo privado, conteo de semanas e identificación de periodos faltantes.', regular: '$350.000', price: '$290.990' },
      { name: 'Corrección de historia laboral', includes: 'Recolección de soportes, solicitud de corrección de semanas y periodos ante la entidad, y seguimiento.', regular: '$590.000', price: 'Desde $490.990' },
      { name: 'Proyección pensional', includes: 'Cálculo estimado de cuándo puede pensionarse y del valor aproximado de la mesada, según las normas vigentes.', regular: '$520.000', price: '$439.990' },
      { name: 'Solicitud de pensión', includes: 'Preparación de la solicitud de pensión de vejez, invalidez o sobrevivientes, acompañamiento en la radicación y seguimiento hasta la respuesta.', price: 'Según diagnóstico' },
      { name: 'Indemnización sustitutiva o devolución de saldos', includes: 'Preparación de la solicitud cuando no se alcanza la pensión, acompañamiento en la radicación y seguimiento.', price: 'Según diagnóstico' },
    ],
    faqs: [
      { q: '¿Qué hago si en mi historia laboral faltan semanas?', a: 'Reunimos los soportes (certificados laborales, desprendibles, planillas) y solicitamos la corrección ante la entidad, con seguimiento hasta la respuesta.' },
      { q: '¿Y si no alcanzo a pensionarme?', a: 'Puede pedir la indemnización sustitutiva en Colpensiones o la devolución de saldos en un fondo privado. Le ayudamos a preparar y radicar la solicitud.' },
    ],
  },
  {
    slug: 'colombianos-en-el-exterior',
    name: 'Colombianos en el exterior',
    icon: 'globe',
    short: 'Notaría, apostillas, poderes, certificados y administración de bienes en Colombia.',
    from: 'Desde $99.990 por documento',
    forWho: 'Para quien vive fuera del país y necesita resolver trámites o cuidar sus bienes en Colombia sin viajar.',
    h1: 'Trámites en Colombia para colombianos en el exterior',
    seo: {
      title: 'Trámites en Colombia desde el exterior: notaría y apostilla',
      description:
        'Notaría, apostillas, poderes, certificados, compraventa y administración de bienes en Colombia sin viajar. Atención virtual desde cualquier país.',
      keyword: 'trámites en Colombia desde el exterior',
    },
    intro:
      'Vivir fuera no debería obligarlo a viajar para firmar una escritura, sacar un registro civil o cobrar un arriendo. Hacemos sus trámites en Colombia y le informamos cada paso por WhatsApp o correo, en su horario.',
    services: [
      { name: 'Trámites de notaría', includes: 'Escrituras, autenticaciones, declaraciones, copias de registro civil y otros trámites ante notarías de Colombia.', regular: '$300.000', price: 'Desde $249.990 por trámite' },
      { name: 'Apostilla y legalización', includes: 'Gestión de la apostilla de documentos públicos y académicos ante la Cancillería.', regular: '$330.000', price: '$279.990' },
      { name: 'Poderes', includes: 'Redacción del poder general o especial, con las instrucciones para firmarlo en el consulado o con apostilla.', price: 'Según diagnóstico' },
      { name: 'Certificados y documentos', includes: 'Registro civil, certificado de tradición y libertad, antecedentes, y certificados académicos y laborales.', regular: '$120.000', price: '$99.990 por documento' },
      { name: 'Administración de bienes en Colombia', includes: 'Cobro de arriendos, pago de predial, administración y servicios públicos, con informe mensual.', price: '10 % de los ingresos administrados; mínimo $299.990 al mes' },
      { name: 'Compraventa de inmuebles', includes: 'Acompañamiento documental en la compra o venta: revisión de los documentos del inmueble, promesa, escritura y registro.', price: 'Según diagnóstico' },
      { name: 'Visas y trámites migratorios', includes: 'Lista de documentos según el país y el trámite, consecución de certificados, traducciones y apostillas, y revisión de la solicitud antes de enviarla.', regular: '$720.000', price: 'Desde $599.990' },
    ],
    note: 'La decisión sobre una visa o un trámite migratorio corresponde a la autoridad de cada país; no garantizamos su aprobación. Los derechos notariales, de registro y de la Cancillería se pagan aparte.',
    faqs: [
      { q: '¿Tengo que viajar a Colombia?', a: 'En la mayoría de los casos no. Con un poder firmado en el consulado o apostillado podemos adelantar el trámite por usted.' },
      { q: '¿Cómo pago desde el exterior?', a: 'Recibimos transferencias y pagos electrónicos, y emitimos factura electrónica.' },
    ],
  },
  {
    slug: 'reclamaciones-de-consumidor',
    name: 'Reclamos de consumidor',
    icon: 'doc',
    short: 'Peticiones y quejas ante bancos, EPS, servicios públicos y superintendencias.',
    from: 'Desde $179.990',
    forWho: 'Para quien tiene un problema con un banco, una EPS, una empresa de servicios o un comercio y no le dan respuesta.',
    h1: 'Derechos de petición, quejas y reclamos ante bancos y EPS',
    seo: {
      title: 'Derecho de petición y quejas ante bancos y EPS',
      description:
        'Redactamos y radicamos derechos de petición, quejas ante superintendencias y tutelas cuando le vulneran un derecho. Bancos, EPS, servicios públicos.',
      keyword: 'derecho de petición a un banco',
    },
    intro:
      'Cuando un banco, una EPS o una empresa de servicios no le responde, la forma en que presenta el reclamo marca la diferencia. Redactamos su petición o queja con los fundamentos correctos, la radicamos y hacemos seguimiento.',
    services: [
      { name: 'Derecho de petición o queja', includes: 'Redacción y radicación ante bancos, EPS, empresas de servicios públicos y de telefonía, aerolíneas o comercios.', regular: '$220.000', price: '$179.990' },
      { name: 'Reclamo ante superintendencia', includes: 'Queja o reclamo ante la Superintendencia de Industria y Comercio, la Financiera, la de Salud o la de Servicios Públicos, con seguimiento.', regular: '$450.000', price: '$379.990' },
      { name: 'Acción de tutela', includes: 'Redacción de la tutela para que usted la presente directamente, cuando se vulnera un derecho fundamental.', price: 'Según diagnóstico' },
      { name: 'Paquete de 3 reclamaciones', includes: 'Tres derechos de petición o quejas, para usar en un periodo de 6 meses.', regular: '$540.000', price: '$449.990' },
    ],
    faqs: [
      { q: '¿Cuánto tiempo tiene una entidad para responder un derecho de petición?', a: 'Por regla general, 15 días hábiles. Si no responde o responde de fondo de forma incompleta, se puede acudir a la superintendencia o, en algunos casos, a la tutela.' },
    ],
  },
  {
    slug: 'arriendos-para-propietarios',
    name: 'Arriendos para propietarios',
    icon: 'building',
    short: 'Contrato, estudio del inquilino, administración y cobro de cánones.',
    from: 'Estudio del inquilino $199.990',
    forWho: 'Para quien arrienda su vivienda o local y quiere hacerlo con orden y sin dolores de cabeza.',
    h1: 'Asesoría en arriendos para propietarios en Bogotá',
    seo: {
      title: 'Contrato de arrendamiento y cobro de arriendos en Bogotá',
      description:
        'Contrato de arrendamiento, estudio del inquilino, administración del arriendo y cobro prejurídico de cánones atrasados. Estudio desde $199.990.',
      keyword: 'contrato de arrendamiento Bogotá',
    },
    intro:
      'Un buen arriendo empieza antes de entregar las llaves: con un contrato claro y un inquilino verificado. Le ayudamos desde el estudio del inquilino hasta la entrega del inmueble, y cobramos los cánones atrasados cuando hace falta.',
    services: [
      { name: 'Contrato de arrendamiento', includes: 'Elaboración del contrato de vivienda o de local, con inventario y acta de entrega.', price: 'Según diagnóstico' },
      { name: 'Estudio del inquilino', includes: 'Verificación de identidad, ingresos, referencias y codeudores.', regular: '$240.000', price: '$199.990' },
      { name: 'Administración del arriendo', includes: 'Cobro mensual del canon, giro al propietario, control de servicios y novedades, e informe mensual.', price: '10 % del canon mensual' },
      { name: 'Cobro prejurídico de cánones', includes: 'Requerimientos escritos, llamadas y acuerdo de pago con el inquilino en mora.', regular: '$350.000', price: '$299.990 + 10 % de lo recaudado' },
      { name: 'Terminación y entrega', includes: 'Preaviso, acta de entrega del inmueble y liquidación de saldos.', regular: '$300.000', price: '$249.990' },
    ],
    faqs: [
      { q: '¿Qué hago si el inquilino no paga?', a: 'Empezamos con un cobro prejurídico: requerimientos escritos, llamadas y una propuesta de acuerdo de pago. Si no funciona, le explicamos las opciones judiciales y su costo.' },
    ],
  },
];

export const getPersonaLine = (slug: string) => personaLines.find((l) => l.slug === slug);

/** AVENZA HOGAR: plan familiar para el titular y hasta cinco miembros de su familia (6 personas). */
export const hogar = {
  slug: 'plan-hogar',
  name: 'AVENZA HOGAR',
  tagline: 'Respaldo jurídico y financiero para usted y su familia: un solo plan para 6 personas',
  intro:
    'Un contrato de arriendo por firmar, una liquidación al salir de un trabajo, un cobro que no corresponde o una duda sobre una cuota alimentaria: en cualquier familia surgen preguntas que conviene resolver a tiempo. Con AVENZA HOGAR, usted y hasta cinco miembros de su familia cuentan con un equipo de confianza para orientarlos, revisar sus documentos y ayudarlos a hacer valer sus derechos, por una mensualidad fija.',
  members:
    'El titular y hasta cinco miembros de su familia (cónyuge o compañero(a) permanente, hijos, padres o hermanos), que comparten los cupos del plan.',
  validUntil: '31 de diciembre de 2027',
  tiers: [
    { id: 'hogar', name: 'Hogar', monthly: '$99.990', yearly: '$999.990' },
    { id: 'hogar-plus', name: 'Hogar Plus', monthly: '$179.990', yearly: '$1.799.990' },
  ],
  /** Cupos compartidos para la familia: [beneficio, Hogar, Hogar Plus]. */
  rows: [
    ['Orientación personal de 30 minutos, por WhatsApp o videollamada', '1 al mes', '2 al mes'],
    ['Revisión de un documento con comentarios por escrito (arriendo, compraventa, contrato laboral, crédito o pagaré, hasta 10 páginas)', '1 cada 2 meses', '1 al mes'],
    ['Cálculo de liquidación laboral (prestaciones, vacaciones e indemnización estimada)', '1 por trimestre', '1 al mes'],
    ['Derecho de petición o queja ante bancos, EPS, empresas de servicios públicos o comercios', '1 al año', '1 por semestre'],
    ['Revisión del historial en centrales de riesgo', '1 al año, titular', '1 al año, 2 adultos'],
    ['Descuento en los demás servicios de AVENZA PERSONAS', '15 %', '20 %'],
  ] as const,
  examples: [
    { t: 'Vivienda', d: 'qué revisar antes de firmar un arriendo o una promesa de compraventa.' },
    { t: 'Trabajo', d: 'cuánto le deben pagar al terminar un contrato y cómo reclamarlo.' },
    { t: 'Deudas', d: 'cómo negociar una obligación o entender un reporte negativo.' },
    { t: 'Consumidor', d: 'cómo reclamarle a un banco, una EPS o una empresa de servicios.' },
    { t: 'Pensión', d: 'qué revisar en la historia laboral y qué pasos seguir.' },
    { t: 'Familia', d: 'orientación general sobre cuota alimentaria, custodia, sucesiones o separación.' },
  ],
  conditions: [
    { t: 'Miembros inscritos', d: 'El titular inscribe hasta seis personas, incluido él, con nombre completo y número de documento. Los miembros pueden cambiarse una vez cada seis meses. Los menores de edad consultan por medio de su padre, madre o representante.' },
    { t: 'Cupos', d: 'Son mensuales, se comparten entre los miembros inscritos y no se acumulan de un mes a otro.' },
    { t: 'Activación', d: 'Las orientaciones se pueden usar desde el primer pago. La revisión de documentos, las liquidaciones laborales, los derechos de petición y la revisión de centrales de riesgo se activan desde el segundo mes de pago consecutivo.' },
    { t: 'Orientaciones', d: 'De hasta 30 minutos, con cita previa, de lunes a sábado de 8:00 a. m. a 5:00 p. m., por WhatsApp o videollamada. Consisten en orientar sobre la situación y las alternativas; no incluyen la elaboración de documentos.' },
    { t: 'Revisión de documentos', d: 'De hasta 10 páginas, con comentarios por escrito dentro de los tres días hábiles siguientes. No incluye la redacción de documentos nuevos, que se cotiza con el descuento del plan.' },
    { t: 'Temas de familia', d: 'El plan incluye orientación general sobre cuota alimentaria, custodia, régimen de visitas, sucesiones y separación. No incluye la elaboración de demandas, solicitudes de conciliación ni el trámite de estos asuntos. Si el caso lo requiere, se remite a un abogado aliado, que cotiza sus honorarios por separado.' },
    { t: 'Exclusiones', d: 'Procesos judiciales y su representación, asuntos penales, asuntos de empresas o negocios (que se atienden con los planes empresariales) y asuntos de un miembro del plan contra otro miembro del mismo plan.' },
    { t: 'Descuento', d: 'Aplica sobre la tarifa vigente de los servicios de AVENZA PERSONAS, para cualquiera de los miembros inscritos.' },
    { t: 'Pago', d: 'Mensual anticipado, por transferencia o débito automático, o anual con dos meses gratis. Se expide factura electrónica a nombre del titular.' },
    { t: 'Cancelación', d: 'El plan no tiene cláusula de permanencia. El titular puede cancelarlo con aviso antes de la siguiente fecha de pago; el mes en curso se presta completo y no se reembolsa, sin perjuicio del derecho de retracto previsto en la ley.' },
    { t: 'Datos personales', d: 'La información de los miembros se trata con reserva, conforme a la Ley 1581 de 2012. El titular declara contar con la autorización de los miembros que inscribe.' },
    { t: 'Valores y resultados', d: 'Los valores incluyen IVA y están vigentes hasta el 31 de diciembre de 2027. AVENZA LEX gestiona cada caso con diligencia, pero no garantiza resultados ante entidades, acreedores o autoridades.' },
  ],
};
