export type OrderStatus =
  | 'Nuevo'
  | 'En Tueste'
  | 'Empacado'
  | 'En Camino'
  | 'Entregado'
  | 'Cancelado';

export interface ErpOrder {
  id: string;
  customer: string;
  phone: string;
  city: string;
  itemsSummary: string;
  channel: 'Web D2C' | 'WhatsApp' | 'Club CHAMAYO';
  payment: 'Yape' | 'Plin' | 'Tarjeta' | 'Transferencia';
  totalPEN: number;
  status: OrderStatus;
  date: string;
}

export type IntlStatus =
  | 'Documentación SENASA'
  | 'En Aduana Callao'
  | 'En Vuelo'
  | 'Entregado';

export interface DocsChecklist {
  invoice: boolean;
  packingList: boolean;
  senasa: boolean;
  originCert: boolean;
  awbBl: boolean;
  dam: boolean;
}

export interface IntlShipment {
  id: string;
  damNumber: string;
  hsCode: string;
  sunatChannel: 'Verde' | 'Naranja' | 'Rojo';
  portOrigin: 'Aérea Callao (LIM)' | 'Marítima Callao (PECLL)';
  customsBroker: string;
  client: string;
  country: string;
  city: string;
  carrier: 'DHL Express' | 'FedEx Priority' | 'UPS Worldwide' | 'Carga Aérea';
  incoterm: 'DDP' | 'FOB Callao' | 'CIF' | 'DAP';
  weightKg: number;
  grossWeightKg: number;
  packagesCount: number;
  freightUSD: number;
  insuranceUSD: number;
  valuePEN: number;
  valueUSD: number;
  tracking: string;
  stage: 1 | 2 | 3 | 4;
  status: IntlStatus;
  eta: string;
  docsReady: boolean;
  docsChecklist: DocsChecklist;
}

export type B2BStage =
  | 'Prospecto'
  | 'Muestra Enviada'
  | 'Cotización'
  | 'Negociación'
  | 'Contrato Activo';

export interface B2BDeal {
  id: string;
  company: string;
  ruc: string;
  legalRep: string;
  contractNumber: string;
  validUntil: string;
  paymentTerms: string;
  ratePerKgPEN: number;
  deliverySchedule: string;
  slaNotes: string;
  sector: 'Hotel 5 Estrellas' | 'Cafetería Especialidad' | 'Restaurante' | 'Oficina' | 'Distribuidor Intl';
  contact: string;
  phone: string;
  city: string;
  monthlyKg: number;
  monthlyPEN: number;
  stage: B2BStage;
  products: string;
  lastTouch: string;
}

export type CrmSegment = 'VIP Club' | 'Recurrente' | 'Mayorista B2B' | 'En Riesgo';

export interface CrmCustomer {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  segment: CrmSegment;
  ltvPEN: number;
  ordersCount: number;
  favoriteProduct: string;
  lastOrderDate: string;
  notes: string[];
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  presentation: string;
  origin: string;
  stock: number;
  minStock: number;
  unitCost: number;
  price: number;
  compareAtPrice: number;
  roastBatch: string;
  image: string;
  badge?: string;
  scaLabel: string;
  tastingNotes: string;
  description: string;
  details: string;
  flavor: {
    acidity: number;
    body: number;
    sweetness: number;
    aroma: number;
  };
}

export const DEMO_CATEGORIES: string[] = ['Café', 'Cacao', 'Pack', 'Drip'];

export interface RawSilo {
  id: string;
  name: string;
  origin: string;
  kgAvailable: number;
  capacityKg: number;
  lotCode: string;
}

export interface CouponStat {
  code: string;
  discountLabel: string;
  uses: number;
  revenuePEN: number;
  active: boolean;
}

export interface RevenueMonth {
  month: string;
  d2c: number;
  b2b: number;
  exportacion: number;
  target: number;
}

export const DEMO_ORDERS: ErpOrder[] = [
  {
    id: 'KLP-9482',
    customer: 'Camila Mendoza',
    phone: '51987654321',
    city: 'Miraflores, Lima',
    itemsSummary: '1x Mega Pack 3x + 1x Pasta Cacao 100%',
    channel: 'Web D2C',
    payment: 'Yape',
    totalPEN: 138.0,
    status: 'Nuevo',
    date: 'Hoy · 09:42',
  },
  {
    id: 'KLP-9481',
    customer: 'Rodrigo Paredes',
    phone: '51945112233',
    city: 'Cayma, Arequipa',
    itemsSummary: '2x CHAMAYO Fuego Espresso (500g)',
    channel: 'Web D2C',
    payment: 'Tarjeta',
    totalPEN: 144.3,
    status: 'En Tueste',
    date: 'Hoy · 08:15',
  },
  {
    id: 'KLP-9480',
    customer: 'Valeria Quispe',
    phone: '51991234567',
    city: 'San Isidro, Lima',
    itemsSummary: '2x CHAMAYO Drip Box + 1x Bitter 75% Piura',
    channel: 'Club CHAMAYO',
    payment: 'Plin',
    totalPEN: 86.0,
    status: 'Empacado',
    date: 'Ayer · 18:30',
  },
  {
    id: 'KLP-9479',
    customer: 'Mateo Villalobos',
    phone: '51977334455',
    city: 'Barranco, Lima',
    itemsSummary: '1x Pack Barista Doble (2x500g)',
    channel: 'WhatsApp',
    payment: 'Yape',
    totalPEN: 129.0,
    status: 'En Camino',
    date: 'Ayer · 15:10',
  },
  {
    id: 'KLP-9478',
    customer: 'Lucía Fernández',
    phone: '51966889900',
    city: 'Surco, Lima',
    itemsSummary: '1x Valle Sagrado Cusco + 1x Barra Nibs Maras',
    channel: 'Web D2C',
    payment: 'Tarjeta',
    totalPEN: 70.0,
    status: 'Entregado',
    date: '29 Nov · 16:45',
  },
  {
    id: 'KLP-9477',
    customer: 'Diego Chávez',
    phone: '51955223344',
    city: 'Wanchaq, Cusco',
    itemsSummary: '1x Pack Ritual Café + Cacao 100%',
    channel: 'Web D2C',
    payment: 'Plin',
    totalPEN: 64.0,
    status: 'Entregado',
    date: '29 Nov · 11:20',
  },
  {
    id: 'KLP-9476',
    customer: 'Andrea Salgado',
    phone: '51933445566',
    city: 'Magdalena, Lima',
    itemsSummary: '3x Pasta de Cacao 100% Natural',
    channel: 'WhatsApp',
    payment: 'Transferencia',
    totalPEN: 87.0,
    status: 'En Camino',
    date: '28 Nov · 17:05',
  },
  {
    id: 'KLP-9475',
    customer: 'Sebastián Ríos',
    phone: '51922334455',
    city: 'Trujillo, La Libertad',
    itemsSummary: '1x Mega Pack Degustación 3x',
    channel: 'Web D2C',
    payment: 'Tarjeta',
    totalPEN: 109.0,
    status: 'Entregado',
    date: '28 Nov · 10:12',
  },
  {
    id: 'KLP-9474',
    customer: 'Fiorella Huamán',
    phone: '51911223344',
    city: 'San Borja, Lima',
    itemsSummary: '1x CHAMAYO Selva Alta (1kg)',
    channel: 'Club CHAMAYO',
    payment: 'Tarjeta',
    totalPEN: 144.9,
    status: 'Entregado',
    date: '27 Nov · 14:40',
  },
  {
    id: 'KLP-9473',
    customer: 'Jorge Castillo',
    phone: '51999001122',
    city: 'Pueblo Libre, Lima',
    itemsSummary: '1x CHAMAYO Fuego Espresso (250g)',
    channel: 'Web D2C',
    payment: 'Yape',
    totalPEN: 39.0,
    status: 'Cancelado',
    date: '26 Nov · 19:00',
  },
];

