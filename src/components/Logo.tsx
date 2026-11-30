/**
 * Logotipo vectorial basado en el logotipo oficial (A azul con barrido rojo).
 * PENDIENTE: reemplazar por el SVG oficial cuando la marca lo entregue.
 */
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.84} viewBox="0 0 100 84" aria-hidden="true">
      <defs>
        <linearGradient id="lm-a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a4c9c" />
          <stop offset="1" stopColor="#1b2760" />
        </linearGradient>
        <linearGradient id="lm-r" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ff4d63" />
          <stop offset="1" stopColor="#c8102e" />
        </linearGradient>
      </defs>
      <path d="M50 2 4 82h18L50 30l11 19h18L50 2Z" fill="url(#lm-a)" />
      <path d="M22 66C40 46 66 36 98 34 72 42 52 52 36 70L22 66Z" fill="url(#lm-r)" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`brand${light ? ' on-light' : ''}`}>
      <LogoMark />
      <span className="brand-word">
        <span className="brand-name">
          AVENZA <b>LEX</b>
        </span>
        <span className="brand-tag">Legal · Negocios · Finanzas</span>
      </span>
    </span>
  );
}
