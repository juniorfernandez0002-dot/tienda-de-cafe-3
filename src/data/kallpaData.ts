export type WeightOption = '250g' | '500g' | '1kg';
export type GrindOption = 'Grano Entero' | 'Espresso' | 'Prensa Francesa' | 'Cafetera / V60';

export interface FlavorProfile {
  acidity: number; // 1..5
  body: number;
  sweetness: number;
  aroma: number;
}

export interface KallpaProduct {
  id: string;
  slug: string;
  name: string;
  shortTag: string;
  category: 'single-origin' | 'espresso' | 'cacao' | 'pack' | 'drip';
  badge?: string;
  badgeColor?: 'vermilion' | 'forest' | 'gold' | 'ink';
  chipLabel?: string;
  origin: string;
  altitude: string;
  process: string;
  roastLevel: number; // 1 (Claro) .. 5 (Oscuro)
  roastLabel: string;
  scaScore: number;
  price: number;
  compareAtPrice: number;
  discountPct: number;
  rating: number;
  reviewsCount: number;
  stockLeft: number;
  image: string;
  tastingNotes: string[];
  shortDescription: string;
  description: string;
  flavor: FlavorProfile;
  isPack?: boolean;
  isDrip?: boolean;
  isCacao?: boolean;
  weightsAvailable: WeightOption[];
  brewGuide: {
    method: string;
    dose: string;
    waterTemp: string;
    time: string;
    ratio: string;
  };
}

export const WEIGHT_MULTIPLIERS: Record<WeightOption, number> = {
  '250g': 1,
  '500g': 1.85,
  '1kg': 3.45,
};

export function formatPEN(amount: number): string {
  return `S/ ${amount.toFixed(2)}`;
}

export function getDiscountedWeightPrice(basePrice: number, weight: WeightOption): number {
  return Math.round(basePrice * WEIGHT_MULTIPLIERS[weight] * 100) / 100;
}

