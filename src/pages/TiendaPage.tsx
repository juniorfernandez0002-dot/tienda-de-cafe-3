import { useMemo, useState } from 'react';
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { KALLPA_PRODUCTS } from '../data/kallpaData';
import { ProductCard } from '../components/ProductCard';
import { CertificationsMarquee } from '../components/CertificationsMarquee';
import { useLang } from '../context/LangContext';
import { ScrollReveal } from '../components/MotionPrimitives';

const CATS = [
  { id: 'all', label: 'Todos' },
  { id: 'single-origin', label: 'Café de Origen' },
  { id: 'espresso', label: 'Espresso' },
  { id: 'cacao', label: 'Cacao y Chocolates' },
  { id: 'pack', label: 'Packs Ahorro' },
  { id: 'drip', label: 'Drip & Oficina' },
];

const PRICE_PRESETS = [
  { id: 'all', label: 'Todos', min: 0, max: 200 },
  { id: 'under30', label: 'Hasta S/ 30', min: 0, max: 30 },
  { id: '30to60', label: 'S/ 30 – S/ 60', min: 30, max: 60 },
  { id: 'over60', label: 'Más de S/ 60', min: 60, max: 200 },
];

const ORIGINS = ['Todos', 'Cusco', 'Piura', 'Junín', 'Pasco'];

