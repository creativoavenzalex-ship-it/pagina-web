import Image from 'next/image';

/**
 * Logotipo OFICIAL de AVENZA LEX.
 * Fuente: public/brand/logo-avenza-lex-oficial.pdf (entregado por la marca).
 * Regla de marca: el logotipo no se redibuja, no se recolorea ni se reemplaza por texto.
 * Sobre fondos oscuros se presenta sobre una placa blanca (variant="plate").
 */
const LOGO_SRC = '/brand/logo-avenza-lex.png'; // 1200 × 562, fondo transparente
const RATIO = 1200 / 562;

export function Logo({
  height = 52,
  variant = 'plain',
  priority = false,
}: {
  height?: number;
  variant?: 'plain' | 'plate';
  priority?: boolean;
}) {
  return (
    <span className={`brand${variant === 'plate' ? ' brand-plate' : ''}`}>
      <Image
        src={LOGO_SRC}
        alt="AVENZA LEX · Legal, Negocios, Finanzas"
        width={Math.round(height * RATIO)}
        height={height}
        priority={priority}
      />
    </span>
  );
}
