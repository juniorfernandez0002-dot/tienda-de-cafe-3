import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence, motion, useMotionValue, useSpring, useTransform,
} from 'framer-motion';
import { ArrowRight, Flame, ShoppingBag, Star } from 'lucide-react';
import { KALLPA_PRODUCTS } from '../data/kallpaData';
import { useStore } from '../context/StoreContext';
import { useLang } from '../context/LangContext';

interface Stage {
  slug: string;
  word: string;
  bg: string;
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
    slug: 'fuego-espresso', word: 'FUEGO', bg: '#E6482E', ink: '#FAF6F0', accent: '#F4A922',
    chip: '#18110E', cut: '/images/kallpa/cut-fuego-espresso.webp',
    headline: 'Despierta con', headlineEn: 'Wake up to',
    italic: 'crema de verdad.', italicEn: 'real golden crema.',
    blurb: 'Espresso intenso con notas a chocolate y toffee. Tostado esta semana en Lima.',
    blurbEn: 'Bold espresso with dark chocolate and toffee notes. Freshly roasted in Lima.',
    sticker: 'ESPRESSO', stickerEn: 'ESPRESSO',
  },
  {
    slug: 'selva-alta-chanchamayo', word: 'SELVA', bg: '#1B4D3E', ink: '#FAF6F0', accent: '#F4A922',
    chip: '#F4A922', cut: '/images/kallpa/cut-selva-alta.webp',
    headline: 'El favorito que', headlineEn: 'The crowd favorite',
    italic: 'todos repiten.', italicEn: 'everyone reorders.',
    blurb: 'Mandarina, panela y cacao de Chanchamayo. Dulce, redondo y fácil de amar.',
    blurbEn: 'Sweet tangerine, panela, and Chanchamayo cacao. Smooth, balanced, and vibrant.',
    sticker: 'MÁS VENDIDO', stickerEn: 'BEST SELLER',
  },
  {
    slug: 'valle-sagrado-cusco', word: 'CUSCO', bg: '#F4A922', ink: '#18110E', accent: '#E6482E',
    chip: '#18110E', cut: '/images/kallpa/cut-valle-sagrado.webp',
    headline: 'Micro-lote de', headlineEn: 'Rare micro-lot',
    italic: '89.5 puntos.', italicEn: '89.5 SCA pts.',
    blurb: 'Durazno, jazmín y miel de Quillabamba. Solo quedan unas pocas bolsas.',
    blurbEn: 'Ripe peach, jasmine, and honey from Quillabamba. Only a few bags left.',
    sticker: 'EDICIÓN LIMITADA', stickerEn: 'LIMITED EDITION',
  },
];

const DURATION = 7000;

