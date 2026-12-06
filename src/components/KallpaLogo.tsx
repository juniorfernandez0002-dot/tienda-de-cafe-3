/** Emblema oficial de CHAMAYO: 3 picos andinos, cima nevada y río en S. */
export function KallpaEmblem({ size = 44, light = false }: { size?: number; light?: boolean }) {
  const bgCircle = light ? '#F5F0E6' : '#141416';
  const fgStroke = light ? '#141416' : '#F5F0E6';

  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden>
      <circle cx="60" cy="60" r="56" fill={bgCircle} />
      <g transform="translate(10, 10)">
        <path
          d="M16 56 L30 37 L43 54"
          fill="none"
          stroke={fgStroke}
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M57 54 L70 37 L84 56"
          fill="none"
          stroke={fgStroke}
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M35 56 L50 28 L65 56"
          fill="none"
          stroke={fgStroke}
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M43 41 L50 28 L57 41 L53 38 L50 42 L47 38 Z" fill={fgStroke} />
        <path
          d="M48 58 C38 62, 34 69, 46 73 C59 77, 56 86, 31 85 C46 92, 68 88, 66 76 C64 68, 46 67, 45 62 C44 60, 47 59, 51 58 Z"
          fill={fgStroke}
        />
      </g>
    </svg>
  );
}

export function KallpaLogo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  const word = light ? 'text-[#FAF6F0]' : 'text-[#2A170C]';

  if (compact) {
    return (
      <span className="inline-flex flex-col items-center gap-1 select-none">
        <KallpaEmblem size={44} light={light} />
        <span
          className={`text-[24px] font-bold tracking-[0.04em] leading-none ${word}`}
          style={{ fontFamily: "'Oswald', sans-serif" }}
        >
          CHAMAYO
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <KallpaEmblem light={light} />
      <span className="flex flex-col leading-none">
        <span
          className={`text-[28px] font-bold tracking-[0.04em] ${word}`}
          style={{ fontFamily: "'Oswald', sans-serif" }}
        >
          CHAMAYO
        </span>
        <span className="flex items-center gap-1.5 mt-1.5">
          <span className={`h-px w-3 ${light ? 'bg-[#F4A922]' : 'bg-[#C47A45]'}`} />
          <span className={`text-[8.5px] font-extrabold tracking-[0.26em] ${light ? 'text-[#F4A922]' : 'text-[#C47A45]'}`}>
            CAFÉ DE CHANCHAMAYO · PERÚ
          </span>
        </span>
      </span>
    </span>
  );
}
