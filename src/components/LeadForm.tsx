'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { interestOptions, leadSchema } from '@/lib/lead-schema';
import { getAttribution, track } from '@/lib/analytics';
import { whatsappLink } from '@/lib/site';
import { Icon, Arrow } from './Icon';

const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type Errors = Partial<Record<string, string>>;

export function LeadForm({
  defaultInterest = 'diagnostico',
  source = 'form',
  title = 'Cuéntenos su caso',
  subtitle = 'Le respondemos en horas hábiles con una orientación inicial gratuita: 20 minutos para empresas y 15 minutos para personas.',
}: {
  defaultInterest?: string;
  source?: string;
  title?: string;
  subtitle?: string;
}) {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState('');
  const [sending, setSending] = useState(false);
  const started = useRef<number | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const onFocus = () => {
    if (!started.current) {
      started.current = Date.now();
      track('form_start', { form: source });
    }
  };

  const collect = () => {
    const fd = new FormData(formRef.current!);
    const attr = getAttribution();
    return {
      name: String(fd.get('name') || ''),
      phone: String(fd.get('phone') || ''),
      email: String(fd.get('email') || ''),
      company: String(fd.get('company') || ''),
      interest: String(fd.get('interest') || ''),
      message: String(fd.get('message') || ''),
      consentData: fd.get('consentData') === 'on' ? true : undefined,
      consentMarketing: fd.get('consentMarketing') === 'on',
      website: String(fd.get('website') || ''),
      turnstileToken: String(fd.get('cf-turnstile-response') || '') || undefined,
      startedAt: started.current ?? undefined,
      pageUrl: window.location.href.split('#')[0].slice(0, 300),
      channel: source,
      ...attr,
    };
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const data = collect();
    const parsed = leadSchema.safeParse(data);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const i of parsed.error.issues) {
        const k = String(i.path[0]);
        if (!errs[k]) errs[k] = i.message;
      }
      setErrors(errs);
      track('form_error', { form: source, fields: Object.keys(errs).join(',') });
      const first = formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }
    setErrors({});
    setSending(true);
    try {
      const res = await fetch('/api/lead/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const out = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fieldErrors?: Errors };
      if (!res.ok || !out.ok) {
        if (out.fieldErrors) setErrors(out.fieldErrors);
        setFormError(out.error || 'No pudimos enviar su solicitud. Intente de nuevo o escríbanos por WhatsApp.');
        track('form_error', { form: source, status: res.status });
        return;
      }
      track('generate_lead', { form: source, interest: parsed.data.interest, consent_marketing: parsed.data.consentMarketing });
      router.push(`/gracias/?i=${encodeURIComponent(parsed.data.interest)}`);
    } catch {
      setFormError('Parece que no hay conexión. Intente de nuevo o escríbanos por WhatsApp.');
    } finally {
      setSending(false);
    }
  };

  const field = (name: string) => ({
    'data-invalid': errors[name] ? true : undefined,
  });
  const err = (name: string) =>
    errors[name] ? (
      <span className="err" id={`${source}-${name}-err`} role="alert">
        <Icon name="alert" size={14} /> {errors[name]}
      </span>
    ) : null;
  const aria = (name: string) => ({
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${source}-${name}-err` : undefined,
  });

  return (
    <div className="form-card" id="formulario">
      <h3>{title}</h3>
      <p className="sub">{subtitle}</p>
      <form ref={formRef} onSubmit={onSubmit} onFocus={onFocus} noValidate className="form-grid">
        <div className="field" {...field('name')}>
          <label htmlFor={`${source}-name`}>Nombre completo</label>
          <input id={`${source}-name`} name="name" autoComplete="name" required maxLength={80} {...aria('name')} />
          {err('name')}
        </div>
        <div className="field" {...field('phone')}>
          <label htmlFor={`${source}-phone`}>Celular / WhatsApp</label>
          <input id={`${source}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="310 123 4567" required maxLength={20} {...aria('phone')} />
          {err('phone')}
        </div>
        <div className="field" {...field('email')}>
          <label htmlFor={`${source}-email`}>Correo electrónico</label>
          <input id={`${source}-email`} name="email" type="email" inputMode="email" autoComplete="email" required maxLength={120} {...aria('email')} />
          {err('email')}
        </div>
        <div className="field" {...field('company')}>
          <label htmlFor={`${source}-company`}>
            Empresa <span className="opt">(si aplica)</span>
          </label>
          <input id={`${source}-company`} name="company" autoComplete="organization" maxLength={100} />
        </div>
        <div className="field full" {...field('interest')}>
          <label htmlFor={`${source}-interest`}>¿En qué le ayudamos?</label>
          <select id={`${source}-interest`} name="interest" defaultValue={defaultInterest} required {...aria('interest')}>
            {interestOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {err('interest')}
        </div>
        <div className="field full" {...field('message')}>
          <label htmlFor={`${source}-message`}>Cuéntenos brevemente su situación</label>
          <textarea id={`${source}-message`} name="message" required maxLength={600} {...aria('message')} />
          <span className="hint">No incluya datos sensibles (salud, procesos penales, documentos de identidad). Los revisaremos en la conversación.</span>
          {err('message')}
        </div>

        <div className="hp" aria-hidden="true">
          <label htmlFor={`${source}-website`}>No llenar este campo</label>
          <input id={`${source}-website`} name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="field full" {...field('consentData')}>
          <label className="check">
            <input type="checkbox" name="consentData" required {...aria('consentData')} />
            <span>
              Autorizo a AVENZA LEX S.A.S. a tratar mis datos personales para atender esta solicitud, conforme a la{' '}
              <Link href="/politica-de-tratamiento-de-datos/" target="_blank">
                Política de Tratamiento de Datos
              </Link>{' '}
              (Ley 1581 de 2012).
            </span>
          </label>
          {err('consentData')}
        </div>
        <div className="field full">
          <label className="check">
            <input type="checkbox" name="consentMarketing" />
            <span>
              <span className="opt">(Opcional)</span> Acepto recibir información comercial, alertas legales y novedades de AVENZA LEX por
              WhatsApp o correo. Puedo retirar esta autorización en cualquier momento.
            </span>
          </label>
        </div>

        {TURNSTILE_KEY && (
          <div className="full">
            <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
            <div className="cf-turnstile" data-sitekey={TURNSTILE_KEY} data-language="es" />
          </div>
        )}

        {formError && (
          <div className="form-alert full" role="alert">
            {formError}
          </div>
        )}

        <div className="form-foot full">
          <button className="btn btn-block" type="submit" disabled={sending}>
            {sending ? (
              <>
                <span className="spinner" aria-hidden="true" /> Enviando…
              </>
            ) : (
              <>
                Hablar con AVENZA LEX <Arrow />
              </>
            )}
          </button>
          <div className="or">o, si prefiere</div>
          <a
            className="btn btn-wa btn-block"
            href={whatsappLink({ source: `${source}-wa` })}
            target="_blank"
            rel="noopener noreferrer"
            data-track="whatsapp_click"
            data-track-label={`${source}_form`}
          >
            <Icon name="whatsapp" size={18} /> Escribir por WhatsApp
          </a>
        </div>
      </form>
    </div>
  );
}
