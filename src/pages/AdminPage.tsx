import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Building2,
  CreditCard,
  Globe,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  B2BDeal,
  B2BStage,
  CouponStat,
  CrmConversation,
  CrmOrderStatus,
  DEMO_B2B_DEALS,
  DEMO_CATEGORIES,
  DEMO_COUPONS_STATS,
  DEMO_CRM_CONVERSATIONS,
  DEMO_INTL_SHIPMENTS,
  DEMO_INVENTORY,
  DEMO_ORDERS,
  DEMO_PAYMENTS,
  DEMO_RAW_SILOS,
  DocsChecklist,
  ErpOrder,
  IntlShipment,
  InventoryItem,
  OrderStatus,
  PaymentRecord,
  PaymentStatus,
} from '../data/adminErpData';
import { AdminOverview } from '../components/admin/AdminOverview';
import { AdminOrders } from '../components/admin/AdminOrders';
import { AdminInternational } from '../components/admin/AdminInternational';
import { AdminB2B } from '../components/admin/AdminB2B';
import { AdminCRM } from '../components/admin/AdminCRM';
import { AdminInventory } from '../components/admin/AdminInventory';
import { AdminPayments } from '../components/admin/AdminPayments';

type TabId = 'overview' | 'orders' | 'intl' | 'b2b' | 'crm' | 'payments' | 'inventory';

const B2B_ORDER: B2BStage[] = [
  'Prospecto',
  'Muestra Enviada',
  'Cotización',
  'Negociación',
  'Contrato Activo',
];

const NAV_GROUPS: {
  group: string;
  items: { id: TabId; label: string; icon: typeof LayoutDashboard }[];
}[] = [
  {
    group: 'OPERACIONES',
    items: [
      { id: 'overview', label: 'Panel General', icon: LayoutDashboard },
      { id: 'orders', label: 'Pedidos D2C', icon: ShoppingBag },
      { id: 'intl', label: 'Exportación & Aduanas', icon: Globe },
    ],
  },
  {
    group: 'COMERCIAL & CRM',
    items: [
      { id: 'crm', label: 'CRM WhatsApp', icon: MessageSquare },
      { id: 'b2b', label: 'Ventas B2B', icon: Building2 },
    ],
  },
  {
    group: 'FINANZAS & ALMACÉN',
    items: [
      { id: 'payments', label: 'Pagos & Tesorería', icon: CreditCard },
      { id: 'inventory', label: 'Inventario & Cupones', icon: Package },
    ],
  },
];

