/**
 * Planes empresariales de AVENZA LEX (asistencia jurídica y empresarial permanente).
 * Fuente: «Portafolio de Planes Empresariales AVENZA LEX» (dic. 2026).
 * Modelo: suscripción prepagada, sin permanencia, con HORAS de trabajo profesional al mes
 * (consultas, documentos y reuniones se descuentan de esas horas). Valores antes de IVA (19 %).
 */
export type PlanId = 'esencial' | 'empresarial' | 'corporativo';
export type Period = 'trimestral' | 'semestral' | 'anual';

export interface Plan {
  id: PlanId;
  name: string;
  audience: string;
  employees: string;
  tagline: string;
  /** Valor mensual «desde» (equivalente del pago anual), antes de IVA. */
  fromMonthly: number;
  /** null = a la medida (Corporativo). */
  prices: Record<Period, number> | null;
  hours: string;
  responseHours: number;
  featured?: boolean;
  highlights: string[];
  seo: { title: string; description: string; keyword: string };
  intro: string;
  idealFor: string[];
}

export const periods: { id: Period; label: string; months: number }[] = [
  { id: 'trimestral', label: 'Trimestral', months: 3 },
  { id: 'semestral', label: 'Semestral', months: 6 },
  { id: 'anual', label: 'Anual', months: 12 },
];

export const plans: Plan[] = [
  {
    id: 'esencial',
    name: 'Esencial',
    audience: 'Microempresas',
    employees: 'Hasta 10 trabajadores',
    tagline: 'El respaldo jurídico que una microempresa necesita para crecer con orden.',
    fromMonthly: 666000,
    prices: { trimestral: 2490000, semestral: 4290000, anual: 7990000 },
    hours: 'Hasta 4 horas profesionales al mes',
    responseHours: 48,
    highlights: [
      'Hasta 4 horas profesionales al mes para consultas, documentos y reuniones',
      'Diagnóstico legal inicial',
      'Respuesta en máximo 48 horas hábiles',
      '4 acompañamientos presenciales al año',
      'Orientación en descargos y procesos disciplinarios',
      'Cobro de cartera: 5 % prejurídico y 10 % jurídico',
    ],
    seo: {
      title: 'Plan Esencial: abogado para microempresas',
      description:
        'Asesoría jurídica por suscripción para empresas de hasta 10 trabajadores: 4 horas profesionales al mes y respuesta en 48 h hábiles. Desde $666.000 + IVA.',
      keyword: 'asesoría legal para microempresas',
    },
    intro:
      'Pensado para el negocio que ya contrata, factura y firma contratos, pero todavía no tiene un área jurídica. Le da una línea directa con abogados que conocen su empresa, para que cada decisión pase por una revisión antes de convertirse en un problema.',
    idealFor: [
      'Emprendimientos y microempresas con hasta 10 trabajadores.',
      'Negocios que contratan su primer equipo y necesitan contratos y liquidaciones en orden.',
      'Empresas que hoy buscan un abogado solo cuando aparece un problema.',
    ],
  },
  {
    id: 'empresarial',
    name: 'Empresarial',
    audience: 'Pequeñas y medianas empresas',
    employees: 'De 11 a 50 trabajadores',
    tagline: 'Más horas, más velocidad y auditoría laboral para la pyme en crecimiento.',
    fromMonthly: 999000,
    prices: { trimestral: 3590000, semestral: 6390000, anual: 11990000 },
    hours: 'Hasta 6 horas profesionales al mes',
    responseHours: 24,
    featured: true,
    highlights: [
      'Hasta 6 horas profesionales al mes para consultas, documentos y reuniones',
      'Respuesta en máximo 24 horas hábiles',
      '8 acompañamientos presenciales al año',
      'Acompañamiento en descargos y procesos disciplinarios',
      'Auditoría semestral de liquidaciones con el Método M65',
      '3 usuarios con acceso al canal directo',
    ],
    seo: {
      title: 'Plan Empresarial: asesoría jurídica para pymes',
      description:
        'Asesoría legal para pymes de 11 a 50 trabajadores: 6 horas profesionales al mes, respuesta en 24 h hábiles y auditoría de liquidaciones M65.',
      keyword: 'asesoría jurídica para pymes',
    },
    intro:
      'Cuando el equipo crece, también crecen las contrataciones, los retiros, los contratos con proveedores y las preguntas que no pueden esperar. El plan Empresarial suma horas, velocidad de respuesta, acompañamiento en procesos disciplinarios y una auditoría periódica de sus liquidaciones.',
    idealFor: [
      'Pymes con entre 11 y 50 trabajadores.',
      'Empresas con rotación de personal, turnos o nómina variable.',
      'Equipos de gerencia y talento humano que necesitan respuestas en un día hábil.',
    ],
  },
  {
    id: 'corporativo',
    name: 'Corporativo',
    audience: 'Empresas con operación compleja',
    employees: 'Más de 50 trabajadores',
    tagline: 'Un plan a la medida, con atención directa de los socios y la respuesta más rápida.',
    fromMonthly: 2500000,
    prices: null,
    hours: 'Desde 12 horas profesionales al mes',
    responseHours: 12,
    highlights: [
      'Desde 12 horas profesionales al mes, según la propuesta',
      'Atención directa de los socios',
      'Diagnóstico inicial con informe escrito de riesgos',
      'Respuesta en máximo 12 horas hábiles',
      'Auditoría trimestral de liquidaciones con el Método M65',
      'Una conciliación al año incluida en el centro aliado',
    ],
    seo: {
      title: 'Plan Corporativo: asesoría legal para empresas',
      description:
        'Asesoría legal a la medida para empresas de más de 50 trabajadores: desde 12 horas al mes, atención de los socios y respuesta en 12 h hábiles.',
      keyword: 'asesoría legal corporativa para empresas',
    },
    intro:
      'Para organizaciones con más de 50 trabajadores o con operación compleja, donde una decisión mal soportada puede comprometer a la empresa y a sus administradores. El valor final y las horas se definen después del diagnóstico, según el tamaño y los frentes de trabajo de su empresa.',
    idealFor: [
      'Empresas con más de 50 trabajadores o varias sedes.',
      'Compañías con alto volumen de contratos, cartera por recuperar o contratación pública.',
      'Organizaciones que atienden requerimientos de autoridades de control y vigilancia.',
    ],
  },
];