export const DEMO_INTL_SHIPMENTS: IntlShipment[] = [
  {
    id: 'EXP-2026-041',
    damNumber: '235-2026-40-048291',
    hsCode: '0901.21.20.00',
    sunatChannel: 'Verde',
    portOrigin: 'Aérea Callao (LIM)',
    customsBroker: 'DHL Global Forwarding Perú',
    client: 'Roast & Co. Specialty LLC',
    country: 'Estados Unidos',
    city: 'Miami, FL',
    carrier: 'DHL Express',
    incoterm: 'DDP',
    weightKg: 45,
    grossWeightKg: 49.2,
    packagesCount: 3,
    freightUSD: 410,
    insuranceUSD: 45,
    valuePEN: 6750,
    valueUSD: 1800,
    tracking: 'DHL-8841209341',
    stage: 3,
    status: 'En Vuelo',
    eta: '03 Dic · 14:00',
    docsReady: true,
    docsChecklist: { invoice: true, packingList: true, senasa: true, originCert: true, awbBl: true, dam: true },
  },
  {
    id: 'EXP-2026-040',
    damNumber: '235-2026-40-047910',
    hsCode: '0901.21.20.00',
    sunatChannel: 'Naranja',
    portOrigin: 'Aérea Callao (LIM)',
    customsBroker: 'Scharff Logística Aduanera',
    client: 'Tostadores del Retiro S.L.',
    country: 'España',
    city: 'Madrid',
    carrier: 'FedEx Priority',
    incoterm: 'DDP',
    weightKg: 32,
    grossWeightKg: 35.4,
    packagesCount: 2,
    freightUSD: 360,
    insuranceUSD: 38,
    valuePEN: 4950,
    valueUSD: 1320,
    tracking: 'FDX-7719204410',
    stage: 2,
    status: 'En Aduana Callao',
    eta: '05 Dic · 10:30',
    docsReady: true,
    docsChecklist: { invoice: true, packingList: true, senasa: true, originCert: true, awbBl: false, dam: true },
  },
  {
    id: 'EXP-2026-039',
    damNumber: '118-2026-40-019482',
    hsCode: '0901.21.20.00',
    sunatChannel: 'Verde',
    portOrigin: 'Aérea Callao (LIM)',
    customsBroker: 'Ransa Comex S.A.',
    client: 'Kissa Shibuya Roastery K.K.',
    country: 'Japón',
    city: 'Tokio',
    carrier: 'Carga Aérea',
    incoterm: 'FOB Callao',
    weightKg: 80,
    grossWeightKg: 86.5,
    packagesCount: 4,
    freightUSD: 780,
    insuranceUSD: 95,
    valuePEN: 14250,
    valueUSD: 3800,
    tracking: 'AWB-205-9941820',
    stage: 4,
    status: 'Entregado',
    eta: 'Entregado 28 Nov',
    docsReady: true,
    docsChecklist: { invoice: true, packingList: true, senasa: true, originCert: true, awbBl: true, dam: true },
  },
  {
    id: 'EXP-2026-038',
    damNumber: '235-2026-40-048304',
    hsCode: '1803.10.00.00',
    sunatChannel: 'Rojo',
    portOrigin: 'Aérea Callao (LIM)',
    customsBroker: 'Scharff Logística Aduanera',
    client: 'Kreuzberg Kaffeebar GmbH',
    country: 'Alemania',
    city: 'Berlín',
    carrier: 'UPS Worldwide',
    incoterm: 'CIF',
    weightKg: 28,
    grossWeightKg: 31.0,
    packagesCount: 2,
    freightUSD: 340,
    insuranceUSD: 32,
    valuePEN: 4350,
    valueUSD: 1160,
    tracking: '1Z999AA1012345',
    stage: 1,
    status: 'Documentación SENASA',
    eta: '08 Dic · Pendiente',
    docsReady: false,
    docsChecklist: { invoice: true, packingList: true, senasa: false, originCert: false, awbBl: false, dam: true },
  },
  {
    id: 'EXP-2026-037',
    damNumber: '118-2026-40-019120',
    hsCode: '0901.21.20.00',
    sunatChannel: 'Verde',
    portOrigin: 'Marítima Callao (PECLL)',
    customsBroker: 'Ransa Comex S.A.',
    client: 'Andes Espresso Bar SpA',
    country: 'Chile',
    city: 'Santiago',
    carrier: 'DHL Express',
    incoterm: 'DDP',
    weightKg: 36,
    grossWeightKg: 39.0,
    packagesCount: 2,
    freightUSD: 250,
    insuranceUSD: 28,
    valuePEN: 4680,
    valueUSD: 1248,
    tracking: 'DHL-5520194821',
    stage: 4,
    status: 'Entregado',
    eta: 'Entregado 25 Nov',
    docsReady: true,
    docsChecklist: { invoice: true, packingList: true, senasa: true, originCert: true, awbBl: true, dam: true },
  },
  {
    id: 'EXP-2026-036',
    damNumber: '235-2026-40-047551',
    hsCode: '0901.21.20.00',
    sunatChannel: 'Verde',
    portOrigin: 'Aérea Callao (LIM)',
    customsBroker: 'DHL Global Forwarding Perú',
    client: 'Shoreditch Beans Ltd.',
    country: 'Reino Unido',
    city: 'Londres',
    carrier: 'FedEx Priority',
    incoterm: 'DDP',
    weightKg: 22,
    grossWeightKg: 24.5,
    packagesCount: 2,
    freightUSD: 295,
    insuranceUSD: 26,
    valuePEN: 3600,
    valueUSD: 960,
    tracking: 'FDX-6601928374',
    stage: 3,
    status: 'En Vuelo',
    eta: '04 Dic · 09:00',
    docsReady: true,
    docsChecklist: { invoice: true, packingList: true, senasa: true, originCert: true, awbBl: true, dam: true },
  },
];

