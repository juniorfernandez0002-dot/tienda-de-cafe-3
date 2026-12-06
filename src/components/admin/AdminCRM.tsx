import { useMemo, useState } from 'react';
import {
  CheckCheck,
  CheckCircle2,
  ExternalLink,
  Plus,
  Search,
  Send,
} from 'lucide-react';
import { CrmConversation, CrmOrderStatus } from '../../data/adminErpData';
import { formatPEN } from '../../data/kallpaData';
import { BrandIcon } from '../BrandIcons';

const STATUS_BADGE: Record<CrmOrderStatus, string> = {
  Confirmado: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'En Proceso': 'bg-blue-50 text-blue-700 border-blue-200',
  'Esperando Pago': 'bg-amber-50 text-amber-700 border-amber-200',
  Despachado: 'bg-slate-800 text-white border-slate-800',
};

const QUICK_REPLIES = [
  {
    label: 'Confirmar pedido',
    text: 'Tu pedido está confirmado y en cola de tueste/despacho. Te avisamos apenas salga con el motorizado.',
  },
  {
    label: 'Datos Yape / Plin',
    text: 'Puedes completar el pago por Yape o Plin al 999 888 777 (CHAMAYO CAFÉ S.A.C.) y enviarnos la captura por aquí.',
  },
  {
    label: 'Enviar tracking',
    text: 'Tu despacho ya salió de planta. Código de seguimiento enviado al correo registrado.',
  },
  {
    label: 'Factura B2B',
    text: 'Adjuntamos el comprobante electrónico y guía de remisión correspondiente a tu orden de compra.',
  },
];

interface Props {
  conversations: CrmConversation[];
  onSelectChat: (id: string) => void;
  onSendMessage: (id: string, text: string) => void;
  onChangeOrderStatus: (id: string, status: CrmOrderStatus, autoReply?: boolean) => void;
  onAddNote: (id: string, note: string) => void;
}