export const KALLPA_PRODUCTS: KallpaProduct[] = [
  {
    id: 'kallpa-fuego',
    slug: 'fuego-espresso',
    name: 'Kallpa Fuego Espresso',
    shortTag: 'Chocolate Bitter · Caramelo Quemado · Avellana',
    category: 'espresso',
    badge: '-25% FLASH',
    badgeColor: 'vermilion',
    origin: 'Villa Rica, Pasco',
    altitude: '1,650 msnm',
    process: 'Honey Dorado',
    roastLevel: 4,
    roastLabel: 'Tueste Medio-Alto',
    scaScore: 86.5,
    price: 39.0,
    compareAtPrice: 52.0,
    discountPct: 25,
    rating: 4.9,
    reviewsCount: 318,
    stockLeft: 9,
    image: '/images/kallpa/prod-fuego-espresso.webp',
    tastingNotes: ['Chocolate 70%', 'Toffee', 'Avellana Tostada'],
    shortDescription:
      'Crema espesa y dulce diseñada para espresso, moka italiana y lattes con carácter.',
    description:
      'Nuestro blend insignia tostado semanalmente en Lima para lograr máxima crema, dulzor intenso a panela y cero amargor quemado. Ideal para arrancar el día con energía real.',
    flavor: { acidity: 2, body: 5, sweetness: 4, aroma: 5 },
    weightsAvailable: ['250g', '500g', '1kg'],
    brewGuide: {
      method: 'Espresso / Moka Italiana',
      dose: '18g café molido fino',
      waterTemp: '93 °C',
      time: '27 – 30 seg',
      ratio: '1:2 (36g en taza)',
    },
  },
  {
    id: 'kallpa-selva',
    slug: 'selva-alta-chanchamayo',
    name: 'Kallpa Selva Alta',
    shortTag: 'Mandarina Dulce · Panela · Cacao Amazónico',
    category: 'single-origin',
    badge: 'MÁS VENDIDO',
    badgeColor: 'forest',
    origin: 'Chanchamayo, Junín',
    altitude: '1,780 msnm',
    process: 'Lavado de Altura',
    roastLevel: 3,
    roastLabel: 'Tueste Medio Balanceado',
    scaScore: 87.2,
    price: 42.0,
    compareAtPrice: 54.0,
    discountPct: 22,
    rating: 4.9,
    reviewsCount: 412,
    stockLeft: 14,
    image: '/images/kallpa/prod-selva-alta.webp',
    tastingNotes: ['Mandarina', 'Panela', 'Cacao Puro'],
    shortDescription:
      'El favorito de toda la casa: redondo, dulce y versátil para cualquier cafetera.',
    description:
      'Cosechado a mano en Chanchamayo por familias productoras socias. Ofrece un equilibrio perfecto entre acidez cítrica jugosa y cuerpo cremoso de cacao.',
    flavor: { acidity: 3, body: 4, sweetness: 5, aroma: 4 },
    weightsAvailable: ['250g', '500g', '1kg'],
    brewGuide: {
      method: 'V60 / Cafetera de Goteo',
      dose: '16g café molido medio',
      waterTemp: '92 °C',
      time: '2:45 min',
      ratio: '1:15 (240ml agua)',
    },
  },
  {
    id: 'kallpa-cusco',
    slug: 'valle-sagrado-cusco',
    name: 'Kallpa Valle Sagrado',
    shortTag: 'Jazmín · Durazno Maduro · Miel de Abeja',
    category: 'single-origin',
    badge: 'EDICIÓN LIMITADA',
    badgeColor: 'gold',
    origin: 'Quillabamba, Cusco',
    altitude: '1,980 msnm',
    process: 'Natural Anaeróbico',
    roastLevel: 2,
    roastLabel: 'Tueste Claro-Medio',
    scaScore: 89.5,
    price: 49.0,
    compareAtPrice: 64.0,
    discountPct: 23,
    rating: 5.0,
    reviewsCount: 164,
    stockLeft: 5,
    image: '/images/kallpa/prod-valle-sagrado.webp',
    tastingNotes: ['Durazno', 'Flor de Jazmín', 'Miel Floral'],
    shortDescription:
      'Micro-lote cusqueño de competencia con aroma floral explosivo y dulzor sedoso.',
    description:
      'Fermentado 48 horas en cereza en las laderas del Valle Sagrado. Una taza vibrante, limpia y afrutada pensada para amantes de métodos filtrados y cold brew.',
    flavor: { acidity: 5, body: 3, sweetness: 5, aroma: 5 },
    weightsAvailable: ['250g', '500g', '1kg'],
    brewGuide: {
      method: 'V60 / Chemex / AeroPress',
      dose: '15g café molido medio-fino',
      waterTemp: '91 °C',
      time: '2:30 min',
      ratio: '1:16 (240ml agua)',
    },
  },
  {
    id: 'kallpa-mega-pack',
    slug: 'mega-pack-degustacion-3x',
    name: 'Mega Pack Degustación 3x',
    shortTag: 'Fuego + Selva + Valle Sagrado (3 × 250g)',
    category: 'pack',
    badge: 'AHORRA S/ 45',
    badgeColor: 'vermilion',
    origin: 'Pasco · Junín · Cusco',
    altitude: '1,650 – 1,980 msnm',
    process: 'Pack Colección Completa',
    roastLevel: 3,
    roastLabel: '3 Perfiles de Tueste',
    scaScore: 88.0,
    price: 109.0,
    compareAtPrice: 154.0,
    discountPct: 29,
    rating: 5.0,
    reviewsCount: 529,
    stockLeft: 7,
    image: '/images/kallpa/prod-mega-pack.webp',
    tastingNotes: ['Chocolate 70%', 'Mandarina', 'Durazno & Miel'],
    shortDescription:
      'Llévate nuestros 3 orígenes estrella de 250g con envío gratis incluido.',
    description:
      'La forma más inteligente de descubrir KALLPA: 750g totales repartidos en Fuego Espresso, Selva Alta y Valle Sagrado. Incluye envío express gratis a Lima.',
    flavor: { acidity: 4, body: 4, sweetness: 5, aroma: 5 },
    isPack: true,
    weightsAvailable: ['250g'],
    brewGuide: {
      method: 'Todos los métodos',
      dose: '16g por taza',
      waterTemp: '92 °C',
      time: '2:45 min',
      ratio: '1:15',
    },
  },
  {
    id: 'kallpa-drip-box',
    slug: 'kallpa-drip-box-10',
    name: 'Kallpa Drip Box (10 Sobres)',
    shortTag: 'Café Filtrado en 90s · Sin Cafetera',
    category: 'drip',
    badge: 'NUEVO',
    badgeColor: 'ink',
    origin: 'Chanchamayo & Cusco',
    altitude: '1,800 msnm',
    process: 'Sellado con Nitrógeno',
    roastLevel: 3,
    roastLabel: 'Tueste Medio',
    scaScore: 87.0,
    price: 34.0,
    compareAtPrice: 44.0,
    discountPct: 23,
    rating: 4.8,
    reviewsCount: 204,
    stockLeft: 18,
    image: '/images/kallpa/prod-drip-box.webp',
    tastingNotes: ['Caramelo', 'Naranja Dulce', 'Cacao'],
    shortDescription:
      '10 filtros individuales listos para colgar en tu taza en la oficina o de viaje.',
    description:
      'Café de especialidad recién molido y sellado en sobres individuales de filtro japonés. Solo abre, cuelga en tu taza, vierte agua caliente y disfruta en 90 segundos.',
    flavor: { acidity: 3, body: 4, sweetness: 4, aroma: 5 },
    isDrip: true,
    weightsAvailable: ['250g'],
    brewGuide: {
      method: 'Filtro Drip Directo en Taza',
      dose: '1 sobre (12g)',
      waterTemp: '92 °C',
      time: '90 seg',
      ratio: '180ml de agua caliente',
    },
  },
  {
    id: 'kallpa-pack-barista',
    slug: 'pack-oficina-barista-2x',
    name: 'Pack Barista Doble (2 × 500g)',
    shortTag: '1 Kilo Total · Fuego + Selva Alta',
    category: 'pack',
    badge: '-28% PACK PRO',
    badgeColor: 'forest',
    origin: 'Villa Rica & Chanchamayo',
    altitude: '1,700 msnm',
    process: 'Honey + Lavado',
    roastLevel: 3,
    roastLabel: 'Medio & Medio-Alto',
    scaScore: 86.8,
    price: 129.0,
    compareAtPrice: 179.0,
    discountPct: 28,
    rating: 4.9,
    reviewsCount: 193,
    stockLeft: 6,
    image: '/images/kallpa/prod-pack-barista.webp',
    tastingNotes: ['Chocolate', 'Panela', 'Nuez'],
    shortDescription:
      '1 kg completo en 2 bolsas de 500g con válvula sellada para máxima frescura.',
    description:
      'Pensado para hogares muy cafeteros u oficinas creativas. Combina medio kilo de Fuego Espresso para tus mañanas intensas y medio kilo de Selva Alta para la tarde.',
    flavor: { acidity: 3, body: 5, sweetness: 4, aroma: 4 },
    isPack: true,
    weightsAvailable: ['500g'],
    brewGuide: {
      method: 'Espresso / Prensa / Goteo',
      dose: '18g',
      waterTemp: '92 – 93 °C',
      time: '30s – 3 min',
      ratio: '1:2 a 1:15',
    },
  },
  {
    id: 'kallpa-pasta-cacao-100',
    slug: 'pasta-cacao-100-barra',
    name: 'Pasta de Cacao 100% Natural (Barra 200g)',
    shortTag: 'Cacao Puro Sin Azúcar · La Convención, Cusco',
    category: 'cacao',
    badge: '100% NATURAL',
    badgeColor: 'forest',
    chipLabel: '100% CACAO',
    origin: 'La Convención, Cusco',
    altitude: '1,200 msnm',
    process: 'Molido en Piedra',
    roastLevel: 4,
    roastLabel: 'Tueste Artesanal',
    scaScore: 90.0,
    price: 29.0,
    compareAtPrice: 38.0,
    discountPct: 24,
    rating: 4.9,
    reviewsCount: 248,
    stockLeft: 8,
    image: '/images/kallpa/prod-pasta-cacao-100.webp',
    tastingNotes: ['Cacao Puro', 'Frutos Secos', 'Manteca Natural'],
    shortDescription:
      'Pasta pura de cacao cusqueño 100% natural, sin azúcar ni aditivos, en barra de 200g.',
    description:
      'Licor de cacao puro molido lentamente en piedra en Quillabamba. Conserva intacta su manteca natural de cacao y antioxidantes. Ideal para preparar chocolate caliente espeso en taza o disfrutar en trozos.',
    flavor: { acidity: 2, body: 5, sweetness: 2, aroma: 5 },
    isCacao: true,
    weightsAvailable: ['250g'],
    brewGuide: {
      method: 'Chocolate en Taza o Trozos',
      dose: '30g (2 cuadraditos)',
      waterTemp: '85 °C en leche o agua',
      time: '2 min removiendo',
      ratio: '1:6',
    },
  },
  {
    id: 'kallpa-choco-75',
    slug: 'chocolate-bitter-75-piura',
    name: 'Chocolate Bitter 75% Piura (Barra 85g)',
    shortTag: 'Cacao Blanco de Piura · Frutos Rojos & Miel',
    category: 'cacao',
    badge: 'ORIGEN PIURA',
    badgeColor: 'gold',
    chipLabel: '75% CACAO',
    origin: 'Alto Piura, Piura',
    altitude: '650 msnm',
    process: 'Bean-to-Bar',
    roastLevel: 3,
    roastLabel: 'Tueste Suave',
    scaScore: 89.0,
    price: 18.0,
    compareAtPrice: 24.0,
    discountPct: 25,
    rating: 4.9,
    reviewsCount: 186,
    stockLeft: 12,
    image: '/images/kallpa/prod-choco-bitter-75.webp',
    tastingNotes: ['Cacao Blanco', 'Frutos Rojos', 'Miel de Caña'],
    shortDescription:
      'Barra artesanal 75% cacao blanco de Piura endulzada suavemente con panela orgánica.',
    description:
      'Elaborada con cacao fino de aroma del Alto Piura, reconocido mundialmente por su baja astringencia y notas frutales. El maridaje perfecto para tu espresso o café filtrado.',
    flavor: { acidity: 3, body: 4, sweetness: 4, aroma: 5 },
    isCacao: true,
    weightsAvailable: ['250g'],
    brewGuide: {
      method: 'Maridaje con Espresso o V60',
      dose: '15g junto a tu taza',
      waterTemp: 'Temperatura ambiente',
      time: 'Derretir en boca',
      ratio: 'A gusto',
    },
  },
  {
    id: 'kallpa-choco-nibs',
    slug: 'chocolate-nibs-cafe-maras',
    name: 'Barra 70% Nibs de Café & Sal de Maras',
    shortTag: 'Cacao Amazónico · Nibs Fuego · Sal Rosada',
    category: 'cacao',
    badge: 'EDICIÓN BARISTA',
    badgeColor: 'vermilion',
    chipLabel: '70% CACAO',
    origin: 'San Martín & Cusco',
    altitude: '1,100 msnm',
    process: 'Bean-to-Bar',
    roastLevel: 3,
    roastLabel: 'Con Nibs Tostados',
    scaScore: 88.5,
    price: 21.0,
    compareAtPrice: 27.0,
    discountPct: 22,
    rating: 5.0,
    reviewsCount: 142,
    stockLeft: 6,
    image: '/images/kallpa/prod-choco-nibs-maras.webp',
    tastingNotes: ['Nibs de Café', 'Sal de Maras', 'Caramelo'],
    shortDescription:
      'Chocolate bitter 70% con nibs crujientes de nuestro café Fuego y cristales de sal de Maras.',
    description:
      'Una barra pensada para amantes del café: combina cacao amazónico al 70% con nibs tostados de Kallpa Fuego Espresso y un toque mineral de sal rosada de Maras.',
    flavor: { acidity: 3, body: 5, sweetness: 4, aroma: 5 },
    isCacao: true,
    weightsAvailable: ['250g'],
    brewGuide: {
      method: 'Snack Energético o Maridaje',
      dose: '20g',
      waterTemp: 'Temperatura ambiente',
      time: 'Consumo directo',
      ratio: 'A gusto',
    },
  },
  {
    id: 'kallpa-pack-cafe-cacao',
    slug: 'pack-cafe-pasta-cacao',
    name: 'Pack Ritual: Café Selva + Pasta de Cacao 100%',
    shortTag: 'Bolsa 250g Selva Alta + Barra 200g Cacao Puro',
    category: 'pack',
    badge: 'AHORRA S/ 25',
    badgeColor: 'vermilion',
    chipLabel: 'PACK DUO',
    origin: 'Junín & Cusco',
    altitude: '1,200 – 1,780 msnm',
    process: 'Café Lavado + Cacao en Piedra',
    roastLevel: 3,
    roastLabel: 'Combo Desayuno',
    scaScore: 88.5,
    price: 64.0,
    compareAtPrice: 89.0,
    discountPct: 28,
    rating: 5.0,
    reviewsCount: 215,
    stockLeft: 9,
    image: '/images/kallpa/prod-pack-cafe-cacao.webp',
    tastingNotes: ['Mandarina', 'Cacao Puro 100%', 'Panela'],
    shortDescription:
      'Combina nuestro café más vendido con una barra de pasta de cacao 100% natural.',
    description:
      'El dúo peruano definitivo para tus mañanas y tardes: 250g de Kallpa Selva Alta recién tostado + 200g de Pasta de Cacao 100% natural sin azúcar de La Convención, Cusco.',
    flavor: { acidity: 3, body: 5, sweetness: 4, aroma: 5 },
    isPack: true,
    weightsAvailable: ['250g'],
    brewGuide: {
      method: 'Café Filtrado + Chocolate en Taza',
      dose: '16g café / 30g cacao',
      waterTemp: '92 °C',
      time: '2:45 min',
      ratio: '1:15',
    },
  },
];