export function HeroStage() {
  const { addToCart } = useStore();
  const { lang, tr, formatPrice } = useLang();
  const [idx, setIdx] = useState(0);
  const [prev, setPrev] = useState(0);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    ['/images/kallpa/cut-selva-alta.webp', '/images/kallpa/cut-valle-sagrado.webp'].forEach((src) => {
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
  const wordX = useTransform(sx, [-0.5, 0.5], [30, -30]);
  const wordY = useTransform(sy, [-0.5, 0.5], [14, -14]);

  const onMove = (e: React.MouseEvent) => {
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
      className="relative overflow-hidden min-h-[640px] lg:min-h-[680px]"
      style={{ backgroundColor: STAGES[prev].bg }}
    >
      {/* circular colour reveal */}
      <motion.div
        key={`bg-${idx}`}
        initial={{ clipPath: 'circle(0% at 72% 55%)' }}
        animate={{ clipPath: 'circle(150% at 72% 55%)' }}
        transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-0"
        style={{ backgroundColor: s.bg }}
      />

      {/* dotted texture */}
      <div
        className="absolute inset-0 opacity-[0.12] pointer-events-none"
        style={{ backgroundImage: `radial-gradient(${s.ink} 1px, transparent 1px)`, backgroundSize: '22px 22px' }}
      />

      {/* giant word behind */}
      <motion.div style={{ x: wordX, y: wordY }} className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <AnimatePresence mode="wait">
          <motion.span
            key={s.word}
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -120, opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-extrabold leading-none tracking-tighter text-[34vw] lg:text-[26rem]"
            style={{ color: 'transparent', WebkitTextStroke: `2px ${s.ink}`, opacity: 0.35 }}
          >
            {s.word}
          </motion.span>
        </AnimatePresence>
      </motion.div>

      {/* falling beans */}
      {Array.from({ length: 9 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute w-3 h-5 rounded-[50%] pointer-events-none"
          style={{ left: `${8 + i * 10.5}%`, top: -30, backgroundColor: i % 2 ? '#18110E' : '#5A2E17' }}
          animate={{ y: [0, 780], rotate: [0, 260 + i * 30], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 7 + (i % 4), repeat: Infinity, delay: i * 0.8, ease: 'linear' }}
        />
      ))}

      <div className="relative max-w-7xl mx-auto px-4 pt-14 pb-16 grid lg:grid-cols-12 gap-6 items-center min-h-[680px] lg:min-h-[720px]">
        {/* copy */}
        <div className="lg:col-span-5 relative z-20" style={{ color: s.ink }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={s.slug}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-5"
            >
              <span
                className="self-start inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-extrabold tracking-widest"
                style={{ backgroundColor: s.chip, color: s.chip === '#F4A922' ? '#18110E' : '#FAF6F0' }}
              >
                <Flame size={13} /> {lang === 'en' ? s.stickerEn : s.sticker}
              </span>
              <h1 className="font-display text-5xl sm:text-6xl xl:text-7xl font-extrabold leading-[0.98]">
                {lang === 'en' ? s.headlineEn : s.headline}
                <br />
                <span className="italic" style={{ color: s.accent === '#E6482E' ? '#E6482E' : s.accent }}>
                  {lang === 'en' ? s.italicEn : s.italic}
                </span>
              </h1>
              <p className="text-base sm:text-lg max-w-md opacity-90">
                {lang === 'en' ? s.blurbEn : s.blurb}
              </p>

              <div className="flex items-end gap-3">
                <span className="font-mono-num text-4xl font-bold">{formatPrice(p.price)}</span>
                <span className="font-mono-num text-lg line-through opacity-60 mb-1">{formatPrice(p.compareAtPrice)}</span>
                <span className="mb-1.5 px-2 py-0.5 rounded-md bg-[#18110E] text-[#FAF6F0] text-xs font-extrabold">-{p.discountPct}%</span>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => addToCart(p, '250g')}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#18110E] hover:bg-black text-[#FAF6F0] font-extrabold text-sm shadow-[0_5px_0_rgba(0,0,0,0.35)] active:translate-y-[3px] active:shadow-none transition-all cursor-pointer"
                >
                  <ShoppingBag size={16} /> {tr('Agregar al Carrito', 'Add to Cart')}
                </button>
                <Link
                  to={`/producto/${p.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-xl border-2 font-bold text-sm hover:bg-white/10 transition-colors"
                  style={{ borderColor: s.ink }}
                >
                  {tr('Ver detalle', 'View details')} <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* bag stage */}
        <div className="lg:col-span-7 relative h-[420px] sm:h-[520px] lg:h-[600px] flex items-center justify-center" style={{ perspective: 1100 }}>
          {/* rotating badge */}
          <motion.svg
            viewBox="0 0 200 200"
            className="absolute right-2 sm:right-10 top-0 w-32 h-32 sm:w-40 sm:h-40 z-30"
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
          <motion.div
            className="absolute bottom-6 w-64 h-8 rounded-[50%] bg-black/35 blur-xl"
            animate={{ scaleX: [1, 0.85, 1], opacity: [0.5, 0.3, 0.5] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={s.slug + 'bag'}
              initial={{ y: -420, rotate: -18, opacity: 0, scale: 0.8 }}
              animate={{ y: 0, rotate: 0, opacity: 1, scale: 1 }}
              exit={{ y: 360, rotate: 14, opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 120, damping: 14, mass: 1.1 }}
              style={{ x: bagX, rotateY: rotY, rotateX: rotX, transformStyle: 'preserve-3d' }}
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
                animate={{ y: [0, -16, 0], rotate: [-1.5, 1.5, -1.5] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="h-[400px] sm:h-[500px] lg:h-[580px] w-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.45)]"
                draggable={false}
              />
            </motion.div>
          </AnimatePresence>

          {/* floating cards */}
          <motion.div
            key={s.slug + 'rate'}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
            transition={{ opacity: { delay: 0.6 }, x: { delay: 0.6 }, y: { duration: 3.6, repeat: Infinity } }}
            className="absolute left-0 sm:left-6 bottom-24 z-30 bg-[#FAF6F0] text-[#18110E] rounded-2xl px-4 py-3 shadow-xl"
          >
            <div className="flex gap-0.5">{Array.from({ length: 5 }).map((_, n) => <Star key={n} size={13} className="fill-[#F4A922] text-[#F4A922]" />)}</div>
            <p className="text-xs font-extrabold mt-1">
              {p.rating} · {p.reviewsCount} {tr('reseñas', 'reviews')}
            </p>
          </motion.div>
          <motion.div
            key={s.slug + 'sca'}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
            transition={{ opacity: { delay: 0.8 }, x: { delay: 0.8 }, y: { duration: 4.2, repeat: Infinity } }}
            className="absolute right-0 sm:right-6 bottom-32 z-30 bg-[#18110E] text-[#FAF6F0] rounded-2xl px-4 py-3 shadow-xl"
          >
            <p className="font-mono-num text-2xl font-bold leading-none" style={{ color: '#F4A922' }}>{p.scaScore}</p>
            <p className="text-[10px] font-bold tracking-widest mt-1">{tr('PUNTOS SCA', 'SCA POINTS')}</p>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
