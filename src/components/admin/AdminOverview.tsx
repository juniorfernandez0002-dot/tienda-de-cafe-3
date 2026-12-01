import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Download,
  Filter,
  Package,
} from 'lucide-react';
import {
  B2BDeal,
  DEMO_REVENUE_MONTHS,
  ErpOrder,
  IntlShipment,
  InventoryItem,
} from '../../data/adminErpData';
import { formatPEN } from '../../data/kallpaData';

type PeriodKey = '30D' | 'Q4' | '6M' | '2026';
type ChannelKey = 'Todos' | 'D2C' | 'B2B' | 'Exportación';

interface Props {
  orders: ErpOrder[];
  shipments: IntlShipment[];
  deals: B2BDeal[];
  inventory: InventoryItem[];
  onNavigate: (tab: 'orders' | 'intl' | 'b2b' | 'crm' | 'inventory') => void;
  onNotify: (msg: string) => void;
}

const REGION_BASE = [
  { name: 'Lima Metropolitana', pct: 0.44, pen: 48320 },
  { name: 'Tokio, Japón (FOB)', pct: 0.22, pen: 24150 },
  { name: 'Miami, EE.UU. (DDP)', pct: 0.14, pen: 15380 },
  { name: 'Arequipa & Cusco', pct: 0.11, pen: 12080 },
  { name: 'Madrid & Berlín', pct: 0.09, pen: 9885 },
];

const CATEGORY_MIX = [
  { name: 'Café Especialidad', pct: 46, color: '#2563EB' },
  { name: 'Cacao 100% & Barras', pct: 24, color: '#0F172A' },
  { name: 'Packs & Suscripción', pct: 19, color: '#10B981' },
  { name: 'Drip & Oficina', pct: 11, color: '#F59E0B' },
];

function Sparkline({ pts, stroke }: { pts: number[]; stroke: string }) {
  const max = Math.max(...pts);
  const min = Math.min(...pts);
  const coords = pts
    .map((v, i) => {
      const x = (i / (pts.length - 1)) * 72;
      const y = 20 - ((v - min) / (max - min || 1)) * 16;
      return `${x},${y}`;
    })
    .join(' ');
  return (
    <svg viewBox="0 0 72 24" className="w-[72px] h-6 shrink-0" aria-hidden>
      <polyline fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" points={coords} />
    </svg>
  );
}

