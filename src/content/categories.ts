import type { CategorySlug } from './types';

/** Categorías del centro de conocimiento, derivadas de los 13 temas del mapa de contenido. */
export const categories: {
  slug: CategorySlug;
  name: string;
  description: string;
  seoTitle: string;
  metaDescription: string;
  hue: number; // para ilustración editorial generativa
}[] = [
  {
    slug: 'laboral',
    name: 'Laboral',
    description:
      'Despidos, liquidaciones, reforma laboral, contratación y procesos disciplinarios: lo que una empresa debe saber para gestionar su equipo con orden y prevenir reclamaciones.',
    seoTitle: 'Derecho laboral para empresas: guías prácticas',
    metaDescription:
      'Guías de derecho laboral para empleadores en Colombia: despidos, liquidaciones, reforma laboral, contratación y descargos explicados con claridad.',
    hue: 222,
  },
  {
    slug: 'seguridad-social',
    name: 'Seguridad social y UGPP',
    description: 'Aportes a salud, pensión y parafiscales, fiscalización de la UGPP y cómo preparar a su empresa antes de un requerimiento.',
    seoTitle: 'UGPP y seguridad social para empresas',
    metaDescription: 'Qué revisa la UGPP, cómo se calcula la base de aportes y qué hacer si llega un requerimiento. Guías para empleadores en Colombia.',
    hue: 200,
  },
  {
    slug: 'tributario',
    name: 'Tributario',
    description: 'IVA, facturación electrónica y obligaciones ante la DIAN explicadas para gerentes de pymes, en coordinación con su contador.',
    seoTitle: 'Obligaciones tributarias de la pyme: guías',
    metaDescription: 'IVA, facturación electrónica y errores frecuentes ante la DIAN explicados para pymes en Colombia. Información general para decidir mejor.',
    hue: 160,
  },
  {
    slug: 'comercial-y-contratos',
    name: 'Comercial y contratos',
    description: 'Contratos con clientes y proveedores, confidencialidad y cobro de cartera: cómo proteger la caja de su empresa.',
    seoTitle: 'Contratos comerciales y cobro de cartera',
    metaDescription: 'Cláusulas clave en contratos con proveedores y la ruta para cobrar a un cliente que no paga. Guías comerciales para empresas.',
    hue: 250,
  },
  {
    slug: 'societario',
    name: 'Societario y gobierno',
    description: 'Deberes y responsabilidad de gerentes, socios y administradores, actas y decisiones con soporte.',
    seoTitle: 'Responsabilidad de gerentes y administradores',
    metaDescription: 'Qué responsabilidades asume un gerente o administrador en Colombia y cómo decidir con soporte. Guía para socios y directivos.',
    hue: 280,
  },
  {
    slug: 'propiedad-intelectual',
    name: 'Propiedad intelectual',
    description: 'Registro de marca y protección de los activos intangibles de su negocio.',
    seoTitle: 'Registro de marca y propiedad intelectual',
    metaDescription: 'Cómo registrar una marca en Colombia ante la SIC y convertir su nombre comercial en un activo. Guías para empresas.',
    hue: 350,
  },
  {
    slug: 'proteccion-de-datos',
    name: 'Protección de datos',
    description: 'Ley 1581 de 2012 aplicada a WhatsApp, formularios y bases de datos de clientes.',
    seoTitle: 'Protección de datos personales para empresas',
    metaDescription: 'Autorización, política de tratamiento y bases de datos: lo que su empresa debe cumplir en WhatsApp y formularios según la Ley 1581.',
    hue: 190,
  },
  {
    slug: 'gestion-legal-pyme',
    name: 'Gestión legal de la pyme',
    description: 'Cómo organizar la asesoría jurídica de su empresa: abogado de planta, por caso o por suscripción.',
    seoTitle: 'Asesoría legal para pymes: cómo elegir',
    metaDescription: 'Abogado de planta, por caso o por suscripción: compara modelos de asesoría legal para pymes y elige según el tamaño de su empresa.',
    hue: 230,
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
