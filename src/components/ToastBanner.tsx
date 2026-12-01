import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';

export function ToastBanner() {
  const { toastMessage } = useStore();
  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[95] pointer-events-none">
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key={toastMessage}
            initial={{ y: 30, opacity: 0, scale: 0.92 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="px-5 py-3 rounded-full bg-[#18110E] text-[#FAF6F0] text-sm font-bold shadow-2xl border border-[#F4A922]/40"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
