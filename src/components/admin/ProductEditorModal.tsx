import { useState } from 'react';
import { ImagePlus, Monitor, Star, Upload, X } from 'lucide-react';
import { InventoryItem } from '../../data/adminErpData';
import { formatPEN } from '../../data/kallpaData';
import { BrandIcon } from '../BrandIcons';

const PRESET_IMAGES = [
  { label: 'Fuego', url: '/images/kallpa/prod-fuego-espresso.webp' },
  { label: 'Selva', url: '/images/kallpa/prod-selva-alta.webp' },
  { label: 'Cusco', url: '/images/kallpa/prod-valle-sagrado.webp' },
  { label: 'Mega Pack', url: '/images/kallpa/prod-mega-pack.webp' },
  { label: 'Drip', url: '/images/kallpa/prod-drip-box.webp' },
  { label: 'Cacao 100%', url: '/images/kallpa/prod-pasta-cacao-100.webp' },
  { label: 'Bitter 75%', url: '/images/kallpa/prod-choco-bitter-75.webp' },
  { label: 'Nibs Maras', url: '/images/kallpa/prod-choco-nibs-maras.webp' },
];

interface Props {
  initialItem: InventoryItem | null;
  categories: string[];
  onAddCategory: (cat: string) => void;
  onSave: (item: InventoryItem, isNew: boolean) => void;
  onClose: () => void;
}

