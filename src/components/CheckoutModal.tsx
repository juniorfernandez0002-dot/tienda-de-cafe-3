import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Smartphone, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useLang } from '../context/LangContext';
import { formatPEN } from '../data/kallpaData';
import { BrandIcon } from './BrandIcons';

type Pay = 'Yape' | 'Plin' | 'Tarjeta' | 'WhatsApp';
const PAYS: Pay[] = ['Yape', 'Plin', 'Tarjeta', 'WhatsApp'];

export function CheckoutModal() {
  const { isCheckoutOpen, setCheckoutOpen, finalTotal, items, clearCart, activeCoupon } = useStore();
  const { tr, formatPrice } = useLang();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pay, setPay] = useState<Pay>('Yape');
  const [done, setDone] = useState(false);

  const valid = name.trim() && phone.trim().length >= 9 && address.trim();

  const close = () => {
    setCheckoutOpen(false);
    if (done) { setDone(false); setName(''); setPhone(''); setAddress(''); }
  };

  const submit = () => {
    if (!valid) return;
    if (pay === 'WhatsApp') {
      const lines = items.map((i) => `• ${i.qty}x ${i.product.name} (${i.weight})`).join('%0A');
      const text = `Hola CHAMAYO, soy ${name}. Quiero pedir:%0A${lines}%0ATotal: ${formatPEN(finalTotal)}${activeCoupon ? `%0ACupón: ${activeCoupon}` : ''}%0ADirección: ${address}`;
      window.open(`https://wa.me/51999888777?text=${text}`, '_blank');
    }
    clearCart();
    setDone(true);
  };

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <motion.div className="fixed inset-0 z-[90] flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-[#18110E]/70 backdrop-blur-sm" onClick={close} />
          <motion.div
            initial={{ y: 40, scale: 0.95, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="relative w-full max-w-md bg-[#FAF6F0] rounded-3xl p-6 shadow-2xl"
          >
            <button type="button" onClick={close} aria-label="Cerrar" className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-[#EFE6DA] flex items-center justify-center cursor-pointer"><X size={17} /></button>
            {done ? (
              <div className="text-center py-8 flex flex-col items-center gap-3">
                <CheckCircle2 size={56} className="text-[#1B4D3E]" />
                <h3 className="font-display text-3xl font-extrabold">¡Pedido confirmado!</h3>
                <p className="text-sm text-[#5B4A40]">Gracias {name}. Te escribiremos para coordinar tu entrega en 24h.</p>
                <button type="button" onClick={close} className="mt-3 px-6 py-3 rounded-xl bg-[#E6482E] text-white font-bold text-sm cursor-pointer">Seguir comprando</button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <h3 className="font-display text-2xl font-extrabold">Finalizar Pedido</h3>
                {[
                  { v: name, s: setName, p: 'Nombre completo' },
                  { v: phone, s: setPhone, p: 'Celular (9 dígitos)' },
                  { v: address, s: setAddress, p: 'Dirección de entrega en Lima' },
                ].map((f) => (
                  <input key={f.p} value={f.v} onChange={(e) => f.s(e.target.value)} placeholder={f.p}
                    className="px-4 py-3 rounded-xl border border-[#D7C8B8] bg-white text-sm outline-none focus:border-[#E6482E]" />
                ))}
                <div className="grid grid-cols-4 gap-2">
                  {PAYS.map((p) => (
                    <button key={p} type="button" onClick={() => setPay(p)}
                      className={`py-2.5 rounded-xl text-xs font-bold border cursor-pointer flex flex-col items-center gap-1 ${pay === p ? 'bg-[#18110E] text-white border-[#18110E]' : 'bg-white border-[#D7C8B8]'}`}>
                      {p === 'WhatsApp' ? (
                        <BrandIcon name="WhatsApp" size={16} color={pay === p ? '#25D366' : '#1DA851'} />
                      ) : (
                        <Smartphone size={15} />
                      )}
                      {p}
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between text-lg font-extrabold">
                  <span>{tr('Total a pagar', 'Total due')}</span>
                  <span className="font-mono-num text-[#E6482E]">{formatPrice(finalTotal)}</span>
                </div>
                <button type="button" disabled={!valid} onClick={submit}
                  className="w-full py-3.5 rounded-xl bg-[#E6482E] hover:bg-[#C93A22] disabled:opacity-45 disabled:cursor-not-allowed text-white font-extrabold text-sm cursor-pointer">
                  {tr('Confirmar Pedido', 'Confirm Order')}
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
