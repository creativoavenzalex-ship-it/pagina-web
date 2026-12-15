/**
 * Planes empresariales de AVENZA LEX (asistencia jurídica y empresarial permanente).
 * Fuente: «Portafolio de Planes Empresariales AVENZA LEX» (dic. 2026) y brief de cambios del 12/12/2026.
 * Modelo: suscripción prepagada (trimestral, semestral o anual), sin permanencia, con atención directa de los socios.
 * Los planes se ordenan por número de trabajadores. NO se publican horas ni valores: cada empresa recibe su valor
 * en la propuesta escrita, después del diagnóstico legal inicial gratuito.
 */
export type PlanId = 'esencial' | 'empresarial' | 'corporativo' | 'gran-empresa';

export interface Plan {
  id: PlanId;
  name: string;
  /** Tamaño de empresa (Microempresa, Pequeña empresa…). */
  size: string;
  audience: string;
  employees: string;
  tagline: string;
  highlights: string[];
  seo: { title: string; description: string; keyword: string };
  intro: string;
  idealFor: string[];
}

export const planCta = 'Solicitar diagnóstico y propuesta';
export const planValue = 'Valor según diagnóstico';
export const planAttention = 'Atención directa con los socios';

export const plans: Plan[] = [
  {
    id: 'esencial',
    name: 'Esencial',
    size: 'Microempresa',
    audience: 'Microempresas',
    employees: 'Hasta 10 trabajadores',
    tagline: 'El respaldo jurídico que una microempresa necesita para crecer con orden.',
    highlights: [
      planAttention,
      'Diagnóstico legal inicial gratuito',
      'Consultas por WhatsApp, llamada y correo',
      '4 acompañamientos presenciales al año',
      'Orientación en descargos y procesos disciplinarios',
      'Cobro de cartera: 5 % prejurídico y 10 % jurídico',
    ],
    seo: {
      title: 'Plan Esencial: abogado para microempresas',
      description:
        'Asesoría jurídica por suscripción para empresas de hasta 10 trabajadores, con atención directa de los socios. Valor según diagnóstico, sin permanencia.',
      keyword: 'asesoría legal para microempresas',
    },
    intro:
      'Pensado para el negocio que ya contrata, factura y firma contratos, pero todavía no tiene un área jurídica. Le da una línea directa con los socios de la firma, que conocen su empresa, para que cada decisión pase por una revisión antes de convertirse en un problema.',
    idealFor: [
      'Emprendimientos y microempresas con hasta 10 trabajadores.',
      'Negocios que contratan su primer equipo y necesitan contratos y liquidaciones en orden.',
      'Empresas que hoy buscan un abogado solo cuando aparece un problema.',
    ],
  },
  {
    id: 'empresarial',
    name: 'Empresarial',
    size: 'Pequeña empresa',
    audience: 'Pequeñas empresas',
    employees: 'De 11 a 50 trabajadores',
    tagline: 'Acompañamiento disciplinario y auditoría laboral para la empresa en crecimiento.',
    highlights: [
      planAttention,
      'Diagnóstico legal inicial gratuito',
      '8 acompañamientos presenciales al año',
      'Acompañamiento en descargos y procesos disciplinarios',
      'Auditoría semestral de liquidaciones con el Método M65',
      '3 usuarios con acceso al canal directo',
    ],
    seo: {
      title: 'Plan Empresarial: asesoría jurídica para pymes',
      description:
        'Asesoría legal para empresas de 11 a 50 trabajadores: atención directa de los socios, procesos disciplinarios y auditoría de liquidaciones M65.',
      keyword: 'asesoría jurídica para pymes',
    },
    intro:
      'Cuando el equipo crece, también crecen las contrataciones, los retiros, los contratos con proveedores y las preguntas que no pueden esperar. El plan Empresarial suma acompañamiento en procesos disciplinarios y una auditoría periódica de sus liquidaciones.',
    idealFor: [
      'Empresas con entre 11 y 50 trabajadores.',
      'Empresas con rotación de personal, turnos o nómina variable.',
      'Equipos de gerencia y talento humano que necesitan respuestas ágiles.',
    ],
  },
  {
    id: 'corporativo',
    name: 'Corporativo',
    size: 'Mediana empresa',
    audience: 'Medianas empresas',
    employees: 'De 51 a 200 trabajadores',
    tagline: 'Respaldo permanente para la empresa con operación compleja.',
    highlights: [
      planAttention,
      'Diagnóstico inicial con informe escrito de riesgos',
      '12 acompañamientos presenciales al año',
      'Acompañamiento completo en descargos y procesos disciplinarios',
      'Auditoría trimestral de liquidaciones con el Método M65',
      '5 usuarios con acceso al canal directo',
    ],
    seo: {
      title: 'Plan Corporativo: asesoría legal para medianas empresas',
      description:
        'Asesoría legal para empresas de 51 a 200 trabajadores: atención directa de los socios, informe escrito de riesgos y auditoría trimestral M65.',
      keyword: 'asesoría legal corporativa para empresas',
    },
    intro:
      'Para organizaciones medianas, donde una decisión mal soportada puede comprometer a la empresa y a sus administradores. El alcance y el valor se definen después del diagnóstico, según el tamaño y los frentes de trabajo de su empresa.',
    idealFor: [
      'Empresas con entre 51 y 200 trabajadores o varias sedes.',
      'Compañías con alto volumen de contratos, cartera por recuperar o contratación pública.',
      'Organizaciones que atienden requerimientos de autoridades de control y vigilancia.',
    ],
  },
  {
    id: 'gran-empresa',
    name: 'Gran Empresa',
    size: 'Gran empresa',
    audience: 'Grandes empresas',
    employees: 'Más de 200 trabajadores',
    tagline: 'Un plan a la medida para grandes organizaciones, con los socios al frente.',
    highlights: [
      planAttention,
      'Diagnóstico inicial con informe escrito de riesgos',
      'Acompañamientos presenciales según la propuesta',
      'Acompañamiento completo en descargos y procesos disciplinarios',
      'Auditoría trimestral de liquidaciones con el Método M65',
      'Usuarios con acceso al canal según la propuesta',
    ],
    seo: {
      title: 'Plan Gran Empresa: asesoría legal a la medida',
      description:
        'Asesoría legal a la medida para empresas de más de 200 trabajadores, con atención directa de los socios. Valor según diagnóstico, sin permanencia.',
      keyword: 'asesoría legal para grandes empresas',
    },
    intro:
      'Para organizaciones de más de 200 trabajadores, con varios frentes jurídicos abiertos al tiempo. Después del diagnóstico le presentamos una propuesta escrita con el alcance, los frentes priorizados y el valor.',
    idealFor: [
      'Empresas con más de 200 trabajadores o varias sedes y regiones.',
      'Compañías con alto volumen de contratación laboral, comercial o pública.',
      'Organizaciones vigiladas por autoridades de control.',
    ],
  },
];

