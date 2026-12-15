import type { SolutionSlug } from './types';

/**
 * Líneas de solución de AVENZA LEX.
 * Servicio propio = lo presta directamente AVENZA LEX.
 */
export type Provider = 'propio' | 'aliado';

export interface Solution {
  slug: Exclude<SolutionSlug, 'planes'>;
  name: string;
  short: string;
  icon: IconName;
  provider: Provider;
  seo: { title: string; description: string; keyword: string; related: string[] };
  h1: string;
  hook: { problem: string; consequence: string; solution: string };
  what: string;
  forWho: string[];
  need: string;
  situations: string[];
  how: { title: string; text: string }[];
  includes: string[];
  benefits: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  articles: string[];
  ctaLabel: string;
}

export type IconName =
  | 'shield'
  | 'scan'
  | 'coins'
  | 'gavel-free'
  | 'users'
  | 'doc'
  | 'chat'
  | 'clock'
  | 'chart'
  | 'mark'
  | 'lock'
  | 'building'
  | 'calendar'
  | 'link'
  | 'check'
  | 'spark';

export const solutions: Solution[] = [
  {
    slug: 'diagnostico-legal-gratuito',
    name: 'Diagnóstico legal gratuito',
    short: '20 minutos para ver con claridad qué debe revisar su empresa.',
    icon: 'scan',
    provider: 'propio',
    seo: {
      title: 'Diagnóstico legal gratuito para empresas',
      description:
        'Agende un diagnóstico legal gratuito de 20 minutos: identificamos riesgos laborales, contractuales y tributarios de su empresa y los siguientes pasos.',
      keyword: 'diagnóstico legal gratuito para empresas',
      related: ['revisión legal de empresa', 'auditoría legal pyme', 'asesoría legal gratuita empresas'],
    },
    h1: 'Diagnóstico legal gratuito para su empresa',
    hook: {
      problem: 'Hay decisiones que parecen sencillas hasta que se descubren sus implicaciones.',
      consequence:
        'Un contrato sin cláusulas de salida, una liquidación incompleta o una base de datos sin autorización pueden seguir ahí, sin que nadie lo note, hasta el día en que generan un costo.',
      solution:
        'En 20 minutos revisamos con usted los puntos que más exposición generan en una empresa y le decimos, con claridad, qué conviene atender primero.',
    },
    what:
      'Es una conversación inicial y sin costo con el equipo de AVENZA LEX para identificar los frentes jurídicos que su empresa debería revisar: laborales, contractuales, de seguridad social, tributarios en coordinación con su contador y de protección de datos.',
    forWho: [
      'Gerentes y dueños de micro, pequeñas y medianas empresas.',
      'Jefes de talento humano y responsables de nómina.',
      'Empresas que quieren saber si un plan de asistencia jurídica les conviene antes de contratarlo.',
    ],
    need: 'Saber dónde está expuesta su empresa sin tener que comprometerse con un servicio antes de entenderlo.',
    situations: [
      'Va a despedir o liquidar a un trabajador y no está seguro de que todo esté en regla.',
      'Se acerca el cierre de año y quiere revisar contratos, prestaciones y pagos pendientes.',
      'Recibió una comunicación de la UGPP, la DIAN o una autoridad y no sabe cómo responder.',
      'Su empresa crece y nadie ha revisado los contratos con clientes y proveedores.',
    ],
    how: [
      { title: 'Usted agenda', text: 'Por WhatsApp o con el formulario elige el momento para la conversación.' },
      { title: 'Conversamos 20 minutos', text: 'Hacemos preguntas puntuales sobre su operación, contratos y equipo.' },
      { title: 'Identificamos prioridades', text: 'Le mostramos qué frentes requieren atención y cuáles pueden esperar.' },
      { title: 'Conoce sus opciones', text: 'Le explicamos qué plan o servicio corresponde, su alcance y su costo.' },
    ],
    includes: [
      'Conversación virtual o telefónica de hasta 20 minutos.',
      'Revisión de los principales frentes de riesgo de la empresa.',
      'Recomendación de prioridades y siguientes pasos.',
      'Explicación clara del plan o servicio que corresponde, si aplica.',
    ],
    benefits: [
      { title: 'Claridad antes de decidir', text: 'Entiende su situación antes de contratar cualquier servicio.' },
      { title: 'Sin compromiso', text: 'El diagnóstico no le obliga a contratar ningún plan.' },
      { title: 'Prioridades concretas', text: 'Sale sabiendo qué atender primero y por qué.' },
    ],
    faqs: [
      {
        q: '¿El diagnóstico legal tiene algún costo?',
        a: 'No. La conversación inicial de hasta 20 minutos es gratuita y no le obliga a contratar ningún servicio.',
      },
      {
        q: '¿El diagnóstico reemplaza una asesoría completa?',
        a: 'No. Es una revisión inicial para identificar prioridades. Un concepto jurídico sobre un caso concreto requiere analizar documentos y hechos con más detalle.',
      },
      {
        q: '¿Qué información debo tener a mano?',
        a: 'Basta con conocer el número de trabajadores, el tipo de contratos que utiliza y las situaciones que le preocupan. No comparta documentos con datos sensibles en el primer contacto.',
      },
    ],
    articles: ['abogado-de-planta-por-caso-o-suscripcion', 'checklist-legal-cierre-de-ano-laboral', 'ugpp-fiscalizacion-aportes-pymes'],
    ctaLabel: 'Agendar diagnóstico gratuito',
  },
  {
    slug: 'auditoria-liquidaciones-metodo-m65',
    name: 'Auditoría de liquidaciones · Método M65',
    short: 'Revisamos sus liquidaciones antes de pagarlas para cerrar la puerta a reclamaciones.',
    icon: 'shield',
    provider: 'propio',
    seo: {
      title: 'Auditoría de liquidaciones laborales: Método M65',
      description:
        'Revisión de liquidaciones laborales antes de pagarlas con el Método M65 de AVENZA LEX: conceptos salariales, plazos y soportes para prevenir demandas.',
      keyword: 'auditoría de liquidaciones laborales',
      related: ['revisión liquidación laboral', 'indemnización moratoria', 'liquidación de contrato de trabajo', 'prevenir demandas laborales'],
    },
    h1: 'Auditoría de liquidaciones laborales con el Método M65',
    hook: {
      problem: 'Muchas reclamaciones laborales se definen antes de existir: en la liquidación.',
      consequence:
        'Un concepto salarial que quedó por fuera, un pago tardío o un soporte sin firma pueden convertir una salida tranquila en una reclamación por salarios, indemnizaciones y sanción moratoria.',
      solution:
        'Con el Método M65 revisamos cada liquidación antes de que la pague: conceptos, bases, plazos y soportes, para que la terminación del contrato quede bien cerrada.',
    },
    what:
      'Es la metodología de AVENZA LEX para revisar liquidaciones de contratos de trabajo antes del pago. Su nombre hace referencia a la indemnización moratoria del artículo 65 del Código Sustantivo del Trabajo, uno de los riesgos que más se origina en liquidaciones incompletas o tardías.',
    forWho: [
      'Empresas con rotación de personal o retiros frecuentes.',
      'Áreas de nómina que liquidan con software sin revisar la actualización normativa.',
      'Afiliados a los planes Empresarial (auditoría semestral), Corporativo y Gran Empresa (auditoría trimestral).',
    ],
    need: 'Pagar cada liquidación con la tranquilidad de que incluye lo que debe incluir, a tiempo y con soporte.',
    situations: [
      'Va a terminar un contrato, con o sin justa causa.',
      'Un trabajador renunció y debe liquidar.',
      'Su nómina incluye bonificaciones, comisiones, recargos u horas extras.',
      'La reforma laboral cambió jornadas y recargos y no sabe si su software se actualizó.',
    ],
    how: [
      { title: 'Recibimos la liquidación', text: 'Usted nos comparte la liquidación proyectada y los soportes del contrato.' },
      { title: 'Revisamos conceptos y bases', text: 'Verificamos qué pagos son salario, las bases de cálculo y los recargos aplicables.' },
      { title: 'Validamos plazos y soportes', text: 'Revisamos fechas, carta de terminación, paz y salvo y firmas.' },
      { title: 'Le entregamos ajustes', text: 'Recibe observaciones concretas antes de realizar el pago.' },
    ],
    includes: [
      'Revisión de conceptos salariales y prestacionales.',
      'Verificación de recargos, horas extras y jornada según la normativa vigente.',
      'Revisión de la carta de terminación o aceptación de renuncia.',
      'Lista de soportes que debe conservar.',
      'Auditoría periódica de liquidaciones: semestral en el plan Empresarial y trimestral en los planes Corporativo y Gran Empresa.',
    ],
    benefits: [
      { title: 'Prevención real', text: 'Detecta diferencias antes de pagar, cuando corregir todavía es sencillo.' },
      { title: 'Soporte documental', text: 'Cada salida queda respaldada con documentos en orden.' },
      { title: 'Nómina al día con la reforma', text: 'Identifica si sus procesos reflejan los cambios normativos recientes.' },
    ],
    faqs: [
      {
        q: '¿Qué significa M65?',
        a: 'Hace referencia al artículo 65 del Código Sustantivo del Trabajo, que regula la indemnización moratoria por no pagar salarios y prestaciones a la terminación del contrato. El método se enfoca en prevenir ese y otros riesgos de la liquidación.',
      },
      {
        q: '¿La auditoría está incluida en todos los planes?',
        a: 'Está incluida de forma semestral en el plan Empresarial y trimestral en los planes Corporativo y Gran Empresa. No está incluida en el plan Esencial; consúltenos si desea contratarla por aparte.',
      },
      {
        q: '¿La auditoría elimina la posibilidad de una demanda?',
        a: 'Ningún servicio puede impedir que alguien presente una reclamación. Lo que hace la auditoría es reducir los errores que con más frecuencia las originan y dejar soporte de cada pago.',
      },
    ],
    articles: ['demanda-laboral-despidos-liquidaciones', 'reforma-laboral-nomina-jornada-recargos-horas-extras', 'checklist-legal-cierre-de-ano-laboral'],
    ctaLabel: 'Quiero auditar mis liquidaciones',
  },
  {
    slug: 'cobro-de-cartera',
    name: 'Cobro de cartera con honorario de éxito',
    short: 'Recupere cuentas por cobrar pagando un porcentaje solo de lo que se recupera.',
    icon: 'coins',
    provider: 'propio',
    seo: {
      title: 'Cobro de cartera empresarial con honorario de éxito',
      description:
        'Cobro de cartera prejurídico y jurídico: se paga un porcentaje solo sobre lo recuperado. Desde el requerimiento formal hasta el proceso ejecutivo.',
      keyword: 'cobro de cartera empresarial',
      related: ['cobro prejurídico', 'proceso ejecutivo', 'recuperación de cartera', 'cliente que no paga'],
    },
    h1: 'Cobro de cartera con honorario de éxito',
    hook: {
      problem: 'Una factura vencida no se cobra sola.',
      consequence:
        'Cada mes que pasa, recuperar ese dinero se vuelve más difícil y su empresa sigue financiando a un cliente con la caja de la empresa.',
      solution:
        'Organizamos el cobro por etapas, desde el requerimiento formal hasta el proceso ejecutivo, y nuestro honorario depende de lo que efectivamente se recupere.',
    },
    what:
      'Es la gestión de cuentas por cobrar vencidas en dos etapas: prejurídica (requerimientos, negociación y acuerdos de pago) y jurídica (proceso ejecutivo cuando es necesario). El honorario se liquida como un porcentaje de lo recuperado.',
    forWho: [
      'Empresas que venden a crédito a otras empresas o personas.',
      'Negocios con facturas vencidas, cheques devueltos, pagarés o contratos incumplidos.',
      'Afiliados a cualquier plan, con porcentajes preferenciales según el plan.',
    ],
    need: 'Recuperar dinero que hoy está detenido en la cartera, sin asumir un costo fijo por intentarlo.',
    situations: [
      'Un cliente lleva meses sin pagar y ya no responde.',
      'Tiene facturas electrónicas aceptadas, pagarés o contratos que respaldan la deuda.',
      'Un acuerdo de pago informal no se cumplió.',
      'La cartera vencida empieza a afectar su flujo de caja.',
    ],
    how: [
      { title: 'Revisamos el soporte', text: 'Analizamos facturas, contratos o títulos valores y la antigüedad de la deuda.' },
      { title: 'Cobro prejurídico', text: 'Requerimiento formal, contacto con el deudor y propuesta de acuerdo de pago por escrito.' },
      { title: 'Cobro jurídico', text: 'Si no hay pago, evaluamos y presentamos el proceso ejecutivo correspondiente.' },
      { title: 'Informe y liquidación', text: 'Recibe informes de avance y el honorario se calcula sobre lo recuperado.' },
    ],
    includes: [
      'Análisis de viabilidad del cobro y de los soportes.',
      'Requerimientos formales y gestión de acuerdos de pago.',
      'Proceso ejecutivo cuando corresponde.',
      'Informe mensual de procesos para afiliados.',
    ],
    benefits: [
      { title: 'Paga por resultado', text: 'El honorario es un porcentaje de lo que se recupera.' },
      { title: 'Ruta ordenada', text: 'Cada etapa tiene un objetivo claro antes de escalar a lo judicial.' },
      { title: 'Tarifas preferenciales', text: 'Afiliados: 5 %/10 % (Esencial), 4 %/9 % (Empresarial) y 3 %/8 % (Corporativo), prejurídico/jurídico. Gran Empresa: según la propuesta.' },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta el cobro de cartera?',
        a: 'Para afiliados a los planes, el honorario de éxito va de 3 % a 5 % en la etapa prejurídica y de 8 % a 10 % en la jurídica, según el plan. Las tasas y gastos oficiales del proceso no están incluidos.',
      },
      {
        q: '¿Qué documentos necesito para cobrar una deuda?',
        a: 'Depende del caso: factura electrónica aceptada, pagaré, letra, cheque o un contrato con obligaciones claras. En la revisión inicial le decimos si el soporte es suficiente.',
      },
      {
        q: '¿Siempre hay que ir a un proceso judicial?',
        a: 'No. La etapa prejurídica busca un acuerdo de pago antes de demandar. El proceso ejecutivo se usa cuando el deudor no responde o incumple.',
      },
    ],
    articles: ['cobro-de-cartera-cliente-no-paga', 'clausulas-contrato-proveedores'],
    ctaLabel: 'Quiero recuperar mi cartera',
  },
  {
    slug: 'descargos-y-procesos-disciplinarios',
    name: 'Descargos y procesos disciplinarios',
    short: 'Orientación y acompañamiento para sancionar con debido proceso y soporte.',
    icon: 'users',
    provider: 'propio',
    seo: {
      title: 'Descargos y procesos disciplinarios para empresas',
      description:
        'Acompañamiento a empresas en diligencias de descargos, procesos disciplinarios, reglamento interno y casos de acoso laboral, con debido proceso.',
      keyword: 'proceso disciplinario laboral',
      related: ['diligencia de descargos', 'reglamento interno de trabajo', 'acoso laboral empresa', 'sanción disciplinaria'],
    },
    h1: 'Descargos y procesos disciplinarios con debido proceso',
    hook: {
      problem: 'Una sanción mal tramitada puede caerse, aunque la falta haya existido.',
      consequence:
        'Sin citación clara, acta firmada, decisión motivada y un reglamento interno actualizado, el proceso disciplinario queda expuesto y el conflicto puede crecer.',
      solution:
        'Lo orientamos o acompañamos en cada etapa, desde la citación hasta la decisión, para que pueda corregir conductas con soporte y cuidar el ambiente de trabajo.',
    },
    what:
      'Es el acompañamiento jurídico al empleador en procesos disciplinarios: citación a descargos, diligencia, acta, decisión y revisión del reglamento interno de trabajo. También orientamos la atención de quejas de acoso laboral.',
    forWho: [
      'Gerentes, jefes de área y equipos de talento humano.',
      'Empresas que necesitan actualizar su reglamento interno.',
      'Afiliados: orientación (Esencial), acompañamiento (Empresarial) y acompañamiento completo (Corporativo y Gran Empresa).',
    ],
    need: 'Sancionar o corregir conductas sin vulnerar el debido proceso.',
    situations: [
      'Un trabajador incumple reiteradamente sus obligaciones.',
      'Necesita citar a descargos y no tiene un formato claro.',
      'Recibió una queja de acoso laboral.',
      'Su reglamento interno no se ha actualizado con la reforma laboral.',
    ],
    how: [
      { title: 'Analizamos los hechos', text: 'Revisamos la conducta, las pruebas y lo que dice su reglamento interno.' },
      { title: 'Preparamos la citación', text: 'Redactamos la citación con hechos concretos y derechos del trabajador.' },
      { title: 'Acompañamos la diligencia', text: 'Según su plan, orientamos o acompañamos la diligencia y el acta.' },
      { title: 'Decisión motivada', text: 'Le ayudamos a redactar una decisión proporcional y por escrito.' },
    ],
    includes: [
      'Formatos de citación, acta y decisión.',
      'Revisión del reglamento interno de trabajo.',
      'Orientación en quejas de acoso laboral y comité de convivencia.',
      'Acompañamiento según el plan contratado.',
    ],
    benefits: [
      { title: 'Debido proceso', text: 'Cada etapa queda documentada.' },
      { title: 'Decisiones proporcionales', text: 'La sanción guarda relación con la falta y con el reglamento.' },
      { title: 'Mejor ambiente laboral', text: 'Reglas claras protegen a la empresa y al equipo.' },
    ],
    faqs: [
      {
        q: '¿Es obligatorio citar a descargos antes de sancionar?',
        a: 'Antes de imponer una sanción disciplinaria el empleador debe garantizar el derecho de defensa del trabajador, lo que normalmente se hace con una diligencia de descargos conforme al reglamento interno.',
      },
      {
        q: '¿El trabajador puede ir acompañado a los descargos?',
        a: 'Sí. La normativa y el reglamento interno suelen reconocer el derecho a estar acompañado. Le ayudamos a revisar cómo aplica en su empresa.',
      },
      {
        q: '¿Qué pasa si mi reglamento interno está desactualizado?',
        a: 'Las sanciones deben estar previstas en el reglamento. Si no está al día, conviene actualizarlo antes de aplicar procesos disciplinarios.',
      },
    ],
    articles: ['descargos-proceso-disciplinario-paso-a-paso', 'demanda-laboral-despidos-liquidaciones'],
    ctaLabel: 'Necesito orientación disciplinaria',
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);