export function ProductEditorModal({
  initialItem,
  categories,
  onAddCategory,
  onSave,
  onClose,
}: Props) {
  const isNew = !initialItem;
  const [previewMode, setPreviewMode] = useState<'detail' | 'card'>('detail');
  const [newCatInput, setNewCatInput] = useState('');

  const [form, setForm] = useState<InventoryItem>(
    initialItem || {
      id: `sku-${Date.now()}`,
      sku: `KLP-NEW-${Math.floor(100 + Math.random() * 899)}`,
      name: '',
      category: categories[0] || 'Café',
      presentation: '250g · Grano / Molido',
      origin: 'Cusco, Perú',
      stock: 30,
      minStock: 12,
      unitCost: 16,
      price: 39,
      compareAtPrice: 49,
      roastBatch: 'LOTE-2412-N',
      image: '/images/kallpa/prod-selva-alta.webp',
      badge: 'NUEVO',
      scaLabel: '87.5 SCA',
      tastingNotes: 'Chocolate · Panela · Frutos Rojos',
      description: 'Producto peruano de especialidad tostado y empacado semanalmente en Lima.',
      details: 'Tueste semanal · Empaque con válvula desgasificadora.',
      flavor: { acidity: 3, body: 4, sweetness: 4, aroma: 5 },
    }
  );

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, image: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCreateCategory = () => {
    const clean = newCatInput.trim();
    if (!clean) return;
    onAddCategory(clean);
    setForm((prev) => ({ ...prev, category: clean }));
    setNewCatInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSave(
      {
        ...form,
        name: form.name.trim(),
        sku: form.sku.trim().toUpperCase(),
      },
      isNew
    );
  };

  const marginPct =
    form.price > 0 ? Math.round(((form.price - form.unitCost) / form.price) * 100) : 0;
  const discountPct =
    form.compareAtPrice > form.price
      ? Math.round(((form.compareAtPrice - form.price) / form.compareAtPrice) * 100)
      : 0;

  const flavorBars: [string, number][] = [
    ['Acidez', form.flavor.acidity],
    ['Cuerpo', form.flavor.body],
    ['Dulzor', form.flavor.sweetness],
    ['Aroma', form.flavor.aroma],
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      <div className="absolute inset-0 bg-slate-950/65 backdrop-blur-xs" onClick={onClose} />

      <div className="relative w-full max-w-6xl bg-white rounded-xl border border-slate-200 shadow-2xl flex flex-col max-h-[94vh] overflow-hidden">
        {/* Header del Editor */}
        <div className="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 rounded bg-blue-600 text-[10px] font-mono-num font-bold uppercase">
              {isNew ? 'Nuevo SKU' : form.sku}
            </span>
            <h3 className="text-sm font-bold">
              {isNew ? 'Crear Producto + Vista Previa en Tienda' : `Editando: ${form.name}`}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded hover:bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Split-Screen: Izquierda Formulario ERP | Derecha Vista Previa Tienda */}
        <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 flex-1 min-h-0">
          {/* PANEL IZQUIERDO: FORMULARIO ERP */}
          <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-slate-200 p-4 sm:p-5 overflow-y-auto flex flex-col gap-3.5 bg-white">
            {/* Sección Foto */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase text-slate-600 flex items-center gap-1.5">
                  <ImagePlus size={14} className="text-blue-600" /> Fotografía del Producto
                </span>
                <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-900 hover:bg-blue-600 text-white text-[11px] font-semibold cursor-pointer transition-colors">
                  <Upload size={12} /> Subir foto
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>
              <input
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="URL de imagen o sube un archivo arriba..."
                className="w-full px-2.5 py-1.5 rounded border border-slate-200 bg-white text-[11px] font-mono-num"
              />
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {PRESET_IMAGES.map((img) => (
                  <button
                    key={img.url}
                    type="button"
                    onClick={() => setForm({ ...form, image: img.url })}
                    className={`shrink-0 rounded border p-0.5 cursor-pointer ${
                      form.image === img.url ? 'border-blue-600 ring-1 ring-blue-600' : 'border-slate-200'
                    }`}
                    title={img.label}
                  >
                    <img src={img.url} alt={img.label} className="w-8 h-10 object-cover rounded-xs" />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Nombre comercial *</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ej. CHAMAYO Selva Alta"
                  className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">SKU</label>
                <input
                  value={form.sku}
                  onChange={(e) => setForm({ ...form, sku: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs font-mono-num uppercase"
                />
              </div>
            </div>

            {/* Categoría + Crear categoría */}
            <div className="grid sm:grid-cols-2 gap-2 items-end">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Categoría</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs font-semibold"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-1">
                <input
                  value={newCatInput}
                  onChange={(e) => setNewCatInput(e.target.value)}
                  placeholder="Nueva categoría..."
                  className="flex-1 min-w-0 px-2 py-1.5 rounded border border-slate-200 text-xs"
                />
                <button
                  type="button"
                  onClick={handleCreateCategory}
                  className="px-2.5 py-1.5 rounded bg-slate-900 text-white text-[11px] font-bold cursor-pointer shrink-0"
                >
                  + Crear
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 mb-1">Etiqueta / Badge</label>
                <input
                  value={form.badge || ''}
                  onChange={(e) => setForm({ ...form, badge: e.target.value })}
                  placeholder="MÁS VENDIDO"
                  className="w-full px-2 py-1.5 rounded border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 mb-1">Chip SCA / %</label>
                <input
                  value={form.scaLabel}
                  onChange={(e) => setForm({ ...form, scaLabel: e.target.value })}
                  placeholder="87.2 SCA"
                  className="w-full px-2 py-1.5 rounded border border-slate-200 text-xs font-mono-num"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 mb-1">Presentación</label>
                <input
                  value={form.presentation}
                  onChange={(e) => setForm({ ...form, presentation: e.target.value })}
                  className="w-full px-2 py-1.5 rounded border border-slate-200 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 bg-slate-50 p-2.5 rounded border border-slate-200">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 mb-1">Costo (S/)</label>
                <input
                  type="number"
                  step="0.5"
                  value={form.unitCost}
                  onChange={(e) => setForm({ ...form, unitCost: Number(e.target.value) })}
                  className="w-full px-2 py-1 rounded border border-slate-200 bg-white text-xs font-mono-num"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 mb-1">PVP (S/)</label>
                <input
                  type="number"
                  step="0.5"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                  className="w-full px-2 py-1 rounded border border-slate-200 bg-white text-xs font-mono-num"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 mb-1">Antes (S/)</label>
                <input
                  type="number"
                  step="0.5"
                  value={form.compareAtPrice}
                  onChange={(e) => setForm({ ...form, compareAtPrice: Number(e.target.value) })}
                  className="w-full px-2 py-1 rounded border border-slate-200 bg-white text-xs font-mono-num"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 mb-1">Stock</label>
                <input
                  type="number"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
                  className="w-full px-2 py-1 rounded border border-slate-200 bg-white text-xs font-mono-num"
                />
              </div>
              <div className="col-span-4 flex justify-between text-[11px] font-mono-num font-bold pt-1">
                <span className="text-emerald-700">Margen bruto: {marginPct}%</span>
                <span className="text-blue-700">Descuento visible: -{discountPct}%</span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Origen</label>
                <input
                  value={form.origin}
                  onChange={(e) => setForm({ ...form, origin: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Notas de Cata</label>
                <input
                  value={form.tastingNotes}
                  onChange={(e) => setForm({ ...form, tastingNotes: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">Descripción en tienda</label>
              <textarea
                rows={2}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">Detalles técnicos / Proceso</label>
              <input
                value={form.details}
                onChange={(e) => setForm({ ...form, details: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs"
              />
            </div>

            {/* Sliders Perfil de Sabor */}
            <div className="rounded border border-slate-200 p-2.5 grid grid-cols-2 gap-x-4 gap-y-2">
              {(
                [
                  ['acidity', 'Acidez'],
                  ['body', 'Cuerpo'],
                  ['sweetness', 'Dulzor'],
                  ['aroma', 'Aroma'],
                ] as const
              ).map(([key, label]) => (
                <div key={key}>
                  <div className="flex justify-between text-[10px] font-bold text-slate-600">
                    <span>{label}</span>
                    <span className="font-mono-num">{form.flavor[key]}/5</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    value={form.flavor[key]}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        flavor: { ...form.flavor, [key]: Number(e.target.value) },
                      })
                    }
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>
              ))}
            </div>

            <div className="flex gap-2 pt-2 border-t border-slate-200 sticky bottom-0 bg-white">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
              >
                {isNew ? 'Publicar Producto en Catálogo' : 'Guardar Cambios'}
              </button>
            </div>
          </div>

          {/* PANEL DERECHO: VISTA PREVIA EXACTA DE LA TIENDA */}
          <div className="lg:col-span-7 bg-[#FAF6F0] p-5 overflow-y-auto flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E9E0D5]">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#18110E]">
                <Monitor size={14} className="text-[#E6482E]" /> Vista Previa en Vivo (Tienda CHAMAYO)
              </span>
              <div className="inline-flex p-0.5 rounded-lg bg-white border border-[#E9E0D5]">
                <button
                  type="button"
                  onClick={() => setPreviewMode('detail')}
                  className={`px-3 py-1 rounded-md text-[11px] font-bold cursor-pointer ${
                    previewMode === 'detail' ? 'bg-[#18110E] text-white' : 'text-[#5B4A40]'
                  }`}
                >
                  Vista Página Producto
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('card')}
                  className={`px-3 py-1 rounded-md text-[11px] font-bold cursor-pointer ${
                    previewMode === 'card' ? 'bg-[#18110E] text-white' : 'text-[#5B4A40]'
                  }`}
                >
                  Vista Tarjeta Catálogo
                </button>
              </div>
            </div>

            {previewMode === 'detail' ? (
              <div className="grid sm:grid-cols-12 gap-6 items-start">
                <div className="sm:col-span-5 rounded-2xl overflow-hidden bg-[#F1E8DA] aspect-[4/5] border border-[#E9E0D5] shadow-sm">
                  <img
                    src={form.image}
                    alt={form.name || 'Vista previa'}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 flex flex-col gap-3">
                  {form.badge && (
                    <span className="self-start px-3 py-1 rounded-full bg-[#E6482E] text-white text-[10px] font-extrabold uppercase">
                      {form.badge}
                    </span>
                  )}
                  <h2 className="font-display text-3xl font-extrabold leading-tight text-[#18110E]">
                    {form.name || 'Nombre del Producto'}
                  </h2>
                  <div className="flex items-center gap-1.5 text-xs">
                    <Star size={14} className="fill-[#F4A922] text-[#F4A922]" />
                    <b className="text-[#18110E]">4.9</b>
                    <span className="text-[#7A6A60]">· {form.scaLabel}</span>
                  </div>
                  <p className="text-xs text-[#5B4A40] leading-relaxed">{form.description}</p>
                  <p className="text-xs text-[#18110E]">
                    <b>Origen:</b> {form.origin} · {form.details}
                  </p>
                  <div className="flex items-end gap-2.5 pt-1">
                    <span className="font-mono-num text-3xl font-bold text-[#E6482E]">
                      {formatPEN(form.price)}
                    </span>
                    {form.compareAtPrice > form.price && (
                      <span className="font-mono-num text-sm text-[#9A8A80] line-through mb-1">
                        {formatPEN(form.compareAtPrice)}
                      </span>
                    )}
                  </div>
                  <div className="flex gap-1.5">
                    {['250g', '500g', '1kg'].map((w, idx) => (
                      <span
                        key={w}
                        className={`px-3.5 py-1 rounded-full text-[11px] font-bold border ${
                          idx === 0
                            ? 'bg-[#18110E] text-white border-[#18110E]'
                            : 'border-[#D7C8B8] text-[#18110E]'
                        }`}
                      >
                        {w}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-col gap-2 pt-1">
                    <div className="py-2.5 rounded-xl bg-[#E6482E] text-white text-center font-extrabold text-xs shadow-[0_3px_0_#9E2E1A]">
                      Agregar al Carrito
                    </div>
                    <div className="py-2.5 rounded-xl bg-[#25D366] text-white font-extrabold text-xs inline-flex items-center justify-center gap-1.5">
                      <BrandIcon name="WhatsApp" size={15} color="#FFFFFF" /> Pedir por WhatsApp
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl border border-[#E9E0D5] p-3.5 flex flex-col gap-2">
                    <p className="font-display text-sm font-bold text-[#18110E]">Perfil de sabor</p>
                    {flavorBars.map(([l, v]) => (
                      <div key={l} className="flex items-center gap-2 text-[11px] font-bold text-[#18110E]">
                        <span className="w-14">{l}</span>
                        <div className="flex-1 h-1.5 rounded-full bg-[#EFE6DA] overflow-hidden">
                          <div
                            className="h-full bg-[#E6482E] rounded-full"
                            style={{ width: `${v * 20}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="max-w-[290px] mx-auto w-full bg-white rounded-3xl border border-[#E9E0D5] overflow-hidden shadow-md">
                <div className="relative aspect-[4/5] bg-[#F1E8DA]">
                  <img
                    src={form.image}
                    alt={form.name || 'Vista previa'}
                    className="w-full h-full object-cover"
                  />
                  {form.badge && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#E6482E] text-white text-[10px] font-extrabold">
                      {form.badge}
                    </span>
                  )}
                  <span className="absolute top-3 right-3 px-2 py-1 rounded-full bg-white/90 text-[10px] font-bold font-mono-num">
                    {form.scaLabel}
                  </span>
                </div>
                <div className="p-4 flex flex-col gap-2.5">
                  <div>
                    <h4 className="font-display text-lg font-bold text-[#18110E] leading-tight">
                      {form.name || 'Nombre del Producto'}
                    </h4>
                    <p className="text-xs text-[#7A6A60] mt-0.5">{form.tastingNotes}</p>
                  </div>
                  <div className="flex items-end gap-2">
                    <span className="font-mono-num text-xl font-bold text-[#E6482E]">
                      {formatPEN(form.price)}
                    </span>
                    {form.compareAtPrice > form.price && (
                      <span className="font-mono-num text-xs text-[#9A8A80] line-through mb-0.5">
                        {formatPEN(form.compareAtPrice)}
                      </span>
                    )}
                  </div>
                  <div className="w-full py-2.5 rounded-xl bg-[#18110E] text-white text-center text-xs font-extrabold">
                    Agregar al Carrito
                  </div>
                </div>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
