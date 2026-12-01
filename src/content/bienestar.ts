/**
 * AVENZA BIENESTAR: orientación jurídica y financiera como beneficio laboral.
 * Fuente: «Avenza Bienestar · Ficha y condiciones» (dic. 2026). Valores + IVA, vigentes hasta el 31/12/2027.
 */
export const bienestarTiers = [
  { range: 'De 15 a 49 trabajadores', price: 29900 },
  { range: 'De 50 a 149 trabajadores', price: 24900 },
  { range: '150 trabajadores o más', price: 19900 },
];

export const bienestarForWorker = [
  { title: 'Orientación personal', text: 'Una consulta de 20 minutos al mes, con cita, por WhatsApp o videollamada.' },
  { title: 'Charla virtual mensual', text: 'Finanzas personales, deudas, centrales de riesgo, arriendos, pensiones y derechos del consumidor.' },
  { title: 'Modelos listos para usar', text: 'Derechos de petición y quejas ante bancos, EPS y empresas de servicios.' },
  { title: '15 % de descuento', text: 'En los servicios de AVENZA PERSONAS, cuando necesite que hagamos la gestión por él.' },
  { title: 'Confidencialidad total', text: 'La empresa no conoce quién consulta ni sobre qué.' },
];

export const bienestarForCompany = [
  { title: 'Atraer y retener talento', text: 'Un beneficio de bienestar de bajo costo que ayuda a atraer, comprometer y retener a su equipo.' },
  { title: 'Informe trimestral', text: 'Cifras generales de uso y los temas más consultados, sin datos personales.' },
  { title: 'Beneficio no salarial', text: 'Cláusula modelo para pactarlo como no constitutivo de salario (art. 128 del Código Sustantivo del Trabajo).' },
  { title: 'Una sola factura', text: 'Una factura electrónica mensual por todos los trabajadores inscritos.' },
];

export const bienestarTopics = [
  'Finanzas personales y deudas',
  'Centrales de riesgo',
  'Reclamaciones de consumidor',
  'Arriendos',
  'Pensiones y seguridad social',
  'Trámites notariales y de documentos',
];

export const bienestarConditions = [
  'Mínimo 15 trabajadores por empresa. Sin cláusula de permanencia: cualquiera de las partes lo termina con aviso escrito de 30 días.',
  'La empresa entrega el listado de trabajadores inscritos y las partes firman un contrato de transmisión de datos personales (Ley 1581 de 2012).',
  'Ingresos y retiros se reportan antes del día 25 de cada mes y se reflejan en la factura del mes siguiente. Pago mensual anticipado, dentro de los cinco primeros días del mes.',
  'Una orientación por trabajador al mes, de hasta 20 minutos, con cita previa y no acumulable. No incluye documentos, gestiones ni representación: esos servicios se cotizan aparte con el 15 % de descuento.',
  'No se orienta sobre asuntos contra la empresa contratante, sus socios, directivos o empresas vinculadas (incluidos los laborales), procesos judiciales, asuntos penales, de familia ni de personas distintas del trabajador inscrito.',
  'La adopción de la cláusula de beneficio no salarial es decisión de la empresa, con su contador o asesor laboral.',
  'Valores más IVA, vigentes hasta el 31 de diciembre de 2027.',
];

export const bienestarPlanBonus =
  'Si su empresa contrata un plan Esencial, Empresarial o Corporativo por periodo semestral o anual, AVENZA BIENESTAR se incluye sin costo los dos primeros meses para hasta 20 trabajadores.';

export const bienestarFaqs = [
  { q: '¿La empresa sabe qué consultan sus trabajadores?', a: 'No. AVENZA LEX no informa a la empresa quién consulta ni sobre qué. La empresa recibe únicamente un informe trimestral con cifras generales y los temas más consultados.' },
  { q: '¿Cuánto cuesta AVENZA BIENESTAR?', a: 'Entre $19.900 y $29.900 + IVA por trabajador al mes, según el número de trabajadores inscritos. El mínimo es de 15 trabajadores y no hay cláusula de permanencia.' },
  { q: '¿Puede pactarse como beneficio no salarial?', a: 'Le entregamos una cláusula modelo para pactarlo como no constitutivo de salario (art. 128 del CST). Su adopción la decide la empresa con su contador o asesor laboral.' },
  { q: '¿Qué temas no cubre?', a: 'Asuntos contra la propia empresa, procesos judiciales, asuntos penales y de familia. En esos casos informamos al trabajador que no podemos orientarlo en ese asunto.' },
];
