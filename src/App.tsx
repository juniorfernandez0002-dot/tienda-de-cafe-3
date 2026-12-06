import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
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

function AppShell() {
  const location = useLocation();

  const isStandalone =
    location.pathname.startsWith('/admin') || location.pathname.startsWith('/login');

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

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
