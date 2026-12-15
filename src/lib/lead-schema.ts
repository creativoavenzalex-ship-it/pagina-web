import { z } from 'zod';

export const interestOptions = [
  { value: 'diagnostico', label: 'Empresa · Diagnóstico legal gratuito' },
  { value: 'plan-esencial', label: 'Empresa · Plan Esencial (hasta 10 trabajadores)' },
  { value: 'plan-empresarial', label: 'Empresa · Plan Empresarial (11 a 50 trabajadores)' },
  { value: 'plan-corporativo', label: 'Empresa · Plan Corporativo (51 a 200 trabajadores)' },
  { value: 'plan-gran-empresa', label: 'Empresa · Plan Gran Empresa (más de 200 trabajadores)' },
  { value: 'auditoria-m65', label: 'Empresa · Auditoría de liquidaciones (Método M65)' },
  { value: 'cobro-cartera', label: 'Empresa · Cobro de cartera' },
  { value: 'disciplinario', label: 'Empresa · Descargos y procesos disciplinarios' },
  { value: 'persona', label: 'Persona · Orientación general' },
  { value: 'persona-deudas', label: 'Persona · Deudas y finanzas personales' },
  { value: 'persona-centrales', label: 'Persona · Centrales de riesgo' },
  { value: 'persona-pensiones', label: 'Persona · Pensiones' },
  { value: 'persona-exterior', label: 'Persona · Trámites desde el exterior' },
  { value: 'persona-consumidor', label: 'Persona · Reclamos de consumidor' },
  { value: 'persona-arriendos', label: 'Persona · Arriendos' },
  { value: 'no-se', label: 'No estoy seguro, necesito orientación' },
] as const;

const interestValues = interestOptions.map((o) => o.value) as [string, ...string[]];

/** Formulario corto (brief 12/12/2026): nombre, WhatsApp y «Empresa o persona»; a las empresas se les pregunta el número de trabajadores. */
export const kindOptions = [
  { value: 'empresa', label: 'Empresa' },
  { value: 'persona', label: 'Persona' },
] as const;

export const workersOptions = [
  { value: 'hasta-10', label: 'Hasta 10 (microempresa)' },
  { value: '11-50', label: 'De 11 a 50 (pequeña empresa)' },
  { value: '51-200', label: 'De 51 a 200 (mediana empresa)' },
  { value: 'mas-200', label: 'Más de 200 (gran empresa)' },
] as const;

/** Elimina caracteres de control y etiquetas; recorta espacios. */
export const clean = (s: string) =>
  s
    .normalize('NFKC')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .replace(/\s{3,}/g, '  ')
    .trim();

const text = (min: number, max: number, msg: string) =>
  z
    .string({ error: msg })
    .transform(clean)
    .pipe(z.string().min(min, msg).max(max, `Máximo ${max} caracteres.`));

export const leadSchema = z.object({
  name: text(3, 80, 'Escriba su nombre completo.').refine((v) => /^[\p{L}\s.'-]+$/u.test(v), 'Use solo letras en su nombre.'),
  phone: z
    .string()
    .transform((v) => v.replace(/[^\d+]/g, ''))
    .pipe(z.string().regex(/^(\+?57)?3\d{9}$|^(\+?57)?60\d{8}$|^\+\d{8,15}$/, 'Escriba un celular válido, por ejemplo 310 123 4567.')),
  kind: z.enum(['empresa', 'persona'], { error: 'Indique si es empresa o persona.' }),
  workers: z.enum(['', 'hasta-10', '11-50', '51-200', 'mas-200']).optional().default(''),
  email: z
    .string()
    .transform(clean)
    .pipe(z.union([z.literal(''), z.string().email('Escriba un correo válido, por ejemplo nombre@empresa.com.').max(120)]))
    .optional()
    .default(''),
  company: text(0, 100, '').optional().default(''),
  interest: z.enum(interestValues, { error: 'Seleccione qué necesita.' }).optional().default('no-se'),
  message: text(0, 600, '').optional().default(''),
  consentData: z.literal(true, { error: 'Debe autorizar el tratamiento de datos para que podamos contactarle.' }),
  consentMarketing: z.boolean().optional().default(false),
  // Atribución
  pageUrl: z.string().max(300).optional().default(''),
  channel: z.string().max(60).optional().default('web'),
  utm_source: z.string().max(120).optional().default(''),
  utm_medium: z.string().max(120).optional().default(''),
  utm_campaign: z.string().max(120).optional().default(''),
  utm_content: z.string().max(120).optional().default(''),
  utm_term: z.string().max(120).optional().default(''),
  landing: z.string().max(200).optional().default(''),
  referrer: z.string().max(200).optional().default(''),
  // Anti-spam
  website: z.string().max(0).optional().default(''), // honeypot: debe ir vacío
  startedAt: z.number().optional(),
  turnstileToken: z.string().max(4096).optional(),
});

export type LeadInput = z.input<typeof leadSchema>;
export type Lead = z.output<typeof leadSchema>;
