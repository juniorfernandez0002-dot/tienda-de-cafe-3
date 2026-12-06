import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Minus, Plus, Star } from 'lucide-react';
import {
  GrindOption,
  KALLPA_PRODUCTS,
  WeightOption,
  getDiscountedWeightPrice,
  localizeProduct,
} from '../data/kallpaData';
import { useStore } from '../context/StoreContext';
import { useLang } from '../context/LangContext';
import { ProductCard } from '../components/ProductCard';
import { BrandIcon } from '../components/BrandIcons';

const GRINDS: GrindOption[] = ['Grano Entero', 'Espresso', 'Prensa Francesa', 'Cafetera / V60'];
const GRIND_EN: Record<GrindOption, string> = {
  'Grano Entero': 'Whole Bean',
  Espresso: 'Espresso',
  'Prensa Francesa': 'French Press',
  'Cafetera / V60': 'Drip / V60',
};

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = KALLPA_PRODUCTS.find((p) => p.slug === slug);
  const { addToCart } = useStore();
  const { lang, tr, formatPrice } = useLang();
  const [weight, setWeight] = useState<WeightOption>(product?.weightsAvailable[0] ?? '250g');
  const [grind, setGrind] = useState<GrindOption>('Grano Entero');
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-32 text-center">
        <h1 className="font-display text-4xl font-extrabold mb-4">
          {tr('Producto no encontrado', 'Product not found')}
        </h1>
        <Link to="/tienda" className="text-[#E6482E] font-bold underline">
          {tr('Volver a la tienda', 'Back to shop')}
        </Link>
      </div>
    );
  }

  const lp = localizeProduct(product, lang);
  const fixed = product.isPack || product.isDrip || product.isCacao;
  const price = fixed ? product.price : getDiscountedWeightPrice(product.price, weight);
  const compare = fixed ? product.compareAtPrice : getDiscountedWeightPrice(product.compareAtPrice, weight);
  const related = KALLPA_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
  const bars: [string, number][] = [
    [tr('Acidez', 'Acidity'), product.flavor.acidity],
    [tr('Cuerpo', 'Body'), product.flavor.body],
    [tr('Dulzor', 'Sweetness'), product.flavor.sweetness],
    [tr('Aroma', 'Aroma'), product.flavor.aroma],
  ];

  const whatsapp = () =>
    window.open(
      `https://wa.me/51999888777?text=${encodeURIComponent(
        tr(
          `Hola CHAMAYO, quiero ${qty}x ${lp.name} (${weight})`,
          `Hi CHAMAYO, I would like to order ${qty}x ${lp.name} (${weight})`
        )
      )}`,
      '_blank'
    );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="rounded-3xl overflow-hidden bg-[#F1E8DA] aspect-[4/5] border border-[#E9E0D5]">
          <img src={product.image} alt={lp.name} loading="eager" decoding="async" fetchPriority="high" className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col gap-5">
          {lp.badge && (
            <span className="self-start px-3 py-1 rounded-full bg-[#E6482E] text-white text-[11px] font-extrabold">
              {lp.badge}
            </span>
          )}
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-tight">{lp.name}</h1>
          <div className="flex items-center gap-2 text-sm">
            <Star size={15} className="fill-[#F4A922] text-[#F4A922]" /> <b>{product.rating}</b>
            <span className="text-[#7A6A60]">
              ({product.reviewsCount} {tr('reseñas', 'reviews')}) · {lp.chipLabel ?? `${product.scaScore} SCA`}
            </span>
          </div>
          <p className="text-[#5B4A40]">{lp.description}</p>
          <p className="text-sm">
            <b>{tr('Origen:', 'Origin:')}</b> {product.origin} · {product.altitude} · {lp.process}
          </p>

          <div className="flex items-end gap-3">
            <span className="font-mono-num text-4xl font-bold text-[#E6482E]">{formatPrice(price * qty)}</span>
            <span className="font-mono-num text-lg text-[#9A8A80] line-through mb-1">{formatPrice(compare * qty)}</span>
          </div>

          {!fixed && (
            <>
              <div className="flex gap-2">
                {product.weightsAvailable.map((w) => (
                  <button key={w} type="button" onClick={() => setWeight(w)}
                    className={`px-5 py-2 rounded-full text-sm font-bold border cursor-pointer ${weight === w ? 'bg-[#18110E] text-white border-[#18110E]' : 'border-[#D7C8B8]'}`}>{w}</button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {GRINDS.map((g) => (
                  <button key={g} type="button" onClick={() => setGrind(g)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${grind === g ? 'bg-[#1B4D3E] text-white border-[#1B4D3E]' : 'border-[#D7C8B8]'}`}>
                    {lang === 'en' ? GRIND_EN[g] : g}
                  </button>
                ))}
              </div>
            </>
          )}

          <div className="flex gap-3">
            <div className="inline-flex items-center border border-[#D7C8B8] rounded-xl bg-white">
              <button type="button" aria-label="Menos" onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3 cursor-pointer"><Minus size={14} /></button>
              <span className="w-8 text-center font-bold font-mono-num">{qty}</span>
              <button type="button" aria-label="Más" onClick={() => setQty((q) => q + 1)} className="p-3 cursor-pointer"><Plus size={14} /></button>
            </div>
            <button type="button" onClick={() => addToCart(product, weight, grind, qty)}
              className="flex-1 py-4 rounded-xl bg-[#E6482E] hover:bg-[#C93A22] text-white font-extrabold text-sm shadow-[0_4px_0_#9E2E1A] cursor-pointer">
              {tr('Agregar al Carrito', 'Add to Cart')}
            </button>
          </div>
          <button type="button" onClick={whatsapp} className="py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1DA851] text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors">
            <BrandIcon name="WhatsApp" size={18} color="#FFFFFF" /> {tr('Pedir por WhatsApp', 'Order via WhatsApp')}
          </button>

          <div className="bg-white rounded-2xl border border-[#E9E0D5] p-5 flex flex-col gap-3">
            <h3 className="font-display text-lg font-bold">{tr('Perfil de sabor', 'Flavor profile')}</h3>
            {bars.map(([l, v]) => (
              <div key={l} className="flex items-center gap-3 text-xs font-bold">
                <span className="w-18">{l}</span>
                <div className="flex-1 h-2 rounded-full bg-[#EFE6DA] overflow-hidden"><div className="h-full bg-[#E6482E] rounded-full" style={{ width: `${v * 20}%` }} /></div>
              </div>
            ))}
            <p className="text-xs text-[#7A6A60] pt-2 border-t border-[#E9E0D5]">
              <b>{tr('Preparación:', 'Brew guide:')}</b> {lp.brewGuide.method} · {lp.brewGuide.dose} · {lp.brewGuide.waterTemp} · {lp.brewGuide.time}
            </p>
          </div>
        </div>
      </div>

      <h2 className="font-display text-3xl font-extrabold mt-20 mb-6">{tr('Completa tu pedido', 'Complete your order')}</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {related.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
