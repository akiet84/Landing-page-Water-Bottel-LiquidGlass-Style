export type WaterVariant = 'still' | 'sparkling';

export interface MineralElement {
  symbol: string;
  name: string;
  value: number;
  unit: string;
  role: string;
  color: string;
}

export interface BottleEdition {
  id: string;
  name: string;
  subtitle: string;
  volumeMl: number;
  packLabel: string;
  priceUsd: number;
  variant: WaterVariant;
  recommendedFor: string;
  servingTempC: number;
  badge?: string;
  image: string;
  tastingNotes: string;
  specifications: string[];
}

export interface TastingLayerItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'pairing' | 'source' | 'faq';
  detail: string;
  anchor: string;
}

export interface ProvenanceMilestone {
  id: string;
  year: string;
  title: string;
  elevation: string;
  summary: string;
  highlight: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface BoutiqueLocation {
  id: string;
  city: string;
  country: string;
  address: string;
  hours: string;
  service: string;
}

export const MINERAL_PROFILES: Record<
  WaterVariant,
  {
    name: string;
    origin: string;
    ph: number;
    tds: number;
    carbonation: string;
    depthMeters: number;
    filtrationYears: number;
    idealTempC: number;
    pressureBar: number;
    mouthfeel: string;
    description: string;
    elements: MineralElement[];
  }
> = {
  still: {
    name: 'Alpine Still Reserve',
    origin: 'Aiguille Blanche Aquifer, 2,480 m',
    ph: 7.8,
    tds: 142,
    carbonation: '0.0 g/L (Tranquil)',
    depthMeters: 310,
    filtrationYears: 42,
    idealTempC: 10,
    pressureBar: 0,
    mouthfeel: 'Silky, weightless finish with faint crystalline salinity.',
    description:
      'Slowly descended through ancient granite and dolomitic limestone, Emerging naturally pure with zero intervention and velvety mineral symmetry.',
    elements: [
      { symbol: 'Ca²⁺', name: 'Calcium', value: 38.4, unit: 'mg/L', role: 'Soft structural roundness', color: '#3898d4' },
      { symbol: 'Mg²⁺', name: 'Magnesium', value: 11.2, unit: 'mg/L', role: 'Delicate velvet texture', color: '#2b7bb0' },
      { symbol: 'SiO₂', name: 'Silica', value: 14.8, unit: 'mg/L', role: 'Crystalline clarity & glide', color: '#64b8e8' },
      { symbol: 'HCO₃⁻', name: 'Bicarbonate', value: 128.0, unit: 'mg/L', role: 'Gentle alkaline balance', color: '#1b5d8c' },
      { symbol: 'K⁺', name: 'Potassium', value: 1.9, unit: 'mg/L', role: 'Subtle crisp lift', color: '#7cc6ed' },
      { symbol: 'Na⁺', name: 'Sodium', value: 3.1, unit: 'mg/L', role: 'Ultra-low dietary profile', color: '#9ed7f3' },
    ],
  },
  sparkling: {
    name: 'Glacier Sparkling Reserve',
    origin: 'Deep Karst Spring, 2,610 m',
    ph: 7.4,
    tds: 218,
    carbonation: '4.6 g/L (Micro-effervescent)',
    depthMeters: 390,
    filtrationYears: 58,
    idealTempC: 7,
    pressureBar: 3.8,
    mouthfeel: 'Lace-fine pinpoint pearls that lift aromatics and cleanse the palate.',
    description:
      'Harmoniously infused with naturally captured volcanic CO₂, crafting persistent champagne-fine bubbles tailored for gastronomy and vintage spirits.',
    elements: [
      { symbol: 'Ca²⁺', name: 'Calcium', value: 52.6, unit: 'mg/L', role: 'Bright mineral spine', color: '#1d72a8' },
      { symbol: 'Mg²⁺', name: 'Magnesium', value: 18.4, unit: 'mg/L', role: 'Crisp electric finish', color: '#3ba2e0' },
      { symbol: 'SiO₂', name: 'Silica', value: 16.1, unit: 'mg/L', role: 'Luminous palate polish', color: '#5ec1f2' },
      { symbol: 'HCO₃⁻', name: 'Bicarbonate', value: 164.0, unit: 'mg/L', role: 'Balanced acidity buffer', color: '#0f4c75' },
      { symbol: 'K⁺', name: 'Potassium', value: 2.6, unit: 'mg/L', role: 'Vibrant aromatic carry', color: '#79c9f0' },
      { symbol: 'Na⁺', name: 'Sodium', value: 4.8, unit: 'mg/L', role: 'Restrained maritime trace', color: '#a2d9f7' },
    ],
  },
};

export const BOTTLE_EDITIONS: BottleEdition[] = [
  {
    id: 'table-350-still',
    name: 'Table 350 ml',
    subtitle: 'Alpine Still Reserve',
    volumeMl: 350,
    packLabel: 'Case of 12 glass bottles',
    priceUsd: 68,
    variant: 'still',
    recommendedFor: 'Private study, espresso pairing, tasting rooms',
    servingTempC: 10,
    image: '/images/still-reserve.jpg',
    tastingNotes: 'Whisper-soft minerality designed to accompany delicate white teas and single-origin espresso.',
    specifications: ['Fluted flint crystal glass', 'Brushed aluminum tamper seal', 'UV-shielded shipping cradle'],
  },
  {
    id: 'sommelier-750-still',
    name: 'Sommelier 750 ml',
    subtitle: 'Alpine Still Reserve',
    volumeMl: 750,
    packLabel: 'Case of 6 glass bottles',
    priceUsd: 92,
    variant: 'still',
    recommendedFor: 'Fine dining tables, white Burgundy & crudo',
    servingTempC: 9,
    badge: 'Iconic',
    image: '/images/still-reserve.jpg',
    tastingNotes: 'Long, crystalline finish with a supple silica glide that reveals subtle floral harmonics.',
    specifications: ['Hand-numbered collar batch', 'Weighted glacial marble punt', 'Zero-plastic cork gasket'],
  },
  {
    id: 'sommelier-750-sparkling',
    name: 'Sommelier 750 ml',
    subtitle: 'Glacier Sparkling Reserve',
    volumeMl: 750,
    packLabel: 'Case of 6 cobalt bottles',
    priceUsd: 98,
    variant: 'sparkling',
    recommendedFor: 'Oysters, aged Champagne & rich sauces',
    servingTempC: 7,
    badge: 'Pure',
    image: '/images/sparkling-reserve.jpg',
    tastingNotes: 'Silken, persistent micro-bubbles that refresh the palate without masking vintage tannins.',
    specifications: ['Cobalt optical glass filter', 'Precision 3.8 bar closure', 'Source-bottled at 2,610 m'],
  },
  {
    id: 'collectors-crate',
    name: 'Collector’s Crate',
    subtitle: '3 Still + 3 Sparkling • 750 ml',
    volumeMl: 750,
    packLabel: 'Numbered Alpine Oak Chest',
    priceUsd: 185,
    variant: 'sparkling',
    recommendedFor: 'Executive gifting, private cellars, soirées',
    servingTempC: 8,
    badge: '2026',
    image: '/images/hero-bottle.jpg',
    tastingNotes: 'Our complete seasonal allocation pairing tranquil glacier stillness with vibrant deep-karst sparkle.',
    specifications: ['FSC-certified frosted oak box', 'Includes engraved tasting card', 'Priority courier dispatch'],
  },
];

export const PAIRING_GUIDE_ITEMS: TastingLayerItem[] = [
  {
    id: 'pair-oysters',
    title: 'Raw Oysters & Crudo',
    subtitle: 'Glacier Sparkling • 6°C',
    category: 'pairing',
    detail: 'High micro-effervescence lifts saline brightness and leaves a crisp mineral contour.',
    anchor: 'ritual',
  },
  {
    id: 'pair-espresso',
    title: 'Single-Origin Espresso',
    subtitle: 'Alpine Still • 12°C',
    category: 'pairing',
    detail: 'Low TDS resets olfactory receptors between aromatic pulls without metallic bitterness.',
    anchor: 'ritual',
  },
  {
    id: 'pair-burgundy',
    title: 'Aged White Burgundy',
    subtitle: 'Alpine Still • 10°C',
    category: 'pairing',
    detail: 'Balanced pH 7.8 echoes limestone terroir while softening oak-driven finishes.',
    anchor: 'ritual',
  },
  {
    id: 'pair-whisky',
    title: 'Highland Single Malt',
    subtitle: 'Alpine Still • 14°C',
    category: 'pairing',
    detail: 'Silica-soft droplets unlock honeyed esters and tempered peat aromatics.',
    anchor: 'ritual',
  },
];

export const SOURCE_LAYER_ITEMS: TastingLayerItem[] = [
  {
    id: 'src-aiguille',
    title: 'Aiguille Blanche Aquifer',
    subtitle: '2,480 m • Haute-Savoie',
    category: 'source',
    detail: 'Protected 4,200-hectare glacial catchment zone sealed beneath impermeable granite.',
    anchor: 'heritage',
  },
  {
    id: 'src-karst',
    title: 'Deep Karst Spring',
    subtitle: '2,610 m • 58-Year Cycle',
    category: 'source',
    detail: 'Natural pressure-driven upwelling rich in calcium and balanced bicarbonates.',
    anchor: 'heritage',
  },
  {
    id: 'src-glassworks',
    title: 'Annecy Glass Foundry',
    subtitle: 'Optical Recycled Flint',
    category: 'source',
    detail: 'Every fluted bottle is crafted from lead-free crystal glass engineered for reuse.',
    anchor: 'collection',
  },
];

export const PROVENANCE_MILESTONES: ProvenanceMilestone[] = [
  {
    id: 'origin-1892',
    year: '1892',
    title: 'Discovery of the Upper Spring',
    elevation: '2,480 m',
    summary:
      'Hydrologist Henri Valéron charted a perennial crystal stream emerging beneath the Aiguille Blanche snowfield during an autumn survey.',
    highlight: 'First glass-stoppered demijohns delivered to Geneva salons.',
  },
  {
    id: 'filtration-1934',
    year: '1934',
    title: 'Granite Sanctuary Charter',
    elevation: '4,200 ha',
    summary:
      'A permanent conservation perimeter banned agriculture, roadways, and industry across the entire glacial watershed.',
    highlight: 'Preserved under Swiss-French alpine water stewardship.',
  },
  {
    id: 'bottling-1978',
    year: '1978',
    title: 'Gravity-Fed Bottling House',
    elevation: 'Zero Pumps',
    summary:
      'Subterranean stainless arteries carry water straight into chilled glass bottles using nothing beyond natural hydrostatic pressure.',
    highlight: 'Preserves dissolved silica structure and native micro-oxygen.',
  },
  {
    id: 'modern-2026',
    year: '2026',
    title: 'Closed-Loop Optical Vessels',
    elevation: '100% Glass',
    summary:
      'Our newest fluted bottles incorporate 65% post-consumer optical cullet and are collected directly during white-glove cellar replenishment.',
    highlight: 'Independently verified carbon-neutral alpine logistics.',
  },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: 'faq-source',
    question: 'Why does VALÉRON bottle exclusively at the alpine source?',
    answer:
      'Bottling directly at 2,480–2,610 m via gravity prevents oxidation and preserves the delicate mineral balance and native pH (7.4–7.8) shaped by over four decades of glacial filtration.',
  },
  {
    id: 'faq-glass',
    question: 'Are the crystal glass bottles returnable or recyclable?',
    answer:
      'Yes. All Sommelier 750 ml and Table 350 ml bottles are fully recyclable optical flint glass. Private members in participating cities enjoy complimentary empty-crate collection upon every new allocation.',
  },
  {
    id: 'faq-serving',
    question: 'What temperature reveals the clearest tasting profile?',
    answer:
      'We recommend 10°C for Alpine Still Reserve to preserve silky silica glide, and 7°C for Glacier Sparkling Reserve to sustain delicate pinpoint effervescence without muting mineral aromatics.',
  },
  {
    id: 'faq-delivery',
    question: 'How does chilled concierge delivery work?',
    answer:
      'Every case travels inside temperature-buffered FSC crates maintained between 8°C and 14°C. Select your preferred delivery window via our interactive date reel inside the reservation dialog.',
  },
];

