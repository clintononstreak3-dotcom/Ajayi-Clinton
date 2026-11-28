export type ServiceCategory =
  | 'all'
  | 'sauna'
  | 'contrast'
  | 'baths'
  | 'bodywork';

export interface SpaService {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  duration: string;
  temperature: string;
  price: number;
  outcome: string;
  description: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  spotsRemaining?: number;
}

export interface RitualAddon {
  id: string;
  label: string;
  detail: string;
  price: number;
}

export interface ThermalStage {
  step: string;
  title: string;
  subtitle: string;
  temp: string;
  duration: string;
  physiology: string;
  guidance: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  ritual: string;
  ritualId: string;
  visitDate: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_nordic_sauna_1795838800446.jpg';
export const SUITE_IMAGE = '/src/assets/images/suite_private_sanctuary_1795838803994.jpg';

export const SPA_SERVICES: SpaService[] = [
  {
    id: 'aufguss-wood-sauna',
    title: 'Wood-Fired Aufguss Ritual',
    category: 'sauna',
    categoryLabel: 'Sauna & Heat',
    duration: '75 min',
    temperature: '92°C',
    price: 95,
    outcome: 'Deep Heat',
    description:
      'Guided multi-round steam infusion over glowing olivine basalt stones using crushed juniper, wild birch oil, and rhythmic towel circulation.',
    image: '/src/assets/images/service_wood_sauna_1795838801376.jpg',
    imageAlt: 'Brushed copper ladle pouring spring water onto glowing black volcanic sauna stones with rising steam',
    featured: true,
    spotsRemaining: 3,
  },
  {
    id: 'glacial-contrast-circuit',
    title: 'Glacial Basalt Contrast Circuit',
    category: 'contrast',
    categoryLabel: 'Cold & Contrast',
    duration: '90 min',
    temperature: '90°C / 4°C',
    price: 115,
    outcome: 'Recharge',
    description:
      'Unrestricted rotation between our panoramic cedar sauna, 4°C mineral basalt plunge pool, and heated slate reflection deck.',
    image: '/src/assets/images/service_cold_plunge_1795838801607.jpg',
    imageAlt: 'Sunken monolithic black basalt cold plunge pool with crystal-clear chilled mineral water and cedar decking',
    featured: true,
    spotsRemaining: 4,
  },
  {
    id: 'hinoki-botanical-soak',
    title: 'Carved Stone Botanical Soak',
    category: 'baths',
    categoryLabel: 'Botanical Baths',
    duration: '60 min',
    temperature: '40°C',
    price: 165,
    outcome: 'Restore',
    description:
      'Private monolithic granite soaking vessel steeped with fresh eucalyptus boughs, hinoki cypress shavings, and sea-magnesium salts.',
    image: '/src/assets/images/service_botanical_bath_1795838802440.jpg',
    imageAlt: 'Carved dark stone soaking tub filled with steaming mineral water, fresh eucalyptus, and hinoki wood floaters',
    featured: true,
    spotsRemaining: 2,
  },
  {
    id: 'basalt-deep-bodywork',
    title: 'Nordic Basalt & Fascia Bodywork',
    category: 'bodywork',
    categoryLabel: 'Bodywork',
    duration: '90 min',
    temperature: '48°C Stones',
    price: 230,
    outcome: 'Release',
    description:
      'Slow, deliberate myofascial release combining heated river basalt stones with warm cold-pressed sea buckthorn and pine needle balm.',
    image: '/src/assets/images/service_massage_bodywork_1795838802625.jpg',
    imageAlt: 'Minimalist linen spa massage table with smooth dark river basalt stones and amber apothecary oil bottles',
    featured: true,
  },
  {
    id: 'private-cedar-sanctuary',
    title: 'Private Cedar Sanctuary (Up to 4 Guests)',
    category: 'sauna',
    categoryLabel: 'Private Suite',
    duration: '150 min',
    temperature: '88°C / 5°C',
    price: 490,
    outcome: 'Private Retreat',
    description:
      'Exclusive reservation of our charred-timber pavilion featuring a dedicated Finnish sauna, private basalt plunge, stone hearth, and tea service.',
    spotsRemaining: 1,
  },
  {
    id: 'twilight-sound-sauna',
    title: 'Twilight Sound & Breath Session',
    category: 'contrast',
    categoryLabel: 'Cold & Contrast',
    duration: '75 min',
    temperature: '78°C / 6°C',
    price: 125,
    outcome: 'Nervous System Reset',
    description:
      'Low-temperature aromatic cedar heat paired with resonant bronze singing bowls, coherent breathwork, and a guided 90-second cold immersion.',
  },
  {
    id: 'peat-mineral-wrap',
    title: 'Moor Peat & Salt Scrub Immersion',
    category: 'baths',
    categoryLabel: 'Botanical Baths',
    duration: '75 min',
    temperature: '42°C',
    price: 195,
    outcome: 'Detoxify',
    description:
      'Mineral-dense Nordic moor mud application followed by a warm herbal mist rain shower and 30-minute stone tub recovery.',
  },
  {
    id: 'lymphatic-cedar-brush',
    title: 'Dry Brushing & Cranial Release',
    category: 'bodywork',
    categoryLabel: 'Bodywork',
    duration: '60 min',
    temperature: 'Ambient 24°C',
    price: 175,
    outcome: 'Clarity',
    description:
      'Full-body natural bristle lymphatic stimulation, warm rosemary scalp therapy, and jaw-neck tension decompression.',
  },
];

export const RITUAL_ADDONS: RitualAddon[] = [
  {
    id: 'birch-vihta',
    label: 'Fresh Birch Vihta Whisking',
    detail: 'Steamed silver birch boughs for circulation stimulation',
    price: 35,
  },
  {
    id: 'elixir-flight',
    label: 'Chaga & Sea Buckthorn Elixir Flight',
    detail: 'Three warm & chilled Nordic botanical infusions',
    price: 24,
  },
  {
    id: 'linen-robe',
    label: 'Waffle Linen Robe & Slippers Rental',
    detail: 'Heated heavy-weave Belgian linen set',
    price: 18,
  },
];

export const THERMAL_STAGES: ThermalStage[] = [
  {
    step: '01',
    title: 'Heat — Wood-Fired Cedar Sauna',
    subtitle: 'Vasodilation & Deep Muscular Release',
    temp: '88°C – 94°C',
    duration: '12 – 15 min',
    physiology:
      'Dry radiant heat from volcanic olivine stones elevates core skin temperature, widens peripheral blood vessels, and initiates profound parasympathetic down-regulation.',
    guidance:
      'Begin with a warm rinsing shower, dry skin thoroughly, and settle onto the middle cedar tier as herbal steam settles across the cabin.',
  },
  {
    step: '02',
    title: 'Cold — Glacial Basalt Plunge',
    subtitle: 'Norepinephrine Surge & Vagal Tone',
    temp: '4°C – 6°C',
    duration: '60 – 120 sec',
    physiology:
      'Controlled cold water immersion constricts blood vessels, flushes metabolic fatigue, and triggers a clean 250% elevation in mood-stabilizing catecholamines.',
    guidance:
      'Enter calmly down the carved basalt steps up to the collarbone. Focus on slow four-second nasal inhales and six-second exhales.',
  },
  {
    step: '03',
    title: 'Rest — Hearth & Botanical Lounge',
    subtitle: 'Cardiovascular Equilibrium',
    temp: '22°C Ambient',
    duration: '15 – 20 min',
    physiology:
      'Reclining beside low radiant hearth warmth allows heart rate variability to rebound above baseline while electrolytes and mineral fluids restore balance.',
    guidance:
      'Wrap in warmed heavy linen on a slate-side daybed with wild nettle and pine-needle infusion before beginning your second cycle.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Moving from the ninety-degree juniper steam straight into the black basalt plunge completely reset my sleep cycle after two weeks of transatlantic travel.',
    author: 'Henrik Lindqvist',
    role: 'Principal Architect, Studio Nord',
    ritual: 'Glacial Basalt Contrast Circuit',
    ritualId: 'glacial-contrast-circuit',
    visitDate: 'Nov 2026',
  },
  {
    id: 't2',
    quote:
      'Nothing feels rushed or clinical. We booked the Private Cedar Sanctuary for four colleagues and spent two and a half hours in absolute quiet beside the hearth.',
    author: 'Claire Beaumont',
    role: 'Endurance Performance Coach',
    ritual: 'Private Cedar Sanctuary',
    ritualId: 'private-cedar-sanctuary',
    visitDate: 'Nov 2026',
  },
  {
    id: 't3',
    quote:
      'The hot river basalt bodywork melted chronic shoulder strain I had carried all winter. Every detail—from the linen weight to the chaga tea—feels deliberate.',
    author: 'Maren Solberg',
    role: 'Soloist Cellist, Bergen Philharmonic',
    ritual: 'Nordic Basalt & Fascia Bodywork',
    ritualId: 'basalt-deep-bodywork',
    visitDate: 'Oct 2026',
  },
  {
    id: 't4',
    quote:
      'The evening Aufguss master swept wild birch steam across the room with surgical calm. Twelve guests in complete silence—easily the finest sauna ritual outside Helsinki.',
    author: 'Mikko Vesterinen',
    role: 'Industrial Designer, Tampere',
    ritual: 'Wood-Fired Aufguss Ritual',
    ritualId: 'aufguss-wood-sauna',
    visitDate: 'Oct 2026',
  },
  {
    id: 't5',
    quote:
      'Steeping in the carved granite tub surrounded by fresh eucalyptus and hinoki while rain fell outside the timber courtyard felt like stepping out of time.',
    author: 'Sora Takahashi',
    role: 'Ceramicist & Gallery Director',
    ritual: 'Carved Stone Botanical Soak',
    ritualId: 'hinoki-botanical-soak',
    visitDate: 'Oct 2026',
  },
  {
    id: 't6',
    quote:
      'Guided breathwork inside gentle 78°C cedar heat made my first 90-second cold immersion feel effortless rather than punishing.',
    author: 'Daniel Okafor',
    role: 'Sports Medicine Physician',
    ritual: 'Twilight Sound & Breath Session',
    ritualId: 'twilight-sound-sauna',
    visitDate: 'Sep 2026',
  },
];

export const TIME_SLOTS = [
  '08:00',
  '10:00',
  '12:30',
  '15:00',
  '17:30',
  '19:30',
];
