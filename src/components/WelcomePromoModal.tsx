import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { X, Zap } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useLang } from '../context/LangContext';
import { CountdownTimer } from './MotionPrimitives';

export function WelcomePromoModal() {
  const { isPromoModalOpen, closePromoModal, applyCoupon } = useStore();
  const { tr } = useLang();
  const navigate = useNavigate();

  const accept = () => {
    applyCoupon('CHAMAYO20');
    closePromoModal();
    navigate('/ofertas');
  };

  return (
    <AnimatePresence>
      {isPromoModalOpen && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-[#18110E]/70 backdrop-blur-sm"
            onClick={closePromoModal}
          />
          <motion.div
            initial={{ y: 60, scale: 0.88, rotate: -1.5, opacity: 0 }}
            animate={{ y: 0, scale: 1, rotate: 0, opacity: 1 }}
            exit={{ y: 30, scale: 0.94, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 240, damping: 20 }}
            className="relative w-full max-w-3xl grid md:grid-cols-2 rounded-3xl overflow-hidden bg-[#FAF6F0] shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
          >
            <button
              type="button"
              onClick={closePromoModal}
              aria-label="Cerrar"
              className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center cursor-pointer shadow"
            >
              <X size={18} />
            </button>

            <div className="relative min-h-[240px] md:min-h-[460px] bg-[#E6482E]">
              <img
                src="/images/chamayo/chamayo-modal-oferta.webp"
                alt="Pack de bienvenida CHAMAYO"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <motion.div
                animate={{ rotate: [-8, -4, -8], scale: [1, 1.07, 1] }}
                transition={{ duration: 2.4, repeat: Infinity }}
                className="absolute top-4 left-4 w-24 h-24 rounded-full bg-[#F4A922] text-[#18110E] flex flex-col items-center justify-center font-display font-extrabold shadow-xl border-4 border-[#FAF6F0]"
              >
                <span className="text-3xl leading-none">-20%</span>
                <span className="text-[10px] tracking-widest">1ER PEDIDO</span>
              </motion.div>
            </div>

            <div className="p-7 sm:p-9 flex flex-col justify-center gap-4">
              <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-[#1B4D3E] text-[#FAF6F0] text-[11px] font-bold tracking-wide">
                <Zap size={12} /> {tr('BIENVENIDA CHAMAYO', 'WELCOME TO CHAMAYO')}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-[1.05]">
                {tr('20% OFF', '20% OFF')}{' '}
                <span className="italic text-[#E6482E]">{tr('+ Envío Gratis', '+ Free Shipping')}</span>{' '}
                {tr('en tu primer café CHAMAYO', 'on your first CHAMAYO order')}
              </h2>
              <p className="text-sm text-[#5B4A40]">
                {tr(
                  'Café de Chanchamayo para pasar tostado esta semana. Activa tu cupón CHAMAYO20 y recíbelo en 24h.',
                  'Chanchamayo specialty coffee roasted this week. Activate your CHAMAYO20 coupon for 24h delivery.'
                )}
              </p>
              <div className="flex items-center justify-between rounded-xl border-2 border-dashed border-[#E6482E] bg-white px-4 py-3">
                <span className="font-mono-num font-bold text-lg tracking-widest text-[#E6482E]">
                  CHAMAYO20
                </span>
                <CountdownTimer compact />
              </div>
              <button
                type="button"
                onClick={accept}
                className="w-full py-3.5 rounded-xl bg-[#E6482E] hover:bg-[#C93A22] text-white font-extrabold text-sm shadow-[0_5px_0_#9E2E1A] active:translate-y-[3px] active:shadow-[0_2px_0_#9E2E1A] transition-all cursor-pointer"
              >
                {tr('Aplicar Cupón y Comprar Ahora', 'Apply Coupon & Shop Now')}
              </button>
              <button
                type="button"
                onClick={closePromoModal}
                className="text-xs text-[#7A6A60] hover:text-[#18110E] underline cursor-pointer"
              >
                {tr('No gracias, prefiero pagar precio completo', 'No thanks, I prefer full price')}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
