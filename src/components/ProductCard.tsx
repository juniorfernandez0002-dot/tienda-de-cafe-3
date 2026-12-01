import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Flame, Star } from 'lucide-react';
import {
  KallpaProduct,
  WeightOption,
  getDiscountedWeightPrice,
  localizeProduct,
} from '../data/kallpaData';
import { useStore } from '../context/StoreContext';
import { useLang } from '../context/LangContext';

const badgeStyles = {
  vermilion: 'bg-[#E6482E] text-white',
  forest: 'bg-[#1B4D3E] text-white',
  gold: 'bg-[#F4A922] text-[#18110E]',
  ink: 'bg-[#18110E] text-white',
};

export function ProductCard({ product }: { product: KallpaProduct }) {
  const { addToCart } = useStore();
  const { lang, tr, formatPrice } = useLang();
  const lp = localizeProduct(product, lang);
  const fixed = product.isPack || product.isDrip || product.isCacao;
  const [weight, setWeight] = useState<WeightOption>(product.weightsAvailable[0]);
  const price = fixed ? product.price : getDiscountedWeightPrice(product.price, weight);
  const compare = fixed
    ? product.compareAtPrice
    : getDiscountedWeightPrice(product.compareAtPrice, weight);

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="group bg-white rounded-3xl border border-[#E9E0D5] overflow-hidden flex flex-col shadow-[0_2px_0_#E9E0D5] hover:shadow-[0_16px_40px_rgba(24,17,14,0.12)] transition-shadow"
    >
      <Link
        to={`/producto/${product.slug}`}
        className="relative block aspect-[4/5] overflow-hidden bg-[#F1E8DA]"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          width={640}
          height={800}
          className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-700"
        />
        {lp.badge && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-wide ${
              badgeStyles[product.badgeColor || 'vermilion']
            }`}
          >
            {lp.badge}
          </span>
        )}
        <span className="absolute top-3 right-3 px-2 py-1 rounded-full bg-white/90 text-[10px] font-bold font-mono-num">
          {lp.chipLabel ?? `${product.scaScore} SCA`}
        </span>
        {product.stockLeft <= 9 && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#18110E]/85 text-[#F4A922] text-[10px] font-bold">
            <Flame size={11} /> {tr(`Quedan ${product.stockLeft}`, `Only ${product.stockLeft} left`)}
          </span>
        )}
      </Link>

      <div className="p-4 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-display text-lg font-bold leading-tight">{lp.name}</h3>
          <p className="text-xs text-[#7A6A60] mt-1">{lp.tastingNotes.join(' · ')}</p>
        </div>

        <div className="flex items-center gap-1 text-xs">
          <Star size={13} className="fill-[#F4A922] text-[#F4A922]" />
          <span className="font-bold">{product.rating}</span>
          <span className="text-[#7A6A60]">
            ({product.reviewsCount} {tr('reseñas', 'reviews')})
          </span>
        </div>

        {!fixed && (
          <div className="flex gap-1.5">
            {product.weightsAvailable.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setWeight(w)}
                className={`px-3 py-1 rounded-full text-xs font-bold border cursor-pointer transition-colors ${
                  weight === w
                    ? 'bg-[#18110E] text-white border-[#18110E]'
                    : 'border-[#D7C8B8] text-[#18110E] hover:border-[#18110E]'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-end gap-2 mt-auto">
          <span className="font-mono-num text-2xl font-bold text-[#E6482E]">{formatPrice(price)}</span>
          <span className="font-mono-num text-sm text-[#9A8A80] line-through mb-0.5">
            {formatPrice(compare)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => addToCart(product, weight)}
          className="w-full py-3 rounded-xl bg-[#18110E] hover:bg-[#E6482E] text-white text-sm font-extrabold transition-colors cursor-pointer"
        >
          {tr('Agregar al Carrito', 'Add to Cart')}
        </button>
      </div>
    </motion.article>
  );
}
