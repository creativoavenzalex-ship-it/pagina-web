import { ImageResponse } from 'next/og';


/** Imagen Open Graph dinámica: /og?title=... */
export function GET(req: Request) {
  const title = (new URL(req.url).searchParams.get('title') || 'Asesoría legal empresarial por suscripción').slice(0, 110);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: 'linear-gradient(135deg,#060b22 0%,#111b47 60%,#26357a 100%)', color: '#fff', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <svg width="64" height="54" viewBox="0 0 100 84"><path d="M50 2 4 82h18L50 30l11 19h18L50 2Z" fill="#8e9bd3" /><path d="M22 66C40 46 66 36 98 34 72 42 52 52 36 70L22 66Z" fill="#e0213f" /></svg>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 34, letterSpacing: 6 }}><span>AVENZA</span><span style={{ color: '#ff4d63', marginLeft: 12 }}>LEX</span></div>
            <div style={{ fontSize: 15, letterSpacing: 6, color: '#8089a8' }}>LEGAL · NEGOCIOS · FINANZAS</div>
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 62, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: 'flex', height: 6, width: 220, background: '#c8102e', borderRadius: 6 }} />
      </div>
    ),
    { width: 1200, height: 630, headers: { 'Cache-Control': 'public, max-age=86400, immutable' } },
  );
}
