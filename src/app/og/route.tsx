import { ImageResponse } from 'next/og';
import { LOGO_DATA_URI } from './logo-data';

/** Imagen Open Graph dinámica: /og?title=...  Usa el logotipo OFICIAL sobre placa blanca. */
export function GET(req: Request) {
  const url = new URL(req.url);
  const title = (url.searchParams.get('title') || 'Asesoría jurídica y empresarial para empresas y personas en Bogotá D.C.').slice(0, 110);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: 'linear-gradient(135deg,#060b22 0%,#111b47 60%,#1c2d50 100%)', color: '#fff', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex' }}>
          <div style={{ display: 'flex', background: '#fff', borderRadius: 18, padding: '16px 22px' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO_DATA_URI} width={220} height={103} alt="AVENZA LEX" />
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 60, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div style={{ display: 'flex', height: 6, width: 220, background: '#ab1926', borderRadius: 6 }} />
          <div style={{ display: 'flex', fontSize: 22, color: '#b5bdd8' }}>Empresas · Personas · Bienestar laboral · Bogotá</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { 'Cache-Control': 'public, max-age=86400, immutable' } },
  );
}