export const BOUTIQUE_LOCATIONS: BoutiqueLocation[] = [
  {
    id: 'geneva',
    city: 'Geneva',
    country: 'Switzerland',
    address: 'Rue du Rhône 42, 1204 Genève',
    hours: 'Mon–Sat · 09:30 – 19:00',
    service: 'Same-day cellar replenishment',
  },
  {
    id: 'paris',
    city: 'Paris',
    country: 'France',
    address: '18 Place Vendôme, 75001 Paris',
    hours: 'Mon–Sat · 10:00 – 19:30',
    service: 'Private tasting bar & custom engraving',
  },
  {
    id: 'zurich',
    city: 'Zurich',
    country: 'Switzerland',
    address: 'Bahnhofstrasse 71, 8001 Zürich',
    hours: 'Mon–Sat · 09:00 – 18:30',
    service: 'Hospitality allocation desk',
  },
  {
    id: 'tokyo',
    city: 'Tokyo',
    country: 'Japan',
    address: '6-10-1 Ginza, Chuo-ku, Tokyo',
    hours: 'Daily · 11:00 – 20:00',
    service: 'Chilled courier & tea-pairing room',
  },
];

export const SOMMELIER_PRESETS = {
  casual: { label: 'Daily Hydration', tempC: 11, glassType: 'Fluted Tumbler', cases: 1 },
  dining: { label: 'Fine Dining', tempC: 8, glassType: 'Crystal Stemware', cases: 2 },
  cellar: { label: 'Private Cellar', tempC: 7, glassType: 'Wide Burgundy Glass', cases: 4 },
};
