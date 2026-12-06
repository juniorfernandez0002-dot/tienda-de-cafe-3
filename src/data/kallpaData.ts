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
    name: 'CHAMAYO Fuego Intenso Para Pasar',
    shortTag: 'Honey Amarillo · Mucílago Solar · Chanchamayo',
    category: 'espresso',
    badge: '-20% FLASH',
    badgeColor: 'vermilion',
    origin: 'Chanchamayo, Junín',
    altitude: '1,650 msnm',
    process: 'Honey Amarillo con Mucílago Solar',
    roastLevel: 4,
    roastLabel: 'Tueste Medio-Alto',
    scaScore: 86.5,
    price: 50.6,
    compareAtPrice: 63.25,
    discountPct: 20,
    rating: 4.9,
    reviewsCount: 318,
    stockLeft: 9,
    image: '/images/chamayo/prod-01.webp',
    tastingNotes: ['Honey Amarillo', 'Mucílago Solar', 'Caramelo'],
    shortDescription: 'Café Honey Amarillo de Chanchamayo. Una variedad especial para disfrutar en cada preparación.',
    description:
      'Honey Amarillo con Mucílago Solar de Chanchamayo, Junín. Una variedad especial de 250 g para disfrutar en cada preparación.',
    flavor: { acidity: 2, body: 5, sweetness: 4, aroma: 5 },
    weightsAvailable: ['250g', '500g', '1kg'],
    brewGuide: {
      method: 'Cafetera / Moka Italiana',
      dose: '18g café molido medio-fino',
      waterTemp: '93 °C',
      time: '2:30 min',
      ratio: '1:14 (250ml agua)',
    },
  },
  {
    id: 'kallpa-selva',
    slug: 'selva-alta-chanchamayo',
    name: 'CHAMAYO Selva Alta Clásico',
    shortTag: 'Café Gourmet Blend · Chanchamayo',
    category: 'single-origin',
    badge: 'MÁS VENDIDO',
    badgeColor: 'forest',
    origin: 'Chanchamayo, Junín',
    altitude: '1,780 msnm',
    process: 'Café Gourmet Blend',
    roastLevel: 3,
    roastLabel: 'Tueste Medio Balanceado',
    scaScore: 87.2,
    price: 28.75,
    compareAtPrice: 35.9,
    discountPct: 20,
    rating: 4.9,
    reviewsCount: 412,
    stockLeft: 14,
    image: '/images/chamayo/prod-02.webp',
    tastingNotes: ['Gourmet Blend', 'Panela', 'Frutos Secos'],
    shortDescription: 'Café Gourmet Blend de Chanchamayo. Una alternativa versátil para disfrutar en casa y todos los días.',
    description:
      'Café Gourmet Blend de Chanchamayo, Junín en presentación de 250 g. Una alternativa versátil para disfrutar en casa y todos los días.',
    flavor: { acidity: 3, body: 4, sweetness: 5, aroma: 4 },
    weightsAvailable: ['250g', '500g', '1kg'],
    brewGuide: {
      method: 'Cafetera Eléctrica / Gota a Gota',
      dose: '16g café molido medio',
      waterTemp: '92 °C',
      time: '2:45 min',
      ratio: '1:15 (240ml agua)',
    },
  },
  {
    id: 'kallpa-cusco',
    slug: 'valle-sagrado-cusco',
    name: 'CHAMAYO Reserva de Altura',
    shortTag: 'Geisha Gran Reserva de Altura · Chanchamayo',
    category: 'single-origin',
    badge: 'EDICIÓN LIMITADA',
    badgeColor: 'gold',
    origin: 'Chanchamayo, Junín',
    altitude: '1,980 msnm',
    process: 'Geisha Gran Reserva de Altura',
    roastLevel: 2,
    roastLabel: 'Tueste Claro-Medio',
    scaScore: 89.5,
    price: 74.75,
    compareAtPrice: 93.4,
    discountPct: 20,
    rating: 5.0,
    reviewsCount: 164,
    stockLeft: 5,
    image: '/images/chamayo/prod-03.webp',
    tastingNotes: ['Geisha', 'Flor de Jazmín', 'Miel Floral'],
    shortDescription: 'Geisha Gran Reserva de Altura de Chanchamayo. Una variedad especial para quienes disfrutan explorar nuevos cafés.',
    description:
      'Geisha Gran Reserva de Altura de Chanchamayo, Junín en presentación de 250 g. Una variedad especial para quienes disfrutan explorar nuevos cafés.',
    flavor: { acidity: 5, body: 3, sweetness: 5, aroma: 5 },
    weightsAvailable: ['250g', '500g', '1kg'],
    brewGuide: {
      method: 'V60 / Chemex / Cafetera',
      dose: '15g café molido medio-fino',
      waterTemp: '91 °C',
      time: '2:30 min',
      ratio: '1:16 (240ml agua)',
    },
  },
  {
    id: 'kallpa-mega-pack',
    slug: 'mega-pack-degustacion-3x',
    name: 'Mega Pack Degustación CHAMAYO 3x',
    shortTag: 'Fuego + Selva Alta + Reserva (3 × 250g)',
    category: 'pack',
    badge: 'AHORRA S/ 45',
    badgeColor: 'vermilion',
    origin: 'Chanchamayo, Junín',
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
    image: '/images/chamayo/prod-04.webp',
    tastingNotes: ['Chocolate 70%', 'Mandarina', 'Durazno & Miel'],
    shortDescription: 'Llévate nuestros 3 cafés para pasar de 250g con envío gratis incluido.',
    description:
      'La mejor forma de descubrir CHAMAYO: 750g totales repartidos en Fuego Intenso, Selva Alta Clásico y Reserva de Altura.',
    flavor: { acidity: 4, body: 4, sweetness: 5, aroma: 5 },
    isPack: true,
    weightsAvailable: ['250g'],
    brewGuide: {
      method: 'Cafetera / V60 / Prensa Francesa',
      dose: '16g por taza',
      waterTemp: '92 °C',
      time: '2:45 min',
      ratio: '1:15',
    },
  },
  {
    id: 'chamayo-organico-250',
    slug: 'chamayo-organico-altura',
    name: 'CHAMAYO 100% Orgánico Para Pasar',
    shortTag: 'Caña Dulce · Naranja · Cacao Suave',
    category: 'single-origin',
    badge: 'ORGÁNICO',
    badgeColor: 'forest',
    origin: 'San Ramón, Chanchamayo',
    altitude: '1,750 msnm',
    process: 'Lavado Orgánico',
    roastLevel: 3,
    roastLabel: 'Tueste Medio',
    scaScore: 87.5,
    price: 44.0,
    compareAtPrice: 56.0,
    discountPct: 21,
    rating: 4.9,
    reviewsCount: 198,
    stockLeft: 16,
    image: '/images/chamayo/prod-06.webp',
    tastingNotes: ['Naranja Dulce', 'Panela', 'Almendra'],
    shortDescription: 'Cultivo libre de agroquímicos en bosque nublado de Chanchamayo.',
    description:
      'Café certificado orgánico de fincas familiares en San Ramón. Taza limpia, aromática y suave para tomar a cualquier hora.',
    flavor: { acidity: 3, body: 4, sweetness: 5, aroma: 4 },
    weightsAvailable: ['250g', '500g', '1kg'],
    brewGuide: {
      method: 'Cafetera Eléctrica / Prensa',
      dose: '15g café molido medio',
      waterTemp: '92 °C',
      time: '3:00 min',
      ratio: '1:15',
    },
  },
  {
    id: 'chamayo-cafetera-blend',
    slug: 'chamayo-cafetera-electrica',
    name: 'CHAMAYO Blend Cafetera Eléctrica',
    shortTag: 'Caramelo · Vainilla · Cuerpo Medio',
    category: 'drip',
    badge: 'USO DIARIO',
    badgeColor: 'gold',
    origin: 'Chanchamayo, Junín',
    altitude: '1,550 msnm',
    process: 'Lavado Clásico',
    roastLevel: 3,
    roastLabel: 'Tueste Medio',
    scaScore: 86.0,
    price: 36.0,
    compareAtPrice: 46.0,
    discountPct: 22,
    rating: 4.8,
    reviewsCount: 287,
    stockLeft: 24,
    image: '/images/chamayo/prod-07.webp',
    tastingNotes: ['Caramelo', 'Vainilla', 'Nuez'],
    shortDescription: 'Calibrado en molienda media exacta para jarras de cafetera eléctrica.',
    description:
      'Diseñado para rendir al máximo en cafeteras de filtro de 4 a 12 tazas sin tapar el filtro ni perder aroma.',
    flavor: { acidity: 2, body: 4, sweetness: 4, aroma: 4 },
    isDrip: true,
    weightsAvailable: ['250g', '500g', '1kg'],
    brewGuide: {
      method: 'Cafetera Eléctrica de Jarra',
      dose: '14g por taza (200ml)',
      waterTemp: '92 °C',
      time: 'Ciclo estándar',
      ratio: '1:15',
    },
  },
  {
    id: 'chamayo-prensa-francesa',
    slug: 'chamayo-prensa-francesa',
    name: 'CHAMAYO Prensa Francesa (Gruesa)',
    shortTag: 'Avellana · Miel Oscura · Cuerpo Sedoso',
    category: 'drip',
    badge: 'MOLIENDA GRUESA',
    badgeColor: 'ink',
    origin: 'Perené, Chanchamayo',
    altitude: '1,620 msnm',
    process: 'Semi-Lavado',
    roastLevel: 3,
    roastLabel: 'Tueste Medio-Alto',
    scaScore: 86.8,
    price: 41.0,
    compareAtPrice: 52.0,
    discountPct: 21,
    rating: 4.9,
    reviewsCount: 152,
    stockLeft: 11,
    image: '/images/chamayo/prod-08.webp',
    tastingNotes: ['Avellana', 'Miel Oscura', 'Cacao'],
    shortDescription: 'Molienda gruesa uniforme libre de finos para extracción limpia en émbolo.',
    description:
      'Molienda especial para prensa francesa que resalta los aceites naturales del grano y deja una textura cremosa sin sedimentos.',
    flavor: { acidity: 2, body: 5, sweetness: 4, aroma: 4 },
    isDrip: true,
    weightsAvailable: ['250g', '500g', '1kg'],
    brewGuide: {
      method: 'Prensa Francesa',
      dose: '18g molienda gruesa',
      waterTemp: '93 °C',
      time: '4:00 min',
      ratio: '1:14 (250ml agua)',
    },
  },
  {
    id: 'chamayo-moka-italiana',
    slug: 'chamayo-moka-italiana',
    name: 'CHAMAYO Moka Italiana Intenso',
    shortTag: 'Cacao Amargo · Melaza · Especias',
    category: 'espresso',
    badge: 'INTENSO',
    badgeColor: 'vermilion',
    origin: 'Pichanaki, Chanchamayo',
    altitude: '1,600 msnm',
    process: 'Natural al Sol',
    roastLevel: 5,
    roastLabel: 'Tueste Oscuro',
    scaScore: 86.2,
    price: 39.0,
    compareAtPrice: 50.0,
    discountPct: 22,
    rating: 4.9,
    reviewsCount: 221,
    stockLeft: 13,
    image: '/images/chamayo/prod-09.webp',
    tastingNotes: ['Cacao Amargo', 'Melaza', 'Clavo Dulce'],
    shortDescription: 'Tueste oscuro aterciopelado ideal para cafetera moka Bialetti o espresso.',
    description:
      'Molienda fina-media pensada para resistir la presión de la moka italiana sin quemarse, logrando una taza concentrada y aromática.',
    flavor: { acidity: 1, body: 5, sweetness: 3, aroma: 5 },
    weightsAvailable: ['250g', '500g', '1kg'],
    brewGuide: {
      method: 'Moka Italiana',
      dose: 'Canasta llena sin prensar',
      waterTemp: 'Agua tibia en base',
      time: '3:30 min fuego bajo',
      ratio: '1:7',
    },
  },
  {
    id: 'chamayo-honey-dorado',
    slug: 'chamayo-honey-dorado',
    name: 'CHAMAYO Proceso Honey Dorado',
    shortTag: 'Miel de Abeja · Durazno · Azúcar Rubia',
    category: 'single-origin',
    badge: 'DULZOR NATURAL',
    badgeColor: 'gold',
    origin: 'Villa Rica, Selva Central',
    altitude: '1,720 msnm',
    process: 'Honey Dorado',
    roastLevel: 3,
    roastLabel: 'Tueste Medio',
    scaScore: 88.0,
    price: 45.0,
    compareAtPrice: 58.0,
    discountPct: 22,
    rating: 5.0,
    reviewsCount: 134,
    stockLeft: 9,
    image: '/images/chamayo/prod-10.webp',
    tastingNotes: ['Miel', 'Durazno', 'Azúcar Rubia'],
    shortDescription: 'Secado con mucílago natural al sol para quienes toman café sin azúcar.',
    description:
      'Su proceso Honey conserva parte de la pulpa del fruto durante el secado, aportando un dulzor natural irresistible en métodos de goteo.',
    flavor: { acidity: 3, body: 4, sweetness: 5, aroma: 5 },
    weightsAvailable: ['250g', '500g', '1kg'],
    brewGuide: {
      method: 'V60 / Cafetera de Goteo',
      dose: '16g café molido medio',
      waterTemp: '91 °C',
      time: '2:40 min',
      ratio: '1:15',
    },
  },
  {
    id: 'chamayo-bourbon-rojo',
    slug: 'chamayo-bourbon-rojo',
    name: 'CHAMAYO Bourbon Rojo de Finca',
    shortTag: 'Frutos Rojos · Cacao · Caramelo',
    category: 'single-origin',
    badge: 'VARIETAL PURO',
    badgeColor: 'vermilion',
    origin: 'Chanchamayo, Junín',
    altitude: '1,820 msnm',
    process: 'Lavado Prolongado',
    roastLevel: 3,
    roastLabel: 'Tueste Medio',
    scaScore: 88.4,
    price: 47.0,
    compareAtPrice: 60.0,
    discountPct: 22,
    rating: 4.9,
    reviewsCount: 119,
    stockLeft: 8,
    image: '/images/chamayo/prod-11.webp',
    tastingNotes: ['Frambuesa', 'Cacao', 'Caramelo'],
    shortDescription: 'Varietal Bourbon Rojo de altura con notas frutales y final chocolatado.',
    description:
      'Lote monovarietal de cosecha tardía en Chanchamayo. Destaca por su acidez jugosa a frutos rojos y postgusto prolongado.',
    flavor: { acidity: 4, body: 4, sweetness: 5, aroma: 5 },
    weightsAvailable: ['250g', '500g'],
    brewGuide: {
      method: 'Chemex / V60 / Cafetera',
      dose: '15g café molido medio',
      waterTemp: '92 °C',
      time: '2:45 min',
      ratio: '1:15',
    },
  },
  {
    id: 'chamayo-geisha-altura',
    slug: 'chamayo-geisha-altura',
    name: 'CHAMAYO Geisha de Altura',
    shortTag: 'Bergamota · Flor de Azahar · Miel Blanca',
    category: 'single-origin',
    badge: 'MICRO-LOTE 90+',
    badgeColor: 'gold',
    origin: 'La Merced, Chanchamayo',
    altitude: '1,950 msnm',
    process: 'Lavado Experimental',
    roastLevel: 2,
    roastLabel: 'Tueste Claro',
    scaScore: 90.2,
    price: 59.0,
    compareAtPrice: 75.0,
    discountPct: 21,
    rating: 5.0,
    reviewsCount: 86,
    stockLeft: 4,
    image: '/images/chamayo/prod-12.webp',
    tastingNotes: ['Bergamota', 'Azahar', 'Miel Blanca'],
    shortDescription: 'Nuestra joya de especialidad en Chanchamayo con perfil floral elegante.',
    description:
      'Micro-lote Geisha de producción muy limitada. Recomendado exclusivamente para métodos filtrados (V60, Kalita, Chemex).',
    flavor: { acidity: 5, body: 3, sweetness: 5, aroma: 5 },
    weightsAvailable: ['250g'],
    brewGuide: {
      method: 'V60 / Kalita Wave',
      dose: '15g café molido medio-fino',
      waterTemp: '90 °C',
      time: '2:25 min',
      ratio: '1:16',
    },
  },
  {
    id: 'chamayo-duo-manana',
    slug: 'chamayo-duo-mananero-2x',
    name: 'Dúo Mañanero CHAMAYO (2 × 250g)',
    shortTag: 'Selva Alta Clásico + Fuego Intenso',
    category: 'pack',
    badge: '-24% DÚO',
    badgeColor: 'forest',
    origin: 'Chanchamayo, Junín',
    altitude: '1,650 – 1,780 msnm',
    process: 'Lavado + Honey',
    roastLevel: 3,
    roastLabel: 'Medio & Medio-Alto',
    scaScore: 87.0,
    price: 68.0,
    compareAtPrice: 89.0,
    discountPct: 24,
    rating: 4.9,
    reviewsCount: 263,
    stockLeft: 10,
    image: '/images/chamayo/prod-16.webp',
    tastingNotes: ['Mandarina', 'Chocolate 70%', 'Panela'],
    shortDescription: 'Combina un tueste medio suave y uno intenso para variar cada mañana.',
    description:
      'Incluye 1 bolsa de CHAMAYO Selva Alta (250g) y 1 bolsa de CHAMAYO Fuego Intenso (250g) recién molidas para tu cafetera.',
    flavor: { acidity: 3, body: 5, sweetness: 4, aroma: 5 },
    isPack: true,
    weightsAvailable: ['250g'],
    brewGuide: {
      method: 'Cafetera / Moka / Prensa',
      dose: '16g por taza',
      waterTemp: '92 °C',
      time: '2:45 min',
      ratio: '1:15',
    },
  },
  {
    id: 'chamayo-pack-oficina',
    slug: 'chamayo-pack-oficina-1kg',
    name: 'Pack Oficina & Cafetera 1 kg (4 × 250g)',
    shortTag: '4 Sobres Sellados · Envío Gratis',
    category: 'pack',
    badge: 'ENVÍO GRATIS',
    badgeColor: 'vermilion',
    origin: 'Chanchamayo, Junín',
    altitude: '1,650 msnm',
    process: 'Lavado + Honey',
    roastLevel: 3,
    roastLabel: 'Tueste Medio Balanceado',
    scaScore: 87.0,
    price: 129.0,
    compareAtPrice: 168.0,
    discountPct: 23,
    rating: 5.0,
    reviewsCount: 141,
    stockLeft: 8,
    image: '/images/chamayo/prod-17.webp',
    tastingNotes: ['Caramelo', 'Cacao', 'Frutos Secos'],
    shortDescription: '1 kilo completo en 4 bolsas individuales de 250g para mantener frescura.',
    description:
      'Ideal para oficinas, estudios o familias muy cafeteras. Al venir en 4 sobres separados, abres uno mientras los otros 3 conservan su aroma intacto.',
    flavor: { acidity: 3, body: 4, sweetness: 5, aroma: 5 },
    isPack: true,
    weightsAvailable: ['1kg'],
    brewGuide: {
      method: 'Cafetera Eléctrica de Oficina',
      dose: '45g por jarra de 750ml',
      waterTemp: '92 °C',
      time: 'Ciclo estándar',
      ratio: '1:16',
    },
  },
  {
    id: 'chamayo-drip-box-20',
    slug: 'chamayo-drip-box-pro-20',
    name: 'CHAMAYO Drip Box Pro (20 Sobres)',
    shortTag: '20 Filtros Individuales · Viaje y Oficina',
    category: 'drip',
    badge: 'AHORRA 25%',
    badgeColor: 'gold',
    chipLabel: 'DRIP 20x',
    origin: 'Chanchamayo, Junín',
    altitude: '1,780 msnm',
    process: 'Lavado + Honey',
    roastLevel: 3,
    roastLabel: 'Tueste Medio',
    scaScore: 87.2,
    price: 62.0,
    compareAtPrice: 82.0,
    discountPct: 24,
    rating: 5.0,
    reviewsCount: 112,
    stockLeft: 14,
    image: '/images/chamayo/prod-18.webp',
    tastingNotes: ['Caramelo', 'Mandarina', 'Chocolate'],
    shortDescription: 'Caja mensual de 20 filtros colgantes para pasar café fresco en 90 segundos.',
    description:
      'Lleva el sabor de Chanchamayo a tus viajes, hotel u oficina sin necesitar cafetera. Incluye 10 sobres Selva Alta y 10 sobres Fuego Intenso.',
    flavor: { acidity: 3, body: 4, sweetness: 5, aroma: 5 },
    isDrip: true,
    weightsAvailable: ['250g'],
    brewGuide: {
      method: 'Filtro Directo en Taza',
      dose: '1 sobre (12g)',
      waterTemp: '92 °C',
      time: '90 seg',
      ratio: '180ml agua caliente',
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
    eyebrow: 'CYBER CHAMAYO · HASTA 29% OFF',
    titleLine1: 'Tostado hoy en Perú.',
    titleLine2: 'En tu cafetera mañana.',
    subtitle:
      'Café de Chanchamayo para pasar (+86.5 pts SCA) con hasta 29% de descuento en packs y envío gratis desde S/ 99.',
    promoPill: '20% EXTRA CON CUPÓN: CHAMAYO20',
    ctaText: 'Aprovechar Ofertas Flash',
    ctaLink: '/ofertas',
    secondaryText: 'Ver Fuego Intenso',
    secondaryLink: '/producto/fuego-espresso',
    image: '/images/chamayo/prod-01.webp',
    productSlug: 'fuego-espresso',
    stockNotice: 'Quedan 9 bolsas del lote tostado el lunes',
  },
  {
    id: 'slide-pack',
    eyebrow: 'PACK MÁS VENDIDO · ENVÍO GRATIS',
    titleLine1: 'Tres perfiles de tueste.',
    titleLine2: 'Ahorra S/ 45 hoy.',
    subtitle:
      'Llévate Fuego Intenso, Selva Alta Clásico y Reserva de Altura (3 × 250g) a S/ 109.00 con envío express sin costo.',
    promoPill: 'PRECIO NORMAL S/ 154 · HOY S/ 109',
    ctaText: 'Quiero el Mega Pack',
    ctaLink: '/producto/mega-pack-degustacion-3x',
    secondaryText: 'Armar mi propio Pack',
    secondaryLink: '#pack-builder',
    image: '/images/chamayo/prod-04.webp',
    productSlug: 'mega-pack-degustacion-3x',
    stockNotice: '+529 clientes ya compraron este pack este mes',
  },
  {
    id: 'slide-cusco',
    eyebrow: 'MICRO-LOTE CHANCHAMAYO · 89.5 PTS SCA',
    titleLine1: 'Reserva de Altura.',
    titleLine2: 'Notas a durazno y miel.',
    subtitle:
      'Cultivado a 1,980 msnm en Chanchamayo. Sólo 5 bolsas disponibles de esta micro-cosecha anaeróbica.',
    promoPill: '23% DE DESCUENTO LANZAMIENTO',
    ctaText: 'Reservar Micro-Lote',
    ctaLink: '/producto/valle-sagrado-cusco',
    secondaryText: 'Explorar Catálogo',
    secondaryLink: '/tienda',
    image: '/images/chamayo/prod-03.webp',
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
  CHAMAYO20: {
    code: 'CHAMAYO20',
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
    product: 'Mega Pack Degustación CHAMAYO 3x',
    rating: 5,
    comment:
      'Llegó al día siguiente oliendo increíble. La Reserva de Altura en V60 tiene un aroma a durazno espectacular y con CHAMAYO20 me salió súper a cuenta.',
  },
  {
    id: 'rev-2',
    name: 'Rodrigo Paredes',
    city: 'Cayma, Arequipa',
    product: 'CHAMAYO Fuego Intenso Para Pasar',
    rating: 5,
    comment:
      'Por fin un café peruano para pasar que saca cuerpo grueso sin sabor quemado. Lo uso en mi cafetera italiana todas las mañanas.',
  },
  {
    id: 'rev-3',
    name: 'Valeria Quispe',
    city: 'San Isidro, Lima',
    product: 'CHAMAYO Drip Coffee Box (10 Sobres)',
    rating: 5,
    comment:
      'Me salvó las mañanas en la oficina. En 90 segundos tengo café de especialidad real de Chanchamayo sin lavar prensa ni filtros.',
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
    name: 'CHAMAYO Bold Roast Pour-Over',
    badge: '-25% FLASH',
    process: 'Golden Honey',
    tastingNotes: ['70% Dark Chocolate', 'Toffee', 'Roasted Hazelnut'],
    shortDescription: 'Rich body and sweetness crafted for moka pot, espresso, and drip brewers.',
    description:
      'Our flagship blend roasted weekly for maximum aroma, panela sweetness, and zero burnt bitterness.',
    brewGuide: {
      method: 'Drip Brewer / Moka Pot',
      dose: '18g medium-fine grind',
      waterTemp: '93 °C',
      time: '2:30 min',
      ratio: '1:14 (250ml water)',
    },
  },
  'kallpa-selva': {
    name: 'CHAMAYO Selva Alta Classic',
    badge: 'BEST SELLER',
    process: 'High-Altitude Washed',
    tastingNotes: ['Tangerine', 'Panela', 'Nuts'],
    shortDescription: 'Our house favorite: smooth, sweet, and versatile for any coffee maker.',
    description:
      'Hand-picked in Chanchamayo valley. Balanced citrus brightness and creamy body for everyday brewing.',
    brewGuide: {
      method: 'Drip Coffee Maker / V60',
      dose: '16g medium grind',
      waterTemp: '92 °C',
      time: '2:45 min',
      ratio: '1:15 (240ml water)',
    },
  },
  'kallpa-cusco': {
    name: 'CHAMAYO High-Altitude Reserve',
    badge: 'LIMITED EDITION',
    process: 'Anaerobic Natural',
    tastingNotes: ['Peach', 'Jasmine Blossom', 'Floral Honey'],
    shortDescription: 'High-altitude micro-lot with vibrant floral aroma and silky sweetness.',
    description:
      'Fermented 48 hours in whole cherry. Clean, bright, and fruity for pour-over and drip coffee makers.',
    brewGuide: {
      method: 'V60 / Chemex / Drip',
      dose: '15g medium-fine grind',
      waterTemp: '91 °C',
      time: '2:30 min',
      ratio: '1:16 (240ml water)',
    },
  },
  'kallpa-mega-pack': {
    name: 'CHAMAYO Tasting Mega Pack 3x',
    badge: 'SAVE S/ 45',
    process: 'Full Collection Pack',
    tastingNotes: ['Dark Chocolate', 'Tangerine', 'Peach & Honey'],
    shortDescription: 'Get our 3 signature 250g filter coffees with free shipping included.',
    description: '750g total across Bold Roast, Selva Alta Classic, and High-Altitude Reserve.',
    brewGuide: {
      method: 'Drip / V60 / French Press',
      dose: '16g per cup',
      waterTemp: '92 °C',
      time: '2:45 min',
      ratio: '1:15',
    },
  },
  'kallpa-drip-box': {
    name: 'CHAMAYO Drip Coffee Box (10 Pouches)',
    badge: 'HANDY',
    chipLabel: 'DRIP 10x',
    process: 'High-Altitude Washed',
    tastingNotes: ['Caramel', 'Tangerine', 'Nuts'],
    shortDescription: '10 single-serve pour-over filters ready in 90 seconds anywhere.',
    description: 'Freshly ground specialty coffee sealed in individual hanging drip filters.',
    brewGuide: {
      method: 'Direct Mug Drip Filter',
      dose: '1 pouch (12g)',
      waterTemp: '92 °C',
      time: '90 sec',
      ratio: '180ml hot water',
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