export interface HeroSlide {
  id: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  promoPill: string;
  ctaText: string;
  ctaLink: string;
  secondaryText: string;
  secondaryLink: string;
  image: string;
  productSlug: string;
  stockNotice: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-fuego',
    eyebrow: 'CYBER KALLPA · HASTA 29% OFF',
    titleLine1: 'Tostado hoy en Lima.',
    titleLine2: 'En tu taza mañana.',
    subtitle:
      'Café peruano de especialidad (+86.5 pts SCA) con hasta 29% de descuento en packs y envío gratis desde S/ 99.',
    promoPill: '20% EXTRA CON CUPÓN: KALLPA20',
    ctaText: 'Aprovechar Ofertas Flash',
    ctaLink: '/ofertas',
    secondaryText: 'Ver Fuego Espresso',
    secondaryLink: '/producto/fuego-espresso',
    image: '/images/kallpa/hero-promo-fuego.webp',
    productSlug: 'fuego-espresso',
    stockNotice: 'Quedan 9 bolsas del lote tostado el lunes',
  },
  {
    id: 'slide-pack',
    eyebrow: 'PACK MÁS VENDIDO · ENVÍO GRATIS',
    titleLine1: 'Tres orígenes peruanos.',
    titleLine2: 'Ahorra S/ 45 hoy.',
    subtitle:
      'Llévate Fuego Espresso, Selva Alta y Valle Sagrado Cusco (3 × 250g) a S/ 109.00 con envío express sin costo.',
    promoPill: 'PRECIO NORMAL S/ 154 · HOY S/ 109',
    ctaText: 'Quiero el Mega Pack',
    ctaLink: '/producto/mega-pack-degustacion-3x',
    secondaryText: 'Armar mi propio Pack',
    secondaryLink: '#pack-builder',
    image: '/images/kallpa/banner-barista-flash.webp',
    productSlug: 'mega-pack-degustacion-3x',
    stockNotice: '+529 clientes ya compraron este pack este mes',
  },
  {
    id: 'slide-cusco',
    eyebrow: 'MICRO-LOTE CUSCO · 89.5 PTS SCA',
    titleLine1: 'Edición Valle Sagrado.',
    titleLine2: 'Notas a durazno y miel.',
    subtitle:
      'Cultivado a 1,980 msnm en Quillabamba. Sólo 5 bolsas disponibles de esta micro-cosecha anaeróbica.',
    promoPill: '23% DE DESCUENTO LANZAMIENTO',
    ctaText: 'Reservar Micro-Lote',
    ctaLink: '/producto/valle-sagrado-cusco',
    secondaryText: 'Explorar Catálogo',
    secondaryLink: '/tienda',
    image: '/images/kallpa/modal-welcome-pack.webp',
    productSlug: 'valle-sagrado-cusco',
    stockNotice: 'Últimas 5 unidades en stock',
  },
];