export const DEMO_B2B_DEALS: B2BDeal[] = [
  {
    id: 'B2B-101',
    company: 'Peru Belmond Hotels S.A.',
    ruc: '20503179611',
    legalRep: 'Carlos Arana Mendoza',
    contractNumber: 'CTR-2026-014',
    validUntil: '31 Dic 2026',
    paymentTerms: 'Crédito 30 días (Factura)',
    ratePerKgPEN: 82.0,
    deliverySchedule: 'Quincenal (1 y 15 · 07:30 am)',
    slaNotes: 'Tueste máximo 7 días antes de entrega. Cata trimestral incluida para 12 baristas.',
    sector: 'Hotel 5 Estrellas',
    contact: 'Carlos Arana',
    phone: '51988112233',
    city: 'Miraflores, Lima',
    monthlyKg: 85,
    monthlyPEN: 6970,
    stage: 'Contrato Activo',
    products: 'Fuego Espresso + Valle Sagrado (Sacos 5kg)',
    lastTouch: 'Hace 2 días',
  },
  {
    id: 'B2B-102',
    company: 'Laboratorio Cafetero Neira S.A.C.',
    ruc: '20604891234',
    legalRep: 'Sofía Huerta Salcedo',
    contractNumber: 'PROP-2026-089',
    validUntil: 'Propuesta 15 días',
    paymentTerms: '50% adelanto / 50% contraentrega',
    ratePerKgPEN: 85.0,
    deliverySchedule: 'Semanal (Lunes)',
    slaNotes: 'Incluye 30 barras de Pasta de Cacao 100% para línea de chocolate caliente.',
    sector: 'Cafetería Especialidad',
    contact: 'Sofía Huerta',
    phone: '51977445566',
    city: 'Barranco, Lima',
    monthlyKg: 45,
    monthlyPEN: 3825,
    stage: 'Negociación',
    products: 'Selva Alta + Pasta Cacao 100%',
    lastTouch: 'Hoy · 10:15',
  },
  {
    id: 'B2B-103',
    company: 'Acurio Restaurantes S.A.C.',
    ruc: '20512904418',
    legalRep: 'Martín Delgado Ríos',
    contractNumber: 'CTR-2026-009',
    validUntil: '30 Jun 2027',
    paymentTerms: 'Crédito 15 días (Factura)',
    ratePerKgPEN: 85.0,
    deliverySchedule: 'Semanal (Martes 08:00 am)',
    slaNotes: 'Lotes exclusivos >88 pts SCA con certificado de origen Cusco y Piura.',
    sector: 'Restaurante',
    contact: 'Martín Delgado',
    phone: '51966554433',
    city: 'San Isidro, Lima',
    monthlyKg: 60,
    monthlyPEN: 5100,
    stage: 'Contrato Activo',
    products: 'Valle Sagrado 89.5 SCA + Bitter 75%',
    lastTouch: 'Hace 5 días',
  },
  {
    id: 'B2B-104',
    company: 'WeWork Perú S.R.L.',
    ruc: '20603511902',
    legalRep: 'Daniela Torres Vela',
    contractNumber: 'COT-2026-112',
    validUntil: '15 Dic 2026',
    paymentTerms: 'Crédito 30 días (OC)',
    ratePerKgPEN: 77.0,
    deliverySchedule: 'Mensual (2 sedes San Isidro)',
    slaNotes: 'Suministro para 4 máquinas superautomáticas + cajas Drip Box corporativas.',
    sector: 'Oficina',
    contact: 'Daniela Torres',
    phone: '51955667788',
    city: 'San Isidro, Lima',
    monthlyKg: 70,
    monthlyPEN: 5390,
    stage: 'Cotización',
    products: 'Fuego Espresso + Drip Box Corporativo',
    lastTouch: 'Ayer · 16:20',
  },
  {
    id: 'B2B-105',
    company: 'Kissa Shibuya Roastery K.K.',
    ruc: 'JP-9011001084',
    legalRep: 'Kenji Takahashi',
    contractNumber: 'EXP-CTR-2026-03',
    validUntil: '31 Mar 2027',
    paymentTerms: 'Transferencia SWIFT 15 días',
    ratePerKgPEN: 95.0,
    deliverySchedule: 'Mensual (Aérea FOB Callao)',
    slaNotes: 'Requiere certificado fitosanitario SENASA, certificado de origen y puntaje SCA >= 88.5.',
    sector: 'Distribuidor Intl',
    contact: 'Kenji Takahashi',
    phone: '819012345678',
    city: 'Tokio, Japón',
    monthlyKg: 120,
    monthlyPEN: 11400,
    stage: 'Contrato Activo',
    products: 'Micro-lote Cusco + Pasta Cacao 100%',
    lastTouch: 'Hace 3 días',
  },
  {
    id: 'B2B-106',
    company: 'Libertador Hoteles Cusco S.A.',
    ruc: '20100148391',
    legalRep: 'Álvaro Medina Quispe',
    contractNumber: 'MUE-2026-044',
    validUntil: '30 Dic 2026',
    paymentTerms: 'Crédito 30 días',
    ratePerKgPEN: 82.0,
    deliverySchedule: 'Quincenal (Cargo Aéreo Cusco)',
    slaNotes: 'Muestras de 2kg enviadas para prueba en desayuno buffet.',
    sector: 'Hotel 5 Estrellas',
    contact: 'Álvaro Medina',
    phone: '51984223311',
    city: 'Cusco',
    monthlyKg: 50,
    monthlyPEN: 4100,
    stage: 'Muestra Enviada',
    products: 'Selva Alta + Valle Sagrado',
    lastTouch: 'Ayer · 09:50',
  },
  {
    id: 'B2B-107',
    company: 'Ciclos Café Tostaduría E.I.R.L.',
    ruc: '20608823109',
    legalRep: 'Paola Benavides Cruz',
    contractNumber: 'PROS-2026-019',
    validUntil: 'Por definir',
    paymentTerms: 'Contado / Yape Empresa',
    ratePerKgPEN: 85.0,
    deliverySchedule: 'Quincenal (Shalom Arequipa)',
    slaNotes: 'Primer contacto comercial interesado en barra de nibs y espresso.',
    sector: 'Cafetería Especialidad',
    contact: 'Paola Benavides',
    phone: '51958990011',
    city: 'Yanahuara, Arequipa',
    monthlyKg: 30,
    monthlyPEN: 2550,
    stage: 'Prospecto',
    products: 'Fuego Espresso + Barra Nibs Maras',
    lastTouch: 'Hace 4 días',
  },
];

