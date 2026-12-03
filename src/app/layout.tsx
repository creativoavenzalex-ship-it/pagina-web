import type { Metadata, Viewport } from 'next';
import { Inter, Sora, Marcellus, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Reveal } from '@/components/Reveal';
import { FloatingCta } from '@/components/FloatingCta';
import { Analytics } from '@/components/Analytics';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL, site } from '@/lib/site';
import { organizationSchema } from '@/lib/seo';
import { tagBootstrap, tagSrc } from '@/lib/tags';

const display = Sora({ subsets: ['latin'], variable: '--f-display', display: 'swap', weight: ['500', '600', '700'] });
const body = Inter({ subsets: ['latin'], variable: '--f-body', display: 'swap' });
const brand = Marcellus({ subsets: ['latin'], variable: '--f-brand', display: 'swap', weight: '400' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--f-mono', display: 'swap', weight: ['400', '500'] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'AVENZA LEX | Abogados para empresas y personas en Bogotá',
    template: '%s | AVENZA LEX',
  },
  description:
    'Abogados en Bogotá para empresas y personas: planes jurídicos por suscripción desde $666.000 + IVA, deudas, pensiones, trámites y bienestar laboral.',
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  formatDetection: { telephone: false },
  other: {
    'facebook-domain-verification': 'tkp6phj2yagf57y7ghjwoo9na3l9pc',
  },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
};

export const viewport: Viewport = {
  themeColor: '#060b22',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" className={`no-js ${display.variable} ${body.variable} ${brand.variable} ${mono.variable}`}>
      <head>
        {/* Etiqueta de Google (GTM-NGM3MCB6) con Consent Mode v2: ver src/lib/tags.ts */}
        <script dangerouslySetInnerHTML={{ __html: tagBootstrap }} />
        {tagSrc && <script defer src={tagSrc} />}
      </head>
      <body>
        <a href="#main" className="skip-link">Saltar al contenido</a>
        <JsonLd data={organizationSchema()} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingCta />
        <Reveal />
        <Analytics />
      </body>
    </html>
  );
}
