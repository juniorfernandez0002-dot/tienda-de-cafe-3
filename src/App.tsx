import { Suspense, lazy, useEffect, useRef } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { StoreProvider } from './context/StoreContext';
import { LangProvider } from './context/LangContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ToastBanner } from './components/ToastBanner';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { PageTransition, ScrollProgressBar } from './components/MotionPrimitives';
import HomePage from './pages/HomePage';

const TiendaPage = lazy(() => import('./pages/TiendaPage'));
const OfertasPage = lazy(() => import('./pages/OfertasPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const NosotrosPage = lazy(() => import('./pages/NosotrosPage'));
const ContactoPage = lazy(() => import('./pages/ContactoPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const CheckoutModal = lazy(() =>
  import('./components/CheckoutModal').then((m) => ({ default: m.CheckoutModal }))
);
const WelcomePromoModal = lazy(() =>
  import('./components/WelcomePromoModal').then((m) => ({ default: m.WelcomePromoModal }))
);

function CurtainWipe({ path }: { path: string }) {
  return (
    <motion.div
      key={path}
      initial={{ y: '100%' }}
      animate={{ y: ['100%', '0%', '-100%'] }}
      transition={{ duration: 0.45, times: [0, 0.45, 1], ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[70] pointer-events-none bg-[#E6482E] flex items-center justify-center"
    >
      <span className="font-display text-6xl font-extrabold text-[#FAF6F0] tracking-tight">KALLPA</span>
    </motion.div>
  );
}

function AppShell() {
  const location = useLocation();
  const initialPathRef = useRef<string | null>(null);
  const isFirstRender = initialPathRef.current === null || initialPathRef.current === location.pathname;
  useEffect(() => {
    initialPathRef.current = location.pathname;
  }, [location.pathname]);

  const isStandalone =
    location.pathname.startsWith('/admin') || location.pathname.startsWith('/login');

  useEffect(() => {
    const t = window.setTimeout(() => window.scrollTo({ top: 0 }), isStandalone ? 0 : 220);
    return () => window.clearTimeout(t);
  }, [location.pathname, isStandalone]);

  if (isStandalone) {
    return (
      <Suspense fallback={null}>
        <Routes location={location}>
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </Suspense>
    );
  }

  return (
    <>
      <ScrollProgressBar />
      <Navbar />
      <main className="min-h-screen">
        {!isFirstRender && !(location.state as { noCurtain?: boolean } | null)?.noCurtain && (
          <CurtainWipe path={location.pathname} />
        )}
        <Suspense fallback={null}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
              <Route path="/tienda" element={<PageTransition><TiendaPage /></PageTransition>} />
              <Route path="/ofertas" element={<PageTransition><OfertasPage /></PageTransition>} />
              <Route path="/nosotros" element={<PageTransition><NosotrosPage /></PageTransition>} />
              <Route path="/contacto" element={<PageTransition><ContactoPage /></PageTransition>} />
              <Route path="/producto/:slug" element={<PageTransition><ProductDetailPage /></PageTransition>} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>
      <Footer />
      <Suspense fallback={null}>
        <WelcomePromoModal />
        <CheckoutModal />
      </Suspense>
      <CartDrawer />
      <ToastBanner />
      <FloatingWhatsApp />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LangProvider>
        <StoreProvider>
          <AppShell />
        </StoreProvider>
      </LangProvider>
    </BrowserRouter>
  );
}
