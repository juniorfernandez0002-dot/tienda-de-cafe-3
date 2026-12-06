import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Flame, Leaf, PackageCheck, Plus, Star, Timer } from 'lucide-react';
import { KALLPA_PRODUCTS, KALLPA_REVIEWS, KallpaProduct } from '../data/kallpaData';
import { useStore } from '../context/StoreContext';
import { useLang } from '../context/LangContext';
import { HeroStage } from '../components/HeroStage';
import { ProductCard } from '../components/ProductCard';
import { CertificationsMarquee } from '../components/CertificationsMarquee';
import { CountdownTimer, KineticMarquee, ParallaxSection, ScrollReveal } from '../components/MotionPrimitives';

const TABS = [
  { id: 'all', label: 'Todo' },
  { id: 'best', label: 'Más Vendidos' },
  { id: 'origin', label: 'Café de Origen' },
  { id: 'pack', label: 'Packs Ahorro' },
  { id: 'drip', label: 'Cafetera & Drip' },
];

function PackBuilder() {
  const { addBundlePack } = useStore();
  const { tr, formatPrice } = useLang();
  const options = KALLPA_PRODUCTS.filter((p) => !p.isPack && !p.isDrip);
  const [slots, setSlots] = useState<(KallpaProduct | null)[]>([null, null, null]);
  const filled = slots.filter(Boolean) as KallpaProduct[];
  const full = filled.length === 3;
  const base = filled.reduce((s, p) => s + p.price, 0);
  const saving = Math.round(base * 0.2 * 100) / 100;

  const pick = (p: KallpaProduct) => {
    const i = slots.findIndex((x) => !x);
    if (i === -1) return;
    setSlots((prev) => prev.map((x, k) => (k === i ? p : x)));
  };

  return (
    <section id="pack-builder" className="max-w-7xl mx-auto px-4 py-20">
      <ScrollReveal>
        <div className="rounded-[2rem] bg-[#1B4D3E] text-[#FAF6F0] p-8 sm:p-12 grid lg:grid-cols-2 gap-10 items-center">
          <div className="flex flex-col gap-4">
            <span className="self-start px-3 py-1 rounded-full bg-[#F4A922] text-[#18110E] text-[11px] font-extrabold">{tr('ARMA TU PACK', 'BUILD YOUR PACK')}</span>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold leading-tight">
              {tr('Elige 3 cafés y', 'Pick 3 coffees &')} <span className="text-[#F4A922]">{tr('ahorra 20%', 'save 20%')}</span>
            </h2>
            <div className="flex flex-wrap gap-2 pt-2">
              {options.map((p) => (
                <button key={p.id} type="button" onClick={() => pick(p)} disabled={full}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FAF6F0] text-[#18110E] text-sm font-bold hover:bg-[#F4A922] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors">
                  <Plus size={14} /> {p.name.replace('CHAMAYO ', '')}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-3 gap-3">
              {slots.map((p, i) => (
                <div key={i} className="aspect-[4/5] rounded-2xl border-2 border-dashed border-[#F4A922]/60 bg-black/15 overflow-hidden flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    {p ? (
                      <motion.img key={p.id} src={p.image} alt={p.name} initial={{ scale: 0.4, opacity: 0, rotate: -10 }} animate={{ scale: 1, opacity: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 18 }} className="w-full h-full object-cover" />
                    ) : (
                      <span className="font-display text-4xl text-[#F4A922]/60">{i + 1}</span>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-sm font-bold">
              <span>{tr('Ahorras', 'You save')} <span className="font-mono-num text-[#F4A922]">{formatPrice(saving)}</span></span>
              <span className="font-mono-num text-2xl">{formatPrice(base - saving)}</span>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => setSlots([null, null, null])} className="px-5 py-3 rounded-xl border border-white/40 text-sm font-bold cursor-pointer">{tr('Reiniciar', 'Reset')}</button>
              <button type="button" disabled={!full} onClick={() => { addBundlePack(filled); setSlots([null, null, null]); }}
                className="flex-1 py-3 rounded-xl bg-[#E6482E] hover:bg-[#C93A22] disabled:opacity-45 disabled:cursor-not-allowed text-white font-extrabold text-sm cursor-pointer">
                {full ? tr('Agregar Pack al Carrito', 'Add Pack to Cart') : tr(`Elige ${3 - filled.length} más`, `Pick ${3 - filled.length} more`)}
              </button>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

export default function HomePage() {
  const { tr } = useLang();
  const [tab, setTab] = useState('all');
  const [freq, setFreq] = useState<'quincenal' | 'mensual'>('mensual');
  const tabLabels: Record<string, string> = {
    all: tr('Todo', 'All'),
    best: tr('Más Vendidos', 'Best Sellers'),
    origin: tr('Café de Origen', 'Single Origin'),
    pack: tr('Packs Ahorro', 'Value Packs'),
    drip: tr('Cafetera & Drip', 'Drip & Office'),
  };
  const list = KALLPA_PRODUCTS.filter((p) =>
    tab === 'all'
      ? true
      : tab === 'best'
      ? p.reviewsCount > 200
      : tab === 'origin'
      ? p.category === 'single-origin'
      : tab === 'pack'
      ? p.isPack
      : p.isDrip
  );

  return (
    <>
      <HeroStage />
      <KineticMarquee items={['Tostado esta semana', 'Envío gratis desde S/ 99', 'Cupón CHAMAYO20 · -20%', 'Café peruano 86+ SCA', 'Llega en 24h a Lima']} />

      <section className="max-w-7xl mx-auto px-4 pt-20">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[#E6482E] text-xs font-extrabold tracking-widest">{tr('OFERTAS FLASH', 'FLASH DEALS')}</span>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold leading-tight">{tr('Los favoritos de Lima', "Lima's Favorites")}</h2>
            </div>
            <div className="inline-flex items-center gap-2 text-sm font-bold"><Timer size={16} className="text-[#E6482E]" /> {tr('Termina en', 'Ends in')} <CountdownTimer /></div>
          </div>
          <div className="flex flex-wrap gap-2 mb-8">
            {TABS.map((t) => (
              <button key={t.id} type="button" onClick={() => setTab(t.id)}
                className={`px-5 py-2 rounded-full text-sm font-bold border cursor-pointer transition-colors ${tab === t.id ? 'bg-[#18110E] text-white border-[#18110E]' : 'border-[#D7C8B8] hover:border-[#18110E]'}`}>
                {tabLabels[t.id] || t.label}
              </button>
            ))}
          </div>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.slice(0, 6).map((p, i) => (
            <ScrollReveal key={p.id} delay={i * 0.06}><ProductCard product={p} /></ScrollReveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/tienda"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#18110E] hover:bg-black text-[#FAF6F0] font-extrabold text-sm transition-colors"
          >
            {tr('Ver catálogo completo', 'View full catalog')} <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <PackBuilder />

      <ParallaxSection imageSrc="/assets/banner-hero-web.webp" imageAlt="Café de Chanchamayo CHAMAYO" className="my-4">
        <div className="bg-gradient-to-r from-[#18110E]/85 to-transparent">
          <div className="max-w-7xl mx-auto px-4 py-24 text-[#FAF6F0] flex flex-col gap-4 max-w-2xl">
            <span className="self-start px-3 py-1 rounded-full bg-[#E6482E] text-[11px] font-extrabold">SOLO HOY</span>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold leading-[1.02]">Café de barista en tu casa</h2>
            <CountdownTimer />
            <Link to="/ofertas" className="self-start inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#F4A922] text-[#18110E] font-extrabold text-sm">Ver ofertas del día <ArrowRight size={16} /></Link>
          </div>
        </div>
      </ParallaxSection>

      <section className="max-w-7xl mx-auto px-4 py-20">
        <ScrollReveal>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-center mb-3">Del tostador a tu puerta</h2>
          <p className="text-center text-[#5B4A40] mb-12">Frescura garantizada en cada paso.</p>
        </ScrollReveal>
        <div className="grid md:grid-cols-4 gap-5 mb-16">
          {[
            { i: Leaf, t: 'Cosecha directa', d: 'Familias cafetaleras de Chanchamayo, Junín.' },
            { i: Flame, t: 'Tueste semanal', d: 'Lotes pequeños tostados en Lima cada lunes.' },
            { i: PackageCheck, t: 'Sellado fresco', d: 'Bolsa con válvula y nitrógeno.' },
            { i: Check, t: 'Llega en 24h', d: 'Envío express a todo Lima.' },
          ].map((s, k) => (
            <ScrollReveal key={s.t} delay={k * 0.08}>
              <div className="bg-white rounded-3xl border border-[#E9E0D5] p-6 h-full">
                <span className="w-11 h-11 rounded-2xl bg-[#E6482E] text-white flex items-center justify-center mb-4"><s.i size={20} /></span>
                <h3 className="font-display text-xl font-bold mb-1">{s.t}</h3>
                <p className="text-sm text-[#5B4A40]">{s.d}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {KALLPA_REVIEWS.map((r, k) => (
            <ScrollReveal key={r.id} delay={k * 0.08} direction="scale">
              <div className="bg-[#FFF8E8] rounded-3xl border border-[#F1DFB5] p-6 h-full flex flex-col gap-3">
                <div className="flex gap-0.5">{Array.from({ length: r.rating }).map((_, n) => <Star key={n} size={15} className="fill-[#F4A922] text-[#F4A922]" />)}</div>
                <p className="text-sm">“{r.comment}”</p>
                <p className="text-xs font-bold mt-auto">{r.name} · <span className="font-normal text-[#7A6A60]">{r.city}</span></p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <CertificationsMarquee />

      <section className="bg-[#18110E] text-[#FAF6F0]">
        <div className="max-w-5xl mx-auto px-4 py-20 text-center flex flex-col items-center gap-5">
          <span className="px-3 py-1 rounded-full bg-[#F4A922] text-[#18110E] text-[11px] font-extrabold">CLUB CHAMAYO</span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold">Suscríbete y ahorra <span className="text-[#F4A922]">15% fijo</span></h2>
          <div className="inline-flex p-1 rounded-full bg-white/10">
            {(['quincenal', 'mensual'] as const).map((f) => (
              <button key={f} type="button" onClick={() => setFreq(f)}
                className={`px-6 py-2 rounded-full text-sm font-bold capitalize cursor-pointer transition-colors ${freq === f ? 'bg-[#E6482E]' : ''}`}>
                {f === 'quincenal' ? 'Cada 15 días' : 'Mensual'}
              </button>
            ))}
          </div>
          <p className="text-[#D7C8B8] text-sm">Recibirás tu café {freq === 'quincenal' ? 'cada 15 días' : 'una vez al mes'} con envío gratis y cancelación en cualquier momento.</p>
          <Link to="/tienda" className="px-8 py-4 rounded-xl bg-[#E6482E] hover:bg-[#C93A22] font-extrabold text-sm">Unirme al Club</Link>
        </div>
      </section>
    </>
  );
}
