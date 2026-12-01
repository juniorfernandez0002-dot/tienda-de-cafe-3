import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, Tag, Trash2, Truck, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { KALLPA_PRODUCTS, formatPEN } from '../data/kallpaData';

export function CartDrawer() {
  const {
    items, isCartOpen, setCartOpen, setCheckoutOpen, updateQty, removeItem, subtotal,
    discountAmount, shippingCost, finalTotal, activeCoupon, applyCoupon, removeCoupon,
    freeShippingProgress, freeShippingRemaining, addToCart,
  } = useStore();
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const upsell = KALLPA_PRODUCTS.find((p) => p.id === 'kallpa-drip-box')!;
  const hasUpsell = items.some((i) => i.product.id === upsell.id);

  const submitCoupon = () => {
    if (!code.trim()) return;
    const r = applyCoupon(code);
    setMsg({ ok: r.ok, text: r.message });
    if (r.ok) setCode('');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div className="fixed inset-0 z-[85]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-[#18110E]/55 backdrop-blur-[2px]" onClick={() => setCartOpen(false)} />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 32 }}
            className="absolute right-0 top-0 h-full w-full max-w-md bg-[#FAF6F0] flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E9E0D5]">
              <h2 className="font-display text-2xl font-extrabold">Tu Carrito</h2>
              <button type="button" onClick={() => setCartOpen(false)} aria-label="Cerrar carrito" className="w-9 h-9 rounded-full hover:bg-[#EFE6DA] flex items-center justify-center cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <div className="px-5 py-3 bg-[#1B4D3E] text-[#FAF6F0]">
              <div className="flex items-center gap-2 text-xs font-bold mb-2">
                <Truck size={14} />
                {freeShippingRemaining > 0
                  ? `Te faltan ${formatPEN(freeShippingRemaining)} para envío GRATIS`
                  : '¡Tienes envío GRATIS!'}
              </div>
              <div className="h-2 rounded-full bg-black/25 overflow-hidden">
                <motion.div
                  className="h-full bg-[#F4A922] rounded-full"
                  animate={{ width: `${freeShippingProgress}%` }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3">
              {items.length === 0 && (
                <p className="text-center text-sm text-[#7A6A60] py-16">
                  Tu carrito está vacío. ¡Agrega tu primer café!
                </p>
              )}
              {items.map((i) => (
                <div key={i.key} className="flex gap-3 bg-white rounded-2xl border border-[#E9E0D5] p-3">
                  <img src={i.product.image} alt={i.product.name} className="w-16 h-20 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-bold text-sm leading-tight">{i.product.name}</p>
                    <p className="text-[11px] text-[#7A6A60]">{i.weight} · {i.grind}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="inline-flex items-center border border-[#E9E0D5] rounded-full">
                        <button type="button" aria-label="Menos" onClick={() => updateQty(i.key, i.qty - 1)} className="p-1.5 cursor-pointer"><Minus size={12} /></button>
                        <span className="w-6 text-center text-xs font-bold font-mono-num">{i.qty}</span>
                        <button type="button" aria-label="Más" onClick={() => updateQty(i.key, i.qty + 1)} className="p-1.5 cursor-pointer"><Plus size={12} /></button>
                      </div>
                      <span className="font-mono-num font-bold text-sm">{formatPEN(i.unitPrice * i.qty)}</span>
                    </div>
                  </div>
                  <button type="button" aria-label="Quitar" onClick={() => removeItem(i.key)} className="text-[#9A8A80] hover:text-[#E6482E] cursor-pointer self-start">
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}

              {items.length > 0 && !hasUpsell && (
                <div className="rounded-2xl border-2 border-dashed border-[#F4A922] bg-[#FFF8E8] p-3 flex items-center gap-3">
                  <img src={upsell.image} alt={upsell.name} className="w-14 h-16 rounded-xl object-cover" />
                  <div className="flex-1">
                    <p className="text-[10px] font-extrabold text-[#B77900] tracking-wide">AGREGA CON 1 CLIC</p>
                    <p className="text-sm font-bold leading-tight">{upsell.name}</p>
                    <p className="font-mono-num text-xs">{formatPEN(upsell.price)}</p>
                  </div>
                  <button type="button" onClick={() => addToCart(upsell)} className="px-3 py-2 rounded-lg bg-[#18110E] text-white text-xs font-bold cursor-pointer">
                    Agregar
                  </button>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#E9E0D5] bg-white px-5 py-4 flex flex-col gap-3">
                {activeCoupon ? (
                  <div className="flex items-center justify-between text-xs bg-[#E8F3EE] text-[#1B4D3E] rounded-lg px-3 py-2 font-bold">
                    <span className="inline-flex items-center gap-1.5"><Tag size={13} /> {activeCoupon} aplicado</span>
                    <button type="button" onClick={removeCoupon} className="underline cursor-pointer">Quitar</button>
                  </div>
                ) : (
                  <div>
                    <div className="flex gap-2">
                      <input
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && submitCoupon()}
                        placeholder="Cupón (KALLPA20)"
                        className="flex-1 px-3 py-2 rounded-lg border border-[#D7C8B8] text-sm font-mono-num uppercase outline-none focus:border-[#E6482E]"
                      />
                      <button type="button" onClick={submitCoupon} className="px-4 rounded-lg bg-[#18110E] text-white text-xs font-bold cursor-pointer">Aplicar</button>
                    </div>
                    {msg && <p className={`text-[11px] mt-1 ${msg.ok ? 'text-[#1B4D3E]' : 'text-[#C93A22]'}`}>{msg.text}</p>}
                  </div>
                )}
                <dl className="text-sm flex flex-col gap-1">
                  <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-mono-num">{formatPEN(subtotal)}</dd></div>
                  {discountAmount > 0 && <div className="flex justify-between text-[#1B4D3E]"><dt>Descuento</dt><dd className="font-mono-num">-{formatPEN(discountAmount)}</dd></div>}
                  <div className="flex justify-between"><dt>Envío</dt><dd className="font-mono-num">{shippingCost === 0 ? 'GRATIS' : formatPEN(shippingCost)}</dd></div>
                  <div className="flex justify-between text-lg font-extrabold pt-1 border-t border-[#E9E0D5]"><dt>Total</dt><dd className="font-mono-num">{formatPEN(finalTotal)}</dd></div>
                </dl>
                <button
                  type="button"
                  onClick={() => { setCartOpen(false); setCheckoutOpen(true); }}
                  className="w-full py-3.5 rounded-xl bg-[#E6482E] hover:bg-[#C93A22] text-white font-extrabold text-sm shadow-[0_4px_0_#9E2E1A] cursor-pointer"
                >
                  Finalizar Pedido
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