export default function AdminPage() {
  const [tab, setTab] = useState<TabId>('overview');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [orders, setOrders] = useState<ErpOrder[]>(DEMO_ORDERS);
  const [shipments, setShipments] = useState<IntlShipment[]>(DEMO_INTL_SHIPMENTS);
  const [deals, setDeals] = useState<B2BDeal[]>(DEMO_B2B_DEALS);
  const [conversations, setConversations] = useState<CrmConversation[]>(DEMO_CRM_CONVERSATIONS);
  const [payments, setPayments] = useState<PaymentRecord[]>(DEMO_PAYMENTS);
  const [inventory, setInventory] = useState<InventoryItem[]>(DEMO_INVENTORY);
  const [categories, setCategories] = useState<string[]>(DEMO_CATEGORIES);
  const [coupons, setCoupons] = useState<CouponStat[]>(DEMO_COUPONS_STATS);

  const unreadTotal = conversations.reduce((s, c) => s + c.unread, 0);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const handleOrderStatus = (id: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    notify(`Pedido ${id} -> ${status}`);
  };

  const handleAddShipment = (s: IntlShipment) => {
    setShipments((prev) => [s, ...prev]);
    notify(`Despacho ${s.id} registrado`);
  };

  const handleToggleChecklistDoc = (id: string, docKey: keyof DocsChecklist) => {
    setShipments((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const nextChecklist = { ...s.docsChecklist, [docKey]: !s.docsChecklist[docKey] };
        const allReady = Object.values(nextChecklist).every(Boolean);
        return {
          ...s,
          docsChecklist: nextChecklist,
          docsReady: allReady,
          stage: allReady && s.stage === 1 ? 2 : s.stage,
          status: allReady && s.stage === 1 ? 'En Aduana Callao' : s.status,
        };
      })
    );
    notify(`Documento VUCE actualizado (${id})`);
  };

  const handleAdvanceDeal = (id: string) => {
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        const idx = B2B_ORDER.indexOf(d.stage);
        const next = B2B_ORDER[Math.min(B2B_ORDER.length - 1, idx + 1)];
        return { ...d, stage: next, lastTouch: 'Hoy' };
      })
    );
    notify(`Deal ${id} avanzado en pipeline B2B`);
  };

  const handleAddDeal = (deal: B2BDeal) => {
    setDeals((prev) => [deal, ...prev]);
    notify(`Cotización creada: ${deal.company}`);
  };

  const handleSelectChat = (id: string) => {
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  };

  const handleSendMessage = (id: string, text: string) => {
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setConversations((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              unread: 0,
              lastTime: hhmm,
              messages: [
                ...c.messages,
                { id: `m-${Date.now()}`, sender: 'agent', text, time: hhmm },
              ],
            }
          : c
      )
    );
  };

  const handleCrmOrderStatus = (id: string, status: CrmOrderStatus, autoReply?: boolean) => {
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const extra = autoReply
          ? [
              {
                id: `m-${Date.now()}`,
                sender: 'agent' as const,
                text: `Pedido ${c.orderId} confirmado (${c.orderItems}). Iniciamos preparación de envío.`,
                time: hhmm,
              },
            ]
          : [];
        return { ...c, orderStatus: status, messages: [...c.messages, ...extra] };
      })
    );
    notify(`Estado actualizado a ${status}`);
  };

  const handleAddCrmNote = (id: string, note: string) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, notes: [note, ...c.notes] } : c))
    );
    notify('Nota operativa guardada');
  };

  const handlePaymentStatus = (id: string, status: PaymentStatus) => {
    setPayments((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
    notify(`Pago ${id} -> ${status}`);
  };

  const handleAddPayment = (p: PaymentRecord) => {
    setPayments((prev) => [p, ...prev]);
    notify(`Pago ${p.id} registrado`);
  };

  const handleAdjustStock = (id: string, delta: number) => {
    setInventory((prev) =>
      prev.map((i) => (i.id === id ? { ...i, stock: Math.max(0, i.stock + delta) } : i))
    );
    notify('Stock actualizado');
  };

  const handleAddProduct = (item: InventoryItem) => {
    setInventory((prev) => [item, ...prev]);
    notify(`Producto ${item.sku} registrado`);
  };

  const handleUpdateProduct = (item: InventoryItem) => {
    setInventory((prev) => prev.map((i) => (i.id === item.id ? item : i)));
    notify(`Producto ${item.sku} actualizado`);
  };

  const handleAddCategory = (cat: string) => {
    if (categories.some((c) => c.toLowerCase() === cat.toLowerCase())) return;
    setCategories((prev) => [...prev, cat]);
    notify(`Categoría "${cat}" creada`);
  };

  const handleToggleCoupon = (code: string) => {
    setCoupons((prev) =>
      prev.map((c) => (c.code === code ? { ...c, active: !c.active } : c))
    );
    notify(`Cupón ${code} actualizado`);
  };

  const handleAddCoupon = (c: CouponStat) => {
    setCoupons((prev) => [c, ...prev]);
    notify(`Cupón ${c.code} creado`);
  };

  const renderSidebar = (isCollapsed: boolean) => (
    <div className={`flex flex-col h-full justify-between ${isCollapsed ? 'p-2.5' : 'p-4'}`}>
      <div>
        <div className={`pb-4 mb-4 border-b border-slate-800 ${isCollapsed ? 'text-center' : ''}`}>
          {isCollapsed ? (
            <span className="text-xs font-extrabold tracking-wider text-white">KLP</span>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <span className="text-sm font-extrabold tracking-wider text-white">CHAMAYO ERP</span>
                <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-mono-num text-slate-300">
                  v2.4
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">Operaciones · E-Commerce · CRM</p>
            </>
          )}
        </div>

        <nav className="flex flex-col gap-4">
          {NAV_GROUPS.map((grp) => (
            <div key={grp.group}>
              {!isCollapsed && (
                <p className="px-2.5 text-[10px] font-bold tracking-wider text-slate-500 mb-1.5">
                  {grp.group}
                </p>
              )}
              <div className="flex flex-col gap-0.5">
                {grp.items.map((item) => {
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      title={item.label}
                      onClick={() => {
                        setTab(item.id);
                        setMobileNav(false);
                      }}
                      className={`relative flex items-center ${
                        isCollapsed ? 'justify-center px-2 py-2.5' : 'justify-between px-2.5 py-2'
                      } rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                        active
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <item.icon size={16} />
                        {!isCollapsed && <span>{item.label}</span>}
                      </span>
                      {item.id === 'crm' && unreadTotal > 0 && (
                        <span
                          className={`${
                            isCollapsed ? 'absolute -top-1 -right-1' : ''
                          } px-1.5 py-0.5 rounded-full bg-[#25D366] text-white text-[10px] font-mono-num font-bold`}
                        >
                          {unreadTotal}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      <Link
        to="/"
        title="Salir a Tienda"
        className={`flex items-center justify-center gap-2 py-2 rounded-md border border-slate-700 hover:bg-slate-800 text-slate-300 text-xs font-semibold transition-colors ${
          isCollapsed ? 'px-2' : 'px-3'
        }`}
      >
        <ArrowLeft size={14} />
        {!isCollapsed && <span>Salir a Tienda</span>}
      </Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex">
      {/* Sidebar escritorio colapsable */}
      <aside
        className={`hidden lg:block shrink-0 bg-slate-900 text-white sticky top-0 h-screen border-r border-slate-800 transition-all duration-200 ${
          collapsed ? 'w-16' : 'w-60'
        }`}
      >
        {renderSidebar(collapsed)}
      </aside>

      {/* Sidebar móvil */}
      {mobileNav && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-950/60" onClick={() => setMobileNav(false)} />
          <aside className="relative w-64 bg-slate-900 text-white h-full z-10">
            <button
              type="button"
              onClick={() => setMobileNav(false)}
              className="absolute top-3 right-3 text-slate-400 hover:text-white cursor-pointer"
            >
              <X size={18} />
            </button>
            {renderSidebar(false)}
          </aside>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-6 h-13 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNav(true)}
              className="lg:hidden p-1.5 rounded border border-slate-200 text-slate-700 cursor-pointer"
              aria-label="Abrir menú"
            >
              <Menu size={16} />
            </button>
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              className="hidden lg:inline-flex items-center gap-1.5 px-2 py-1.5 rounded border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
              title={collapsed ? 'Expandir panel lateral' : 'Contraer panel lateral'}
            >
              {collapsed ? <PanelLeftOpen size={15} /> : <PanelLeftClose size={15} />}
              <span>{collapsed ? 'Expandir menú' : 'Contraer'}</span>
            </button>
            <span className="text-xs font-semibold text-slate-500">
              Planta Lima HQ · RUC 20601234567
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Operativo
            </span>
            <span className="font-mono-num text-slate-500 hidden md:inline">
              TC: 3.75 PEN/USD
            </span>
          </div>
        </header>

        <main className="p-4 sm:p-6 max-w-[1550px] w-full mx-auto">
          {tab === 'overview' && (
            <AdminOverview
              orders={orders}
              shipments={shipments}
              deals={deals}
              inventory={inventory}
              onNavigate={(t) => setTab(t)}
              onNotify={notify}
            />
          )}
          {tab === 'orders' && <AdminOrders orders={orders} onChangeStatus={handleOrderStatus} />}
          {tab === 'intl' && (
            <AdminInternational
              shipments={shipments}
              onAddShipment={handleAddShipment}
              onToggleChecklistDoc={handleToggleChecklistDoc}
            />
          )}
          {tab === 'b2b' && (
            <AdminB2B
              deals={deals}
              onAdvanceStage={handleAdvanceDeal}
              onAddDeal={handleAddDeal}
            />
          )}
          {tab === 'crm' && (
            <AdminCRM
              conversations={conversations}
              onSelectChat={handleSelectChat}
              onSendMessage={handleSendMessage}
              onChangeOrderStatus={handleCrmOrderStatus}
              onAddNote={handleAddCrmNote}
            />
          )}
          {tab === 'payments' && (
            <AdminPayments
              payments={payments}
              onChangeStatus={handlePaymentStatus}
              onAddPayment={handleAddPayment}
              onNotify={notify}
            />
          )}
          {tab === 'inventory' && (
            <AdminInventory
              inventory={inventory}
              categories={categories}
              silos={DEMO_RAW_SILOS}
              coupons={coupons}
              onAdjustStock={handleAdjustStock}
              onAddProduct={handleAddProduct}
              onUpdateProduct={handleUpdateProduct}
              onAddCategory={handleAddCategory}
              onToggleCoupon={handleToggleCoupon}
              onAddCoupon={handleAddCoupon}
            />
          )}
        </main>
      </div>

      {toast && (
        <div className="fixed bottom-4 right-4 z-50 px-4 py-2 rounded-md bg-slate-900 text-white text-xs font-semibold shadow-lg border border-slate-700">
          {toast}
        </div>
      )}
    </div>
  );
}
