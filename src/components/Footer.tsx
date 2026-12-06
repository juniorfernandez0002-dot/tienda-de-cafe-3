import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUp, Clock, Leaf, Mail, MapPin, Send, ShieldCheck, Star, Truck,
} from 'lucide-react';
import { BrandIcon, MastercardMark, PlinBadge, YapeBadge, brandHex } from './BrandIcons';
import { KallpaLogo } from './KallpaLogo';
import { useLang } from '../context/LangContext';

const SOCIALS: { k: 'Instagram' | 'Facebook' | 'TikTok' | 'YouTube'; n: string; s: string }[] = [
  { k: 'Instagram', n: 'Instagram', s: '@chamayocafe.cafe' },
  { k: 'Facebook', n: 'Facebook', s: 'ChamayoCafePE' },
  { k: 'TikTok', n: 'TikTok', s: '@chamayocafe' },
  { k: 'YouTube', n: 'YouTube', s: 'CHAMAYO Cafe' },
];

function FakeLink({ children }: { children: React.ReactNode }) {
  return (
    <a
      href="#"
      onClick={(e) => e.preventDefault()}
      className="hover:text-[#F4A922] transition-colors w-fit"
    >
      {children}
    </a>
  );
}

function ColTitle({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="font-display font-bold text-[#FAF6F0] text-base mb-3 flex items-center gap-2">
      <span className="w-4 h-0.5 bg-[#E6482E]" />
      {children}
    </h4>
  );
}

