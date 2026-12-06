import { useState } from 'react';
import { ArrowRight, FileText, Plus, Printer, X } from 'lucide-react';
import { B2BDeal, B2BStage } from '../../data/adminErpData';
import { formatPEN } from '../../data/kallpaData';
import { BrandIcon } from '../BrandIcons';

const STAGES: B2BStage[] = [
  'Prospecto',
  'Muestra Enviada',
  'Cotización',
  'Negociación',
  'Contrato Activo',
];

const STAGE_STYLE: Record<B2BStage, string> = {
  Prospecto: 'bg-slate-100 text-slate-600 border-slate-200',
  'Muestra Enviada': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Cotización: 'bg-amber-50 text-amber-700 border-amber-200',
  Negociación: 'bg-blue-50 text-blue-700 border-blue-200',
  'Contrato Activo': 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

interface Props {
  deals: B2BDeal[];
  onAdvanceStage: (id: string) => void;
  onAddDeal: (deal: B2BDeal) => void;
}

export function AdminB2B({ deals, onAdvanceStage, onAddDeal }: Props) {
  const [stageFilter, setStageFilter] = useState<string>('Todas');
  const [modalOpen, setModalOpen] = useState(false);
  const [contractDeal, setContractDeal] = useState<B2BDeal | null>(null);

  const [company, setCompany] = useState('');
  const [ruc, setRuc] = useState('');
  const [sector, setSector] = useState<B2BDeal['sector']>('Cafetería Especialidad');
  const [contact, setContact] = useState('');
  const [city, setCity] = useState('Miraflores, Lima');
  const [monthlyKg, setMonthlyKg] = useState(40);
  const [products, setProducts] = useState('Fuego Espresso + Pasta Cacao 100%');

  const activeMrr = deals
    .filter((d) => d.stage === 'Contrato Activo')
    .reduce((s, d) => s + d.monthlyPEN, 0);
  const pipelineMrr = deals
    .filter((d) => d.stage !== 'Contrato Activo')
    .reduce((s, d) => s + d.monthlyPEN, 0);

  const discountTier = monthlyKg >= 100 ? 0.35 : monthlyKg >= 50 ? 0.25 : 0.15;
  const ratePerKg = Math.round(110 * (1 - discountTier));
  const quotedMonthlyPEN = monthlyKg * ratePerKg;

  const filtered =
    stageFilter === 'Todas' ? deals : deals.filter((d) => d.stage === stageFilter);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !contact.trim()) return;
    const num = 113 + deals.length;
    onAddDeal({
      id: `B2B-${num}`,
      company: company.trim(),
      ruc: ruc.trim() || `2060${Math.floor(1000000 + Math.random() * 8999999)}`,
      legalRep: contact.trim(),
      contractNumber: `COT-2026-${num}`,
      validUntil: '30 Dic 2026',
      paymentTerms: 'Crédito 15 días (Factura)',
      ratePerKgPEN: ratePerKg,
      deliverySchedule: 'Quincenal (Lima Metropolitana)',
      slaNotes: 'Tueste semanal bajo demanda con garantía de frescura <= 7 días.',
      sector,
      contact: contact.trim(),
      phone: '51999888777',
      city: city.trim(),
      monthlyKg,
      monthlyPEN: quotedMonthlyPEN,
      stage: 'Cotización',
      products,
      lastTouch: 'Hoy',
    });
    setModalOpen(false);
    setCompany('');
    setRuc('');
    setContact('');
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            Ventas B2B &amp; Contratos de Suministro
          </h1>
          <p className="text-xs text-slate-500">
            Cuentas corporativas verificadas con RUC, tarifas pactadas por kg y SLA de entrega.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
        >
          <Plus size={14} /> Nueva Cotización B2B
        </button>
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <div className="bg-slate-900 text-white rounded-lg p-4">
          <p className="text-xs font-semibold text-slate-400">MRR Contratos Activos</p>
          <p className="font-mono-num text-2xl font-bold mt-1">{formatPEN(activeMrr)}</p>
          <p className="text-[11px] text-emerald-400 mt-1">
            {deals.filter((d) => d.stage === 'Contrato Activo').length} contratos firmados vigentes
          </p>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500">Pipeline en Negociación</p>
          <p className="font-mono-num text-2xl font-bold text-slate-900 mt-1">
            {formatPEN(pipelineMrr)}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            {deals.filter((d) => d.stage !== 'Contrato Activo').length} cuentas en evaluación
          </p>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500">Volumen Mensual Pactado</p>
          <p className="font-mono-num text-2xl font-bold text-slate-900 mt-1">
            {deals.reduce((s, d) => s + d.monthlyKg, 0)} kg/mes
          </p>
          <p className="text-[11px] text-slate-500 mt-1">Café en grano + Pasta Cacao 100%</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {['Todas', ...STAGES].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStageFilter(st)}
            className={`px-3 py-1 rounded text-xs font-semibold border cursor-pointer ${
              stageFilter === st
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
                <th className="px-4 py-2.5">Razón Social / RUC</th>
                <th className="px-4 py-2.5">N° Contrato / Condición</th>
                <th className="px-4 py-2.5">Tarifa / Volumen</th>
                <th className="px-4 py-2.5">Facturación Mensual</th>
                <th className="px-4 py-2.5">Etapa</th>
                <th className="px-4 py-2.5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((d) => (
                <tr key={d.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <p className="font-bold text-slate-900">{d.company}</p>
                    <p className="font-mono-num text-[11px] text-slate-500">
                      RUC/ID: {d.ruc} · {d.city}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-mono-num font-bold text-slate-800">{d.contractNumber}</p>
                    <p className="text-[11px] text-slate-500">{d.paymentTerms}</p>
                  </td>
                  <td className="px-4 py-3 font-mono-num">
                    <p className="font-semibold text-slate-900">{d.monthlyKg} kg/mes</p>
                    <p className="text-[11px] text-slate-500">{formatPEN(d.ratePerKgPEN)} / kg</p>
                  </td>
                  <td className="px-4 py-3 font-mono-num font-bold text-slate-900">
                    {formatPEN(d.monthlyPEN)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold border whitespace-nowrap ${
                        STAGE_STYLE[d.stage]
                      }`}
                    >
                      {d.stage}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setContractDeal(d)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 hover:bg-slate-100 text-[11px] font-semibold cursor-pointer whitespace-nowrap"
                      >
                        <FileText size={12} /> Contrato
                      </button>
                      <a
                        href={`https://wa.me/${d.phone}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded border border-slate-200 hover:bg-emerald-50 inline-flex items-center"
                        title="Contactar por WhatsApp"
                      >
                        <BrandIcon name="WhatsApp" size={14} color="#25D366" />
                      </a>
                      {d.stage !== 'Contrato Activo' && (
                        <button
                          type="button"
                          onClick={() => onAdvanceStage(d.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900 hover:bg-blue-600 text-white text-[11px] font-semibold cursor-pointer whitespace-nowrap"
                        >
                          Avanzar <ArrowRight size={11} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Drawer Contrato Formal */}
      {contractDeal && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-slate-950/45" onClick={() => setContractDeal(null)} />
          <aside className="relative w-full max-w-lg bg-white h-full p-6 flex flex-col gap-4 shadow-2xl border-l border-slate-200 overflow-y-auto">
            <div className="flex items-start justify-between border-b border-slate-200 pb-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                  Documento Comercial B2B
                </p>
                <h3 className="font-mono-num text-lg font-extrabold text-slate-900">
                  {contractDeal.contractNumber}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setContractDeal(null)}
                className="p-1.5 rounded border border-slate-200 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="rounded border border-slate-200 bg-slate-50 p-4 text-xs flex flex-col gap-2">
              <p className="font-bold text-slate-900 uppercase text-[11px]">
                Partes Contratantes
              </p>
              <p><b>Proveedor:</b> CHAMAYO CAFÉ S.A.C. · RUC 20601234567</p>
              <p><b>Cliente:</b> {contractDeal.company} · RUC/ID {contractDeal.ruc}</p>
              <p><b>Representante Legal:</b> {contractDeal.legalRep}</p>
              <p><b>Vigencia:</b> Hasta {contractDeal.validUntil}</p>
            </div>

            <div className="rounded border border-slate-200 p-4 text-xs flex flex-col gap-2">
              <p className="font-bold text-slate-900 uppercase text-[11px]">
                Condiciones Económicas y Logísticas
              </p>
              <p><b>Suministro Pactado:</b> {contractDeal.products}</p>
              <p><b>Volumen Mensual Mínimo:</b> {contractDeal.monthlyKg} kg/mes</p>
              <p><b>Tarifa Fija Pactada:</b> {formatPEN(contractDeal.ratePerKgPEN)} / kg (Inc. IGV)</p>
              <p><b>Facturación Estimada:</b> {formatPEN(contractDeal.monthlyPEN)} / mes</p>
              <p><b>Condición de Pago:</b> {contractDeal.paymentTerms}</p>
              <p><b>Frecuencia de Entrega:</b> {contractDeal.deliverySchedule}</p>
            </div>

            <div className="rounded border border-slate-200 bg-slate-50 p-4 text-xs">
              <p className="font-bold text-slate-900 uppercase text-[11px] mb-1">
                Cláusula de Calidad &amp; SLA
              </p>
              <p className="text-slate-700 leading-relaxed">{contractDeal.slaNotes}</p>
            </div>

            <div className="flex gap-2 mt-auto pt-3 border-t border-slate-200">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 py-2.5 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Printer size={14} /> Imprimir / PDF
              </button>
              <a
                href={`https://wa.me/${contractDeal.phone}?text=${encodeURIComponent(
                  `Hola ${contractDeal.contact}, adjuntamos el resumen del contrato ${contractDeal.contractNumber} para ${contractDeal.company}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 rounded-md bg-[#25D366] hover:bg-[#1DA851] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
              >
                <BrandIcon name="WhatsApp" size={14} color="#FFFFFF" /> Enviar por WhatsApp
              </a>
            </div>
          </aside>
        </div>
      )}

      {/* Modal nueva cotización B2B */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/50" onClick={() => setModalOpen(false)} />
          <form
            onSubmit={handleCreate}
            className="relative w-full max-w-md bg-white rounded-lg border border-slate-200 p-5 flex flex-col gap-3 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
              <h3 className="text-sm font-bold text-slate-900">Nueva Cotización Mayorista B2B</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="cursor-pointer">
                <X size={16} />
              </button>
            </div>
            <input
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Razón social (ej. Corporación Hotelera S.A.C.)"
              className="px-3 py-2 rounded border border-slate-200 text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                value={ruc}
                onChange={(e) => setRuc(e.target.value)}
                placeholder="RUC (11 dígitos)"
                className="px-3 py-2 rounded border border-slate-200 text-xs font-mono-num"
              />
              <select
                value={sector}
                onChange={(e) => setSector(e.target.value as B2BDeal['sector'])}
                className="px-2.5 py-2 rounded border border-slate-200 text-xs font-semibold"
              >
                <option>Cafetería Especialidad</option>
                <option>Hotel 5 Estrellas</option>
                <option>Restaurante</option>
                <option>Oficina</option>
                <option>Distribuidor Intl</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Representante / Contacto"
                className="px-3 py-2 rounded border border-slate-200 text-xs"
              />
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Ciudad"
                className="px-3 py-2 rounded border border-slate-200 text-xs"
              />
            </div>
            <input
              value={products}
              onChange={(e) => setProducts(e.target.value)}
              placeholder="Productos"
              className="px-3 py-2 rounded border border-slate-200 text-xs"
            />
            <div className="rounded border border-slate-200 bg-slate-50 p-3">
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span>Volumen: {monthlyKg} kg/mes</span>
                <span className="text-emerald-700">
                  {formatPEN(ratePerKg)}/kg (-{Math.round(discountTier * 100)}%)
                </span>
              </div>
              <input
                type="range"
                min={15}
                max={200}
                step={5}
                value={monthlyKg}
                onChange={(e) => setMonthlyKg(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <p className="font-mono-num text-base font-bold text-slate-900 mt-1 text-right">
                {formatPEN(quotedMonthlyPEN)} / mes
              </p>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs cursor-pointer"
            >
              Crear Propuesta B2B
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