/** Tarjetas «¿Qué necesita resolver hoy?» — de problema a solución. */
export const needs: {
  title: string;
  problem: string;
  text: string;
  benefit: string;
  href: string;
  icon: IconName;
  tag: string;
}[] = [
  {
    tag: 'Laboral',
    title: 'Despedir o liquidar a un trabajador',
    problem: '¿La liquidación incluye todo lo que debe incluir?',
    text: 'Revisamos la terminación, la carta y cada concepto antes de que pague.',
    benefit: 'Salidas bien cerradas y con soporte.',
    href: '/soluciones/auditoria-liquidaciones-metodo-m65/',
    icon: 'shield',
  },
  {
    tag: 'Laboral',
    title: 'Contratar personal o contratistas',
    problem: '¿Sus contratistas trabajan como empleados?',
    text: 'Estructuramos contratos laborales, de prestación de servicios y tercerización.',
    benefit: 'Flexibilidad sin deudas ocultas.',
    href: '/recursos/contrato-prestacion-de-servicios-vs-laboral/',
    icon: 'doc',
  },
  {
    tag: 'Comercial',
    title: 'Firmar con clientes y proveedores',
    problem: '¿Su contrato dice qué pasa si el otro incumple?',
    text: 'Revisión y elaboración de contratos dentro del alcance de su plan.',
    benefit: 'Caja protegida antes de firmar.',
    href: '/soluciones/planes/',
    icon: 'link',
  },
  {
    tag: 'Cartera',
    title: 'Un cliente no me paga',
    problem: '¿Cuánto dinero está detenido en su cartera?',
    text: 'Cobro prejurídico y jurídico con honorario sobre lo recuperado.',
    benefit: 'Pagas solo por resultado.',
    href: '/soluciones/cobro-de-cartera/',
    icon: 'coins',
  },
  {
    tag: 'Autoridades',
    title: 'Me llegó un requerimiento',
    problem: 'UGPP, DIAN o una autoridad pide explicaciones.',
    text: 'Lo orientamos en los primeros días, que son los que más importan.',
    benefit: 'Respuesta ordenada y a tiempo.',
    href: '/recursos/ugpp-fiscalizacion-aportes-pymes/',
    icon: 'clock',
  },
  {
    tag: 'Disciplinario',
    title: 'Sancionar o atender una queja',
    problem: '¿Su proceso disciplinario resistiría una revisión?',
    text: 'Descargos, reglamento interno y atención de quejas de acoso laboral.',
    benefit: 'Decisiones con debido proceso.',
    href: '/soluciones/descargos-y-procesos-disciplinarios/',
    icon: 'users',
  },
  {
    tag: 'Activos',
    title: 'Proteger mi marca y mis datos',
    problem: '¿Su nombre comercial y sus bases de datos están protegidos?',
    text: 'Orientación en registro de marca y cumplimiento de la Ley 1581 de 2012.',
    benefit: 'Activos con respaldo legal.',
    href: '/recursos/registro-de-marca-colombia-paso-a-paso/',
    icon: 'mark',
  },
  {
    tag: 'Gestión',
    title: 'Tener un área jurídica sin nómina',
    problem: '¿Busca abogado solo cuando ya hay un problema?',
    text: 'Planes por número de trabajadores, con atención directa de los socios para consultas y documentos.',
    benefit: 'Prevención continua, tarifa fija.',
    href: '/soluciones/planes/',
    icon: 'building',
  },
];
