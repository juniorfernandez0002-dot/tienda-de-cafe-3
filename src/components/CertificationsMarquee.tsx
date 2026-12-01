import { useLang } from '../context/LangContext';

const CERTS = [
  { src: '/certifications/logo-organico-inter.webp', alt: 'Certificación Orgánica Internacional' },
  { src: '/certifications/logo-organico-nacional.svg', alt: 'Certificación Orgánica Nacional' },
  { src: '/certifications/logo-wfto.svg', alt: 'World Fair Trade Organization (WFTO)' },
  { src: '/certifications/logotipo-eko-palomar.svg', alt: 'Cooperativa Eko-Palomar' },
  { src: '/certifications/logotipo-em-microorganismos-eficaces.svg', alt: 'EM y Microorganismos Eficaces' },
  { src: '/certifications/logo-ab.svg', alt: 'Agriculture Biologique (AB)' },
];

export function CertificationsMarquee() {
  const { tr } = useLang();
  const repeated = [...CERTS, ...CERTS, ...CERTS];

  return (
    <section
      aria-label={tr('Certificaciones', 'Certifications')}
      className="relative z-10 border-y border-stone-200/70 bg-white py-8"
    >
      <div className="max-w-7xl mx-auto px-4 mb-5 text-center">
        <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#7A6A60]">
          {tr('Certificaciones y Avales de Origen', 'Certifications & Origin Seals')}
        </span>
      </div>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <ul className="animate-marquee items-center gap-4 [animation-duration:38s]">
          {repeated.map((c, idx) => (
            <li
              key={`${c.src}-${idx}`}
              className="flex h-20 w-32 shrink-0 items-center justify-center rounded-2xl bg-[#F7F5EE] border border-stone-200/60 px-3 md:h-24 md:w-40 shadow-xs"
            >
              <img
                alt={idx < CERTS.length ? c.alt : ''}
                loading="lazy"
                width={146}
                height={122}
                decoding="async"
                className="max-h-[78%] w-auto object-contain"
                src={c.src}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
