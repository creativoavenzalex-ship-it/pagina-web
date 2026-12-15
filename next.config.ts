import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV !== 'production';

/**
 * Content-Security-Policy.
 * Permite únicamente lo necesario: GTM (GTM-NGM3MCB6) con GA4 y Google Ads (conversiones), y Cloudflare Turnstile.
 * Dominios de Google Ads según la guía de CSP de Google Tag Manager, incluido google.com.co para Colombia.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${isDev ? "'unsafe-eval'" : ''} https://www.googletagmanager.com https://*.google-analytics.com https://www.googleadservices.com https://www.google.com https://googleads.g.doubleclick.net https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.google-analytics.com https://www.googletagmanager.com https://*.g.doubleclick.net https://www.google.com https://www.google.com.co https://www.googleadservices.com",
  "font-src 'self' data:",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://www.google.com https://www.google.com.co https://www.googleadservices.com https://*.doubleclick.net https://pagead2.googlesyndication.com",
  'frame-src https://challenges.cloudflare.com https://www.googletagmanager.com https://td.doubleclick.net',
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
]
  .filter(Boolean)
  .join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  trailingSlash: true,
  images: { formats: ['image/avif', 'image/webp'] },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      {
        source: '/brand/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
  async redirects() {
    // Redirecciones 301 para URLs previsibles / antiguas.
    return [
      { source: '/blog', destination: '/recursos/', permanent: true },
      { source: '/blog/:slug', destination: '/recursos/:slug/', permanent: true },
      { source: '/planes', destination: '/soluciones/planes/', permanent: true },
      { source: '/contactanos', destination: '/contacto/', permanent: true },
      { source: '/afiliate', destination: '/soluciones/planes/', permanent: true },
      { source: '/faq', destination: '/preguntas-frecuentes/', permanent: true },
      // AVENZA HOGAR y AVENZA BIENESTAR salieron del sitio (brief del 12/12/2026).
      { source: '/personas/plan-hogar', destination: '/personas/', permanent: true },
      { source: '/personas/plan-hogar/', destination: '/personas/', permanent: true },
      { source: '/bienestar-laboral', destination: '/soluciones/', permanent: true },
      { source: '/bienestar-laboral/', destination: '/soluciones/', permanent: true },
    ];
  },
};

export default nextConfig;
