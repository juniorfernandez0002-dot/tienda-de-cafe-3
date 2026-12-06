import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Gift, Menu, ShoppingBag, Truck, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SpainFlag, UsaFlag, useLang } from '../context/LangContext';
import { KALLPA_PRODUCTS, localizeProduct } from '../data/kallpaData';
import { CountdownTimer } from './MotionPrimitives';
import { KallpaLogo } from './KallpaLogo';

type MenuId = 'tienda' | 'ofertas';

const links: { to: string; label: string; menu?: MenuId }[] = [
  { to: '/', label: 'Inicio' },
  { to: '/tienda', label: 'Tienda', menu: 'tienda' },
  { to: '/ofertas', label: 'Ofertas y Packs', menu: 'ofertas' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/contacto', label: 'Contacto' },
];

const CUTS: Record<string, string> = {
  'fuego-espresso': '/images/chamayo/cut-fuego.webp',
  'selva-alta-chanchamayo': '/images/chamayo/cut-selva.webp',
  'valle-sagrado-cusco': '/images/chamayo/cut-reserva.webp',
};

const BANNER_DESKTOP = 36;
const BANNER_MOBILE = 46;
const NAV_H = 64;
const FILLET = 18;
const CLOSE_DELAY = 260;

const BURST = Array.from({ length: 36 }, (_, i) => {
  const a = (i / 36) * Math.PI * 2;
  const r = i % 2 ? 42 : 50;
  return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`;
}).join(' ');

const RAYS =
  'repeating-conic-gradient(from 0deg, rgba(255,255,255,0.16) 0deg 7deg, rgba(255,255,255,0) 7deg 14deg)';

interface Wipe {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export function Navbar() {
  const { totalItems, subtotal, setCartOpen, openPromoModal, applyCoupon, activeCoupon } = useStore();
  const { lang, toggleLang, currency, toggleCurrency, tr, formatPrice } = useLang();
  const location = useLocation();
  const labelMap: Record<string, string> = {
    '/': tr('Inicio', 'Home'),
    '/tienda': tr('Tienda', 'Shop'),
    '/ofertas': tr('Ofertas y Packs', 'Deals & Packs'),
    '/nosotros': tr('Nosotros', 'About Us'),
    '/contacto': tr('Contacto', 'Contact'),
  };
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const [menu, setMenu] = useState<MenuId | null>(null);
  const [mobile, setMobile] = useState(false);
  const [wipe, setWipe] = useState<Wipe | null>(null);
  const timer = useRef<number | null>(null);
  const navigated = useRef(false);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches
  );
  const [promoTick, setPromoTick] = useState(0);
  const BANNER_H = isMobile ? BANNER_MOBILE : BANNER_DESKTOP;

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const on = () => setIsMobile(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => setPromoTick((t) => t + 1), 3600);
    return () => window.clearInterval(id);
  }, []);

  const clearTimer = () => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  };
  const openMenu = (m: MenuId) => {
    clearTimer();
    setMenu(m);
  };
  const scheduleClose = () => {
    clearTimer();
    timer.current = window.setTimeout(() => setMenu(null), CLOSE_DELAY);
  };

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    setMobile(false);
    setMenu(null);
  }, [location.pathname]);

  useEffect(() => () => clearTimer(), []);

  const goOffers = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    const r = e.currentTarget.getBoundingClientRect();
    navigated.current = false;
    setMenu(null);
    setWipe({
      top: r.top,
      left: r.left,
      right: window.innerWidth - r.right,
      bottom: window.innerHeight - r.bottom,
    });
  };

  const featured = KALLPA_PRODUCTS.filter((p) => CUTS[p.slug]);
  const deals = ['kallpa-mega-pack', 'kallpa-fuego', 'kallpa-cusco']
    .map((id) => KALLPA_PRODUCTS.find((p) => p.id === id)!)
    .filter(Boolean);

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-50"
        style={{ height: BANNER_H + NAV_H }}
        onMouseEnter={clearTimer}
        onMouseLeave={scheduleClose}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setMenu(null);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setMenu(null);
        }}
      >
        {/* ===== franja promo (oscura) ===== */}
        <div className="bg-[#18110E] text-[#FAF6F0] text-[11px] sm:text-xs" style={{ height: BANNER_H }}>
          <div className="h-full max-w-[1400px] mx-auto px-2.5 sm:px-6 flex items-center justify-between">
            {/* izquierda */}
            <div className="flex items-center min-w-0">
              <span className="hidden sm:inline-flex items-center gap-1.5 font-semibold whitespace-nowrap">
                <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
                  <Truck size={14} className="text-[#F4A922]" />
                </motion.span>
                {tr(`Envío GRATIS desde ${formatPrice(99)}`, `FREE Shipping from ${formatPrice(99)}`)}
              </span>
              <span className="sm:hidden inline-flex items-center gap-1.5">
                <motion.span
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                  className="shrink-0 w-7 h-7 rounded-full bg-[#F4A922]/15 flex items-center justify-center"
                >
                  <Truck size={14} className="text-[#F4A922]" />
                </motion.span>
                <span className="flex flex-col leading-[1.1]">
                  <b className="text-[10.5px] tracking-wide font-extrabold">{tr('ENVÍO GRATIS', 'FREE SHIPPING')}</b>
                  <span className="text-[10px] text-[#F4A922] font-bold">{tr(`desde ${formatPrice(99)}`, `from ${formatPrice(99)}`)}</span>
                </span>
              </span>
            </div>

            <div className="w-[130px] sm:w-[290px] shrink-0" />

            {/* derecha: escritorio */}
            <div className="hidden sm:flex items-center gap-4 min-w-0">
              <span className="hidden lg:inline-flex items-center gap-2 whitespace-nowrap">
                <span className="text-[#F4A922] font-bold uppercase tracking-wide">{tr('Flash termina en', 'Flash ends in')}</span>
                <CountdownTimer compact />
              </span>
              <button
                type="button"
                onClick={() => applyCoupon('CHAMAYO20')}
                className="px-2.5 py-1 rounded-full bg-[#E6482E] hover:bg-[#C93A22] font-mono-num font-bold cursor-pointer transition-colors whitespace-nowrap"
              >
                {activeCoupon === 'CHAMAYO20' ? tr('CHAMAYO20 activo', 'CHAMAYO20 active') : 'CHAMAYO20 · -20%'}
              </button>
            </div>

            {/* derecha: móvil (alterna cupón y cuenta regresiva) */}
            <div className="sm:hidden relative h-[34px] w-[104px] flex items-center justify-end">
              <AnimatePresence mode="wait" initial={false}>
                {promoTick % 2 === 0 ? (
                  <motion.button
                    key="coupon"
                    type="button"
                    onClick={() => applyCoupon('CHAMAYO20')}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    aria-label="Aplicar cupón CHAMAYO20, 20% de descuento"
                    className="flex flex-col items-center leading-none px-2.5 py-1.5 rounded-lg bg-[#E6482E] active:bg-[#C93A22] cursor-pointer"
                  >
                    <span className="font-mono-num font-bold text-[11.5px]">
                      {activeCoupon === 'CHAMAYO20' ? 'ACTIVO' : 'CHAMAYO20'}
                    </span>
                    <span className="text-[9px] font-bold tracking-wide mt-0.5 opacity-90">
                      {activeCoupon === 'CHAMAYO20' ? '-20% aplicado' : '-20% · toca aquí'}
                    </span>
                  </motion.button>
                ) : (
                  <motion.div
                    key="flash"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col items-end leading-none"
                  >
                    <span className="text-[9px] font-extrabold tracking-wider text-[#F4A922]">FLASH TERMINA EN</span>
                    <span className="text-[13px] mt-1">
                      <CountdownTimer compact />
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ===== navbar blanco ===== */}
        <nav
          aria-label="Principal"
          className={`relative bg-white border-b border-[#E9E0D5] transition-shadow ${
            scrolled ? 'shadow-[0_10px_30px_rgba(24,17,14,0.12)]' : ''
          }`}
          style={{ height: NAV_H }}
        >
          <div className="h-full max-w-[1400px] mx-auto px-3 sm:px-6 flex items-center justify-between">
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => setMobile((m) => !m)}
                aria-label="Menú"
                aria-expanded={mobile}
                className="md:hidden w-10 h-10 rounded-full bg-[#18110E] text-[#FAF6F0] flex items-center justify-center cursor-pointer"
              >
                {mobile ? <X size={18} /> : <Menu size={18} />}
              </button>

              <div className="hidden md:flex items-center gap-1" onMouseLeave={() => setHover(null)}>
                {links.map((l) => (
                  <div
                    key={l.to}
                    className="relative"
                    onMouseEnter={() => {
                      setHover(l.to);
                      if (l.menu) openMenu(l.menu);
                      else scheduleClose();
                    }}
                  >
                    <NavLink
                      to={l.to}
                      end={l.to === '/'}
                      aria-haspopup={l.menu ? 'true' : undefined}
                      aria-expanded={l.menu ? menu === l.menu : undefined}
                      onFocus={() => l.menu && openMenu(l.menu)}
                      className={({ isActive }) =>
                        `relative z-10 flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-extrabold transition-colors ${
                          isActive ? 'text-[#FAF6F0]' : 'text-[#18110E]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <motion.span
                              layoutId="nav-active"
                              className="absolute inset-0 rounded-full bg-[#18110E] -z-10"
                              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                            />
                          )}
                          {hover === l.to && !isActive && (
                            <motion.span
                              layoutId="nav-hover"
                              className="absolute inset-0 rounded-full bg-[#F3ECE2] -z-10"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            />
                          )}
                          {labelMap[l.to] || l.label}
                          {l.menu && (
                            <ChevronDown
                              size={14}
                              className={`transition-transform ${menu === l.menu ? 'rotate-180' : ''}`}
                            />
                          )}
                        </>
                      )}
                    </NavLink>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-[130px] sm:w-[290px] shrink-0" />

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleCurrency}
                title={tr('Cambiar moneda (S/ / USD)', 'Switch currency (PEN / USD)')}
                className="hidden sm:inline-flex items-center px-2.5 py-2 rounded-full border border-[#D7C8B8] hover:border-[#18110E] bg-white text-[#18110E] text-xs font-mono-num font-extrabold cursor-pointer transition-colors"
              >
                {currency === 'PEN' ? 'S/' : '$ USD'}
              </button>
              <button
                type="button"
                onClick={toggleLang}
                title={lang === 'es' ? 'Switch to English (US)' : 'Cambiar a Español (ES)'}
                className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-full border border-[#D7C8B8] hover:border-[#18110E] bg-white text-[#18110E] text-xs font-extrabold cursor-pointer transition-colors"
              >
                {lang === 'es' ? <SpainFlag width={18} height={12} /> : <UsaFlag width={18} height={12} />}
                <span className="font-mono-num uppercase">{lang}</span>
              </button>
              <Link
                to="/login"
                className="hidden md:inline-flex items-center px-3 py-2 rounded-full border border-[#D7C8B8] hover:border-[#18110E] text-[#18110E] text-xs font-extrabold transition-colors whitespace-nowrap"
              >
                {tr('Iniciar Sesión', 'Sign In')}
              </Link>
              <button
                type="button"
                onClick={openPromoModal}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#D7C8B8] hover:border-[#18110E] bg-white text-[#18110E] text-xs font-extrabold cursor-pointer transition-colors"
              >
                <Gift size={14} className="text-[#E6482E]" /> 20% OFF
              </button>

              <motion.button
                key={totalItems}
                type="button"
                onClick={() => setCartOpen(true)}
                initial={{ scale: totalItems ? 0.88 : 1 }}
                animate={{ scale: 1, rotate: totalItems ? [0, -8, 8, 0] : 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 12 }}
                className="flex items-center gap-2 pl-4 pr-2 py-1.5 rounded-full bg-[#E6482E] hover:bg-[#F25A3F] text-white text-sm font-bold cursor-pointer transition-colors"
                aria-label={`Abrir carrito, ${totalItems} productos`}
              >
                <ShoppingBag size={16} />
                <span className="hidden lg:inline font-mono-num text-xs">{formatPrice(subtotal)}</span>
                <span className="min-w-6 h-6 px-1.5 rounded-full bg-[#FAF6F0] text-[#E6482E] text-xs font-extrabold flex items-center justify-center">
                  {totalItems}
                </span>
              </motion.button>
            </div>
          </div>
        </nav>

        {/* ===== pestaña central: logo ===== */}
        <div
          className="absolute left-1/2 -translate-x-1/2 top-0 z-20 w-[130px] sm:w-[260px] bg-white rounded-t-[22px] flex items-center justify-center"
          style={{ height: BANNER_H + NAV_H }}
        >
          <Link to="/" aria-label="CHAMAYO inicio" className="block">
            <KallpaLogo compact />
          </Link>
          <span
            className="absolute"
            style={{
              width: FILLET, height: FILLET, left: -FILLET, top: BANNER_H - FILLET,
              background: `radial-gradient(circle at 0 0, #18110E ${FILLET}px, #fff ${FILLET}px)`,
            }}
          />
          <span
            className="absolute"
            style={{
              width: FILLET, height: FILLET, right: -FILLET, top: BANNER_H - FILLET,
              background: `radial-gradient(circle at 100% 0, #18110E ${FILLET}px, #fff ${FILLET}px)`,
            }}
          />
        </div>

        {/* ===== menús desplegables ===== */}
        <AnimatePresence>
          {menu && (
            <motion.div
              key="panel"
              initial={{ opacity: 0, y: -10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              onMouseEnter={clearTimer}
              className="hidden md:block absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[min(900px,94vw)]"
            >
              {menu === 'tienda' ? (
                <div className="rounded-3xl bg-[#FAF6F0] border border-[#E9E0D5] shadow-[0_30px_70px_rgba(24,17,14,0.3)] p-5 grid grid-cols-4 gap-4">
                  {featured.map((p) => (
                    <Link
                      key={p.id}
                      to={`/producto/${p.slug}`}
                      className="group block rounded-2xl p-3 bg-white border border-[#E9E0D5] hover:border-[#E6482E] focus-visible:border-[#E6482E] transition-colors"
                    >
                      <div className="h-32 flex items-end justify-center">
                        <img src={CUTS[p.slug]} alt="" loading="lazy" decoding="async" className="h-full w-auto object-contain group-hover:-translate-y-1.5 group-hover:scale-105 transition-transform duration-300" />
                      </div>
                      <p className="font-display font-bold text-sm mt-2 text-[#18110E]">{localizeProduct(p, lang).name.replace('CHAMAYO ', '')}</p>
                      <p className="font-mono-num text-xs text-[#E6482E] font-bold">{formatPrice(p.price)}</p>
                    </Link>
                  ))}
                  <Link to="/tienda" className="rounded-2xl bg-[#18110E] text-[#FAF6F0] p-4 flex flex-col justify-between group">
                    <span className="text-[10px] font-extrabold tracking-widest text-[#F4A922]">{tr('CATÁLOGO', 'CATALOG')}</span>
                    <span className="font-display text-2xl font-extrabold leading-tight">{tr('Ver todos los cafés', 'View all coffees')}</span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold group-hover:gap-3 transition-all">
                      {tr('Explorar', 'Explore')} <ArrowRight size={14} />
                    </span>
                  </Link>
                </div>
              ) : (
                <div className="rounded-3xl bg-[#FAF6F0] border border-[#E9E0D5] shadow-[0_30px_70px_rgba(24,17,14,0.3)] p-4 grid grid-cols-5 gap-4">
                  {/* banner clásico de oferta */}
                  <a
                    href="/ofertas"
                    onClick={goOffers}
                    className="relative col-span-2 overflow-hidden rounded-2xl bg-[#E6482E] text-white p-5 flex flex-col justify-between min-h-[290px] group"
                  >
                    <motion.div
                      className="absolute -inset-[70%] pointer-events-none"
                      style={{ background: RAYS }}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                    />
                    <span className="relative self-start px-3 py-1 rounded-full bg-[#F4A922] text-[#18110E] text-[11px] font-extrabold tracking-wider">
                      SOLO HOY · OFERTA FLASH
                    </span>
                    <div className="relative">
                      <p className="font-display text-5xl font-black leading-[0.9] drop-shadow-[0_3px_0_rgba(0,0,0,0.25)]">
                        OFERTAS<br />
                        <span className="text-[#F4A922]">&amp; PACKS</span>
                      </p>
                    </div>
                    <motion.svg
                      viewBox="0 0 100 100"
                      className="absolute right-3 top-14 w-28 h-28 drop-shadow-[0_4px_0_rgba(0,0,0,0.25)]"
                      animate={{ rotate: [-6, 6, -6], scale: [1, 1.06, 1] }}
                      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <polygon points={BURST} fill="#F4A922" />
                      <text x="50" y="44" textAnchor="middle" fontSize="11" fontWeight="800" fill="#18110E">HASTA</text>
                      <text x="50" y="66" textAnchor="middle" fontSize="24" fontWeight="900" fill="#18110E">29%</text>
                      <text x="50" y="78" textAnchor="middle" fontSize="10" fontWeight="800" fill="#18110E">OFF</text>
                    </motion.svg>
                    <div className="relative flex items-center justify-between gap-2">
                      <span className="font-mono-num text-xs font-bold px-2.5 py-1.5 rounded-lg border-2 border-dashed border-white/80">
                        CHAMAYO20
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#18110E] text-[#FAF6F0] text-xs font-extrabold group-hover:gap-3 transition-all">
                        Ver ofertas <ArrowRight size={14} />
                      </span>
                    </div>
                  </a>

                  {/* productos en oferta */}
                  <div className="col-span-3 grid grid-cols-3 gap-3">
                    {deals.map((p) => (
                      <a
                        key={p.id}
                        href="/ofertas"
                        onClick={goOffers}
                        className="group relative flex flex-col rounded-2xl bg-white border border-[#E9E0D5] hover:border-[#E6482E] focus-visible:border-[#E6482E] overflow-hidden transition-colors"
                      >
                        <span className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-md bg-[#E6482E] text-white text-[11px] font-extrabold">
                          -{p.discountPct}%
                        </span>
                        <div className="aspect-[4/5] overflow-hidden bg-[#F1E8DA]">
                          <img src={p.image} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-[1.07] transition-transform duration-500" />
                        </div>
                        <div className="p-2.5">
                          <p className="font-display font-bold text-[13px] leading-tight text-[#18110E] line-clamp-2">{localizeProduct(p, lang).name}</p>
                          <p className="font-mono-num text-sm font-bold text-[#E6482E] mt-1">
                            {formatPrice(p.price)}{' '}
                            <span className="text-[10px] text-[#9A8A80] line-through font-normal">{formatPrice(p.compareAtPrice)}</span>
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* menú móvil */}
        <AnimatePresence>
          {mobile && (
            <motion.div
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden absolute top-full inset-x-3 mt-2 rounded-3xl bg-[#18110E] text-[#FAF6F0] p-4 flex flex-col gap-1 shadow-2xl"
            >
              {links.map((l, i) => (
                <motion.div key={l.to} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 * i }}>
                  <NavLink to={l.to} end={l.to === '/'} className={({ isActive }) => `block px-4 py-3 rounded-2xl font-display text-2xl font-bold ${isActive ? 'bg-[#F4A922] text-[#18110E]' : ''}`}>
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
              <Link
                to="/login"
                className="mt-2 py-3 rounded-2xl border border-white/25 text-center font-extrabold text-sm"
              >
                {tr('Iniciar Sesión', 'Sign In')}
              </Link>
              <button type="button" onClick={() => { setMobile(false); openPromoModal(); }} className="mt-1 py-3 rounded-2xl bg-[#E6482E] font-extrabold text-sm cursor-pointer">
                Obtener 20% OFF
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <div style={{ height: BANNER_H + NAV_H }} aria-hidden />

      {/* ===== transición: el producto se expande hasta llenar la pantalla ===== */}
      <AnimatePresence>
        {wipe && (
          <motion.div
            key="wipe"
            aria-hidden
            className="fixed inset-0 z-[100] bg-[#E6482E] overflow-hidden flex items-center justify-center"
            initial={{ clipPath: `inset(${wipe.top}px ${wipe.right}px ${wipe.bottom}px ${wipe.left}px round 24px)` }}
            animate={{ clipPath: 'inset(0px 0px 0px 0px round 0px)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1], opacity: { duration: 0.45 } }}
            onAnimationComplete={() => {
              if (navigated.current) return;
              navigated.current = true;
              navigate('/ofertas', { state: { noCurtain: true } });
              window.setTimeout(() => setWipe(null), 550);
            }}
          >
            <div className="absolute -inset-[70%]" style={{ background: RAYS }} />
            <motion.p
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.45 }}
              className="relative font-display text-6xl sm:text-8xl font-black text-[#FAF6F0] text-center leading-[0.9] drop-shadow-[0_5px_0_rgba(0,0,0,0.25)]"
            >
              OFERTAS<br />
              <span className="text-[#F4A922]">&amp; PACKS</span>
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
