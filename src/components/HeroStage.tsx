import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence, motion, useMotionValue, useSpring, useTransform,
} from 'framer-motion';
import { ArrowRight, Flame, ShoppingBag } from 'lucide-react';
import { KALLPA_PRODUCTS } from '../data/kallpaData';
import { useStore } from '../context/StoreContext';
import { useLang } from '../context/LangContext';

interface Stage {
  slug: string;
  word: string;
  bg: string;
  bgImage?: string;
  ink: string;
  accent: string;
  chip: string;
  cut: string;
  headline: string;
  headlineEn: string;
  italic: string;
  italicEn: string;
  blurb: string;
  blurbEn: string;
  sticker: string;
  stickerEn: string;
}

const STAGES: Stage[] = [
  {
    slug: 'fuego-espresso', word: 'FUEGO', bg: '#E6482E', bgImage: '/images/chamayo/fondofuego.webp', ink: '#FAF6F0', accent: '#F4A922',
    chip: '#18110E', cut: '/images/chamayo/cut-fuego.webp',
    headline: 'Despierta con', headlineEn: 'Wake up to',
    italic: 'un café diferente.', italicEn: 'a different coffee.',
    blurb: 'Café Honey Amarillo de Chanchamayo. Una variedad especial para disfrutar en cada preparación.',
    blurbEn: 'Yellow Honey coffee from Chanchamayo. A special variety to enjoy in every brew.',
    sticker: 'PARA PASAR', stickerEn: 'PARA PASAR',
  },
  {
    slug: 'selva-alta-chanchamayo', word: 'SELVA', bg: '#1B4D3E', bgImage: '/images/chamayo/altura-background.webp', ink: '#FAF6F0', accent: '#F4A922',
    chip: '#F4A922', cut: '/images/chamayo/cut-selva.webp',
    headline: 'El café que acompaña', headlineEn: 'The coffee that fits',
    italic: 'cada momento.', italicEn: 'every moment.',
    blurb: 'Café Gourmet Blend de Chanchamayo. Una alternativa versátil para disfrutar en casa y todos los días.',
    blurbEn: 'Gourmet Blend coffee from Chanchamayo. A versatile choice to enjoy at home every day.',
    sticker: 'MÁS VENDIDO', stickerEn: 'BEST SELLER',
  },
  {
    slug: 'valle-sagrado-cusco', word: 'ALTURA', bg: '#F4A922', bgImage: '/images/chamayo/alturagourmet-fondo.webp', ink: '#FAF6F0', accent: '#F4A922',
    chip: '#18110E', cut: '/images/chamayo/cut-reserva.webp',
    headline: 'Descubre el carácter de', headlineEn: 'Discover the character of',
    italic: 'un café especial.', italicEn: 'a special coffee.',
    blurb: 'Geisha Gran Reserva de Altura de Chanchamayo. Una variedad especial para quienes disfrutan explorar nuevos cafés.',
    blurbEn: 'High-Altitude Geisha Grand Reserve from Chanchamayo. A special variety for coffee explorers.',
    sticker: 'EDICIÓN LIMITADA', stickerEn: 'LIMITED EDITION',
  },
];

const DURATION = 7000;

