/** Emblema plano (sin 3D): sol, cordillera y grano de cafe. */
export function KallpaEmblem({ size = 44 }: { size?: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden>
      <rect x="3" y="3" width="58" height="58" rx="17" fill="#E6482E" />
      <clipPath id="kf-clip">
        <rect x="3" y="3" width="58" height="58" rx="17" />
      </clipPath>
      <g clipPath="url(#kf-clip)">
        <circle cx="32" cy="25" r="11" fill="#F4A922" />
        <path d="M-2 50 L14 30 L22 40 L34 24 L48 42 L56 33 L66 50 L66 66 L-2 66 Z" fill="#1B4D3E" />
        <path d="M34 24 L29.5 31 L33 29.5 L35.5 32 L38 28.5Z" fill="#F4EEE2" />
        <path d="M14 30 L10.5 35.5 L13.5 34.5 L15.5 36.5 L17 33Z" fill="#F4EEE2" />
        <path d="M-2 56 L18 38 L30 52 L44 36 L66 58 L66 66 L-2 66 Z" fill="#18110E" />
      </g>
      <g transform="rotate(-28 32 47)">
        <ellipse cx="32" cy="47" rx="9.5" ry="12.5" fill="#6B3C20" />
        <path d="M32 35 C26.5 41 37.5 52 32 59" fill="none" stroke="#F4A922" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function KallpaLogo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  const word = light ? 'text-[#FAF6F0]' : 'text-[#2A170C]';

  if (compact) {
    return (
      <span className="inline-flex flex-col items-center gap-1 select-none">
        <KallpaEmblem size={44} />
        <span className={`font-display text-[24px] font-black tracking-[0.04em] leading-none ${word}`}>
          KALLPA
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <KallpaEmblem />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[26px] font-black tracking-[0.02em] ${word}`}>KALLPA</span>
        <span className="flex items-center gap-1.5 mt-1.5">
          <span className={`h-px w-3 ${light ? 'bg-[#F4A922]' : 'bg-[#E6482E]'}`} />
          <span className={`text-[8.5px] font-extrabold tracking-[0.3em] ${light ? 'text-[#F4A922]' : 'text-[#B5301A]'}`}>
            TOSTADURÍA URBANA
          </span>
        </span>
      </span>
    </span>
  );
}
