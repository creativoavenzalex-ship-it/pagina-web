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

const display = Sora({ subsets: ['latin'], variable: '--f-display', display: 'swap', weight: ['500', '600', '700'] });
const body = Inter({ subsets: ['latin'], variable: '--f-body', display: 'swap' });
const brand = Marcellus({ subsets: ['latin'], variable: '--f-brand', display: 'swap', weight: '400' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--f-mono', display: 'swap', weight: ['400', '500'] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'AVENZA LEX | Asesoría legal empresarial por suscripción',
    template: '%s | AVENZA LEX',
  },
  description:
    'Asesoría jurídica para empresas por suscripción en Colombia: consultas y documentos ilimitados, línea directa por WhatsApp y respuesta en 48, 24 o 12 horas hábiles.',
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  formatDetection: { telephone: false },
  icons: { icon: '/icon.svg', apple: '/brand/logo-avenza-lex.png' },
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
