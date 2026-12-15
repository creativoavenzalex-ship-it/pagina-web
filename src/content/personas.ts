/**
 * AVENZA PERSONAS: línea de AVENZA LEX para personas naturales.
 * Fuente: «Portafolio AVENZA PERSONAS» y brief de cambios del 12/12/2026.
 * Regla: ningún servicio publica honorarios (ni «desde», ni rangos). Solo se publica la consulta y revisión de
 * documentos ($300.000, IVA incluido, sin abono a honorarios) y la membresía personal. Los honorarios de cada caso
 * se informan por escrito en la consulta.
 */
import type { AnyIcon } from '@/components/Icon';

export const launchUntil = '30 de abril de 2027';

export interface PersonaService {
  name: string;
  includes: string;
}

export interface PersonaLine {
  slug: string;
  name: string;
  icon: AnyIcon;
  /** Frase corta para tarjetas. */
  short: string;
  forWho: string;
  h1: string;
  seo: { title: string; description: string; keyword: string };
  intro: string;
  services: PersonaService[];
  note?: string;
  faqs: { q: string; a: string }[];
}

/** Texto que reemplaza el precio en cada servicio. */
export const feesNote = 'Honorarios: se informan en la consulta';
export const freeOrientationCta = 'Orientación gratuita por WhatsApp';

export const startingPoint = {
  price: '$300.000',
  text: 'Revisamos sus documentos, analizamos su situación y le entregamos por escrito la cotización de los honorarios de su caso. Se paga antes de la consulta y no se abona a los honorarios.',
};

/** Membresía personal (1 persona). Lanzamiento del 15/12/2026 al 30/04/2027; regular desde el 1/05/2027. */
export const membership = {
  monthly: { launch: '$60.000', regular: '$70.000', save: '$10.000' },
  yearly: { launch: '$600.000', regular: '$700.000', save: '$100.000' },
  benefits: [
    'Una orientación de 30 minutos al mes por WhatsApp o videollamada.',
    '15 % de descuento en todos los servicios de AVENZA PERSONAS.',
    'Una revisión al año de su historial en centrales de riesgo.',
  ],
};

/** Ruta del cliente, en este orden (brief 12/12/2026). */
export const personasSteps = [
  { title: 'Orientación gratuita de 15 minutos', text: 'Por WhatsApp o llamada. Definimos si su caso es viable y si necesita la consulta.' },
  { title: 'Consulta y revisión de documentos', text: 'Solo si el caso sigue: $300.000, IVA incluido. No se abona a los honorarios.' },
  { title: 'Cotización escrita', text: 'En la consulta le entregamos por escrito el costo de los honorarios de su caso.' },
  { title: 'Contrato y comienzo', text: 'Si acepta, firmamos el contrato y empezamos el servicio.' },
];

/** Texto legal que va en la página de precios de Personas. */
export const personasConditions = [
  'La orientación inicial de 15 minutos es gratuita y en ella se define si el caso requiere consulta.',
  'La consulta y revisión de documentos de AVENZA PERSONAS tiene un valor de $300.000, IVA incluido, y no se abona a los honorarios.',
  'Los honorarios de cada servicio se informan por escrito en la consulta, según la complejidad del caso, antes de empezar.',
  `La membresía personal tiene tarifa de lanzamiento para contratos pagados entre el 15 de diciembre de 2026 y el ${launchUntil}; desde el 1 de mayo de 2027 aplica la tarifa regular publicada. La membresía mensual contratada en lanzamiento pasa a la tarifa regular con aviso de 30 días; la anual conserva su valor por el año pagado.`,
  'Los valores no incluyen costos de terceros (derechos notariales y de registro, tasas, tarifas de centros de conciliación, traducciones ni envíos).',
  'AVENZA LEX no garantiza resultados ante entidades, acreedores o autoridades.',
  'Tratamos su información con reserva, conforme a la Ley 1581 de 2012.',
];