/** Factores que definen la propuesta del plan Corporativo. */
export const corporateFactors = [
  'Número de trabajadores y de sedes.',
  'Volumen de contratos con clientes y proveedores.',
  'Volumen de cartera por recuperar.',
  'Participación en procesos de contratación pública.',
  'Requerimientos de autoridades de control y vigilancia.',
];

/** Tabla comparativa (sección 3 del portafolio). */
export const comparison: { label: string; values: [string, string, string] }[] = [
  { label: 'Horas de trabajo profesional al mes (consultas, documentos y reuniones)', values: ['Hasta 4', 'Hasta 6', 'Desde 12, según la propuesta'] },
  { label: 'Diagnóstico legal inicial', values: ['Sí', 'Sí', 'Sí, con informe escrito de riesgos'] },
  { label: 'Consultas por WhatsApp, llamada y correo', values: ['Dentro de las horas del plan', 'Dentro de las horas del plan', 'Dentro de las horas pactadas, con los socios'] },
  { label: 'Revisión y elaboración de documentos', values: ['Dentro de las horas del plan', 'Dentro de las horas del plan', 'Dentro de las horas pactadas'] },
  { label: 'Reuniones virtuales', values: ['Dentro de las horas del plan', 'Dentro de las horas del plan', 'Dentro de las horas pactadas'] },
  { label: 'Tiempo máximo de respuesta', values: ['48 horas hábiles', '24 horas hábiles', '12 horas hábiles'] },
  { label: 'Acompañamientos presenciales al año', values: ['4', '8', '12'] },
  { label: 'Descargos y procesos disciplinarios', values: ['Orientación', 'Acompañamiento', 'Acompañamiento completo'] },
  { label: 'Auditoría de liquidaciones (Método M65)', values: ['—', 'Semestral', 'Trimestral'] },
  { label: 'Informe mensual de gestión (con detalle de horas)', values: ['Sí', 'Sí', 'Sí, con reunión de cierre'] },
  { label: 'Usuarios con acceso al canal', values: ['1', '3', '5'] },
  { label: 'Cobro de cartera (honorario de éxito prejurídico · jurídico)', values: ['5 % · 10 %', '4 % · 9 %', '3 % · 8 %'] },
  { label: 'Descuento en procesos judiciales', values: ['20 %', '30 %', '40 %'] },
  { label: 'Conciliaciones en el centro aliado', values: ['Tarifa preferencial', 'Tarifa preferencial', 'Una al año incluida'] },
];

export const extraHourPrice = 200000;

export const exclusions = [
  'Asuntos penales.',
  'Tasas, gastos y expensas oficiales.',
  'Desplazamientos fuera de Bogotá.',
];

/** Cómo funcionan las horas del plan (condiciones 4 y 5 del portafolio). */
export const hoursPolicy =
  'El tiempo dedicado a su empresa (consultas, documentos y reuniones) se registra en fracciones de 15 minutos y se descuenta de las horas del plan; el informe mensual muestra el detalle. Antes de llegar al límite le avisamos: usted decide si autoriza horas adicionales ($200.000 + IVA cada una) o si el asunto pasa al mes siguiente. Las horas no usadas no se acumulan.';

export const fairUse =
  'El plan atiende las necesidades propias de la empresa afiliada, no las de terceros, y no incluye la elaboración masiva de documentos.';

export const cop = (n: number) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n).replace(/\s/g, ' ');