export interface CouponDef {
  code: string;
  discountPct: number;
  freeShipping: boolean;
  label: string;
  description: string;
  minSpend: number;
}

export const KALLPA_COUPONS: Record<string, CouponDef> = {
  KALLPA20: {
    code: 'KALLPA20',
    discountPct: 20,
    freeShipping: true,
    label: '20% OFF + Envío Gratis',
    description: 'Válido en todo el catálogo en tu primer pedido.',
    minSpend: 0,
  },
  PACK15: {
    code: 'PACK15',
    discountPct: 15,
    freeShipping: false,
    label: '15% OFF Adicional',
    description: 'Descuento extra en compras mayores a S/ 85.',
    minSpend: 85,
  },
  BARISTA10: {
    code: 'BARISTA10',
    discountPct: 10,
    freeShipping: false,
    label: '10% OFF Siempre',
    description: 'Aplica en cualquier bolsa individual o drip box.',
    minSpend: 0,
  },
};

export const KALLPA_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Camila Mendoza',
    city: 'Miraflores, Lima',
    product: 'Mega Pack Degustación 3x',
    rating: 5,
    comment:
      'Llegó al día siguiente oliendo increíble. El Valle Sagrado en V60 tiene un aroma a durazno espectacular y con KALLPA20 me salió súper a cuenta.',
  },
  {
    id: 'rev-2',
    name: 'Rodrigo Paredes',
    city: 'Cayma, Arequipa',
    product: 'Kallpa Fuego Espresso',
    rating: 5,
    comment:
      'Por fin un espresso peruano que saca crema gruesa sin sabor quemado. Lo uso en mi cafetera italiana todas las mañanas.',
  },
  {
    id: 'rev-3',
    name: 'Valeria Quispe',
    city: 'San Isidro, Lima',
    product: 'Kallpa Drip Box (10 Sobres)',
    rating: 5,
    comment:
      'Me salvó las mañanas en la oficina. En 90 segundos tengo café de especialidad real sin lavar prensa ni filtros.',
  },
];