export const DEMO_INVENTORY: InventoryItem[] = [
  {
    id: 'kallpa-fuego',
    sku: 'KLP-CAF-001',
    name: 'CHAMAYO Fuego Espresso',
    category: 'Café',
    presentation: '250g · Grano / Molido',
    origin: 'Villa Rica, Pasco (1,650 m)',
    stock: 9,
    minStock: 15,
    unitCost: 18.5,
    price: 39.0,
    compareAtPrice: 52.0,
    roastBatch: 'LOTE-2411-A',
    image: '/images/kallpa/prod-fuego-espresso.webp',
    badge: '-25% FLASH',
    scaLabel: '86.5 SCA',
    tastingNotes: 'Chocolate 70% · Toffee · Avellana Tostada',
    description: 'Espresso intenso con crema densa, notas a chocolate bitter 70% y avellana tostada.',
    details: 'Proceso Honey Dorado · Tueste Medio-Alto · 86.5 pts SCA · Válvula desgasificadora.',
    flavor: { acidity: 2, body: 5, sweetness: 4, aroma: 5 },
  },
  {
    id: 'kallpa-selva',
    sku: 'KLP-CAF-002',
    name: 'CHAMAYO Selva Alta',
    category: 'Café',
    presentation: '250g · Grano / Molido',
    origin: 'Chanchamayo, Junín (1,780 m)',
    stock: 42,
    minStock: 15,
    unitCost: 19.0,
    price: 42.0,
    compareAtPrice: 54.0,
    roastBatch: 'LOTE-2411-B',
    image: '/images/kallpa/prod-selva-alta.webp',
    badge: 'MÁS VENDIDO',
    scaLabel: '87.2 SCA',
    tastingNotes: 'Mandarina · Panela · Cacao Puro',
    description: 'Cosechado a mano en Chanchamayo por familias productoras socias. Equilibrio perfecto entre acidez cítrica y cuerpo de cacao.',
    details: 'Proceso Lavado de Altura · Tueste Medio · 87.2 pts SCA · Ideal V60 y cafetera.',
    flavor: { acidity: 3, body: 4, sweetness: 5, aroma: 4 },
  },
  {
    id: 'kallpa-cusco',
    sku: 'KLP-CAF-003',
    name: 'CHAMAYO Valle Sagrado',
    category: 'Café',
    presentation: '250g · Micro-Lote',
    origin: 'Quillabamba, Cusco (1,980 m)',
    stock: 5,
    minStock: 12,
    unitCost: 23.0,
    price: 49.0,
    compareAtPrice: 64.0,
    roastBatch: 'LOTE-2411-C',
    image: '/images/kallpa/prod-valle-sagrado.webp',
    badge: 'EDICIÓN LIMITADA',
    scaLabel: '89.5 SCA',
    tastingNotes: 'Durazno · Flor de Jazmín · Miel Floral',
    description: 'Micro-lote floral de competencia con notas a jazmín, durazno maduro y miel.',
    details: 'Fermentación Anaeróbica 48h · Tueste Claro-Medio · 89.5 pts SCA.',
    flavor: { acidity: 5, body: 3, sweetness: 5, aroma: 5 },
  },
  {
    id: 'kallpa-mega-pack',
    sku: 'KLP-PCK-001',
    name: 'Mega Pack Degustación 3x',
    category: 'Pack',
    presentation: '3 × 250g (750g total)',
    origin: 'Pasco · Junín · Cusco',
    stock: 18,
    minStock: 10,
    unitCost: 56.0,
    price: 109.0,
    compareAtPrice: 154.0,
    roastBatch: 'ARMADO-SEM',
    image: '/images/kallpa/prod-mega-pack.webp',
    badge: 'AHORRA S/ 45',
    scaLabel: '88.0 SCA',
    tastingNotes: 'Chocolate 70% · Mandarina · Durazno & Miel',
    description: 'Colección completa con los 3 orígenes insignia de CHAMAYO.',
    details: 'Incluye Fuego Espresso, Selva Alta y Valle Sagrado en caja kraft de regalo.',
    flavor: { acidity: 4, body: 4, sweetness: 5, aroma: 5 },
  },
  {
    id: 'kallpa-drip-box',
    sku: 'KLP-DRP-001',
    name: 'CHAMAYO Drip Box',
    category: 'Drip',
    presentation: 'Caja × 10 Sobres (12g c/u)',
    origin: 'Chanchamayo & Cusco',
    stock: 64,
    minStock: 20,
    unitCost: 15.0,
    price: 34.0,
    compareAtPrice: 44.0,
    roastBatch: 'NITRO-1120',
    image: '/images/kallpa/prod-drip-box.webp',
    badge: 'NUEVO',
    scaLabel: '87.0 SCA',
    tastingNotes: 'Caramelo · Naranja Dulce · Cacao',
    description: 'Café filtrado de especialidad listo en 90 segundos sin necesidad de cafetera.',
    details: 'Sellado con nitrógeno en filtro japonés individual · Tueste medio · 87 pts SCA.',
    flavor: { acidity: 3, body: 4, sweetness: 4, aroma: 5 },
  },
  {
    id: 'kallpa-pack-barista',
    sku: 'KLP-PCK-002',
    name: 'Pack Barista Doble',
    category: 'Pack',
    presentation: '2 × 500g (1kg total)',
    origin: 'Villa Rica & Chanchamayo',
    stock: 14,
    minStock: 10,
    unitCost: 68.0,
    price: 129.0,
    compareAtPrice: 179.0,
    roastBatch: 'LOTE-2411-AB',
    image: '/images/kallpa/prod-pack-barista.webp',
    badge: '-28% PACK PRO',
    scaLabel: '86.8 SCA',
    tastingNotes: 'Chocolate · Panela · Nuez',
    description: 'Un kilo completo para hogares cafeteros, oficinas o cafeterías boutique.',
    details: 'Combina 500g Fuego Espresso + 500g Selva Alta con bolsa hermética.',
    flavor: { acidity: 3, body: 5, sweetness: 4, aroma: 4 },
  },
  {
    id: 'kallpa-pasta-cacao-100',
    sku: 'KLP-CAC-100',
    name: 'Pasta de Cacao 100% Natural',
    category: 'Cacao',
    presentation: 'Barra 200g',
    origin: 'La Convención, Cusco (1,200 m)',
    stock: 8,
    minStock: 15,
    unitCost: 12.5,
    price: 29.0,
    compareAtPrice: 38.0,
    roastBatch: 'CAC-CUS-09',
    image: '/images/kallpa/prod-pasta-cacao-100.webp',
    badge: '100% NATURAL',
    scaLabel: '100% CACAO',
    tastingNotes: 'Cacao Puro · Frutos Secos · Manteca Natural',
    description: 'Licor de cacao puro 100% natural molido en piedra, sin azúcar ni aditivos.',
    details: 'Cacao criollo de Quillabamba · Conserva 52% manteca natural · Partida HS 1803.10.',
    flavor: { acidity: 2, body: 5, sweetness: 2, aroma: 5 },
  },
  {
    id: 'kallpa-choco-75',
    sku: 'KLP-CAC-075',
    name: 'Chocolate Bitter 75% Piura',
    category: 'Cacao',
    presentation: 'Barra 85g',
    origin: 'Alto Piura, Piura (650 m)',
    stock: 52,
    minStock: 20,
    unitCost: 7.5,
    price: 18.0,
    compareAtPrice: 24.0,
    roastBatch: 'CAC-PIU-14',
    image: '/images/kallpa/prod-choco-bitter-75.webp',
    badge: 'ORIGEN PIURA',
    scaLabel: '75% CACAO',
    tastingNotes: 'Cacao Blanco · Frutos Rojos · Miel de Caña',
    description: 'Cacao blanco fino de aroma endulzado suavemente con panela orgánica.',
    details: 'Proceso Bean-to-Bar · Notas a frutos rojos y miel · Empaque aluminio + kraft.',
    flavor: { acidity: 3, body: 4, sweetness: 4, aroma: 5 },
  },
  {
    id: 'kallpa-choco-nibs',
    sku: 'KLP-CAC-070',
    name: 'Barra 70% Nibs & Sal de Maras',
    category: 'Cacao',
    presentation: 'Barra 85g',
    origin: 'San Martín & Cusco',
    stock: 6,
    minStock: 15,
    unitCost: 8.8,
    price: 21.0,
    compareAtPrice: 27.0,
    roastBatch: 'CAC-MAR-04',
    image: '/images/kallpa/prod-choco-nibs-maras.webp',
    badge: 'EDICIÓN BARISTA',
    scaLabel: '70% CACAO',
    tastingNotes: 'Nibs de Café · Sal de Maras · Caramelo',
    description: 'Chocolate amazónico 70% con nibs tostados de Fuego Espresso y sal rosada de Maras.',
    details: 'Textura crocante · Maridaje recomendado con espresso doble o V60.',
    flavor: { acidity: 3, body: 5, sweetness: 4, aroma: 5 },
  },
  {
    id: 'kallpa-pack-cafe-cacao',
    sku: 'KLP-PCK-003',
    name: 'Pack Ritual Café + Cacao 100%',
    category: 'Pack',
    presentation: 'Café 250g + Cacao 200g',
    origin: 'Junín & Cusco',
    stock: 21,
    minStock: 10,
    unitCost: 31.5,
    price: 64.0,
    compareAtPrice: 89.0,
    roastBatch: 'ARMADO-RIT',
    image: '/images/kallpa/prod-pack-cafe-cacao.webp',
    badge: 'AHORRA S/ 25',
    scaLabel: 'PACK DUO',
    tastingNotes: 'Mandarina · Cacao Puro 100% · Panela',
    description: 'Combo desayuno peruano: Selva Alta 250g + Pasta de Cacao 100% en barra 200g.',
    details: 'Empaque de regalo listo para envío express en Lima y provincias.',
    flavor: { acidity: 3, body: 5, sweetness: 4, aroma: 5 },
  },
];

