import { useState } from 'react';
import {
  Calculator,
  CheckCircle2,
  Eye,
  FileCheck,
  Globe,
  Plane,
  Plus,
  ShieldAlert,
  X,
} from 'lucide-react';
import { DocsChecklist, IntlShipment, IntlStatus } from '../../data/adminErpData';
import { formatPEN } from '../../data/kallpaData';

interface Props {
  shipments: IntlShipment[];
  onAddShipment: (s: IntlShipment) => void;
  onToggleChecklistDoc: (id: string, docKey: keyof DocsChecklist) => void;
}

const RATES_PER_KG_USD: Record<string, number> = {
  'Estados Unidos': 14.5,
  España: 18.0,
  Alemania: 18.5,
  'Reino Unido': 19.0,
  Japón: 22.0,
  Chile: 11.0,
  Canadá: 16.0,
};

const CHANNEL_BADGE: Record<IntlShipment['sunatChannel'], string> = {
  Verde: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Naranja: 'bg-amber-50 text-amber-700 border-amber-200',
  Rojo: 'bg-red-50 text-red-700 border-red-200',
};

const DOC_LABELS: { key: keyof DocsChecklist; label: string; issuer: string }[] = [
  { key: 'dam', label: 'DAM Exportación Definitiva (40)', issuer: 'SUNAT Aduanas' },
  { key: 'invoice', label: 'Factura Comercial Electrónica', issuer: 'SUNAT / CHAMAYO' },
  { key: 'packingList', label: 'Packing List (Peso Neto / Bruto)', issuer: 'Almacén Lima' },
  { key: 'senasa', label: 'Certificado Fitosanitario', issuer: 'VUCE / SENASA' },
  { key: 'originCert', label: 'Certificado de Origen', issuer: 'VUCE / MINCETUR' },
  { key: 'awbBl', label: 'Guía Aérea (AWB) / B/L', issuer: 'Courier / Naviera' },
];