export function AdminCRM({
  conversations,
  onSelectChat,
  onSendMessage,
  onChangeOrderStatus,
  onAddNote,
}: Props) {
  const [q, setQ] = useState('');
  const [tab, setTab] = useState<'Todos' | 'En Proceso' | 'Confirmados' | 'Sin leer'>('Todos');
  const [activeId, setActiveId] = useState<string>(conversations[0]?.id || '');
  const [msgInput, setMsgInput] = useState('');
  const [noteInput, setNoteInput] = useState('');

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return conversations.filter((c) => {
      if (tab === 'En Proceso' && c.orderStatus !== 'En Proceso' && c.orderStatus !== 'Esperando Pago') {
        return false;
      }
      if (tab === 'Confirmados' && c.orderStatus !== 'Confirmado' && c.orderStatus !== 'Despachado') {
        return false;
      }
      if (tab === 'Sin leer' && c.unread === 0) return false;
      if (!term) return true;
      return `${c.customerName} ${c.company || ''} ${c.orderId} ${c.city}`.toLowerCase().includes(term);
    });
  }, [conversations, q, tab]);

  const active =
    conversations.find((c) => c.id === activeId) || filtered[0] || conversations[0];

  const handleSelect = (id: string) => {
    setActiveId(id);
    onSelectChat(id);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!active || !msgInput.trim()) return;
    onSendMessage(active.id, msgInput.trim());
    setMsgInput('');
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!active || !noteInput.trim()) return;
    onAddNote(active.id, noteInput.trim());
    setNoteInput('');
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <BrandIcon name="WhatsApp" size={18} color="#25D366" />
            CRM WhatsApp Business · Gestión de Pedidos
          </h2>
          <p className="text-xs text-slate-500">
            Conversaciones en vivo, confirmación de pedidos y seguimiento operativo.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="px-2.5 py-1 rounded border border-slate-200 bg-white font-semibold text-slate-700">
            Confirmados: {conversations.filter((c) => c.orderStatus === 'Confirmado').length}
          </span>
          <span className="px-2.5 py-1 rounded border border-blue-200 bg-blue-50 font-semibold text-blue-700">
            En Proceso: {conversations.filter((c) => c.orderStatus === 'En Proceso').length}
          </span>
        </div>
      </div>

      {/* 3-Column WhatsApp CRM Workspace */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden grid lg:grid-cols-12 lg:h-[calc(100vh-11.5rem)] min-h-[560px]">
        {/* Columna 1: Lista de Conversaciones */}
        <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col min-h-0">
          <div className="p-2.5 border-b border-slate-200 bg-slate-50 flex flex-col gap-2">
            <div className="relative">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Buscar chat o #pedido..."
                className="w-full pl-8 pr-2.5 py-1.5 rounded border border-slate-200 bg-white text-xs outline-none focus:border-blue-600"
              />
            </div>
            <div className="flex flex-wrap gap-1">
              {(['Todos', 'En Proceso', 'Confirmados', 'Sin leer'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`px-2 py-1 rounded text-[10px] font-bold cursor-pointer transition-colors whitespace-nowrap ${
                    tab === t
                      ? 'bg-slate-900 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {filtered.map((c) => {
              const isSelected = active?.id === c.id;
              const lastMsg = c.messages[c.messages.length - 1];
              const initials = c.customerName
                .split(' ')
                .slice(0, 2)
                .map((w) => w[0])
                .join('');

              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleSelect(c.id)}
                  className={`w-full text-left p-3 flex gap-2.5 cursor-pointer transition-colors ${
                    isSelected ? 'bg-slate-100 border-l-2 border-l-[#25D366]' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="relative shrink-0 w-9 h-9 rounded-full bg-slate-800 text-white text-xs font-bold flex items-center justify-center">
                    {initials}
                    <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-white flex items-center justify-center">
                      <BrandIcon name="WhatsApp" size={11} color="#25D366" />
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-slate-900 truncate">
                        {c.company ? `${c.company}` : c.customerName}
                      </span>
                      <span className="text-[10px] font-mono-num text-slate-400 shrink-0">
                        {c.lastTime}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">
                      {lastMsg?.sender === 'agent' ? 'Tú: ' : ''}
                      {lastMsg?.text}
                    </p>
                    <div className="flex items-center justify-between mt-1.5">
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${STATUS_BADGE[c.orderStatus]}`}
                      >
                        {c.orderId} · {c.orderStatus}
                      </span>
                      {c.unread > 0 && (
                        <span className="min-w-4 h-4 px-1 rounded-full bg-[#25D366] text-white text-[10px] font-bold flex items-center justify-center">
                          {c.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Columna 2: Hilo de WhatsApp */}
        {active ? (
          <div className="lg:col-span-6 flex flex-col min-h-[420px] lg:min-h-0 border-b lg:border-b-0 lg:border-r border-slate-200">
            {/* Cabecera del chat */}
            <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900 truncate">
                  {active.customerName}
                  {active.company && (
                    <span className="ml-1.5 text-xs font-medium text-slate-500">
                      ({active.company})
                    </span>
                  )}
                </p>
                <p className="text-[11px] font-mono-num text-slate-500">
                  +{active.phone} · {active.city}
                </p>
              </div>
              <a
                href={`https://wa.me/${active.phone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-slate-200 bg-white hover:bg-slate-100 text-[11px] font-bold text-slate-700 shrink-0"
              >
                <BrandIcon name="WhatsApp" size={13} color="#25D366" />
                Abrir WA Web
                <ExternalLink size={11} />
              </a>
            </div>

            {/* Tarjeta de pedido vinculada */}
            <div className="px-4 py-2 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="min-w-0">
                <span className="font-mono-num font-bold text-slate-900">{active.orderId}</span>
                <span className="mx-1.5 text-slate-300">|</span>
                <span className="text-slate-600 truncate">{active.orderItems}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono-num font-bold text-slate-900">
                  {formatPEN(active.orderTotalPEN)}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold border ${STATUS_BADGE[active.orderStatus]}`}
                >
                  {active.orderStatus}
                </span>
              </div>
            </div>

            {/* Mensajes */}
            <div
              className="flex-1 overflow-y-auto p-4 flex flex-col gap-2.5"
              style={{
                backgroundColor: '#EFEAE2',
                backgroundImage:
                  'radial-gradient(rgba(15,23,42,0.06) 1px, transparent 1px)',
                backgroundSize: '18px 18px',
              }}
            >
              {active.messages.map((m) => {
                const isAgent = m.sender === 'agent';
                return (
                  <div
                    key={m.id}
                    className={`flex ${isAgent ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[82%] rounded-lg px-3 py-2 text-xs shadow-sm ${
                        isAgent
                          ? 'bg-[#D9FDD3] text-slate-900 rounded-tr-none'
                          : 'bg-white text-slate-900 rounded-tl-none'
                      }`}
                    >
                      <p className="leading-relaxed whitespace-pre-wrap">{m.text}</p>
                      <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-slate-500 font-mono-num">
                        <span>{m.time}</span>
                        {isAgent && <CheckCheck size={12} className="text-[#53BDEB]" />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Respuestas rápidas */}
            <div className="px-3 py-1.5 bg-slate-50 border-t border-slate-200 flex items-center gap-1.5 overflow-x-auto">
              <span className="text-[10px] font-bold uppercase text-slate-400 shrink-0 mr-1">
                Plantillas:
              </span>
              {QUICK_REPLIES.map((qr) => (
                <button
                  key={qr.label}
                  type="button"
                  onClick={() => setMsgInput(qr.text)}
                  className="px-2.5 py-1 rounded border border-slate-200 bg-white hover:border-slate-400 text-[11px] font-semibold text-slate-700 shrink-0 cursor-pointer"
                >
                  {qr.label}
                </button>
              ))}
            </div>

            {/* Input mensaje */}
            <form
              onSubmit={handleSend}
              className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2"
            >
              <input
                value={msgInput}
                onChange={(e) => setMsgInput(e.target.value)}
                placeholder="Escribe un mensaje para el cliente..."
                className="flex-1 px-3 py-2 rounded border border-slate-200 text-xs outline-none focus:border-[#25D366]"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded bg-[#075E54] hover:bg-[#054D44] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Send size={13} /> Enviar
              </button>
            </form>
          </div>
        ) : (
          <div className="lg:col-span-6 flex items-center justify-center text-xs text-slate-500">
            Selecciona una conversación
          </div>
        )}

        {/* Columna 3: Control de Pedido y Ficha Cliente */}
        {active && (
          <div className="lg:col-span-3 bg-slate-50 p-3.5 flex flex-col gap-3 overflow-y-auto">
            <div className="bg-white border border-slate-200 rounded-lg p-3 flex flex-col gap-2.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Estado del Pedido · {active.orderId}
              </span>
              <select
                value={active.orderStatus}
                onChange={(e) =>
                  onChangeOrderStatus(active.id, e.target.value as CrmOrderStatus, false)
                }
                className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs font-bold text-slate-800 bg-white outline-none focus:border-blue-600"
              >
                <option value="Esperando Pago">Esperando Pago</option>
                <option value="En Proceso">En Proceso</option>
                <option value="Confirmado">Confirmado</option>
                <option value="Despachado">Despachado</option>
              </select>

              {active.orderStatus !== 'Confirmado' && active.orderStatus !== 'Despachado' && (
                <button
                  type="button"
                  onClick={() => onChangeOrderStatus(active.id, 'Confirmado', true)}
                  className="w-full py-2 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 size={14} /> Confirmar y Notificar
                </button>
              )}

              <div className="pt-2 border-t border-slate-100 text-xs flex flex-col gap-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">Pago:</span>
                  <span className="font-semibold text-slate-800">{active.paymentStatus}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Monto:</span>
                  <span className="font-mono-num font-bold text-slate-900">
                    {formatPEN(active.orderTotalPEN)}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="bg-white border border-slate-200 rounded-lg p-2.5">
                <p className="text-[10px] font-bold uppercase text-slate-400">LTV Total</p>
                <p className="font-mono-num text-sm font-bold text-slate-900 mt-0.5">
                  {formatPEN(active.ltvPEN)}
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-2.5">
                <p className="text-[10px] font-bold uppercase text-slate-400">Pedidos</p>
                <p className="font-mono-num text-sm font-bold text-slate-900 mt-0.5">
                  {active.ordersCount}
                </p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-3 flex flex-col gap-2 flex-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Notas Operativas
              </span>
              <div className="flex flex-col gap-1.5 flex-1 overflow-y-auto">
                {active.notes.map((n, idx) => (
                  <p
                    key={idx}
                    className="text-[11px] text-slate-700 bg-slate-50 border border-slate-100 rounded p-2"
                  >
                    {n}
                  </p>
                ))}
              </div>
              <form onSubmit={handleSaveNote} className="flex gap-1.5 pt-2 border-t border-slate-100">
                <input
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Añadir nota..."
                  className="flex-1 min-w-0 px-2.5 py-1.5 rounded border border-slate-200 text-[11px] outline-none focus:border-blue-600"
                />
                <button
                  type="submit"
                  className="px-2.5 py-1.5 rounded bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold inline-flex items-center cursor-pointer"
                >
                  <Plus size={12} />
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