export const DEMO_RAW_SILOS: RawSilo[] = [
  { id: 'silo-1', name: 'Café Verde Villa Rica (Honey)', origin: 'Pasco, 1,650m', kgAvailable: 420, capacityKg: 600, lotCode: 'VR-2026-11' },
  { id: 'silo-2', name: 'Café Verde Chanchamayo', origin: 'Junín, 1,780m', kgAvailable: 510, capacityKg: 600, lotCode: 'CH-2026-11' },
  { id: 'silo-3', name: 'Micro-Lote Quillabamba', origin: 'Cusco, 1,980m', kgAvailable: 95, capacityKg: 250, lotCode: 'QB-2026-08' },
  { id: 'silo-4', name: 'Grano Cacao Criollo 100%', origin: 'La Convención, Cusco', kgAvailable: 280, capacityKg: 400, lotCode: 'CC-2026-10' },
];

export const DEMO_REVENUE_MONTHS: RevenueMonth[] = [
  { month: 'Jun', d2c: 14200, b2b: 18500, exportacion: 12400, target: 42000 },
  { month: 'Jul', d2c: 16800, b2b: 20100, exportacion: 16900, target: 50000 },
  { month: 'Ago', d2c: 18400, b2b: 22400, exportacion: 19200, target: 56000 },
  { month: 'Sep', d2c: 21100, b2b: 24800, exportacion: 23500, target: 65000 },
  { month: 'Oct', d2c: 24900, b2b: 27600, exportacion: 28900, target: 76000 },
  { month: 'Nov', d2c: 31450, b2b: 33935, exportacion: 44430, target: 98000 },
];