export function AdminInternational({
  shipments,
  onAddShipment,
  onToggleChecklistDoc,
}: Props) {
  const [calcCountry, setCalcCountry] = useState('Estados Unidos');
  const [calcKg, setCalcKg] = useState(25);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [client, setClient] = useState('');
  const [country, setCountry] = useState('Estados Unidos');
  const [city, setCity] = useState('');
  const [carrier, setCarrier] = useState<IntlShipment['carrier']>('DHL Express');
  const [incoterm, setIncoterm] = useState<IntlShipment['incoterm']>('DDP');
  const [hsCode, setHsCode] = useState('0901.21.20.00');
  const [weightKg, setWeightKg] = useState(30);

  const rateUsd = RATES_PER_KG_USD[calcCountry] || 17;
  const estFreightUsd = Math.round(calcKg * rateUsd + 65);
  const estFreightPen = Math.round(estFreightUsd * 3.75);

  const totalExportUsd = shipments.reduce((s, x) => s + x.valueUSD, 0);
  const totalExportPen = shipments.reduce((s, x) => s + x.valuePEN, 0);
  const totalKg = shipments.reduce((s, x) => s + x.weightKg, 0);

  const selected = shipments.find((s) => s.id === selectedId) || null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!client.trim() || !city.trim()) return;
    const valUsd = Math.round(weightKg * 38);
    const seq = 48310 + shipments.length;
    onAddShipment({
      id: `EXP-2026-0${42 + shipments.length}`,
      damNumber: `235-2026-40-0${seq}`,
      hsCode,
      sunatChannel: 'Naranja',
      portOrigin: 'Aérea Callao (LIM)',
      customsBroker: 'Scharff Logística Aduanera',
      client: client.trim(),
      country,
      city: city.trim(),
      carrier,
      incoterm,
      weightKg,
      grossWeightKg: Number((weightKg * 1.09).toFixed(1)),
      packagesCount: Math.max(1, Math.ceil(weightKg / 15)),
      freightUSD: Math.round(weightKg * (RATES_PER_KG_USD[country] || 16)),
      insuranceUSD: Math.round(valUsd * 0.025),
      valueUSD: valUsd,
      valuePEN: Math.round(valUsd * 3.75),
      tracking: `KLP-${Math.floor(1000000 + Math.random() * 8999999)}`,
      stage: 1,
      status: 'Documentación SENASA' as IntlStatus,
      eta: '6 días hábiles',
      docsReady: false,
      docsChecklist: {
        invoice: true,
        packingList: true,
        senasa: false,
        originCert: false,
        awbBl: false,
        dam: true,
      },
    });
    setModalOpen(false);
    setClient('');
    setCity('');
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            Comercio Exterior, Aduanas &amp; VUCE
          </h1>
          <p className="text-xs text-slate-500">
            Declaración Aduanera de Mercancías (DAM 40), Partidas Arancelarias HS, Canal SUNAT y SENASA.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
        >
          <Plus size={14} /> Nueva DAM de Exportación
        </button>
      </div>

      {/* KPIs + Calculadora */}
      <div className="grid lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 grid sm:grid-cols-2 gap-3">
          <div className="bg-white rounded-lg border border-slate-200 p-4">
            <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
              <Globe size={14} className="text-slate-400" /> Valor FOB Exportado
            </p>
            <p className="font-mono-num text-xl font-bold text-slate-900 mt-1">
              USD {totalExportUsd.toLocaleString()}
            </p>
            <p className="text-[11px] font-semibold text-emerald-700 mt-1">
              {formatPEN(totalExportPen)} · {shipments.length} DAMs activas
            </p>
          </div>
          <div className="bg-white rounded-lg border border-slate-200 p-4">
            <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
              <Plane size={14} className="text-slate-400" /> Carga Neta Total
            </p>
            <p className="font-mono-num text-xl font-bold text-slate-900 mt-1">{totalKg} kg</p>
            <p className="text-[11px] text-slate-500 mt-1">
              {shipments.filter((s) => s.sunatChannel === 'Verde').length} Canal Verde ·{' '}
              {shipments.filter((s) => s.sunatChannel !== 'Verde').length} Control Naranja/Rojo
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-slate-900 text-white rounded-lg p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold inline-flex items-center gap-1.5 text-slate-100">
              <Calculator size={14} className="text-blue-400" /> Cotizador Flete Internacional (LIM)
            </span>
            <span className="text-slate-400">HS 0901.21 (Café) / 1803.10 (Cacao)</span>
          </div>
          <div className="grid sm:grid-cols-3 gap-3 items-end">
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">País destino</label>
              <select
                value={calcCountry}
                onChange={(e) => setCalcCountry(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-slate-800 border border-slate-700 text-xs font-semibold outline-none"
              >
                {Object.keys(RATES_PER_KG_USD).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Peso Neto ({calcKg} kg)</label>
              <input
                type="range"
                min={5}
                max={150}
                step={5}
                value={calcKg}
                onChange={(e) => setCalcKg(Number(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
            </div>
            <div className="bg-slate-800 rounded px-3 py-1.5 text-right border border-slate-700">
              <p className="text-[10px] text-slate-400 uppercase font-bold">Flete + Agenciamiento</p>
              <p className="font-mono-num text-sm font-bold text-white">
                USD {estFreightUsd}{' '}
                <span className="text-[11px] text-slate-400">({formatPEN(estFreightPen)})</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabla aduanera de alta densidad */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-2.5">N° DAM / Expediente</th>
                <th className="px-4 py-2.5">Consignatario / Aduana</th>
                <th className="px-4 py-2.5">Partida HS / Carga</th>
                <th className="px-4 py-2.5">Incoterm / FOB</th>
                <th className="px-4 py-2.5">Canal SUNAT</th>
                <th className="px-4 py-2.5">Checklist VUCE</th>
                <th className="px-4 py-2.5 text-right">Dossier</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {shipments.map((s) => {
                const doneCount = Object.values(s.docsChecklist).filter(Boolean).length;
                return (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <p className="font-mono-num font-bold text-slate-900">{s.damNumber}</p>
                      <p className="font-mono-num text-[11px] text-slate-400">
                        {s.id} · {s.tracking}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-900">{s.client}</p>
                      <p className="text-[11px] text-slate-500">
                        {s.city}, {s.country} · {s.portOrigin}
                      </p>
                    </td>
                    <td className="px-4 py-3 font-mono-num">
                      <p className="font-bold text-slate-800">{s.hsCode}</p>
                      <p className="text-[11px] text-slate-500">
                        {s.weightKg}kg neto / {s.grossWeightKg}kg bruto ({s.packagesCount} bultos)
                      </p>
                    </td>
                    <td className="px-4 py-3 font-mono-num">
                      <span className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] font-bold">
                        {s.incoterm}
                      </span>
                      <p className="font-bold text-emerald-700 mt-1">
                        USD {s.valueUSD.toLocaleString()}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold border whitespace-nowrap ${
                          CHANNEL_BADGE[s.sunatChannel]
                        }`}
                      >
                        Canal {s.sunatChannel}
                      </span>
                      <p className="text-[11px] text-slate-500 mt-1 whitespace-nowrap">{s.status}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono-num font-bold border whitespace-nowrap ${
                          doneCount === 6
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}
                      >
                        {doneCount === 6 ? <CheckCircle2 size={11} /> : <FileCheck size={11} />}
                        {doneCount}/6 docs
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedId(s.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-slate-200 hover:bg-slate-900 hover:text-white text-[11px] font-semibold cursor-pointer whitespace-nowrap"
                      >
                        <Eye size={12} /> Ver DAM
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Drawer Expediente Aduanero DAM */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-slate-950/45" onClick={() => setSelectedId(null)} />
          <aside className="relative w-full max-w-lg bg-white h-full p-5 flex flex-col gap-4 shadow-2xl border-l border-slate-200 overflow-y-auto">
            <div className="flex items-start justify-between border-b border-slate-200 pb-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                  Expediente Aduanero · {selected.portOrigin}
                </p>
                <h3 className="font-mono-num text-lg font-extrabold text-slate-900">
                  DAM {selected.damNumber}
                </h3>
                <p className="text-xs text-slate-500">
                  {selected.client} · {selected.city}, {selected.country}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="p-1.5 rounded border border-slate-200 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded border border-slate-200 bg-slate-50 p-3">
                <p className="text-[10px] font-bold uppercase text-slate-400">Agente de Aduanas</p>
                <p className="font-bold text-slate-900 mt-0.5">{selected.customsBroker}</p>
              </div>
              <div className="rounded border border-slate-200 bg-slate-50 p-3">
                <p className="text-[10px] font-bold uppercase text-slate-400">Partida Arancelaria</p>
                <p className="font-mono-num font-bold text-slate-900 mt-0.5">{selected.hsCode}</p>
              </div>
            </div>

            <div className="rounded border border-slate-200 p-3.5 text-xs flex flex-col gap-1.5">
              <p className="text-[10px] font-bold uppercase text-slate-400 mb-1">
                Liquidación Aduanera (USD)
              </p>
              <div className="flex justify-between">
                <span className="text-slate-600">Valor FOB Mercancía ({selected.weightKg} kg neto):</span>
                <span className="font-mono-num font-bold">USD {selected.valueUSD.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Flete Internacional ({selected.carrier}):</span>
                <span className="font-mono-num font-bold">USD {selected.freightUSD.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Seguro de Carga:</span>
                <span className="font-mono-num font-bold">USD {selected.insuranceUSD.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-slate-200 font-bold text-slate-900">
                <span>Valor CIF Total:</span>
                <span className="font-mono-num text-emerald-700">
                  USD {(selected.valueUSD + selected.freightUSD + selected.insuranceUSD).toFixed(2)}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-[11px] font-bold uppercase text-slate-500 flex items-center gap-1.5">
                <ShieldAlert size={13} className="text-blue-600" /> Checklist VUCE / SUNAT (Clic para validar)
              </p>
              {DOC_LABELS.map((doc) => {
                const checked = selected.docsChecklist[doc.key];
                return (
                  <button
                    key={doc.key}
                    type="button"
                    onClick={() => onToggleChecklistDoc(selected.id, doc.key)}
                    className={`flex items-center justify-between p-2.5 rounded border text-left cursor-pointer transition-colors ${
                      checked
                        ? 'bg-emerald-50/70 border-emerald-200'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-bold text-slate-900">{doc.label}</p>
                      <p className="text-[10px] text-slate-500">Emisor: {doc.issuer}</p>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold whitespace-nowrap ${
                        checked ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {checked ? 'Emitido' : 'Pendiente'}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      )}

      {/* Modal nueva DAM */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/50" onClick={() => setModalOpen(false)} />
          <form
            onSubmit={handleCreate}
            className="relative w-full max-w-md bg-white rounded-lg border border-slate-200 p-5 flex flex-col gap-3 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
              <h3 className="text-sm font-bold text-slate-900">Nueva DAM de Exportación (40)</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="cursor-pointer">
                <X size={16} />
              </button>
            </div>
            <input
              required
              value={client}
              onChange={(e) => setClient(e.target.value)}
              placeholder="Razón social del importador"
              className="px-3 py-2 rounded border border-slate-200 text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="px-2.5 py-2 rounded border border-slate-200 text-xs font-semibold"
              >
                {Object.keys(RATES_PER_KG_USD).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <input
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Ciudad destino"
                className="px-3 py-2 rounded border border-slate-200 text-xs"
              />
            </div>
            <select
              value={hsCode}
              onChange={(e) => setHsCode(e.target.value)}
              className="px-2.5 py-2 rounded border border-slate-200 text-xs font-mono-num"
            >
              <option value="0901.21.20.00">0901.21.20.00 — Café tostado en grano</option>
              <option value="1803.10.00.00">1803.10.00.00 — Pasta de cacao sin desgrasar</option>
            </select>
            <div className="grid grid-cols-3 gap-2">
              <select
                value={carrier}
                onChange={(e) => setCarrier(e.target.value as IntlShipment['carrier'])}
                className="px-2 py-2 rounded border border-slate-200 text-xs font-semibold"
              >
                <option>DHL Express</option>
                <option>FedEx Priority</option>
                <option>UPS Worldwide</option>
                <option>Carga Aérea</option>
              </select>
              <select
                value={incoterm}
                onChange={(e) => setIncoterm(e.target.value as IntlShipment['incoterm'])}
                className="px-2 py-2 rounded border border-slate-200 text-xs font-semibold"
              >
                <option>DDP</option>
                <option>FOB Callao</option>
                <option>CIF</option>
                <option>DAP</option>
              </select>
              <input
                type="number"
                min={5}
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="px-2.5 py-2 rounded border border-slate-200 text-xs font-mono-num"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs cursor-pointer"
            >
              Generar Expediente DAM
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