export default function TiendaPage() {
  const { tr, formatPrice } = useLang();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const [maxPrice, setMaxPrice] = useState(140);
  const [pricePreset, setPricePreset] = useState('all');
  const [origin, setOrigin] = useState('Todos');
  const [onlyFlash, setOnlyFlash] = useState(false);
  const [sort, setSort] = useState('pop');
  const [mobileFilters, setMobileFilters] = useState(false);

  const catCounts = useMemo(() => {
    const counts: Record<string, number> = { all: KALLPA_PRODUCTS.length };
    KALLPA_PRODUCTS.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  const applyPreset = (id: string) => {
    setPricePreset(id);
    if (id === 'all') setMaxPrice(140);
    else if (id === 'under30') setMaxPrice(30);
    else if (id === '30to60') setMaxPrice(60);
    else if (id === 'over60') setMaxPrice(140);
  };

  const resetAll = () => {
    setQ('');
    setCat('all');
    setMaxPrice(140);
    setPricePreset('all');
    setOrigin('Todos');
    setOnlyFlash(false);
    setSort('pop');
  };

  const hasActiveFilters =
    q.trim() !== '' ||
    cat !== 'all' ||
    maxPrice < 140 ||
    pricePreset !== 'all' ||
    origin !== 'Todos' ||
    onlyFlash;

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    const preset = PRICE_PRESETS.find((p) => p.id === pricePreset) || PRICE_PRESETS[0];

    let l = KALLPA_PRODUCTS.filter((p) => {
      if (cat !== 'all' && p.category !== cat) return false;
      if (term) {
        const hay = `${p.name} ${p.origin} ${p.shortTag} ${p.tastingNotes.join(' ')} ${p.shortDescription}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      if (p.price > maxPrice) return false;
      if (pricePreset === 'over60' && p.price <= preset.min) return false;
      if (pricePreset === '30to60' && (p.price < preset.min || p.price > preset.max)) return false;
      if (origin !== 'Todos' && !p.origin.toLowerCase().includes(origin.toLowerCase())) return false;
      if (onlyFlash && p.discountPct < 25) return false;
      return true;
    });

    if (sort === 'asc') l = [...l].sort((a, b) => a.price - b.price);
    else if (sort === 'desc') l = [...l].sort((a, b) => b.price - a.price);
    else if (sort === 'discount') l = [...l].sort((a, b) => b.discountPct - a.discountPct);
    else if (sort === 'rating') l = [...l].sort((a, b) => b.rating - a.rating);
    else l = [...l].sort((a, b) => b.reviewsCount - a.reviewsCount);

    return l;
  }, [q, cat, maxPrice, pricePreset, origin, onlyFlash, sort]);

  const FilterPanel = (
    <div className="bg-white rounded-3xl border border-[#E9E0D5] p-5 flex flex-col gap-6 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="font-display text-lg font-extrabold flex items-center gap-2">
          <SlidersHorizontal size={16} className="text-[#E6482E]" /> Filtros
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#E6482E] hover:underline cursor-pointer"
          >
            <RotateCcw size={12} /> Limpiar
          </button>
        )}
      </div>

      {/* Categorías */}
      <div>
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#7A6A60] mb-3">Categoría</p>
        <div className="flex flex-col gap-1.5">
          {CATS.map((c) => {
            const active = cat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={`flex items-center justify-between px-3.5 py-2 rounded-xl text-sm font-bold cursor-pointer transition-colors ${
                  active ? 'bg-[#18110E] text-[#FAF6F0]' : 'hover:bg-[#FAF6F0] text-[#18110E]'
                }`}
              >
                <span>{c.label}</span>
                <span className={`font-mono-num text-xs ${active ? 'text-[#F4A922]' : 'text-[#9A8A80]'}`}>
                  {catCounts[c.id] || 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtro de Precio */}
      <div className="border-t border-[#E9E0D5] pt-5">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#7A6A60]">{tr('Precio máximo', 'Max price')}</p>
          <span className="font-mono-num text-sm font-bold text-[#E6482E]">{formatPrice(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={15}
          max={140}
          step={5}
          value={maxPrice}
          onChange={(e) => {
            setMaxPrice(Number(e.target.value));
            setPricePreset('all');
          }}
          className="w-full accent-[#E6482E] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] font-mono-num text-[#9A8A80] mt-1 mb-3">
          <span>S/ 15</span>
          <span>S/ 140</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {PRICE_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p.id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                pricePreset === p.id
                  ? 'bg-[#E6482E] text-white border-[#E6482E]'
                  : 'border-[#E9E0D5] hover:border-[#18110E]'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Origen */}
      <div className="border-t border-[#E9E0D5] pt-5">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#7A6A60] mb-3">Región de origen</p>
        <div className="flex flex-wrap gap-1.5">
          {ORIGINS.map((o) => (
            <button
              key={o}
              type="button"
              onClick={() => setOrigin(o)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer transition-colors ${
                origin === o
                  ? 'bg-[#1B4D3E] text-white border-[#1B4D3E]'
                  : 'border-[#D7C8B8] hover:border-[#18110E]'
              }`}
            >
              {o}
            </button>
          ))}
        </div>
      </div>

      {/* Solo ofertas fuertes */}
      <div className="border-t border-[#E9E0D5] pt-5">
        <label className="flex items-center justify-between gap-3 cursor-pointer">
          <span className="text-xs font-bold text-[#18110E]">Solo descuentos 25% OFF+</span>
          <input
            type="checkbox"
            checked={onlyFlash}
            onChange={(e) => setOnlyFlash(e.target.checked)}
            className="w-4 h-4 accent-[#E6482E] cursor-pointer"
          />
        </label>
      </div>
    </div>
  );

  return (
    <>
    <div className="max-w-7xl mx-auto px-4 py-12">
      <ScrollReveal>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[#E6482E] text-xs font-extrabold tracking-widest uppercase">
              {tr('CAFÉ DE ESPECIALIDAD & CACAO PERUANO', 'PERUVIAN SPECIALTY COFFEE & CACAO')}
            </span>
            <h1 className="font-display text-5xl font-extrabold mt-1">{tr('Tienda', 'Shop')}</h1>
            <p className="text-[#5B4A40] mt-1">
              {tr(
                'Granos recién tostados, pasta de cacao 100% natural y packs con envío en 24h.',
                'Freshly roasted beans, 100% pure cacao paste, and value packs with 24h shipping.'
              )}
            </p>
          </div>
          <p className="text-xs font-bold text-[#7A6A60] font-mono-num">
            Mostrando {list.length} de {KALLPA_PRODUCTS.length} productos
          </p>
        </div>
      </ScrollReveal>

      {/* Barra de búsqueda y ordenamiento */}
      <div className="flex flex-wrap gap-3 items-center mb-6">
        <div className="relative flex-1 min-w-[220px]">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8A80]" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar café, pasta de cacao, chocolate, origen..."
            className="w-full pl-10 pr-10 py-3 rounded-full border border-[#D7C8B8] bg-white text-sm outline-none focus:border-[#E6482E]"
          />
          {q && (
            <button
              type="button"
              onClick={() => setQ('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9A8A80] hover:text-[#18110E] cursor-pointer"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileFilters((v) => !v)}
          className="lg:hidden inline-flex items-center gap-2 px-4 py-3 rounded-full border border-[#D7C8B8] bg-white text-sm font-bold cursor-pointer"
        >
          <SlidersHorizontal size={15} /> Filtros
        </button>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="px-4 py-3 rounded-full border border-[#D7C8B8] bg-white text-sm font-bold cursor-pointer"
        >
          <option value="pop">Más populares</option>
          <option value="discount">Mayor descuento</option>
          <option value="asc">Precio: menor a mayor</option>
          <option value="desc">Precio: mayor a menor</option>
          <option value="rating">Mejor calificados</option>
        </select>
      </div>

      {/* Panel móvil colapsable */}
      {mobileFilters && <div className="lg:hidden mb-6">{FilterPanel}</div>}

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <aside className="hidden lg:block lg:col-span-3 sticky top-28">{FilterPanel}</aside>

        <div className="lg:col-span-9">
          {list.length > 0 ? (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {list.map((p, i) => (
                <ScrollReveal key={p.id} delay={i * 0.04}>
                  <ProductCard product={p} />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-[#E9E0D5] p-12 text-center flex flex-col items-center gap-4">
              <p className="font-display text-2xl font-extrabold">No encontramos productos con esos filtros</p>
              <p className="text-sm text-[#7A6A60]">Prueba ampliando el rango de precio o limpiando los filtros activos.</p>
              <button
                type="button"
                onClick={resetAll}
                className="px-6 py-3 rounded-xl bg-[#E6482E] hover:bg-[#C93A22] text-white text-sm font-extrabold cursor-pointer"
              >
                Ver todo el catálogo
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
    <CertificationsMarquee />
    </>
  );
}
