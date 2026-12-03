# Cómo publicar AVENZA LEX en Vercel

Hay dos formas. Ambas dejan el sitio al aire con HTTPS gratis en una dirección `.vercel.app`, y luego puedes conectar `avenzalex.com`.

---

## Opción A — Doble clic (la más rápida)

Necesitas **Node.js** instalado (https://nodejs.org, versión LTS) y una cuenta gratuita en https://vercel.com.

1. Abre esta carpeta (`avenza-lex-web`) en Finder.
2. Haz **doble clic en `PUBLICAR-EN-VERCEL.command`**.
   - Si macOS dice que no se puede abrir: clic derecho → **Abrir** → **Abrir**.
3. Se abre la Terminal, instala, comprueba que el sitio compila y sube a Vercel.
4. La primera vez se abre el navegador para **iniciar sesión en Vercel**. Después la Terminal hace unas preguntas:
   - *Set up and deploy?* → `Y`
   - *Which scope?* → Enter (tu cuenta)
   - *Link to existing project?* → `N`
   - *Project name?* → `avenza-lex` (o Enter)
   - *In which directory is your code located?* → Enter (`./`)
   - *Want to modify these settings?* → `N`
5. Al terminar verás una URL tipo `https://avenza-lex.vercel.app`. **Ese es el sitio en línea.**

Para publicar cambios en el futuro, vuelve a hacer doble clic en el mismo archivo.

---

## Opción B — Desde la web de Vercel (sin Terminal)

1. Crea un repositorio **privado** en https://github.com/new (nombre: `avenza-lex-web`).
2. Descomprime `avenza-lex-web-vercel.zip`, entra a la carpeta y en GitHub usa **«uploading an existing file»**: arrastra **todo el contenido** de la carpeta (incluida la subcarpeta `src` y `public`) y pulsa **Commit changes**.
3. En https://vercel.com/new → **Import** el repositorio → Vercel detecta Next.js solo → **Deploy**.
4. En 1–2 minutos tendrás la URL `.vercel.app`. Cada cambio que subas a GitHub se publica solo.

---

## Después de publicar (recomendado)

### Conectar el dominio avenzalex.com
Vercel → tu proyecto → **Settings → Domains** → agrega `www.avenzalex.com` y `avenzalex.com`.
Vercel te muestra los registros DNS (un `A` y un `CNAME`) que debes poner donde compraste el dominio. Marca `www.avenzalex.com` como principal.

### Variables de entorno (Settings → Environment Variables)
| Variable | Valor | ¿Obligatoria? |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://www.avenzalex.com` | Sí, si el dominio es otro distinto |
| `NEXT_PUBLIC_GTM_ID` | `GTM-NGM3MCB6` | Opcional: si se deja vacío, el sitio ya usa GTM-NGM3MCB6 |
| `NEXT_PUBLIC_GSC_VERIFICATION` | código de Search Console | Opcional |
| `LEAD_WEBHOOK_URL` | URL de Zapier/Make/n8n que recibe los formularios | Recomendada |

Después de agregar o cambiar variables: **Deployments → ⋯ → Redeploy**.

> **Importante sobre el formulario:** sin `LEAD_WEBHOOK_URL`, el formulario responde bien al visitante pero la solicitud solo queda en los registros de Vercel (Deployments → Logs). Mientras tanto, el canal principal de contacto es WhatsApp, que funciona desde el primer momento.

### Google
1. Search Console → agrega la propiedad del dominio → envía `https://www.avenzalex.com/sitemap.xml`.
2. Si usas Tag Manager, pon el ID en `NEXT_PUBLIC_GTM_ID`.