export const personaLines: PersonaLine[] = [
  {
    slug: 'deudas-y-finanzas-personales',
    name: 'Deudas y finanzas personales',
    icon: 'coins',
    short: 'Diagnóstico financiero, negociación de deudas e insolvencia de persona natural.',
    forWho: 'Para quien tiene deudas que ya no puede manejar o quiere ordenar su dinero.',
    h1: 'Asesoría para salir de deudas y ordenar sus finanzas',
    seo: {
      title: 'Asesoría para salir de deudas en Bogotá',
      description:
        'Diagnóstico financiero, negociación de deudas con bancos e insolvencia de persona natural no comerciante. Atención en Bogotá y virtual. Orientación gratuita.',
      keyword: 'asesoría para salir de deudas',
    },
    intro:
      'Si las cuotas ya no le alcanzan, lo primero es saber cuánto debe, a quién y qué puede pagar de verdad. Revisamos sus ingresos, gastos y deudas, le proponemos un plan por escrito y, si hace falta, negociamos con sus acreedores o preparamos su solicitud de insolvencia.',
    services: [
      { name: 'Diagnóstico financiero personal', includes: 'Revisión de ingresos, gastos y deudas, consulta del historial en centrales de riesgo, y presupuesto y plan de pagos por escrito.' },
      { name: 'Negociación de deudas', includes: 'Contacto con los acreedores, propuesta de acuerdo de pago o de descuento, y revisión del acuerdo antes de firmarlo.' },
      { name: 'Insolvencia de persona natural no comerciante', includes: 'Estudio de viabilidad, inventario de deudas y bienes, solicitud y propuesta de pago, y acompañamiento en las audiencias ante el centro de conciliación o la notaría.' },
      { name: 'Seguimiento mensual', includes: 'Revisión del presupuesto y del cumplimiento de los acuerdos de pago, con una reunión virtual al mes.' },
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
    forWho: 'Para quien tiene reportes negativos o no entiende por qué le niegan un crédito.',
    h1: 'Reportes negativos en Datacrédito y TransUnion: revisión y reclamo',
    seo: {
      title: 'Reportes negativos en Datacrédito: revisión y reclamo',
      description:
        'Revisamos su historial en Datacrédito y TransUnion y, si hay causal legal, presentamos el reclamo por el reporte negativo, con seguimiento. Orientación gratuita.',
      keyword: 'reclamo reporte negativo Datacrédito',
    },
    intro:
      'Un reporte negativo puede cerrarle la puerta a un crédito, un arriendo o incluso un empleo. Analizamos su historial en Datacrédito y TransUnion, le explicamos qué significa cada reporte (moras, castigos, permanencias, embargos) y, solo si existe una causal legal, presentamos el reclamo ante la entidad y la central de riesgo.',
    services: [
      { name: 'Síntesis de su historial crediticio', includes: 'Lectura de su reporte en Datacrédito y TransUnion explicada en lenguaje claro: obligaciones, moras, castigos, permanencias y embargos, con un plan de mejoramiento del historial.' },
      { name: 'Revisión y reclamo de reportes negativos', includes: 'Análisis del reporte y, si existe una causal legal, reclamo ante la entidad y la central de riesgo, con seguimiento hasta la respuesta.' },
    ],
    note: 'El reclamo solo se cotiza si la consulta identifica una causal legal. No garantizamos eliminaciones ni puntajes crediticios: la decisión es de la entidad.',
    faqs: [
      { q: '¿Pueden borrar cualquier reporte negativo?', a: 'No. Solo presentamos un reclamo cuando existe una causal legal, por ejemplo, falta de aviso previo, información errada o un término de permanencia ya cumplido. Si no hay causal, se lo decimos y le proponemos un plan para mejorar su historial.' },
      { q: '¿Cuánto tiempo dura un reporte negativo?', a: 'Depende de cuánto duró la mora y de cuándo se pagó. En la síntesis de su historial le explicamos los términos que aplican a cada obligación.' },
    ],
  },
  {
    slug: 'pensiones',
    name: 'Pensiones y seguridad social',
    icon: 'shield',
    short: 'Historia laboral, corrección de semanas, proyección y solicitud de pensión.',
    forWho: 'Para quien está cerca de pensionarse, tiene semanas perdidas o no sabe cuánto le falta.',
    h1: 'Asesoría en pensiones: semanas, historia laboral y solicitud',
    seo: {
      title: 'Asesoría en pensiones en Bogotá: Colpensiones y fondos',
      description:
        'Revisión y corrección de historia laboral, proyección pensional y solicitud de pensión ante Colpensiones o fondos privados. Orientación gratuita.',
      keyword: 'asesoría en pensiones Bogotá',
    },
    intro:
      'Muchas personas descubren tarde que les faltan semanas o que su historia laboral tiene periodos sin reportar. Revisamos su historia en Colpensiones o en el fondo privado, contamos sus semanas, corregimos lo que falte y le decimos cuándo y con cuánto podría pensionarse.',
    services: [
      { name: 'Revisión de historia laboral', includes: 'Análisis de la historia laboral en Colpensiones o en el fondo privado, conteo de semanas e identificación de periodos faltantes.' },
      { name: 'Corrección de historia laboral', includes: 'Recolección de soportes, solicitud de corrección de semanas y periodos ante la entidad, y seguimiento.' },
      { name: 'Proyección pensional', includes: 'Cálculo estimado de cuándo puede pensionarse y del valor aproximado de la mesada, según las normas vigentes.' },
      { name: 'Solicitud de pensión', includes: 'Preparación de la solicitud de pensión de vejez, invalidez o sobrevivientes, acompañamiento en la radicación y seguimiento hasta la respuesta.' },
      { name: 'Indemnización sustitutiva o devolución de saldos', includes: 'Preparación de la solicitud cuando no se alcanza la pensión, acompañamiento en la radicación y seguimiento.' },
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
      { name: 'Trámites de notaría', includes: 'Escrituras, autenticaciones, declaraciones, copias de registro civil y otros trámites ante notarías de Colombia.' },
      { name: 'Apostilla y legalización', includes: 'Gestión de la apostilla de documentos públicos y académicos ante la Cancillería.' },
      { name: 'Poderes', includes: 'Redacción del poder general o especial, con las instrucciones para firmarlo en el consulado o con apostilla.' },
      { name: 'Certificados y documentos', includes: 'Registro civil, certificado de tradición y libertad, antecedentes, y certificados académicos y laborales.' },
      { name: 'Administración de bienes en Colombia', includes: 'Cobro de arriendos, pago de predial, administración y servicios públicos, con informe mensual.' },
      { name: 'Compraventa de inmuebles', includes: 'Acompañamiento documental en la compra o venta: revisión de los documentos del inmueble, promesa, escritura y registro.' },
      { name: 'Visas y trámites migratorios', includes: 'Lista de documentos según el país y el trámite, consecución de certificados, traducciones y apostillas, y revisión de la solicitud antes de enviarla.' },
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
      { name: 'Derecho de petición o queja', includes: 'Redacción y radicación ante bancos, EPS, empresas de servicios públicos y de telefonía, aerolíneas o comercios.' },
      { name: 'Reclamo ante superintendencia', includes: 'Queja o reclamo ante la Superintendencia de Industria y Comercio, la Financiera, la de Salud o la de Servicios Públicos, con seguimiento.' },
      { name: 'Acción de tutela', includes: 'Redacción de la tutela para que usted la presente directamente, cuando se vulnera un derecho fundamental.' },
      { name: 'Paquete de 3 reclamaciones', includes: 'Tres derechos de petición o quejas, para usar en un periodo de 6 meses.' },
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
    forWho: 'Para quien arrienda su vivienda o local y quiere hacerlo con orden y sin dolores de cabeza.',
    h1: 'Asesoría en arriendos para propietarios en Bogotá',
    seo: {
      title: 'Contrato de arrendamiento y cobro de arriendos en Bogotá',
      description:
        'Contrato de arrendamiento, estudio del inquilino, administración del arriendo y cobro prejurídico de cánones atrasados. Orientación gratuita.',
      keyword: 'contrato de arrendamiento Bogotá',
    },
    intro:
      'Un buen arriendo empieza antes de entregar las llaves: con un contrato claro y un inquilino verificado. Le ayudamos desde el estudio del inquilino hasta la entrega del inmueble, y cobramos los cánones atrasados cuando hace falta.',
    services: [
      { name: 'Contrato de arrendamiento', includes: 'Elaboración del contrato de vivienda o de local, con inventario y acta de entrega.' },
      { name: 'Estudio del inquilino', includes: 'Verificación de identidad, ingresos, referencias y codeudores.' },
      { name: 'Administración del arriendo', includes: 'Cobro mensual del canon, giro al propietario, control de servicios y novedades, e informe mensual.' },
      { name: 'Cobro prejurídico de cánones', includes: 'Requerimientos escritos, llamadas y acuerdo de pago con el inquilino en mora.' },
      { name: 'Terminación y entrega', includes: 'Preaviso, acta de entrega del inmueble y liquidación de saldos.' },
    ],
    faqs: [
      { q: '¿Qué hago si el inquilino no paga?', a: 'Empezamos con un cobro prejurídico: requerimientos escritos, llamadas y una propuesta de acuerdo de pago. Si no funciona, le explicamos las opciones judiciales y su costo.' },
    ],
  },
];

export const getPersonaLine = (slug: string) => personaLines.find((l) => l.slug === slug);
