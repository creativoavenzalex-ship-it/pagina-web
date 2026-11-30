/**
 * Planes de asistencia jurídica empresarial por suscripción.
 * Fuente: «Propuesta de planes empresariales AVENZA LEX», secciones 3 y 4.
 * PENDIENTE: precios, tiempos de respuesta y porcentajes requieren aprobación final de los socios.
 * Todos los valores son sin IVA, prepagados y sin cláusula de permanencia.
 */
export type PlanId = 'esencial' | 'empresarial' | 'corporativo';
export type Period = 'trimestral' | 'semestral' | 'anual';

export interface Plan {
  id: PlanId;
  name: string;
  audience: string;
  employees: string;
  tagline: string;
  fromMonthly: number;
  prices: Record<Period, number>;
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
    responseHours: 48,
    highlights: [
      'Diagnóstico legal inicial',
      'Consultas ilimitadas por WhatsApp, llamada y correo',
      'Revisión y elaboración ilimitada de documentos',
      'Respuesta en máximo 48 horas hábiles',
      '4 acompañamientos presenciales al año',
      'Orientación en descargos y procesos disciplinarios',
    ],
    seo: {
      title: 'Plan Esencial: asesoría legal para microempresas',
      description:
        'Asesoría jurídica por suscripción para empresas de hasta 10 trabajadores: consultas y documentos ilimitados, respuesta en 48 horas hábiles.',
      keyword: 'asesoría legal para microempresas',
    },
    intro:
      'Pensado para el negocio que ya contrata, factura y firma contratos, pero todavía no tiene un área jurídica. Te da una línea directa con abogados que conocen tu empresa, para que cada decisión pase por una revisión antes de convertirse en un problema.',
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
    tagline: 'Más velocidad, más acompañamiento y auditoría laboral para la pyme en crecimiento.',
    fromMonthly: 999000,
    prices: { trimestral: 3590000, semestral: 6390000, anual: 11990000 },
    responseHours: 24,
    featured: true,
    highlights: [
      'Todo lo del plan Esencial',
      'Respuesta en máximo 24 horas hábiles',
      '8 acompañamientos presenciales al año',
      'Acompañamiento en descargos y procesos disciplinarios',
      'Auditoría semestral de liquidaciones con el Método M65',
      '3 usuarios con acceso al canal directo',
    ],
    seo: {
      title: 'Plan Empresarial: asesoría jurídica para pymes',
      description:
        'Plan de asesoría legal para pymes de 11 a 50 trabajadores: respuesta en 24 horas hábiles, auditoría de liquidaciones M65 y documentos ilimitados.',
      keyword: 'asesoría jurídica para pymes',
    },
    intro:
      'Cuando el equipo crece, también crecen las contrataciones, los retiros, los contratos con proveedores y las preguntas que no pueden esperar. El plan Empresarial suma velocidad de respuesta, acompañamiento en procesos disciplinarios y una auditoría periódica de tus liquidaciones.',
    idealFor: [
      'Pymes con entre 11 y 50 trabajadores.',
      'Empresas con rotación de personal, turnos o nómina variable.',
      'Equipos de gerencia y talento humano que necesitan respuestas en un día hábil.',
    ],
  },
  {
    id: 'corporativo',
    name: 'Corporativo',
    audience: 'Empresas en expansión',
    employees: 'Más de 50 trabajadores',
    tagline: 'Gestión jurídica con dirección, informes de riesgo y la respuesta más rápida.',
    fromMonthly: 1700000,
    prices: { trimestral: 5700000, semestral: 10800000, anual: 20400000 },
    responseHours: 12,
    highlights: [
      'Diagnóstico inicial con informe escrito de riesgos',
      'Consultas ilimitadas con el director',
      'Respuesta en máximo 12 horas hábiles',
      '12 acompañamientos presenciales al año',
      'Auditoría trimestral de liquidaciones con el Método M65',
      'Una conciliación al año incluida en el centro aliado',
    ],
    seo: {
      title: 'Plan Corporativo: asesoría legal para empresas',
      description:
        'Asesoría legal corporativa para empresas de más de 50 trabajadores: informe de riesgos, respuesta en 12 horas hábiles y auditoría trimestral M65.',
      keyword: 'asesoría legal corporativa para empresas',
    },
    intro:
      'Para organizaciones con más de 50 trabajadores, donde una decisión mal soportada puede comprometer a la empresa y a sus administradores. El plan Corporativo incluye informe escrito de riesgos, interlocución con el director y cierre mensual de gestión en reunión.',
    idealFor: [
      'Empresas con más de 50 trabajadores.',
      'Gerencias y juntas que necesitan informes de riesgo para decidir.',
      'Organizaciones con varias sedes, turnos o volumen alto de contratos.',
    ],
  },
];

/** Tabla comparativa (sección 4 de la propuesta). */
export const comparison: { label: string; values: [string, string, string] }[] = [
  { label: 'Diagnóstico legal inicial', values: ['Sí', 'Sí', 'Sí, con informe escrito de riesgos'] },
  { label: 'Consultas por WhatsApp, llamada y correo', values: ['Ilimitadas', 'Ilimitadas', 'Ilimitadas, con el director'] },
  { label: 'Revisión y elaboración de documentos', values: ['Ilimitada', 'Ilimitada', 'Ilimitada'] },
  { label: 'Tiempo máximo de respuesta', values: ['48 horas hábiles', '24 horas hábiles', '12 horas hábiles'] },
  { label: 'Reuniones virtuales', values: ['Ilimitadas', 'Ilimitadas', 'Ilimitadas'] },
  { label: 'Acompañamientos presenciales al año', values: ['4', '8', '12'] },
  { label: 'Descargos y procesos disciplinarios', values: ['Orientación', 'Acompañamiento', 'Acompañamiento completo'] },
  { label: 'Auditoría de liquidaciones (Método M65)', values: ['—', 'Semestral', 'Trimestral'] },
  { label: 'Informe mensual de gestión y procesos', values: ['Sí', 'Sí', 'Sí, con reunión de cierre'] },
  { label: 'Usuarios con acceso al canal', values: ['1', '3', '5'] },
  { label: 'Cobro de cartera (honorario de éxito)', values: ['5 % prejurídico · 10 % jurídico', '4 % · 9 %', '3 % · 8 %'] },
  { label: 'Descuento en procesos judiciales', values: ['20 %', '30 %', '40 %'] },
  { label: 'Conciliaciones en el centro aliado', values: ['Tarifa preferencial', 'Tarifa preferencial', 'Una al año incluida'] },
];

export const exclusions = [
  'Asuntos penales.',
  'Tasas, derechos y gastos oficiales (notariales, judiciales, registros, pólizas).',
  'Acompañamientos presenciales adicionales a los del plan ($200.000 + IVA cada uno).',
];

export const fairUse =
  '«Ilimitado» se refiere a las necesidades propias de la empresa afiliada; no cubre asuntos de terceros ni la producción masiva de documentos.';

export const cop = (n: number) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n).replace(/\s/g, ' ');
