import { useState } from 'react';
import { Edit3, Minus, Plus, Search, Tag } from 'lucide-react';
import { CouponStat, InventoryItem, RawSilo } from '../../data/adminErpData';
import { formatPEN } from '../../data/kallpaData';
import { ProductEditorModal } from './ProductEditorModal';

interface Props {
  inventory: InventoryItem[];
  categories: string[];
  silos: RawSilo[];
  coupons: CouponStat[];
  onAdjustStock: (id: string, delta: number) => void;
  onAddProduct: (item: InventoryItem) => void;
  onUpdateProduct: (item: InventoryItem) => void;
  onAddCategory: (cat: string) => void;
  onToggleCoupon: (code: string) => void;
  onAddCoupon: (c: CouponStat) => void;
}

export function AdminInventory({
  inventory,
  categories,
  silos,
  coupons,
  onAdjustStock,
  onAddProduct,
  onUpdateProduct,
  onAddCategory,
  onToggleCoupon,
  onAddCoupon,
}: Props) {
  const [subTab, setSubTab] = useState<'stock' | 'coupons'>('stock');
  const [q, setQ] = useState('');
  const [catFilter, setCatFilter] = useState('Todas');
  const [editorState, setEditorState] = useState<{
    open: boolean;
    item: InventoryItem | null;
  }>({ open: false, item: null });

  const [newCode, setNewCode] = useState('');
  const [newLabel, setNewLabel] = useState('');

  const filtered = inventory.filter((i) => {
    if (catFilter !== 'Todas' && i.category !== catFilter) return false;
    if (!q.trim()) return true;
    const term = q.toLowerCase();
    return `${i.name} ${i.sku} ${i.origin} ${i.description}`.toLowerCase().includes(term);
  });

  const createCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.trim() || !newLabel.trim()) return;
    onAddCoupon({
      code: newCode.trim().toUpperCase(),
      discountLabel: newLabel.trim(),
      uses: 0,
      revenuePEN: 0,
      active: true,
    });
    setNewCode('');
    setNewLabel('');
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            Catálogo Maestro, Inventario &amp; Cupones
          </h1>
          <p className="text-xs text-slate-500">
            Edición visual en vivo de productos, fotos, categorías, precios, costos y stock.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="inline-flex p-0.5 rounded-md bg-white border border-slate-200">
            <button
              type="button"
              onClick={() => setSubTab('stock')}
              className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                subTab === 'stock' ? 'bg-slate-900 text-white' : 'text-slate-600'
              }`}
            >
              Catálogo &amp; Stock
            </button>
            <button
              type="button"
              onClick={() => setSubTab('coupons')}
              className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                subTab === 'coupons' ? 'bg-slate-900 text-white' : 'text-slate-600'
              }`}
            >
              Cupones
            </button>
          </div>
          {subTab === 'stock' && (
            <button
              type="button"
              onClick={() => setEditorState({ open: true, item: null })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
            >
              <Plus size={14} /> Nuevo Producto
            </button>
          )}
        </div>
      </div>

      {subTab === 'stock' ? (
        <>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3">
            {silos.map((s) => {
              const pct = Math.round((s.kgAvailable / s.capacityKg) * 100);
              return (
                <div key={s.id} className="bg-white rounded-lg border border-slate-200 p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-mono-num font-bold text-slate-400">
                      {s.lotCode}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500">{pct}%</span>
                  </div>
                  <p className="font-bold text-xs text-slate-900">{s.name}</p>
                  <p className="text-[11px] text-slate-500 mb-2.5">{s.origin}</p>
                  <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden mb-1.5">
                    <div
                      className={`h-full rounded-full ${pct < 45 ? 'bg-amber-500' : 'bg-blue-600'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-[11px] font-mono-num font-semibold text-slate-700">
                    {s.kgAvailable} / {s.capacityKg} kg
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {['Todas', ...categories].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCatFilter(c)}
                  className={`px-3 py-1 rounded text-xs font-semibold border cursor-pointer ${
                    catFilter === c
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="relative min-w-[220px]">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Buscar SKU, nombre u origen..."
                className="w-full pl-8 pr-3 py-1.5 rounded border border-slate-200 bg-white text-xs outline-none focus:border-blue-600"
              />
            </div>
          </div>

          <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-2.5">Producto / SKU</th>
                    <th className="px-4 py-2.5">Categoría / Presentación</th>
                    <th className="px-4 py-2.5">Costo / PVP</th>
                    <th className="px-4 py-2.5">Margen</th>
                    <th className="px-4 py-2.5">Stock</th>
                    <th className="px-4 py-2.5 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((i) => {
                    const low = i.stock < i.minStock;
                    const margin = Math.round(((i.price - i.unitCost) / (i.price || 1)) * 100);
                    return (
                      <tr key={i.id} className="hover:bg-slate-50">
                        <td className="px-4 py-2.5 max-w-[290px]">
                          <div className="flex items-center gap-3">
                            <img
                              src={i.image}
                              alt={i.name}
                              className="w-10 h-12 rounded border border-slate-200 object-cover shrink-0 bg-slate-100"
                            />
                            <div className="min-w-0">
                              <p className="font-semibold text-slate-900 truncate">{i.name}</p>
                              <p className="font-mono-num text-[11px] text-slate-400">
                                {i.sku} · {i.roastBatch}
                              </p>
                              <p className="text-[11px] text-slate-500 truncate mt-0.5">
                                {i.description}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-2.5">
                          <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-[11px] font-semibold text-slate-700">
                            {i.category}
                          </span>
                          <p className="text-[11px] text-slate-500 mt-1">{i.presentation}</p>
                        </td>
                        <td className="px-4 py-2.5 font-mono-num whitespace-nowrap">
                          <span className="text-slate-500">{formatPEN(i.unitCost)}</span>
                          <span className="mx-1 text-slate-300">/</span>
                          <b className="text-slate-900">{formatPEN(i.price)}</b>
                        </td>
                        <td className="px-4 py-2.5 font-mono-num font-bold text-emerald-700">
                          {margin}%
                        </td>
                        <td className="px-4 py-2.5">
                          <span
                            className={`inline-block px-2 py-0.5 rounded font-mono-num text-[11px] font-bold border whitespace-nowrap ${
                              low
                                ? 'bg-red-50 text-red-700 border-red-200'
                                : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            }`}
                          >
                            {i.stock} uds
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => onAdjustStock(i.id, -1)}
                              className="p-1 rounded border border-slate-200 hover:bg-slate-100 cursor-pointer"
                            >
                              <Minus size={12} />
                            </button>
                            <button
                              type="button"
                              onClick={() => onAdjustStock(i.id, 1)}
                              className="p-1 rounded border border-slate-200 hover:bg-slate-100 cursor-pointer"
                            >
                              <Plus size={12} />
                            </button>
                            <button
                              type="button"
                              onClick={() => onAdjustStock(i.id, 25)}
                              className="px-2 py-1 rounded bg-slate-900 hover:bg-blue-600 text-white font-mono-num text-[11px] font-bold cursor-pointer"
                            >
                              +25
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditorState({ open: true, item: i })}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 hover:bg-blue-600 hover:text-white hover:border-blue-600 text-[11px] font-semibold cursor-pointer ml-1 transition-colors"
                            >
                              <Edit3 size={11} /> Editar + Vista
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-3">
            {coupons.map((c) => (
              <div key={c.code} className="bg-white rounded-lg border border-slate-200 p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono-num text-sm font-bold text-slate-900">
                    <Tag size={14} className="text-blue-600" /> {c.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleCoupon(c.code)}
                    className={`px-2.5 py-0.5 rounded text-[11px] font-bold border cursor-pointer ${
                      c.active
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-slate-100 text-slate-500 border-slate-200'
                    }`}
                  >
                    {c.active ? 'Activo' : 'Pausado'}
                  </button>
                </div>
                <p className="text-xs font-semibold text-slate-700">{c.discountLabel}</p>
                <div className="flex justify-between text-xs pt-2 border-t border-slate-100">
                  <span>Usos: <b className="font-mono-num">{c.uses}</b></span>
                  <span>Ingresos: <b className="font-mono-num text-emerald-700">{formatPEN(c.revenuePEN)}</b></span>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={createCoupon}
            className="lg:col-span-4 bg-white rounded-lg border border-slate-200 p-4 flex flex-col gap-3 h-fit"
          >
            <h3 className="text-sm font-bold text-slate-900">Nuevo Cupón</h3>
            <input
              required
              value={newCode}
              onChange={(e) => setNewCode(e.target.value)}
              placeholder="Código (ej. VERANO25)"
              className="px-3 py-2 rounded border border-slate-200 text-xs font-mono-num uppercase"
            />
            <input
              required
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="Descripción (ej. 25% OFF Cacao)"
              className="px-3 py-2 rounded border border-slate-200 text-xs"
            />
            <button
              type="submit"
              className="py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
            >
              Activar Cupón
            </button>
          </form>
        </div>
      )}

      {editorState.open && (
        <ProductEditorModal
          initialItem={editorState.item}
          categories={categories}
          onAddCategory={onAddCategory}
          onClose={() => setEditorState({ open: false, item: null })}
          onSave={(saved, isNew) => {
            if (isNew) onAddProduct(saved);
            else onUpdateProduct(saved);
            setEditorState({ open: false, item: null });
          }}
        />
      )}
    </div>
  );
}
