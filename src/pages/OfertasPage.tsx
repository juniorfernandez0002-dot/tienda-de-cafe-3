import { Scissors } from 'lucide-react';
import { KALLPA_COUPONS, KALLPA_PRODUCTS } from '../data/kallpaData';
import { useStore } from '../context/StoreContext';
import { useLang } from '../context/LangContext';
import { ProductCard } from '../components/ProductCard';
import { CountdownTimer, ScrollReveal } from '../components/MotionPrimitives';

export default function OfertasPage() {
  const { applyCoupon, activeCoupon } = useStore();
  const { tr } = useLang();
  const deals = [...KALLPA_PRODUCTS].sort((a, b) => b.discountPct - a.discountPct);

  return (
    <div>
      <section className="bg-[#E6482E] text-white">
        <div className="max-w-7xl mx-auto px-4 py-14 flex flex-wrap items-center justify-between gap-6">
          <div>
            <span className="text-xs font-extrabold tracking-widest text-[#F4A922]">{tr('OFERTAS FLASH', 'FLASH DEALS')}</span>
            <h1 className="font-display text-5xl sm:text-6xl font-extrabold leading-none">{tr('Hasta 29% OFF', 'Up to 29% OFF')}</h1>
          </div>
          <div className="flex flex-col items-start gap-2 text-sm font-bold">{tr('Termina en', 'Ends in')} <CountdownTimer /></div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-14">
        <ScrollReveal>
          <h2 className="font-display text-3xl font-extrabold mb-5">{tr('Tu billetera de cupones', 'Your Coupon Wallet')}</h2>
        </ScrollReveal>
        <div className="grid md:grid-cols-3 gap-4 mb-16">
          {Object.values(KALLPA_COUPONS).map((c, i) => (
            <ScrollReveal key={c.code} delay={i * 0.08}>
              <div className="relative bg-white rounded-2xl border-2 border-dashed border-[#E6482E] p-5 flex flex-col gap-2">
                <Scissors size={16} className="absolute -top-2.5 left-5 bg-[#FAF6F0] text-[#E6482E]" />
                <span className="font-mono-num text-2xl font-bold text-[#E6482E]">{c.code}</span>
                <p className="font-bold text-sm">{c.label}</p>
                <p className="text-xs text-[#7A6A60]">{c.description}</p>
                <button type="button" onClick={() => applyCoupon(c.code)}
                  className={`mt-2 py-2.5 rounded-lg text-xs font-extrabold cursor-pointer ${activeCoupon === c.code ? 'bg-[#1B4D3E] text-white' : 'bg-[#18110E] text-white hover:bg-[#E6482E]'}`}>
                  {activeCoupon === c.code ? 'Aplicado' : 'Aplicar cupón'}
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {deals.map((p, i) => <ScrollReveal key={p.id} delay={i * 0.05}><ProductCard product={p} /></ScrollReveal>)}
        </div>
      </div>
    </div>
  );
}