export const DEMO_COUPONS_STATS: CouponStat[] = [
  { code: 'CHAMAYO20', discountLabel: '20% OFF + Envío Gratis', uses: 184, revenuePEN: 19840, active: true },
  { code: 'PACK15', discountLabel: '15% OFF (+S/ 85)', uses: 96, revenuePEN: 11220, active: true },
  { code: 'BARISTA10', discountLabel: '10% OFF Todo Catálogo', uses: 67, revenuePEN: 5490, active: true },
  { code: 'B2BPRO15', discountLabel: '15% OFF Primer Saco 5kg', uses: 14, revenuePEN: 18900, active: false },
];

export type CrmOrderStatus = 'Confirmado' | 'En Proceso' | 'Esperando Pago' | 'Despachado';

export interface CrmMessage {
  id: string;
  sender: 'client' | 'agent';
  text: string;
  time: string;
}

export interface CrmConversation {
  id: string;
  customerName: string;
  company?: string;
  phone: string;
  city: string;
  unread: number;
  orderId: string;
  orderStatus: CrmOrderStatus;
  orderTotalPEN: number;
  orderItems: string;
  paymentStatus: 'Pagado (Yape)' | 'Pagado (Plin)' | 'Pendiente' | 'Facturado B2B';
  ltvPEN: number;
  ordersCount: number;
  lastTime: string;
  messages: CrmMessage[];
  notes: string[];
}

