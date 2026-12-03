# AVENZA LEX — Sitio web

Sitio corporativo y centro de conocimiento de **AVENZA LEX S.A.S.** (Legal · Negocios · Finanzas).
Next.js 15 (App Router) + TypeScript + CSS propio, sin dependencias de UI. 45 páginas estáticas (SSG) + 2 rutas dinámicas (`/api/lead`, `/og`).

## Requisitos
- Node.js 20.9 o superior (probado con Node 26).

## Instalación y desarrollo
```bash
npm install
cp .env.example .env.local   # completa las variables
npm run dev                  # http://localhost:3100
```

## Producción local
```bash
npm run build && npm start   # http://localhost:3100
```

## Variables de entorno (`.env.example`)
| Variable | Dónde | Para qué |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | público | Dominio definitivo (canonical, sitemap, OG, schema). Por defecto `https://www.avenzalex.com`. |
| `NEXT_PUBLIC_GTM_ID` | público | Google Tag Manager. Vacío = `GTM-NGM3MCB6` (de `src/lib/site.ts`). Se carga siempre con Consent Mode v2 avanzado (todo en `denied` hasta que el visitante acepte). |
| `NEXT_PUBLIC_GA4_ID` | público | GA4 directo (solo si no usas GTM). |
| `NEXT_PUBLIC_GSC_VERIFICATION` | público | Meta de verificación de Search Console. |
| `LEAD_WEBHOOK_URL` | servidor | Opcional. URL que recibe cada formulario como JSON (Zapier, Make, n8n, correo). Vacío = el formulario valida y responde OK, y el lead solo queda en el log del servidor. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | público / servidor | Cloudflare Turnstile anti-spam (opcional, recomendado). |
| `ERROR_WEBHOOK_URL` | servidor | Opcional. Recibe errores del endpoint de formularios, sin datos personales. |

> Mientras no configures `LEAD_WEBHOOK_URL`, el canal de conversión principal es **WhatsApp**. El origen de cada clic a WhatsApp se mide con el evento `whatsapp_click` (no se muestra en el mensaje).

Fotos del blog: CC0, créditos en `docs/creditos-fotos.md`. Para cambiar una foto, reemplaza `public/img/blog/<slug>.jpg` (1200×675).

## Publicación (recomendado: Vercel)
1. Sube la carpeta a un repositorio privado de GitHub.
2. En Vercel: *New Project* → importa el repo → framework Next.js (detección automática).
3. Añade las variables de entorno de producción.
4. Conecta el dominio `avenzalex.com` y `www.avenzalex.com` (redirige el dominio sin www al canonical). HTTPS es automático.
5. En Google Search Console: verifica la propiedad y envía `https://www.avenzalex.com/sitemap.xml`.
6. En GTM: crea la etiqueta GA4 y los activadores de eventos personalizados (ver «Analítica»).

Alternativa: cualquier hosting Node (`npm run build && npm start`) detrás de HTTPS. Si usas varias instancias serverless, cambia el rate limiting en memoria (`src/lib/rate-limit.ts`) por Upstash Redis / Vercel KV.

Copias de seguridad: el sitio no guarda datos; el respaldo es el repositorio Git. Monitoreo: `ERROR_WEBHOOK_URL` + logs del hosting.

## Dónde se edita el contenido
| Archivo | Contenido |
|---|---|
| `src/lib/site.ts` | Datos institucionales, WhatsApp, redes, mostrar precios, oferta de lanzamiento |
| `src/content/plans.ts` | Planes, precios, tabla comparativa, exclusiones |
| `src/content/solutions.ts` | Servicios especializados (copy completo) y tarjetas «¿Qué necesitas resolver hoy?» |
| `src/content/faqs.ts` | Preguntas frecuentes |
| `src/content/categories.ts` | Categorías del centro de conocimiento |
| `src/content/articles/part*.ts` | 13 artículos (estructura en `src/content/types.ts`) |

Para publicar un artículo nuevo: añade un objeto `Article` a un archivo `part*.ts`. Se genera solo su URL, su tarjeta, el sitemap, el schema Article y los enlaces de categoría.

## Seguridad implementada
HTTPS + HSTS, CSP estricta, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`; validación con Zod en cliente **y** servidor; sanitización de entradas; React escapa la salida (sin `innerHTML` salvo JSON-LD escapado); verificación de origen (CSRF) en `/api/lead`; rate limiting (5 envíos / 10 min por IP); honeypot + tiempo mínimo de diligenciamiento; Turnstile opcional; límite de tamaño de petición; secretos solo en servidor; no se almacenan datos personales en el sitio.

## Analítica (eventos en `dataLayer`)
`cta_click`, `whatsapp_click`, `form_start`, `form_error`, `generate_lead` (conversión), `solution_view`, `article_read` (25/50/75/100 %), `search_resources`, `filter_resources`, `faq_open`, `plan_period_change`. Cada evento lleva `page_path` y `label`. Nunca se envían datos personales. Consent Mode v2 avanzado: inicia en `denied` y GTM/GA4 se cargan siempre; sin consentimiento solo envían señales sin cookies (redactadas) con las que Google modela conversiones. Al aceptar se habilitan `analytics_storage`, `ad_storage` y `ad_user_data`; `ad_personalization` queda siempre en `denied` (sin remarketing). La decisión se guarda en `localStorage.avz_consent_v2`.

## Pruebas realizadas (30-nov-2026, build de producción local)
- Build y `tsc` sin errores; 45 páginas estáticas.
- Formulario: errores por campo, envío correcto → `/gracias/`; captura de UTM.
- Endpoint: origen ajeno → 403; datos inválidos → 422 con mensajes; 6.º envío seguido → 429.
- Sin scroll horizontal a 375 px; menú móvil, barra CTA móvil y WhatsApp flotante.
- Lighthouse móvil (local): Inicio 95/100/100/100, Artículo 94/100/100/100, Planes 95/100/100/100 (Rendimiento/Accesibilidad/Buenas prácticas/SEO). Repite la medición en el dominio final.

Ver `docs/` para estrategia, mapa SEO y pendientes.