export function HeroStage() {
  const { addToCart } = useStore();
  const { lang, tr, formatPrice } = useLang();
  const [idx, setIdx] = useState(0);
  const [prev, setPrev] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    ['/images/chamayo/cut-selva.webp', '/images/chamayo/cut-reserva.webp'].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setPrev(idx);
      setIdx((i) => (i + 1) % STAGES.length);
    }, DURATION);
    return () => window.clearTimeout(t);
  }, [idx]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18 });
  const sy = useSpring(my, { stiffness: 90, damping: 18 });
  const rotY = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const rotX = useTransform(sy, [-0.5, 0.5], [10, -10]);
  const bagX = useTransform(sx, [-0.5, 0.5], [-22, 22]);

  const onMove = (e: React.MouseEvent) => {
    if (isMobile) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const s = STAGES[idx];
  const p = KALLPA_PRODUCTS.find((x) => x.slug === s.slug)!;

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      className="relative overflow-hidden min-h-[540px] lg:min-h-[680px]"
      style={{ backgroundColor: STAGES[prev].bg }}
    >
      {/* background reveal (instant/fade on mobile, circular reveal on desktop) */}
      <motion.div
        key={`bg-${idx}`}
        initial={isMobile ? { opacity: 0 } : { clipPath: 'circle(0% at 72% 55%)' }}
        animate={isMobile ? { opacity: 1 } : { clipPath: 'circle(150% at 72% 55%)' }}
        transition={{ duration: isMobile ? 0.35 : 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
        style={{ backgroundColor: s.bg }}
      >
        {s.bgImage && (
          <>
            <img
              src={s.bgImage}
              alt=""
              aria-hidden
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className={`absolute inset-0 bg-gradient-to-r ${
                s.word === 'SELVA'
                  ? 'from-[#0F241C]/80 via-[#0F241C]/45 to-transparent'
                  : 'from-[#18110E]/75 via-[#18110E]/35 to-transparent'
              }`}
            />
          </>
        )}
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 pt-10 pb-12 lg:pt-14 lg:pb-16 grid lg:grid-cols-12 gap-6 items-center min-h-[540px] lg:min-h-[700px]">
        {/* copy */}
        <div className="lg:col-span-6 relative z-20" style={{ color: s.ink }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={s.slug}
              initial={{ opacity: 0, x: isMobile ? 0 : -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: isMobile ? 0.22 : 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-4 sm:gap-5"
            >
              <span
                className="self-start inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-extrabold tracking-widest"
                style={{ backgroundColor: s.chip, color: s.chip === '#F4A922' ? '#18110E' : '#FAF6F0' }}
              >
                <Flame size={13} /> {lang === 'en' ? s.stickerEn : s.sticker}
              </span>
              <h1 className="font-display text-4xl sm:text-6xl xl:text-7xl font-bold uppercase leading-[0.98]">
                {lang === 'en' ? s.headlineEn : s.headline}
                <br />
                <span style={{ color: s.accent === '#E6482E' ? '#E6482E' : s.accent }}>
                  {lang === 'en' ? s.italicEn : s.italic}
                </span>
              </h1>
              <p className="text-sm sm:text-lg max-w-md opacity-90">
                {lang === 'en' ? s.blurbEn : s.blurb}
              </p>

              <div className="flex items-end gap-3">
                <span className="font-mono-num text-3xl sm:text-4xl font-bold">{formatPrice(p.price)}</span>
                <span className="font-mono-num text-base sm:text-lg line-through opacity-60 mb-1">{formatPrice(p.compareAtPrice)}</span>
                <span className="mb-1.5 px-2 py-0.5 rounded-md bg-[#18110E] text-[#FAF6F0] text-xs font-extrabold">-{p.discountPct}%</span>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => addToCart(p, '250g')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 sm:px-7 sm:py-4 rounded-xl bg-[#F4A922] hover:bg-[#E09614] text-[#18110E] font-extrabold text-sm shadow-[0_5px_0_rgba(0,0,0,0.35)] active:translate-y-[3px] active:shadow-none transition-all cursor-pointer"
                >
                  <ShoppingBag size={16} /> {tr('Agregar al Carrito', 'Add to Cart')}
                </button>
                <Link
                  to={`/producto/${p.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-3.5 sm:px-6 sm:py-4 rounded-xl border-2 font-bold text-sm hover:bg-white/10 transition-colors"
                  style={{ borderColor: s.ink }}
                >
                  {tr('Ver detalle', 'View details')} <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* bag stage */}
        <div className="lg:col-span-6 relative h-[320px] sm:h-[460px] lg:h-[580px] flex items-center justify-center" style={{ perspective: 1100 }}>
          {/* rotating badge */}
          <motion.svg
            viewBox="0 0 200 200"
            className="hidden sm:block absolute right-0 lg:-right-2 -top-2 w-24 h-24 sm:w-32 sm:h-32 z-30"
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          >
            <defs><path id="circ" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" /></defs>
            <circle cx="100" cy="100" r="96" fill={s.chip} />
            <text fontSize="15" fontWeight="800" letterSpacing="3" fill={s.chip === '#F4A922' ? '#18110E' : '#FAF6F0'}>
              <textPath href="#circ">{tr('TOSTADO ESTA SEMANA · ENVÍO GRATIS · ', 'ROASTED THIS WEEK · FREE SHIPPING · ')}</textPath>
            </text>
            <text x="100" y="112" textAnchor="middle" fontSize="38" fontWeight="800" fill={s.chip === '#F4A922' ? '#18110E' : '#F4A922'}>-{p.discountPct}%</text>
          </motion.svg>

          {/* ground shadow */}
          <div className="absolute bottom-4 sm:bottom-6 w-52 sm:w-64 h-8 rounded-[50%] bg-black/35 blur-xl opacity-45" />

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={s.slug + 'bag'}
              initial={isMobile ? { opacity: 0, scale: 0.96 } : { y: -180, rotate: -8, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, rotate: 0, opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={
                isMobile
                  ? { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
                  : { type: 'spring', stiffness: 170, damping: 18 }
              }
              style={isMobile ? undefined : { x: bagX, rotateY: rotY, rotateX: rotX, transformStyle: 'preserve-3d' }}
              className="relative z-20"
            >
              <motion.img
                src={s.cut}
                alt={p.name}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                width={420}
                height={680}
                animate={isMobile ? undefined : { y: [0, -10, 0], rotate: [-0.8, 0.8, -0.8] }}
                transition={isMobile ? undefined : { duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="h-[300px] sm:h-[440px] lg:h-[560px] w-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.45)]"
                draggable={false}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

    </section>
  );
}