export function AdminOverview({
  orders,
  shipments,
  deals,
  inventory,
  onNavigate,
  onNotify,
}: Props) {
  const [period, setPeriod] = useState<PeriodKey>('6M');
  const [channel, setChannel] = useState<ChannelKey>('Todos');
  const [hoverMonth, setHoverMonth] = useState<string | null>(null);
  const [hoverCat, setHoverCat] = useState<string | null>(null);

  const periodFactor = period === '30D' ? 0.35 : period === 'Q4' ? 0.65 : period === '6M' ? 1 : 1.75;

  const visibleMonths = useMemo(() => {
    const base =
      period === '30D'
        ? DEMO_REVENUE_MONTHS.slice(-2)
        : period === 'Q4'
        ? DEMO_REVENUE_MONTHS.slice(-3)
        : DEMO_REVENUE_MONTHS;
    return base.map((m) => ({
      month: m.month,
      d2c: channel === 'Todos' || channel === 'D2C' ? m.d2c : 0,
      b2b: channel === 'Todos' || channel === 'B2B' ? m.b2b : 0,
      exportacion: channel === 'Todos' || channel === 'Exportación' ? m.exportacion : 0,
      target: m.target,
    }));
  }, [period, channel]);

  const sumD2C = visibleMonths.reduce((s, m) => s + m.d2c, 0) * (period === '2026' ? 1.75 : 1);
  const sumB2B = visibleMonths.reduce((s, m) => s + m.b2b, 0) * (period === '2026' ? 1.75 : 1);
  const sumExp = visibleMonths.reduce((s, m) => s + m.exportacion, 0) * (period === '2026' ? 1.75 : 1);
  const totalRevenue = sumD2C + sumB2B + sumExp;

  const avgMarginPct = useMemo(() => {
    const total = inventory.reduce((s, i) => s + ((i.price - i.unitCost) / i.price) * 100, 0);
    return Math.round(total / (inventory.length || 1));
  }, [inventory]);

  const activeOrdersCount = orders.filter((o) => o.status !== 'Cancelado').length;
  const exportUsdTotal = shipments.reduce((s, x) => s + x.valueUSD, 0);
  const avgTicket = Math.round(
    (orders.reduce((s, o) => s + o.totalPEN, 0) / (orders.length || 1)) * (channel === 'B2B' ? 18 : 1)
  );

  const maxBarVal = Math.max(
    1,
    ...visibleMonths.map((m) => Math.max(m.d2c + m.b2b + m.exportacion, m.target))
  );

  const lowStockItems = inventory.filter((i) => i.stock < i.minStock);
  const pendingDocs = shipments.filter((s) => !s.docsReady);

  const exportCsv = () => {
    const header = 'Mes,D2C_PEN,B2B_PEN,Exportacion_PEN,Meta_PEN,Total_PEN\n';
    const rows = visibleMonths
      .map(
        (m) =>
          `${m.month},${m.d2c},${m.b2b},${m.exportacion},${m.target},${
            m.d2c + m.b2b + m.exportacion
          }`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kallpa-bi-${period}-${channel}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify(`CSV Power BI (${period} · ${channel}) exportado`);
  };

  const kpis = [
    {
      label: 'Ingresos Netos',
      value: formatPEN(totalRevenue),
      delta: '+24.8%',
      pts: [42, 48, 53, 61, 74, 89],
      color: '#2563EB',
      target: 'orders' as const,
    },
    {
      label: 'Margen Bruto Prom.',
      value: `${avgMarginPct}%`,
      delta: '+2.1 pts',
      pts: [48, 50, 49, 52, 53, avgMarginPct],
      color: '#10B981',
      target: 'inventory' as const,
    },
    {
      label: 'Ticket Promedio',
      value: formatPEN(avgTicket),
      delta: '+11.4%',
      pts: [82, 86, 90, 94, 98, avgTicket],
      color: '#0F172A',
      target: 'orders' as const,
    },
    {
      label: 'Contratos B2B Activos',
      value: `${deals.filter((d) => d.stage === 'Contrato Activo').length} / ${deals.length}`,
      delta: `${deals.reduce((s, d) => s + d.monthlyKg, 0)} kg/m`,
      pts: [3, 3, 4, 5, 5, 6],
      color: '#6366F1',
      target: 'b2b' as const,
    },
    {
      label: 'Exportación FOB',
      value: `USD ${exportUsdTotal.toLocaleString()}`,
      delta: `${shipments.length} DAMs`,
      pts: [3200, 4100, 4900, 6200, 8100, exportUsdTotal],
      color: '#059669',
      target: 'intl' as const,
    },
  ];

  // Donut SVG math
  let cumulativePct = 0;
  const radius = 42;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="flex flex-col gap-4">
      {/* Power BI Slicer Header */}
      <div className="bg-white rounded-lg border border-slate-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
            <Filter size={13} className="text-blue-600" /> Segmentadores BI:
          </span>
          <div className="inline-flex rounded border border-slate-200 p-0.5 bg-slate-50">
            {(['30D', 'Q4', '6M', '2026'] as PeriodKey[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                  period === p ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          <div className="inline-flex rounded border border-slate-200 p-0.5 bg-slate-50">
            {(['Todos', 'D2C', 'B2B', 'Exportación'] as ChannelKey[]).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setChannel(c)}
                className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                  channel === c ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold cursor-pointer"
        >
          <Download size={13} /> Exportar Dataset CSV
        </button>
      </div>

      {/* 5 KPI Cards with Sparklines */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {kpis.map((k) => (
          <button
            key={k.label}
            type="button"
            onClick={() => onNavigate(k.target)}
            className="text-left bg-white rounded-lg border border-slate-200 p-3.5 hover:border-blue-500 transition-colors cursor-pointer group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">
                {k.label}
              </span>
              <ArrowUpRight size={13} className="text-slate-300 group-hover:text-blue-600" />
            </div>
            <div className="flex items-end justify-between gap-2 mt-2">
              <div>
                <p className="font-mono-num text-lg font-extrabold text-slate-900 leading-none">
                  {k.value}
                </p>
                <span className="inline-block mt-1.5 px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-mono-num text-[10px] font-bold">
                  {k.delta}
                </span>
              </div>
              <Sparkline pts={k.pts} stroke={k.color} />
            </div>
          </button>
        ))}
      </div>

      {/* Main BI Grid: Stacked Bar + Donut Mix */}
      <div className="grid lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 bg-white rounded-lg border border-slate-200 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Facturación vs Meta Mensual ({period} · {channel})
              </h2>
              <p className="text-[11px] text-slate-500">
                Pasa el cursor sobre cada barra para ver el desglose exacto por unidad de negocio
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-slate-600">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-blue-600" /> D2C
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-slate-800" /> B2B
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-emerald-600" /> Export
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-0.5 bg-amber-500" /> Meta
              </span>
            </div>
          </div>

          <div className="relative h-60 flex items-end gap-4 sm:gap-6 pt-6 border-b border-slate-200 pb-2">
            {visibleMonths.map((m) => {
              const total = m.d2c + m.b2b + m.exportacion;
              const hPct = (total / maxBarVal) * 100;
              const targetPct = (m.target / maxBarVal) * 100;
              const isHover = hoverMonth === m.month;

              return (
                <div
                  key={m.month}
                  onMouseEnter={() => setHoverMonth(m.month)}
                  onMouseLeave={() => setHoverMonth(null)}
                  className="relative flex-1 flex flex-col items-center gap-1.5 h-full justify-end"
                >
                  {isHover && (
                    <div className="absolute -top-2 z-20 bg-slate-900 text-white rounded px-2.5 py-1.5 text-[10px] font-mono-num shadow-lg whitespace-nowrap pointer-events-none">
                      <p className="font-bold text-amber-300">{m.month}: {formatPEN(total)}</p>
                      <p>D2C: {formatPEN(m.d2c)} · B2B: {formatPEN(m.b2b)}</p>
                      <p>Exp: {formatPEN(m.exportacion)} · Meta: {formatPEN(m.target)}</p>
                    </div>
                  )}

                  {/* Línea de meta */}
                  <div
                    className="w-full max-w-[54px] border-t-2 border-dashed border-amber-500 absolute pointer-events-none"
                    style={{ bottom: `calc(${targetPct}% + 22px)` }}
                  />

                  <div
                    className="w-full max-w-[46px] rounded-t overflow-hidden flex flex-col-reverse cursor-pointer transition-opacity"
                    style={{ height: `${Math.max(4, hPct)}%` }}
                  >
                    {m.d2c > 0 && (
                      <div className="bg-blue-600" style={{ height: `${(m.d2c / (total || 1)) * 100}%` }} />
                    )}
                    {m.b2b > 0 && (
                      <div className="bg-slate-800" style={{ height: `${(m.b2b / (total || 1)) * 100}%` }} />
                    )}
                    {m.exportacion > 0 && (
                      <div
                        className="bg-emerald-600"
                        style={{ height: `${(m.exportacion / (total || 1)) * 100}%` }}
                      />
                    )}
                  </div>
                  <span className="text-[11px] font-bold text-slate-600">{m.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* SVG Donut Mix por Categoría */}
        <div className="lg:col-span-4 bg-white rounded-lg border border-slate-200 p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-900">Mix de Ventas por Categoría</h2>
            <p className="text-[11px] text-slate-500">Participación sobre ingresos ({period})</p>
          </div>

          <div className="flex items-center justify-center my-4 relative">
            <svg viewBox="0 0 110 110" className="w-36 h-36 -rotate-90">
              {CATEGORY_MIX.map((cat) => {
                const dash = (cat.pct / 100) * circumference;
                const offset = -((cumulativePct / 100) * circumference);
                cumulativePct += cat.pct;
                const dimmed = hoverCat && hoverCat !== cat.name;
                return (
                  <circle
                    key={cat.name}
                    cx="55"
                    cy="55"
                    r={radius}
                    fill="transparent"
                    stroke={cat.color}
                    strokeWidth="16"
                    strokeDasharray={`${dash} ${circumference}`}
                    strokeDashoffset={offset}
                    opacity={dimmed ? 0.35 : 1}
                    className="transition-opacity cursor-pointer"
                    onMouseEnter={() => setHoverCat(cat.name)}
                    onMouseLeave={() => setHoverCat(null)}
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[10px] font-bold uppercase text-slate-400">Total</span>
              <span className="font-mono-num text-xs font-extrabold text-slate-900">
                {activeOrdersCount + deals.length + shipments.length} ops
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            {CATEGORY_MIX.map((cat) => (
              <div
                key={cat.name}
                onMouseEnter={() => setHoverCat(cat.name)}
                onMouseLeave={() => setHoverCat(null)}
                className="flex items-center justify-between text-xs px-2 py-1 rounded hover:bg-slate-50 cursor-pointer"
              >
                <span className="flex items-center gap-2 font-medium text-slate-700">
                  <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: cat.color }} />
                  {cat.name}
                </span>
                <span className="font-mono-num font-bold text-slate-900">{cat.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom BI Row: Regional Ranking + Alertas */}
      <div className="grid lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 bg-white rounded-lg border border-slate-200 p-5">
          <h2 className="text-sm font-bold text-slate-900 mb-3">
            Ranking de Facturación por Mercado / Destino
          </h2>
          <div className="flex flex-col gap-3">
            {REGION_BASE.map((r) => {
              const amount = Math.round(r.pen * periodFactor);
              return (
                <div key={r.name} className="flex flex-col gap-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-800">{r.name}</span>
                    <span className="font-mono-num font-bold text-slate-900">
                      {formatPEN(amount)} ({Math.round(r.pct * 100)}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full"
                      style={{ width: `${r.pct * 100 * 1.9}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-lg border border-slate-200 p-5 flex flex-col gap-3">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
            <AlertTriangle size={15} className="text-amber-600" /> Alertas Críticas de Operación
          </h2>

          {pendingDocs.map((doc) => (
            <div key={doc.id} className="rounded border border-red-200 bg-red-50 p-3 text-xs">
              <p className="font-bold text-red-800">
                Canal {doc.sunatChannel} · DAM {doc.damNumber}
              </p>
              <p className="text-slate-700 mt-0.5">
                {doc.client} ({doc.country}) — Falta certificado SENASA / Origen
              </p>
              <button
                type="button"
                onClick={() => onNavigate('intl')}
                className="text-blue-700 font-bold hover:underline mt-1 cursor-pointer"
              >
                Abrir expediente aduanero
              </button>
            </div>
          ))}

          <div className="flex flex-col gap-1.5">
            <p className="text-[11px] font-bold uppercase text-slate-500">
              SKUs Bajo Stock Mínimo ({lowStockItems.length})
            </p>
            {lowStockItems.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs"
              >
                <span className="font-medium text-slate-800 truncate pr-2">{item.name}</span>
                <span className="font-mono-num font-bold text-red-600 shrink-0">
                  {item.stock} / {item.minStock}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('inventory')}
            className="mt-auto w-full py-2 rounded bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5"
          >
            <Package size={13} /> Gestionar Stock y Tueste
          </button>
        </div>
      </div>
    </div>
  );
}
