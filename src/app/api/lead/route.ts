import { NextResponse, type NextRequest } from 'next/server';
import { leadSchema } from '@/lib/lead-schema';
import { rateLimit } from '@/lib/rate-limit';
import { SITE_URL } from '@/lib/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BYTES = 8 * 1024;

function json(status: number, body: object, extra: Record<string, string> = {}) {
  return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store', ...extra } });
}

async function reportError(message: string) {
  const url = process.env.ERROR_WEBHOOK_URL;
  if (!url) return;
  // Sin datos personales.
  await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: `[avenzalex.com /api/lead] ${message}` }),
  }).catch(() => {});
}

export async function POST(req: NextRequest) {
  // 1) Protección CSRF: solo se aceptan solicitudes del mismo origen.
  const origin = req.headers.get('origin');
  const host = req.headers.get('host');
  const allowed = new Set([SITE_URL, host ? `https://${host}` : '', host ? `http://${host}` : ''].filter(Boolean));
  if (!origin || !allowed.has(origin)) return json(403, { ok: false, error: 'Origen no permitido.' });
  if (!req.headers.get('content-type')?.includes('application/json')) return json(415, { ok: false, error: 'Formato no admitido.' });

  // 2) Rate limiting por IP.
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'local';
  const rl = rateLimit(`lead:${ip}`);
  if (!rl.ok) return json(429, { ok: false, error: 'Has enviado varias solicitudes. Intenta de nuevo en unos minutos o escríbenos por WhatsApp.' }, { 'Retry-After': String(rl.retryAfter) });

  // 3) Tamaño y parseo.
  const raw = await req.text();
  if (raw.length > MAX_BYTES) return json(413, { ok: false, error: 'Solicitud demasiado grande.' });
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: 'Solicitud no válida.' });
  }

  // 4) Validación y sanitización en servidor (independiente del navegador).
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0] ?? 'form');
      if (!fieldErrors[k]) fieldErrors[k] = issue.message;
    }
    // El honeypot no revela que fue detectado.
    if (fieldErrors.website) return json(200, { ok: true });
    return json(422, { ok: false, error: 'Revisa los campos marcados.', fieldErrors });
  }
  const lead = parsed.data;

  // 5) Anti-spam: tiempo mínimo de diligenciamiento.
  if (lead.startedAt && Date.now() - lead.startedAt < 2500) return json(200, { ok: true });

  // 6) Cloudflare Turnstile (si está configurado).
  if (process.env.TURNSTILE_SECRET_KEY) {
    const v = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY, response: lead.turnstileToken || '', remoteip: ip }),
    })
      .then((r) => r.json() as Promise<{ success: boolean }>)
      .catch(() => ({ success: false }));
    if (!v.success) return json(400, { ok: false, error: 'No pudimos verificar el envío. Recarga la página e inténtalo de nuevo.' });
  }

  // 7) Entrega opcional a un webhook (correo, Zapier/Make, etc.). No se almacena nada en este servidor.
  const hook = process.env.LEAD_WEBHOOK_URL;
  if (!hook) {
    console.info('[lead] Prospecto válido recibido (sin LEAD_WEBHOOK_URL). Interés:', lead.interest);
    return json(200, { ok: true });
  }
  try {
    const { website, turnstileToken, startedAt, ...data } = lead;
    void website; void turnstileToken; void startedAt;
    // La hoja de Apps Script tiene columnas fijas: «Empresa o persona» y el número de trabajadores van en la columna «Empresa».
    const workersLabel: Record<string, string> = { 'hasta-10': 'hasta 10', '11-50': '11 a 50', '51-200': '51 a 200', 'mas-200': 'más de 200' };
    const segment = data.kind === 'empresa' ? `Empresa${data.workers ? ` · ${workersLabel[data.workers]} trabajadores` : ''}` : 'Persona';
    data.company = data.company ? `${segment} · ${data.company}` : segment;
    const r = await fetch(hook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw new Error(`webhook ${r.status}`);
    return json(200, { ok: true });
  } catch (err) {
    await reportError(err instanceof Error ? err.message : 'Error al entregar el prospecto');
    return json(502, { ok: false, error: 'No pudimos registrar su solicitud. Escríbanos por WhatsApp y le atendemos de inmediato.' });
  }
}

export function GET() {
  return json(405, { ok: false }, { Allow: 'POST' });
}
