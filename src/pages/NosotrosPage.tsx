import { Link } from 'react-router-dom';
import { Award, Compass, Eye, Flame, Leaf, ShieldCheck } from 'lucide-react';
import { ScrollReveal } from '../components/MotionPrimitives';
import { CertificationsMarquee } from '../components/CertificationsMarquee';
import { useLang } from '../context/LangContext';

const PILLARS = [
  {
    icon: Leaf,
    title: 'Comercio Directo',
    desc: 'Trabajamos sin intermediarios con familias cafetaleras y cacaoteras de Junín, Pasco, Cusco y Piura.',
  },
  {
    icon: Flame,
    title: 'Tueste Semanal en Lima',
    desc: 'Tostamos en lotes pequeños cada lunes para garantizar crema, aroma y frescura real en tu taza.',
  },
  {
    icon: Award,
    title: 'Estándar 86+ pts SCA',
    desc: 'Cada micro-lote pasa por catación Q-Grader y control de humedad antes de salir a venta.',
  },
  {
    icon: ShieldCheck,
    title: 'Cacao 100% Natural',
    desc: 'Pasta de cacao pura molida en piedra y chocolates bean-to-bar sin grasas añadidas ni conservantes.',
  },
];

export default function NosotrosPage() {
  const { tr } = useLang();
  return (
    <div>
      {/* Hero Nosotros */}
      <section className="bg-[#18110E] text-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-4 py-16 sm:py-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="self-start px-3.5 py-1.5 rounded-full bg-[#F4A922] text-[#18110E] text-[11px] font-extrabold tracking-widest">
              {tr('NUESTRA HISTORIA', 'OUR STORY')}
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold leading-[1.02]">
              {tr('Del campo peruano a tu taza,', 'From Peruvian farms to your cup,')}{' '}
              <span className="italic text-[#F4A922]">{tr('sin rodeos.', 'zero shortcuts.')}</span>
            </h1>
            <p className="text-base sm:text-lg text-[#D7C8B8] max-w-2xl leading-relaxed">
              {tr(
                'CHAMAYO nace en Lima con el propósito de acercar los mejores micro-lotes de café de altura y cacao 100% natural del Perú a hogares, cafeterías y mercados internacionales con total trazabilidad y frescura semanal.',
                'CHAMAYO was born in Lima to bring Peru’s finest high-altitude coffee micro-lots and 100% natural cacao paste to homes, cafés, and global buyers with full traceability and weekly roasting.'
              )}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/tienda"
                className="px-7 py-3.5 rounded-xl bg-[#E6482E] hover:bg-[#C93A22] text-white font-extrabold text-sm transition-colors"
              >
                {tr('Explorar Catálogo', 'Explore Catalog')}
              </Link>
              <Link
                to="/contacto"
                className="px-7 py-3.5 rounded-xl border border-white/30 hover:bg-white/10 text-white font-bold text-sm transition-colors"
              >
                {tr('Hablar con Nosotros', 'Contact Us')}
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-white/10 aspect-[4/3]">
            <img
              src="/images/kallpa/hero-promo-fuego.webp"
              alt="Tostaduría CHAMAYO CAFÉ"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Misión y Visión */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <ScrollReveal>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-[#1B4D3E] text-[#FAF6F0] p-8 sm:p-10 flex flex-col gap-4">
              <span className="w-12 h-12 rounded-2xl bg-[#F4A922] text-[#18110E] flex items-center justify-center">
                <Compass size={22} />
              </span>
              <span className="text-xs font-extrabold tracking-widest text-[#F4A922] uppercase">
                {tr('Nuestra Misión', 'Our Mission')}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
                {tr('Elevar el café y cacao peruano en cada mesa', 'Elevate Peruvian coffee and cacao on every table')}
              </h2>
              <p className="text-sm sm:text-base text-[#E2ECE7] leading-relaxed">
                Tostar semanalmente granos peruanos de especialidad y elaborar pasta de cacao 100%
                natural bajo estándares internacionales, pagando precios justos en origen y entregando
                frescura garantizada en 24 horas en Lima y envíos globales certificados.
              </p>
            </div>

            <div className="rounded-3xl bg-white border border-[#E9E0D5] p-8 sm:p-10 flex flex-col gap-4 shadow-sm">
              <span className="w-12 h-12 rounded-2xl bg-[#E6482E] text-white flex items-center justify-center">
                <Eye size={22} />
              </span>
              <span className="text-xs font-extrabold tracking-widest text-[#E6482E] uppercase">
                {tr('Nuestra Visión', 'Our Vision')}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight text-[#18110E]">
                {tr('Ser la marca peruana referente en especialidad y exportación', 'Be Peru’s benchmark brand in specialty coffee and exports')}
              </h2>
              <p className="text-sm sm:text-base text-[#5B4A40] leading-relaxed">
                Consolidarnos al 2028 como la tostaduría urbana líder del Perú en ventas directas,
                suministro B2B para hotelería y exportación de micro-lotes orgánicos hacia Norteamérica,
                Europa y Asia, impulsando la agricultura regenerativa andino-amazónica.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Pilares */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <ScrollReveal>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-center mb-10">
            Lo que nos define
          </h2>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((p, i) => (
            <ScrollReveal key={p.title} delay={i * 0.06}>
              <div className="bg-white rounded-3xl border border-[#E9E0D5] p-6 h-full flex flex-col gap-3">
                <span className="w-11 h-11 rounded-2xl bg-[#18110E] text-[#F4A922] flex items-center justify-center">
                  <p.icon size={20} />
                </span>
                <h3 className="font-display text-xl font-bold text-[#18110E]">{p.title}</h3>
                <p className="text-sm text-[#5B4A40]">{p.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <CertificationsMarquee />
    </div>
  );
}