export interface ProductEnTranslation {
  name: string;
  badge?: string;
  chipLabel?: string;
  process: string;
  tastingNotes: string[];
  shortDescription: string;
  description: string;
  brewGuide: {
    method: string;
    dose: string;
    waterTemp: string;
    time: string;
    ratio: string;
  };
}

export const PRODUCT_EN: Record<string, ProductEnTranslation> = {
  'kallpa-fuego': {
    name: 'Kallpa Fuego Espresso',
    badge: '-25% FLASH',
    process: 'Golden Honey',
    tastingNotes: ['70% Dark Chocolate', 'Toffee', 'Roasted Hazelnut'],
    shortDescription: 'Thick, sweet crema crafted for espresso, moka pot, and velvety lattes.',
    description:
      'Our flagship blend roasted weekly in Lima for maximum crema, rich panela sweetness, and zero burnt bitterness.',
    brewGuide: {
      method: 'Espresso / Moka Pot',
      dose: '18g fine grind',
      waterTemp: '93 °C',
      time: '27 – 30 sec',
      ratio: '1:2 (36g yield)',
    },
  },
  'kallpa-selva': {
    name: 'Kallpa Selva Alta',
    badge: 'BEST SELLER',
    process: 'High-Altitude Washed',
    tastingNotes: ['Tangerine', 'Panela', 'Pure Cacao'],
    shortDescription: 'Our house favorite: smooth, sweet, and versatile for any brewer.',
    description:
      'Hand-picked in Chanchamayo by partner farming families. Perfect balance between bright citrus acidity and creamy cacao body.',
    brewGuide: {
      method: 'V60 / Drip Brewer',
      dose: '16g medium grind',
      waterTemp: '92 °C',
      time: '2:45 min',
      ratio: '1:15 (240ml water)',
    },
  },
  'kallpa-cusco': {
    name: 'Kallpa Valle Sagrado',
    badge: 'LIMITED EDITION',
    process: 'Anaerobic Natural',
    tastingNotes: ['Peach', 'Jasmine Blossom', 'Floral Honey'],
    shortDescription: 'Competition-grade Cusco micro-lot with explosive floral aroma.',
    description:
      'Fermented 48 hours in cherry in the Sacred Valley slopes. Vibrant, clean, and fruity for pour-over and cold brew lovers.',
    brewGuide: {
      method: 'V60 / Chemex / AeroPress',
      dose: '15g medium-fine',
      waterTemp: '91 °C',
      time: '2:30 min',
      ratio: '1:16 (240ml water)',
    },
  },
  'kallpa-mega-pack': {
    name: '3x Tasting Mega Pack',
    badge: 'SAVE $12',
    process: 'Complete Collection Pack',
    tastingNotes: ['70% Chocolate', 'Tangerine', 'Peach & Honey'],
    shortDescription: 'Get our 3 flagship 250g origins with free express shipping.',
    description:
      'The smartest way to discover KALLPA: 750g total split across Fuego Espresso, Selva Alta, and Valle Sagrado.',
    brewGuide: {
      method: 'All brew methods',
      dose: '16g per cup',
      waterTemp: '92 °C',
      time: '2:45 min',
      ratio: '1:15',
    },
  },
  'kallpa-drip-box': {
    name: 'Kallpa Drip Box (10 Pouches)',
    badge: 'NEW',
    process: 'Nitrogen Sealed',
    tastingNotes: ['Caramel', 'Sweet Orange', 'Cacao'],
    shortDescription: '10 single-serve pour-over filters ready in 90 seconds anywhere.',
    description:
      'Freshly ground specialty coffee sealed in individual Japanese drip filters. Hang on your mug, pour hot water, enjoy in 90 seconds.',
    brewGuide: {
      method: 'Direct Mug Drip Filter',
      dose: '1 pouch (12g)',
      waterTemp: '92 °C',
      time: '90 sec',
      ratio: '180ml hot water',
    },
  },
  'kallpa-pack-barista': {
    name: 'Double Barista Pack (2 × 500g)',
    badge: '-28% PRO PACK',
    process: 'Honey + Washed',
    tastingNotes: ['Chocolate', 'Panela', 'Walnut'],
    shortDescription: '1 full kilo across two 500g valve-sealed bags for maximum freshness.',
    description:
      'Built for coffee-loving homes and studios. Combines 500g Fuego Espresso and 500g Selva Alta.',
    brewGuide: {
      method: 'Espresso / French Press / Drip',
      dose: '18g',
      waterTemp: '92 – 93 °C',
      time: '30s – 3 min',
      ratio: '1:2 to 1:15',
    },
  },
  'kallpa-pasta-cacao-100': {
    name: '100% Pure Cacao Paste (200g Bar)',
    badge: '100% NATURAL',
    chipLabel: '100% CACAO',
    process: 'Stone Ground',
    tastingNotes: ['Pure Cacao', 'Roasted Nuts', 'Natural Butter'],
    shortDescription: '100% natural Cusco cacao paste, zero sugar or additives, 200g bar.',
    description:
      'Pure cacao liquor slowly stone-ground in Quillabamba. Preserves natural cacao butter and antioxidants for rich hot chocolate or snacking.',
    brewGuide: {
      method: 'Hot Chocolate or Chunks',
      dose: '30g (2 squares)',
      waterTemp: '85 °C in milk or water',
      time: '2 min stirring',
      ratio: '1:6',
    },
  },
  'kallpa-choco-75': {
    name: '75% Dark Chocolate Piura (85g)',
    badge: 'PIURA ORIGIN',
    chipLabel: '75% CACAO',
    process: 'Bean-to-Bar',
    tastingNotes: ['White Cacao', 'Red Berries', 'Cane Honey'],
    shortDescription: 'Artisan 75% white cacao bar from Alto Piura sweetened with organic panela.',
    description:
      'Crafted from world-renowned Alto Piura fine aroma cacao. Smooth, fruity, and the ideal pairing for espresso or V60.',
    brewGuide: {
      method: 'Espresso or Pour-Over Pairing',
      dose: '15g alongside your cup',
      waterTemp: 'Room temperature',
      time: 'Slow melt',
      ratio: 'To taste',
    },
  },
  'kallpa-choco-nibs': {
    name: '70% Coffee Nibs & Maras Salt Bar',
    badge: 'BARISTA EDITION',
    chipLabel: '70% CACAO',
    process: 'Bean-to-Bar',
    tastingNotes: ['Coffee Nibs', 'Maras Pink Salt', 'Caramel'],
    shortDescription: '70% Amazonian dark chocolate with roasted Fuego coffee nibs and Maras salt.',
    description:
      'A bar crafted for coffee lovers: 70% Peruvian cacao studded with crunchy Fuego Espresso nibs and mineral Maras pink salt.',
    brewGuide: {
      method: 'Energy Snack or Pairing',
      dose: '20g',
      waterTemp: 'Room temperature',
      time: 'Direct enjoyment',
      ratio: 'To taste',
    },
  },
  'kallpa-pack-cafe-cacao': {
    name: 'Ritual Pack: Selva Coffee + 100% Cacao',
    badge: 'SAVE $6.70',
    chipLabel: 'DUO PACK',
    process: 'Washed Coffee + Stone Cacao',
    tastingNotes: ['Tangerine', '100% Pure Cacao', 'Panela'],
    shortDescription: 'Pairs our best-selling Selva Alta coffee with a 200g 100% Cacao Paste bar.',
    description:
      'The ultimate Peruvian morning ritual: 250g freshly roasted Selva Alta + 200g sugar-free 100% Cacao Paste from La Convención, Cusco.',
    brewGuide: {
      method: 'Filter Coffee + Hot Cacao',
      dose: '16g coffee / 30g cacao',
      waterTemp: '92 °C',
      time: '2:45 min',
      ratio: '1:15',
    },
  },
};

export function localizeProduct(p: KallpaProduct, lang: 'es' | 'en'): KallpaProduct {
  if (lang === 'es') return p;
  const t = PRODUCT_EN[p.id];
  if (!t) return p;
  return {
    ...p,
    name: t.name,
    badge: t.badge ?? p.badge,
    chipLabel: t.chipLabel ?? p.chipLabel,
    process: t.process,
    tastingNotes: t.tastingNotes,
    shortDescription: t.shortDescription,
    description: t.description,
    brewGuide: t.brewGuide,
  };
}
