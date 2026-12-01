import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { StoreProvider } from './context/StoreContext';
import { LangProvider } from './context/LangContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { WelcomePromoModal } from './components/WelcomePromoModal';
import { ToastBanner } from './components/ToastBanner';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { PageTransition, ScrollProgressBar } from './components/MotionPrimitives';
import HomePage from './pages/HomePage';
import TiendaPage from './pages/TiendaPage';
import OfertasPage from './pages/OfertasPage';
import ProductDetailPage from './pages/ProductDetailPage';
import NosotrosPage from './pages/NosotrosPage';
import ContactoPage from './pages/ContactoPage';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';

function CurtainWipe({ path }: { path: string }) {
  return (
    <motion.div
      key={path}
      initial={{ y: '100%' }}
      animate={{ y: ['100%', '0%', '-100%'] }}
      transition={{ duration: 0.85, times: [0, 0.45, 1], ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[70] pointer-events-none bg-[#E6482E] flex items-center justify-center"
    >
      <span className="font-display text-6xl font-extrabold text-[#FAF6F0] tracking-tight">KALLPA</span>
    </motion.div>
  );
}

function AppShell() {
  const location = useLocation();
  const isStandalone =
    location.pathname.startsWith('/admin') || location.pathname.startsWith('/login');

  useEffect(() => {
    const t = window.setTimeout(() => window.scrollTo({ top: 0 }), isStandalone ? 0 : 380);
    return () => window.clearTimeout(t);
  }, [location.pathname, isStandalone]);

  if (isStandalone) {
    return (
      <Routes location={location}>
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    );
  }

  return (
    <>
      <ScrollProgressBar />
      <Navbar />
      <main className="min-h-screen">
        {!(location.state as { noCurtain?: boolean } | null)?.noCurtain && (
          <CurtainWipe path={location.pathname} />
        )}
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
      </main>
      <Footer />
      <WelcomePromoModal />
      <CartDrawer />
      <CheckoutModal />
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