/** Factores que definen la propuesta de cada plan. */
export const corporateFactors = [
  'Número de trabajadores y de sedes.',
  'Volumen de contratos con clientes y proveedores.',
  'Volumen de cartera por recuperar.',
  'Participación en procesos de contratación pública.',
  'Requerimientos de autoridades de control y vigilancia.',
];

/** Tabla comparativa. */
export const comparison: { label: string; values: [string, string, string, string] }[] = [
  { label: 'Tamaño de empresa', values: ['Microempresa', 'Pequeña empresa', 'Mediana empresa', 'Gran empresa'] },
  { label: 'Trabajadores', values: ['Hasta 10', 'De 11 a 50', 'De 51 a 200', 'Más de 200'] },
  { label: 'Atención', values: ['Directa con los socios', 'Directa con los socios', 'Directa con los socios', 'Directa con los socios'] },
  { label: 'Diagnóstico legal inicial', values: ['Sí, gratuito', 'Sí, gratuito', 'Sí, con informe escrito de riesgos', 'Sí, con informe escrito de riesgos'] },
  { label: 'Consultas, documentos y reuniones virtuales', values: ['Según el alcance pactado', 'Según el alcance pactado', 'Según el alcance pactado', 'Según el alcance pactado'] },
  { label: 'Tiempo de respuesta', values: ['Se pacta en su contrato', 'Se pacta en su contrato', 'Se pacta en su contrato', 'Se pacta en su contrato'] },
  { label: 'Acompañamientos presenciales al año', values: ['4', '8', '12', 'Según la propuesta'] },
  { label: 'Descargos y procesos disciplinarios', values: ['Orientación', 'Acompañamiento', 'Acompañamiento completo', 'Acompañamiento completo'] },
  { label: 'Auditoría de liquidaciones (Método M65)', values: ['—', 'Semestral', 'Trimestral', 'Trimestral'] },
  { label: 'Informe mensual de gestión', values: ['Sí', 'Sí', 'Sí, con reunión de cierre', 'Sí, con reunión de cierre'] },
  { label: 'Usuarios con acceso al canal', values: ['1', '3', '5', 'Según la propuesta'] },
  { label: 'Cobro de cartera (honorario de éxito prejurídico · jurídico)', values: ['5 % · 10 %', '4 % · 9 %', '3 % · 8 %', 'Según la propuesta'] },
  { label: 'Descuento en procesos judiciales', values: ['20 %', '30 %', '40 %', 'Según la propuesta'] },
  { label: 'Valor', values: [planValue, planValue, planValue, planValue] },
];

export const exclusions = [
  'Asuntos penales.',
  'Tasas, gastos y expensas oficiales.',
  'Desplazamientos fuera de Bogotá.',
];

/** Cómo se define el valor del plan. */
export const valuePolicy =
  'No publicamos un precio fijo por plan: cada empresa recibe su valor en una propuesta escrita, después del diagnóstico legal inicial gratuito. Pago anticipado trimestral, semestral o anual, sin cláusula de permanencia.';

export const fairUse =
  'El plan atiende las necesidades propias de la empresa afiliada, no las de terceros, y no incluye la elaboración masiva de documentos.';
