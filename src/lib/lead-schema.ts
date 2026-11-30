import { z } from 'zod';

export const interestOptions = [
  { value: 'diagnostico', label: 'Diagnóstico legal gratuito' },
  { value: 'plan-esencial', label: 'Plan Esencial (hasta 10 trabajadores)' },
  { value: 'plan-empresarial', label: 'Plan Empresarial (11 a 50 trabajadores)' },
  { value: 'plan-corporativo', label: 'Plan Corporativo (más de 50 trabajadores)' },
  { value: 'auditoria-m65', label: 'Auditoría de liquidaciones (Método M65)' },
  { value: 'cobro-cartera', label: 'Cobro de cartera' },
  { value: 'disciplinario', label: 'Descargos y procesos disciplinarios' },
  { value: 'no-se', label: 'No estoy seguro, necesito orientación' },
] as const;

const interestValues = interestOptions.map((o) => o.value) as [string, ...string[]];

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
    .string({ required_error: msg })
    .transform(clean)
    .pipe(z.string().min(min, msg).max(max, `Máximo ${max} caracteres.`));

export const leadSchema = z.object({
  name: text(3, 80, 'Escribe tu nombre completo.').refine((v) => /^[\p{L}\s.'-]+$/u.test(v), 'Usa solo letras en tu nombre.'),
  phone: z
    .string()
    .transform((v) => v.replace(/[^\d+]/g, ''))
    .pipe(z.string().regex(/^(\+?57)?3\d{9}$|^(\+?57)?60\d{8}$|^\+\d{8,15}$/, 'Escribe un celular válido, por ejemplo 310 123 4567.')),
  email: z.string().transform(clean).pipe(z.string().email('Escribe un correo válido, por ejemplo nombre@empresa.com.').max(120)),
  company: text(0, 100, '').optional().default(''),
  interest: z.enum(interestValues, { errorMap: () => ({ message: 'Selecciona qué necesitas.' }) }),
  message: text(10, 600, 'Cuéntanos brevemente qué necesitas (mínimo 10 caracteres).'),
  consentData: z.literal(true, { errorMap: () => ({ message: 'Debes autorizar el tratamiento de datos para que podamos contactarte.' }) }),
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
