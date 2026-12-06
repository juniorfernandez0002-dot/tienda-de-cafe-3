import { useMemo, useState } from 'react';
import { Eye, Search, X } from 'lucide-react';
import { ErpOrder, OrderStatus } from '../../data/adminErpData';
import { formatPEN } from '../../data/kallpaData';
import { BrandIcon } from '../BrandIcons';

const STATUSES: OrderStatus[] = [
  'Nuevo',
  'En Tueste',
  'Empacado',
  'En Camino',
  'Entregado',
  'Cancelado',
];

const STATUS_BADGE: Record<OrderStatus, string> = {
  Nuevo: 'bg-blue-50 text-blue-700 border-blue-200',
  'En Tueste': 'bg-amber-50 text-amber-700 border-amber-200',
  Empacado: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'En Camino': 'bg-cyan-50 text-cyan-700 border-cyan-200',
  Entregado: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Cancelado: 'bg-slate-100 text-slate-500 border-slate-200',
};

interface Props {
  orders: ErpOrder[];
  onChangeStatus: (id: string, status: OrderStatus) => void;
}

export function AdminOrders({ orders, onChangeStatus }: Props) {
  const [q, setQ] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('Todos');
  const [selected, setSelected] = useState<ErpOrder | null>(null);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return orders.filter((o) => {
      if (filterStatus !== 'Todos' && o.status !== filterStatus) return false;
      if (!term) return true;
      return `${o.id} ${o.customer} ${o.city} ${o.itemsSummary}`.toLowerCase().includes(term);
    });
  }, [orders, q, filterStatus]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Pedidos E-Commerce (D2C)</h1>
          <p className="text-xs text-slate-500">
            Gestión de despacho, validación de pagos y tracking de entregas.
          </p>
        </div>
        <div className="relative min-w-[240px] flex-1 max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar ID, cliente o distrito..."
            className="w-full pl-8 pr-3 py-2 rounded-md border border-slate-200 bg-white text-xs outline-none focus:border-blue-600"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {['Todos', ...STATUSES].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilterStatus(st)}
            className={`px-3 py-1 rounded text-xs font-semibold border cursor-pointer ${
              filterStatus === st
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-2.5">Pedido</th>
                <th className="px-4 py-2.5">Cliente / Destino</th>
                <th className="px-4 py-2.5">Detalle</th>
                <th className="px-4 py-2.5">Canal / Pago</th>
                <th className="px-4 py-2.5">Total</th>
                <th className="px-4 py-2.5">Estado</th>
                <th className="px-4 py-2.5 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50">
                  <td className="px-4 py-2.5">
                    <p className="font-mono-num font-bold text-slate-900">{o.id}</p>
                    <p className="text-[11px] text-slate-400">{o.date}</p>
                  </td>
                  <td className="px-4 py-2.5">
                    <p className="font-semibold text-slate-900">{o.customer}</p>
                    <p className="text-[11px] text-slate-500">{o.city}</p>
                  </td>
                  <td className="px-4 py-2.5 max-w-[230px]">
                    <p className="text-slate-700 truncate">{o.itemsSummary}</p>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="font-semibold text-slate-800">{o.channel}</span>
                    <span className="block text-[11px] text-slate-500">{o.payment}</span>
                  </td>
                  <td className="px-4 py-2.5 font-mono-num font-bold text-slate-900">
                    {formatPEN(o.totalPEN)}
                  </td>
                  <td className="px-4 py-2.5">
                    <select
                      value={o.status}
                      onChange={(e) => onChangeStatus(o.id, e.target.value as OrderStatus)}
                      className={`px-2 py-1 rounded text-[11px] font-bold border cursor-pointer outline-none ${STATUS_BADGE[o.status]}`}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s} className="bg-white text-slate-900">
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => setSelected(o)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 hover:bg-slate-100 text-[11px] font-semibold cursor-pointer"
                    >
                      <Eye size={12} /> Ver
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-slate-950/40" onClick={() => setSelected(null)} />
          <aside className="relative w-full max-w-md bg-white h-full p-5 flex flex-col gap-4 shadow-2xl border-l border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <p className="text-[11px] font-bold uppercase text-slate-400">Orden de Venta</p>
                <h3 className="font-mono-num text-xl font-bold text-slate-900">{selected.id}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1.5 rounded border border-slate-200 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs flex flex-col gap-2">
              <p><b>Cliente:</b> {selected.customer}</p>
              <p><b>Dirección / Ciudad:</b> {selected.city}</p>
              <p><b>Canal:</b> {selected.channel} ({selected.payment})</p>
              <p><b>Productos:</b> {selected.itemsSummary}</p>
              <p className="font-mono-num text-base font-bold text-slate-900 pt-2 border-t border-slate-200">
                Total: {formatPEN(selected.totalPEN)}
              </p>
            </div>
            <a
              href={`https://wa.me/${selected.phone}?text=${encodeURIComponent(
                `Hola ${selected.customer}, te escribimos de CHAMAYO CAFÉ sobre tu pedido ${selected.id} (Estado: ${selected.status}).`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-md bg-[#25D366] hover:bg-[#1DA851] text-white font-bold text-xs inline-flex items-center justify-center gap-2"
            >
              <BrandIcon name="WhatsApp" size={16} color="#FFFFFF" /> Notificar por WhatsApp
            </a>
          </aside>
        </div>
      )}
    </div>
  );
}