export const DEMO_CRM_CONVERSATIONS: CrmConversation[] = [
  {
    id: 'WA-01',
    customerName: 'Camila Mendoza',
    phone: '51987654321',
    city: 'Miraflores, Lima',
    unread: 2,
    orderId: 'KLP-9482',
    orderStatus: 'En Proceso',
    orderTotalPEN: 138.0,
    orderItems: '1x Mega Pack 3x + 1x Pasta Cacao 100% (200g)',
    paymentStatus: 'Pagado (Yape)',
    ltvPEN: 1480,
    ordersCount: 12,
    lastTime: '09:44',
    notes: [
      'Prefiere molienda V60 cuando pide bolsas individuales.',
      'Suscriptora activa desde mayo; compra pasta de cacao 100% cada mes.',
    ],
    messages: [
      { id: 'm1', sender: 'client', text: 'Hola equipo CHAMAYO, acabo de yaperar S/ 138.00 por el Mega Pack y la Pasta de Cacao 100%.', time: '09:41' },
      { id: 'm2', sender: 'agent', text: 'Buenos días Camila, pago recibido y validado. Tu pedido #KLP-9482 entró a programación de despacho.', time: '09:42' },
      { id: 'm3', sender: 'client', text: 'Perfecto. ¿Me confirman si llega mañana antes de las 2 pm en Miraflores?', time: '09:43' },
      { id: 'm4', sender: 'client', text: 'También si pueden enviarlo en grano entero por favor.', time: '09:44' },
    ],
  },
  {
    id: 'WA-02',
    customerName: 'Carlos Arana',
    company: 'Peru Belmond Hotels S.A.',
    phone: '51988112233',
    city: 'Miraflores, Lima',
    unread: 0,
    orderId: 'CTR-2026-014',
    orderStatus: 'Confirmado',
    orderTotalPEN: 6970.0,
    orderItems: '60kg Fuego Espresso + 25kg Valle Sagrado (Sacos 5kg)',
    paymentStatus: 'Facturado B2B',
    ltvPEN: 41820,
    ordersCount: 6,
    lastTime: '09:10',
    notes: [
      'Facturación mensual los días 28 a 30 días.',
      'Entrega en puerta de servicio Malecón de la Reserva.',
    ],
    messages: [
      { id: 'm1', sender: 'client', text: 'Buen día, confirmamos la orden de compra mensual de 85 kg para diciembre.', time: '08:52' },
      { id: 'm2', sender: 'agent', text: 'Confirmado Carlos. Lote recién tostado LOTE-2411-A reservado. Despacho programado para mañana 07:30 am.', time: '09:05' },
      { id: 'm3', sender: 'client', text: 'Excelente, por favor adjuntar la factura electrónica F001-00482 en recepción.', time: '09:10' },
    ],
  },
  {
    id: 'WA-03',
    customerName: 'Sofía Huerta',
    company: 'Laboratorio Cafetero Neira S.A.C.',
    phone: '51977445566',
    city: 'Barranco, Lima',
    unread: 1,
    orderId: 'PROP-2026-089',
    orderStatus: 'Esperando Pago',
    orderTotalPEN: 3825.0,
    orderItems: '45kg Selva Alta + 30x Pasta Cacao 100% (200g)',
    paymentStatus: 'Pendiente',
    ltvPEN: 3825,
    ordersCount: 2,
    lastTime: '08:55',
    notes: ['Cerrando contrato mensual B2B con 25% de descuento mayorista.'],
    messages: [
      { id: 'm1', sender: 'agent', text: 'Hola Sofía, te enviamos la propuesta PROP-2026-089 actualizada con el 25% de descuento.', time: '08:30' },
      { id: 'm2', sender: 'client', text: 'Gracias! Ya revisamos los precios con gerencia, pásame el CCI de BCP para transferir el 50% de adelanto hoy.', time: '08:55' },
    ],
  },
  {
    id: 'WA-04',
    customerName: 'Rodrigo Paredes',
    phone: '51945112233',
    city: 'Cayma, Arequipa',
    unread: 0,
    orderId: 'KLP-9481',
    orderStatus: 'En Proceso',
    orderTotalPEN: 144.3,
    orderItems: '2x CHAMAYO Fuego Espresso (500g · Moka Italiana)',
    paymentStatus: 'Pagado (Plin)',
    ltvPEN: 790,
    ordersCount: 6,
    lastTime: 'Ayer',
    notes: ['Envío por Shalom Express a Cayma.'],
    messages: [
      { id: 'm1', sender: 'client', text: 'Hola, acabo de hacer el pedido #KLP-9481 para Arequipa. ¿Cuándo sale el envío?', time: 'Ayer 17:10' },
      { id: 'm2', sender: 'agent', text: 'Hola Rodrigo, hoy estamos tostando tu lote y mañana a primera hora sale por Shalom Express.', time: 'Ayer 17:25' },
    ],
  },
  {
    id: 'WA-05',
    customerName: 'Kenji Takahashi',
    company: 'Kissa Shibuya Roastery K.K.',
    phone: '819012345678',
    city: 'Tokio, Japón',
    unread: 1,
    orderId: 'EXP-2026-039',
    orderStatus: 'Confirmado',
    orderTotalPEN: 14250.0,
    orderItems: '80kg Valle Sagrado 89.5 SCA (FOB Callao)',
    paymentStatus: 'Facturado B2B',
    ltvPEN: 57000,
    ordersCount: 5,
    lastTime: 'Ayer',
    notes: ['Requiere certificado fitosanitario SENASA y certificado de origen en PDF.'],
    messages: [
      { id: 'm1', sender: 'client', text: 'Hello CHAMAYO team, shipment AWB-205-9941820 arrived at Narita. Beans cup score is 89.5 as promised.', time: 'Ayer 11:20' },
      { id: 'm2', sender: 'client', text: 'Please reserve 100kg of Valle Sagrado + 20kg Cacao Paste 100% for January dispatch.', time: 'Ayer 11:22' },
    ],
  },
  {
    id: 'WA-06',
    customerName: 'Valeria Quispe',
    phone: '51991234567',
    city: 'San Isidro, Lima',
    unread: 0,
    orderId: 'KLP-9480',
    orderStatus: 'Despachado',
    orderTotalPEN: 86.0,
    orderItems: '2x CHAMAYO Drip Box + 1x Bitter 75% Piura',
    paymentStatus: 'Pagado (Plin)',
    ltvPEN: 1120,
    ordersCount: 9,
    lastTime: '29 Nov',
    notes: ['Compra para estudio de diseño cada 15 días.'],
    messages: [
      { id: 'm1', sender: 'agent', text: 'Hola Valeria, tu pedido #KLP-9480 ya salió con nuestro motorizado.', time: '29 Nov 14:10' },
      { id: 'm2', sender: 'client', text: 'Recibido, todo conforme como siempre. Gracias!', time: '29 Nov 14:52' },
    ],
  },
  {
    id: 'WA-07',
    customerName: 'Andrés Morales',
    phone: '51944887766',
    city: 'Surquillo, Lima',
    unread: 0,
    orderId: 'KLP-9412',
    orderStatus: 'Esperando Pago',
    orderTotalPEN: 64.0,
    orderItems: '1x Pack Ritual: Café Selva + Pasta Cacao 100%',
    paymentStatus: 'Pendiente',
    ltvPEN: 385,
    ordersCount: 4,
    lastTime: '28 Nov',
    notes: ['Reactivación con cupón CHAMAYO20.'],
    messages: [
      { id: 'm1', sender: 'agent', text: 'Hola Andrés, tenemos activo el Pack Ritual de Café + Pasta de Cacao 100% con 20% usando CHAMAYO20.', time: '28 Nov 16:00' },
      { id: 'm2', sender: 'client', text: 'Buenísimo, resérvame uno para pagarlo por Yape en la tarde.', time: '28 Nov 16:40' },
    ],
  },
];


export type PaymentStatus = 'Verificado' | 'Pendiente' | 'Observado' | 'Reembolsado';
export type PaymentMethod = 'Yape' | 'Plin' | 'Visa / MC' | 'Transferencia BCP' | 'SWIFT USD';

