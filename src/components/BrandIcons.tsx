import { BRAND_PATHS } from './brandPaths';

type BrandName = keyof typeof BRAND_PATHS;

export function BrandIcon({ name, size = 20, color }: { name: BrandName; size?: number; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={color ?? 'currentColor'} aria-hidden>
      <path d={BRAND_PATHS[name].path} />
    </svg>
  );
}

export function brandHex(name: BrandName) {
  return BRAND_PATHS[name].hex;
}

/** Marca Mastercard: dos circulos oficiales con interseccion. */
export function MastercardMark({ height = 24 }: { height?: number }) {
  return (
    <svg viewBox="0 0 48 30" height={height} aria-label="Mastercard" role="img">
      <circle cx="17" cy="15" r="13" fill="#EB001B" />
      <circle cx="31" cy="15" r="13" fill="#F79E1B" />
      <path d="M24 4.2a13 13 0 0 1 0 21.6 13 13 0 0 1 0-21.6z" fill="#FF5F00" />
    </svg>
  );
}

/** Insignia Yape (morado de marca). */
export function YapeBadge() {
  return (
    <span
      className="inline-flex items-center justify-center h-9 w-[74px] rounded-md font-black text-[17px] lowercase tracking-tight text-white"
      style={{ backgroundColor: '#742284' }}
      role="img"
      aria-label="Yape"
    >
      yape
    </span>
  );
}

/** Insignia Plin (celeste a azul de marca). */
export function PlinBadge() {
  return (
    <span
      className="inline-flex items-center justify-center h-9 w-[74px] rounded-md font-black text-[17px] lowercase tracking-tight text-white"
      style={{ backgroundImage: 'linear-gradient(90deg,#00C8D7,#2B6BFF)' }}
      role="img"
      aria-label="Plin"
    >
      plin
    </span>
  );
}
