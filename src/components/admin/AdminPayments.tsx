import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Eye,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { PaymentMethod, PaymentRecord, PaymentStatus } from '../../data/adminErpData';
import { formatPEN } from '../../data/kallpaData';

const METHODS: ('Todos' | PaymentMethod)[] = [
  'Todos',
  'Yape',
  'Plin',
  'Visa / MC',
  'Transferencia BCP',
  'SWIFT USD',
];

const STATUSES: ('Todos' | PaymentStatus)[] = [
  'Todos',
  'Verificado',
  'Pendiente',
  'Observado',
  'Reembolsado',
];

const STATUS_BADGE: Record<PaymentStatus, string> = {
  Verificado: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Pendiente: 'bg-amber-50 text-amber-700 border-amber-200',
  Observado: 'bg-red-50 text-red-700 border-red-200',
  Reembolsado: 'bg-slate-100 text-slate-600 border-slate-200',
};

interface Props {
  payments: PaymentRecord[];
  onChangeStatus: (id: string, status: PaymentStatus) => void;
  onAddPayment: (p: PaymentRecord) => void;
  onNotify: (msg: string) => void;
}

export function AdminPayments({
  payments,
  onChangeStatus,
  onAddPayment,
  onNotify,
}: Props) {
  const [q, setQ] = useState('');
  const [method, setMethod] = useState<'Todos' | PaymentMethod>('Todos');
  const [status, setStatus] = useState<'Todos' | PaymentStatus>('Todos');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Nuevo pago form
  const [customer, setCustomer] = useState('');
  const [orderRef, setOrderRef] = useState('');
  const [docId, setDocId] = useState('');
  const [newMethod, setNewMethod] = useState<PaymentMethod>('Yape');
  const [opCode, setOpCode] = useState('');
  const [amount, setAmount] = useState(85);
  const [notes, setNotes] = useState('');

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return payments.filter((p) => {
      if (method !== 'Todos' && p.method !== method) return false;
      if (status !== 'Todos' && p.status !== status) return false;
      if (!term) return true;
      return `${p.id} ${p.orderRef} ${p.invoiceNumber} ${p.customer} ${p.operationCode}`
        .toLowerCase()
        .includes(term);
    });
  }, [payments, q, method, status]);

  const verifiedGross = payments
    .filter((p) => p.status === 'Verificado')
    .reduce((s, p) => s + p.amountPEN, 0);
  const pendingAmount = payments
    .filter((p) => p.status === 'Pendiente' || p.status === 'Observado')
    .reduce((s, p) => s + p.amountPEN, 0);
  const totalFees = payments
    .filter((p) => p.status === 'Verificado')
    .reduce((s, p) => s + p.feePEN, 0);
  const netCash = verifiedGross - totalFees;

  const selected = payments.find((p) => p.id === selectedId) || null;

  const exportCsv = () => {
    const header =
      'ID,Fecha,Hora,Pedido,Comprobante,Cliente,Documento,Medio,Operacion,Bruto_PEN,Comision_PEN,Neto_PEN,Estado\n';
    const rows = filtered
      .map(
        (p) =>
          `${p.id},${p.date},${p.time},${p.orderRef},${p.invoiceNumber},"${p.customer}",${p.docId},${p.method},${p.operationCode},${p.amountPEN},${p.feePEN},${p.netPEN},${p.status}`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kallpa-pagos-tesoreria.csv';
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Historial de pagos exportado en CSV');
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.trim()) return;
    const now = new Date();
    const hhmmss = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    const fee = newMethod === 'Visa / MC' ? Math.round(amount * 0.039 * 100) / 100 : 0;
    onAddPayment({
      id: `PAY-${8842 + payments.length}`,
      orderRef: orderRef.trim() || `KLP-${9485 + payments.length}`,
      invoiceNumber: `B001-00${9485 + payments.length}`,
      customer: customer.trim(),
      docId: docId.trim() || 'DNI 00000000',
      date: '01 Dic 2026',
      time: hhmmss,
      method: newMethod,
      operationCode: opCode.trim() || `OP-${Math.floor(100000 + Math.random() * 899999)}`,
      amountPEN: Number(amount),
      feePEN: fee,
      netPEN: Math.round((Number(amount) - fee) * 100) / 100,
      status: 'Verificado',
      notes: notes.trim() || 'Registro manual desde Tesorería.',
    });
    setModalOpen(false);
    setCustomer('');
    setOrderRef('');
    setDocId('');
    setOpCode('');
    setNotes('');
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Pagos, Conciliación &amp; Tesorería</h1>
          <p className="text-xs text-slate-500">
            Historial cronológico de abonos, códigos de operación, comprobantes SUNAT y comisiones.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
          >
            <Download size={14} /> Exportar CSV
          </button>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
          >
            <Plus size={14} /> Registrar Pago
          </button>
        </div>
      </div>

      {/* KPIs Tesorería */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3">
        <div className="bg-slate-900 text-white rounded-lg p-4">
          <p className="text-xs font-semibold text-slate-400">Neto Conciliado en Caja</p>
          <p className="font-mono-num text-xl font-bold mt-1">{formatPEN(netCash)}</p>
          <p className="text-[11px] text-emerald-400 mt-1">
            {payments.filter((p) => p.status === 'Verificado').length} operaciones verificadas
          </p>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500">Total Bruto Verificado</p>
          <p className="font-mono-num text-xl font-bold text-slate-900 mt-1">
            {formatPEN(verifiedGross)}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">Yape, Plin, BCP, Culqi y SWIFT</p>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500">Por Conciliar / Observado</p>
          <p className="font-mono-num text-xl font-bold text-amber-700 mt-1">
            {formatPEN(pendingAmount)}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            {payments.filter((p) => p.status === 'Pendiente' || p.status === 'Observado').length}{' '}
            abonos en espera
          </p>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500">Comisiones Pasarela / Banco</p>
          <p className="font-mono-num text-xl font-bold text-slate-900 mt-1">
            {formatPEN(totalFees)}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">Culqi + Transferencias SWIFT</p>
        </div>
      </div>

      {/* Buscador y filtros */}
      <div className="bg-white rounded-lg border border-slate-200 p-3 flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1">
            {METHODS.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMethod(m)}
                className={`px-2.5 py-1 rounded text-[11px] font-semibold border cursor-pointer ${
                  method === m
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <div className="relative min-w-[220px] flex-1 max-w-xs">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar cliente, operación, boleta..."
              className="w-full pl-8 pr-3 py-1.5 rounded border border-slate-200 text-xs outline-none focus:border-blue-600"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-1 border-t border-slate-100 pt-2">
          {STATUSES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              className={`px-2.5 py-1 rounded text-[11px] font-semibold border cursor-pointer ${
                status === s
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Tabla historial de pagos */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-2.5">ID / Comprobante</th>
                <th className="px-4 py-2.5">Fecha y Hora</th>
                <th className="px-4 py-2.5">Cliente / Pedido</th>
                <th className="px-4 py-2.5">Medio / N° Operación</th>
                <th className="px-4 py-2.5">Bruto / Neto</th>
                <th className="px-4 py-2.5">Estado</th>
                <th className="px-4 py-2.5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-4 py-2.5 font-mono-num">
                    <p className="font-bold text-slate-900">{p.id}</p>
                    <p className="text-[11px] text-slate-500">{p.invoiceNumber}</p>
                  </td>
                  <td className="px-4 py-2.5 font-mono-num whitespace-nowrap">
                    <p className="font-semibold text-slate-900">{p.date}</p>
                    <p className="text-[11px] text-slate-500">{p.time}</p>
                  </td>
                  <td className="px-4 py-2.5">
                    <p className="font-semibold text-slate-900">{p.customer}</p>
                    <p className="font-mono-num text-[11px] text-slate-500">
                      {p.orderRef} · {p.docId}
                    </p>
                  </td>
                  <td className="px-4 py-2.5">
                    <p className="font-semibold text-slate-800">{p.method}</p>
                    <p className="font-mono-num text-[11px] text-slate-500">{p.operationCode}</p>
                  </td>
                  <td className="px-4 py-2.5 font-mono-num whitespace-nowrap">
                    <p className="font-bold text-slate-900">{formatPEN(p.amountPEN)}</p>
                    <p className="text-[11px] text-emerald-700">Neto: {formatPEN(p.netPEN)}</p>
                  </td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold border whitespace-nowrap ${
                        STATUS_BADGE[p.status]
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      {(p.status === 'Pendiente' || p.status === 'Observado') && (
                        <button
                          type="button"
                          onClick={() => onChangeStatus(p.id, 'Verificado')}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold cursor-pointer whitespace-nowrap"
                        >
                          <CheckCircle2 size={11} /> Validar
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedId(p.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 hover:bg-slate-100 text-[11px] font-semibold cursor-pointer whitespace-nowrap"
                      >
                        <Eye size={12} /> Detalle
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Drawer Detalle de Pago */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-slate-950/45" onClick={() => setSelectedId(null)} />
          <aside className="relative w-full max-w-md bg-white h-full p-5 flex flex-col gap-4 shadow-2xl border-l border-slate-200 overflow-y-auto">
            <div className="flex items-start justify-between border-b border-slate-200 pb-3">
              <div>
                <p className="text-[10px] font-bold uppercase text-blue-600">
                  Constancia de Pago · {selected.invoiceNumber}
                </p>
                <h3 className="font-mono-num text-lg font-extrabold text-slate-900">
                  {selected.id}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="p-1.5 rounded border border-slate-200 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="rounded border border-slate-200 bg-slate-50 p-4 text-xs flex flex-col gap-2">
              <p><b>Cliente:</b> {selected.customer}</p>
              <p><b>Documento:</b> <span className="font-mono-num">{selected.docId}</span></p>
              <p><b>Pedido vinculado:</b> <span className="font-mono-num">{selected.orderRef}</span></p>
              <p><b>Fecha y Hora:</b> <span className="font-mono-num">{selected.date} · {selected.time}</span></p>
              <p><b>Medio:</b> {selected.method}</p>
              <p><b>N° Operación:</b> <span className="font-mono-num">{selected.operationCode}</span></p>
            </div>

            <div className="rounded border border-slate-200 p-4 text-xs flex flex-col gap-1.5">
              <div className="flex justify-between">
                <span className="text-slate-600">Importe Bruto:</span>
                <span className="font-mono-num font-bold">{formatPEN(selected.amountPEN)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Comisión Pasarela / Banco:</span>
                <span className="font-mono-num text-red-600">-{formatPEN(selected.feePEN)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200 font-bold text-sm">
                <span>Neto en Cuenta:</span>
                <span className="font-mono-num text-emerald-700">{formatPEN(selected.netPEN)}</span>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1.5">
                Cambiar Estado de Conciliación
              </label>
              <select
                value={selected.status}
                onChange={(e) => onChangeStatus(selected.id, e.target.value as PaymentStatus)}
                className="w-full px-3 py-2 rounded border border-slate-200 text-xs font-bold bg-white outline-none focus:border-blue-600"
              >
                <option value="Verificado">Verificado</option>
                <option value="Pendiente">Pendiente</option>
                <option value="Observado">Observado</option>
                <option value="Reembolsado">Reembolsado</option>
              </select>
            </div>

            <div className="rounded border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
              <p className="text-[10px] font-bold uppercase text-slate-400 mb-1">Observaciones</p>
              {selected.notes}
            </div>
          </aside>
        </div>
      )}

      {/* Modal Registrar Pago */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/50" onClick={() => setModalOpen(false)} />
          <form
            onSubmit={handleCreate}
            className="relative w-full max-w-md bg-white rounded-lg border border-slate-200 p-5 flex flex-col gap-3 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
              <h3 className="text-sm font-bold text-slate-900">Registrar Pago / Abono Manual</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="cursor-pointer">
                <X size={16} />
              </button>
            </div>
            <input
              required
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              placeholder="Cliente o Razón Social *"
              className="px-3 py-2 rounded border border-slate-200 text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                value={orderRef}
                onChange={(e) => setOrderRef(e.target.value)}
                placeholder="Ref. Pedido (ej. KLP-9485)"
                className="px-3 py-2 rounded border border-slate-200 text-xs font-mono-num"
              />
              <input
                value={docId}
                onChange={(e) => setDocId(e.target.value)}
                placeholder="DNI o RUC"
                className="px-3 py-2 rounded border border-slate-200 text-xs font-mono-num"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <select
                value={newMethod}
                onChange={(e) => setNewMethod(e.target.value as PaymentMethod)}
                className="px-2 py-2 rounded border border-slate-200 text-xs font-semibold"
              >
                <option>Yape</option>
                <option>Plin</option>
                <option>Visa / MC</option>
                <option>Transferencia BCP</option>
                <option>SWIFT USD</option>
              </select>
              <input
                value={opCode}
                onChange={(e) => setOpCode(e.target.value)}
                placeholder="N° Operación"
                className="px-2.5 py-2 rounded border border-slate-200 text-xs font-mono-num"
              />
              <input
                type="number"
                step="0.1"
                min={1}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="px-2.5 py-2 rounded border border-slate-200 text-xs font-mono-num"
              />
            </div>
            <input
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Notas de conciliación"
              className="px-3 py-2 rounded border border-slate-200 text-xs"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs cursor-pointer"
            >
              Guardar y Conciliar Pago
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