export interface PaymentRecord {
  id: string;
  orderRef: string;
  invoiceNumber: string;
  customer: string;
  docId: string;
  date: string;
  time: string;
  method: PaymentMethod;
  operationCode: string;
  amountPEN: number;
  feePEN: number;
  netPEN: number;
  status: PaymentStatus;
  notes: string;
}

export const DEMO_PAYMENTS: PaymentRecord[] = [
  {
    id: 'PAY-8841',
    orderRef: 'KLP-9482',
    invoiceNumber: 'B001-009482',
    customer: 'Camila Mendoza',
    docId: 'DNI 47291038',
    date: '01 Dic 2026',
    time: '09:41:18',
    method: 'Yape',
    operationCode: 'YP-99401283',
    amountPEN: 138.0,
    feePEN: 0,
    netPEN: 138.0,
    status: 'Verificado',
    notes: 'Abono validado en cuenta BCP recaudadora.',
  },
  {
    id: 'PAY-8840',
    orderRef: 'CTR-2026-014',
    invoiceNumber: 'F001-000482',
    customer: 'Peru Belmond Hotels S.A.',
    docId: 'RUC 20503179611',
    date: '01 Dic 2026',
    time: '08:58:04',
    method: 'Transferencia BCP',
    operationCode: 'BCP-441092817',
    amountPEN: 6970.0,
    feePEN: 0,
    netPEN: 6970.0,
    status: 'Verificado',
    notes: 'Pago factura mensual noviembre-diciembre 85kg.',
  },
  {
    id: 'PAY-8839',
    orderRef: 'PROP-2026-089',
    invoiceNumber: 'F001-000483',
    customer: 'Laboratorio Cafetero Neira S.A.C.',
    docId: 'RUC 20604891234',
    date: '01 Dic 2026',
    time: '08:55:42',
    method: 'Transferencia BCP',
    operationCode: 'POR-CONFIRMAR',
    amountPEN: 1912.5,
    feePEN: 0,
    netPEN: 1912.5,
    status: 'Pendiente',
    notes: 'Adelanto 50% contrato B2B; esperando constancia CCI.',
  },
  {
    id: 'PAY-8838',
    orderRef: 'KLP-9481',
    invoiceNumber: 'B001-009481',
    customer: 'Rodrigo Paredes',
    docId: 'DNI 44192011',
    date: '30 Nov 2026',
    time: '17:08:55',
    method: 'Visa / MC',
    operationCode: 'CULQI-7721940',
    amountPEN: 144.3,
    feePEN: 5.75,
    netPEN: 138.55,
    status: 'Verificado',
    notes: 'Pasarela Culqi (comisión 3.49% + IGV).',
  },
  {
    id: 'PAY-8837',
    orderRef: 'EXP-2026-039',
    invoiceNumber: 'F001-000479',
    customer: 'Kissa Shibuya Roastery K.K.',
    docId: 'TAX JP-9011001084',
    date: '29 Nov 2026',
    time: '11:20:09',
    method: 'SWIFT USD',
    operationCode: 'SWFT-MUFG-88412',
    amountPEN: 14250.0,
    feePEN: 135.0,
    netPEN: 14115.0,
    status: 'Verificado',
    notes: 'USD 3,800.00 recibidos vía MUFG Tokio -> BCP.',
  },
  {
    id: 'PAY-8836',
    orderRef: 'KLP-9480',
    invoiceNumber: 'B001-009480',
    customer: 'Valeria Quispe',
    docId: 'DNI 70192834',
    date: '29 Nov 2026',
    time: '18:29:12',
    method: 'Plin',
    operationCode: 'PL-33019284',
    amountPEN: 86.0,
    feePEN: 0,
    netPEN: 86.0,
    status: 'Verificado',
    notes: 'Pago instantáneo Interbank Plin.',
  },
  {
    id: 'PAY-8835',
    orderRef: 'KLP-9479',
    invoiceNumber: 'B001-009479',
    customer: 'Mateo Villalobos',
    docId: 'DNI 48901233',
    date: '29 Nov 2026',
    time: '15:09:47',
    method: 'Yape',
    operationCode: 'YP-88201944',
    amountPEN: 129.0,
    feePEN: 0,
    netPEN: 129.0,
    status: 'Verificado',
    notes: 'Pack Barista Doble validado.',
  },
  {
    id: 'PAY-8834',
    orderRef: 'KLP-9478',
    invoiceNumber: 'B001-009478',
    customer: 'Lucía Fernández',
    docId: 'DNI 46102938',
    date: '28 Nov 2026',
    time: '16:44:31',
    method: 'Visa / MC',
    operationCode: 'CULQI-7710923',
    amountPEN: 70.0,
    feePEN: 2.8,
    netPEN: 67.2,
    status: 'Verificado',
    notes: 'Liquidado en lote bancario Culqi.',
  },
  {
    id: 'PAY-8833',
    orderRef: 'KLP-9476',
    invoiceNumber: 'B001-009476',
    customer: 'Andrea Salgado',
    docId: 'DNI 43291827',
    date: '28 Nov 2026',
    time: '17:04:19',
    method: 'Transferencia BCP',
    operationCode: 'CCI-002191004',
    amountPEN: 87.0,
    feePEN: 0,
    netPEN: 87.0,
    status: 'Observado',
    notes: 'Transferencia interbancaria diferida; validar abono mañana.',
  },
  {
    id: 'PAY-8832',
    orderRef: 'KLP-9473',
    invoiceNumber: 'NC01-000112',
    customer: 'Jorge Castillo',
    docId: 'DNI 41928374',
    date: '26 Nov 2026',
    time: '19:15:02',
    method: 'Yape',
    operationCode: 'YP-77192011',
    amountPEN: 39.0,
    feePEN: 0,
    netPEN: 39.0,
    status: 'Reembolsado',
    notes: 'Nota de crédito emitida; devolución por cambio de dirección.',
  },
];