export function Footer() {
  const { tr, formatPrice } = useLang();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const stats = [
    { v: '+12,400', l: tr('clientes felices', 'happy customers') },
    { v: '4.9 / 5', l: tr('en 1,850 reseñas', 'across 1,850 reviews') },
    { v: '24 h', l: tr('entrega en Lima', 'delivery in Lima') },
    { v: '100%', l: tr('café peruano', 'Peruvian coffee') },
  ];

  const trust = [
    { i: Truck, t: tr(`Envío gratis desde ${formatPrice(99)}`, `Free shipping from ${formatPrice(99)}`), d: tr('Lima Metropolitana y Callao', 'Lima Metro & Callao') },
    { i: Leaf, t: tr('Tostado cada semana', 'Roasted weekly'), d: tr('Lotes pequeños, siempre fresco', 'Small batches, always fresh') },
    { i: ShieldCheck, t: tr('Compra protegida', 'Protected purchase'), d: tr('Cambio o devolución en 7 días', '7-day exchange or return') },
    { i: Star, t: tr('Productores aliados', 'Partner farmers'), d: tr('Comercio justo en 3 regiones', 'Fair trade across 3 regions') },
  ];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return;
    setSent(true);
    setEmail('');
  };

  return (
    <footer className="mt-24 bg-[#18110E] text-[#D7C8B8]">
      {/* ===== franja de cifras ===== */}
      <div className="bg-[#E6482E] text-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.l} className="text-center md:text-left">
              <p className="font-display text-3xl sm:text-4xl font-black leading-none">{s.v}</p>
              <p className="text-xs sm:text-sm font-bold opacity-90 mt-1">{s.l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ===== boletín ===== */}
      <div className="max-w-7xl mx-auto px-4 pt-14">
        <div className="rounded-3xl bg-[#2A1B14] border border-white/10 p-6 sm:p-10 grid lg:grid-cols-2 gap-6 items-center">
          <div>
            <span className="text-[11px] font-extrabold tracking-widest text-[#F4A922]">CLUB CHAMAYO</span>
            <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-[#FAF6F0] leading-tight mt-1">
              {tr('Recibe', 'Get')} <span className="italic text-[#F4A922]">10% OFF</span>{' '}
              {tr('y ofertas antes que nadie', '& early access deals')}
            </h3>
            <p className="text-sm mt-2">
              {tr(
                'Lanzamientos de micro-lotes, packs flash y guías de preparación. Sin spam, lo prometemos.',
                'Micro-lot drops, flash packs, and brew guides. Zero spam, promised.'
              )}
            </p>
          </div>
          {sent ? (
            <p className="rounded-2xl bg-[#1B4D3E] text-[#FAF6F0] font-bold text-sm px-5 py-4">
              {tr(
                '¡Gracias! Revisa tu correo: tu cupón de bienvenida ya va en camino.',
                'Thank you! Check your inbox: your welcome coupon is on the way.'
              )}
            </p>
          ) : (
            <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3">
              <label className="sr-only" htmlFor="news-email">{tr('Correo electrónico', 'Email')}</label>
              <input
                id="news-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={tr('tucorreo@ejemplo.com', 'you@example.com')}
                className="flex-1 px-5 py-3.5 rounded-xl bg-[#FAF6F0] text-[#18110E] text-sm outline-none focus:ring-2 focus:ring-[#F4A922]"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#E6482E] hover:bg-[#F25A3F] text-white font-extrabold text-sm cursor-pointer transition-colors"
              >
                {tr('Suscribirme', 'Subscribe')} <Send size={15} />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* ===== garantías (banda oscura) ===== */}
      <div className="mt-14 bg-[#0B0807] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trust.map((t) => (
            <div key={t.t} className="flex items-center gap-3 rounded-2xl bg-[#1A1411] border border-white/10 px-4 py-4">
              <span className="shrink-0 w-11 h-11 rounded-xl bg-[#E6482E] text-white flex items-center justify-center">
                <t.i size={20} />
              </span>
              <div>
                <p className="text-sm font-bold text-[#FAF6F0] leading-tight">{t.t}</p>
                <p className="text-xs mt-0.5 text-[#B8A898]">{t.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== columnas ===== */}
      <div className="max-w-7xl mx-auto px-4 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4 flex flex-col gap-5">
          <KallpaLogo light />
          <p className="text-sm max-w-sm">
            {tr(
              'Tostaduría urbana peruana. Compramos directo a familias cafetaleras de Junín, Pasco y Cusco, tostamos cada semana en Lima y enviamos en 24 horas a todo el país.',
              'Peruvian urban roastery. Direct trade with farming families in Junín, Pasco, and Cusco, roasted weekly in Lima with 24h shipping.'
            )}
          </p>
          <div className="flex flex-wrap gap-2.5">
            {SOCIALS.map((s) => (
              <a
                key={s.k}
                href="#"
                onClick={(e) => e.preventDefault()}
                aria-label={`${s.n} ${s.s}`}
                title={`${s.n} · ${s.s}`}
                className="group w-11 h-11 rounded-full bg-white/5 border border-white/10 text-[#FAF6F0] flex items-center justify-center transition-colors"
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = brandHex(s.k); e.currentTarget.style.borderColor = brandHex(s.k); }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = ''; e.currentTarget.style.borderColor = ''; }}
              >
                <BrandIcon name={s.k} size={19} />
              </a>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 text-[11px] font-bold">
            <span className="px-3 py-1.5 rounded-full border border-white/15">{tr('Tostado esta semana', 'Roasted this week')}</span>
            <span className="px-3 py-1.5 rounded-full border border-white/15">{tr('100% peruano', '100% Peruvian')}</span>
          </div>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-2 text-sm">
          <ColTitle>{tr('Comprar', 'Shop')}</ColTitle>
          <Link to="/tienda" className="hover:text-[#F4A922] transition-colors w-fit">{tr('Todos los cafés', 'All coffees')}</Link>
          <Link to="/ofertas" className="hover:text-[#F4A922] transition-colors w-fit">{tr('Ofertas y Packs', 'Deals & Packs')}</Link>
          <Link to="/producto/mega-pack-degustacion-3x" className="hover:text-[#F4A922] transition-colors w-fit">{tr('Mega Pack 3x', '3x Mega Pack')}</Link>
          <Link to="/producto/chamayo-drip-box-pro-20" className="hover:text-[#F4A922] transition-colors w-fit">Drip Box</Link>
          <FakeLink>{tr('Tarjetas de regalo', 'Gift cards')}</FakeLink>
          <FakeLink>{tr('Suscripción Club', 'Club subscription')}</FakeLink>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-2 text-sm">
          <ColTitle>{tr('Ayuda', 'Help')}</ColTitle>
          <FakeLink>{tr('Seguir mi pedido', 'Track my order')}</FakeLink>
          <FakeLink>{tr('Envíos y entregas', 'Shipping & delivery')}</FakeLink>
          <FakeLink>{tr('Cambios y devoluciones', 'Returns & exchanges')}</FakeLink>
          <FakeLink>{tr('Guía de molienda', 'Grind guide')}</FakeLink>
          <FakeLink>{tr('Preguntas frecuentes', 'FAQ')}</FakeLink>
          <FakeLink>{tr('Libro de Reclamaciones', 'Complaints book')}</FakeLink>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-2 text-sm">
          <ColTitle>CHAMAYO</ColTitle>
          <Link to="/nosotros" className="hover:text-[#F4A922] transition-colors w-fit">{tr('Nosotros · Misión y Visión', 'About Us · Mission & Vision')}</Link>
          <Link to="/contacto" className="hover:text-[#F4A922] transition-colors w-fit">{tr('Contacto', 'Contact')}</Link>
          <FakeLink>{tr('Productores aliados', 'Partner farmers')}</FakeLink>
          <FakeLink>{tr('Nuestra tostaduría', 'Our roastery')}</FakeLink>
          <FakeLink>{tr('Ventas al por mayor', 'Wholesale B2B')}</FakeLink>
          <Link to="/login" className="text-[#F4A922] font-bold hover:underline w-fit">
            {tr('Iniciar Sesión', 'Sign In')}
          </Link>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-3 text-sm">
          <ColTitle>{tr('Contacto', 'Contact')}</ColTitle>
          <a
            href="https://wa.me/51999888777"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-2 hover:text-[#25D366] transition-colors w-fit"
          >
            <span className="mt-0.5 shrink-0">
              <BrandIcon name="WhatsApp" size={16} color="#25D366" />
            </span>
            +51 999 888 777
          </a>
          <span className="flex items-start gap-2"><Mail size={15} className="mt-0.5 shrink-0 text-[#F4A922]" /> hola@chamayo.pe</span>
          <span className="flex items-start gap-2"><MapPin size={15} className="mt-0.5 shrink-0 text-[#F4A922]" /> Av. Larco 1150, Miraflores, Lima</span>
          <span className="flex items-start gap-2"><Clock size={15} className="mt-0.5 shrink-0 text-[#F4A922]" /> {tr('Lun–Sáb 8:00 – 19:00', 'Mon–Sat 8:00 – 19:00')}<br />{tr('Dom 9:00 – 14:00', 'Sun 9:00 – 14:00')}</span>
        </div>
      </div>

      {/* ===== pagos ===== */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-bold text-[#FAF6F0] mr-1">{tr('Medios de pago:', 'Payment methods:')}</span>
            <YapeBadge />
            <PlinBadge />
            <span className="inline-flex items-center justify-center h-9 w-[74px] rounded-md bg-white" role="img" aria-label="Visa">
              <BrandIcon name="Visa" size={42} color="#1A1F71" />
            </span>
            <span className="inline-flex items-center justify-center h-9 w-[74px] rounded-md bg-white">
              <MastercardMark height={24} />
            </span>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-[#E6482E] hover:border-[#E6482E] text-xs font-bold cursor-pointer transition-colors"
          >
            {tr('Volver arriba', 'Back to top')} <ArrowUp size={14} />
          </button>
        </div>
      </div>

      {/* ===== legal + crédito ===== */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#8C7B6E]">
          <p>{tr('© 2026 CHAMAYO CAFÉ S.A.C. · RUC 20601234567 · Todos los derechos reservados.', '© 2026 CHAMAYO CAFÉ S.A.C. · Tax ID 20601234567 · All rights reserved.')}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <FakeLink>{tr('Términos y condiciones', 'Terms & Conditions')}</FakeLink>
            <FakeLink>{tr('Política de privacidad', 'Privacy Policy')}</FakeLink>
            <FakeLink>{tr('Política de cookies', 'Cookie Policy')}</FakeLink>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 pb-5 text-center text-[11px] text-[#6B5B4F]">
          {tr('Desarrollado por', 'Developed by')}{' '}
          <a
            href="https://myfriendinc.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#8C7B6E] hover:text-[#F4A922] underline-offset-2 hover:underline transition-colors"
          >
            My Friend Inc.
          </a>
        </div>
      </div>
    </footer>
  );
}
