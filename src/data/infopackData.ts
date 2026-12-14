import type {
  AirportRoute,
  CountryCohort,
  CulturalPhoto,
  FaqItem,
  GoalItem,
  NavItem,
  OutcomeItem,
  PackingItem,
  TeamContact,
  VenuePhoto,
} from '../types/infopack';

const BASE = import.meta.env.BASE_URL;

export const ASSETS = {
  heroCover: `${BASE}assets/aistudio/hero_cover.webp`,
  projectLogo: `${BASE}assets/aistudio/project_logo.webp`,
  erasmusLogo: `${BASE}assets/aistudio/erasmus_logo.webp`,
  aboutVillage: `${BASE}assets/aistudio/about_village.webp`,
  outcomesValley: `${BASE}assets/aistudio/outcomes_valley.webp`,
  tenerifeMap: `${BASE}assets/aistudio/tenerife_map.webp`,
  venuePool: `${BASE}assets/aistudio/venue_pool.webp`,
  venueEntrance: `${BASE}assets/aistudio/venue_entrance.webp`,
  venueRoom: `${BASE}assets/aistudio/venue_room.webp`,
  venueDining: `${BASE}assets/aistudio/venue_dining.webp`,
  venueWorkshop: `${BASE}assets/aistudio/venue_workshop.webp`,
  stickerEs: `${BASE}assets/aistudio/sticker_es.webp`,
  stickerRo: `${BASE}assets/aistudio/sticker_ro.webp`,
  stickerUa: `${BASE}assets/aistudio/sticker_ua.webp`,
  stickerGe: `${BASE}assets/aistudio/sticker_ge.webp`,
  stickerPl: `${BASE}assets/aistudio/sticker_pl.webp`,
  stickerJo: `${BASE}assets/aistudio/sticker_jo.webp`,
  culturalUkraine: `${BASE}assets/aistudio/5262805801150128507_3de32073.jpg`,
  culturalGeorgia: `${BASE}assets/aistudio/5262805801150128508_93b8c513.jpg`,
  culturalBuffet: `${BASE}assets/aistudio/5262805801150128510_55b82feb.jpg`,
  culturalHeritage: `${BASE}assets/aistudio/5262805801150128506_d810ebc2.jpg`,
} as const;

export const CULTURAL_PHOTOS: CulturalPhoto[] = [
  {
    id: 'cultural-ua',
    src: ASSETS.culturalUkraine,
    alt: 'Participants in traditional Ukrainian embroidered shirts holding the Ukrainian flag during a cultural evening',
    caption: 'Traditional Attire & National Pride',
  },
  {
    id: 'cultural-ge',
    src: ASSETS.culturalGeorgia,
    alt: 'National team standing behind a traditional Georgian food table draped with the Georgian flag',
    caption: 'Culinary Tasting & National Symbols',
  },
  {
    id: 'cultural-buffet',
    src: ASSETS.culturalBuffet,
    alt: 'Participants gathered around a shared cultural evening food spread in front of a world map',
    caption: 'Shared Flavors & Community Table',
  },
  {
    id: 'cultural-heritage',
    src: ASSETS.culturalHeritage,
    alt: 'Participants in traditional shirts presenting homemade sweets and heritage drinks at cultural night',
    caption: 'Local Treats, Stories & Traditions',
  },
];

export const SOUVENIR_EXAMPLES = [
  {
    code: 'ES',
    country: 'Spain',
    label: 'Fan, Figurine & Keychain',
    image: ASSETS.stickerEs,
  },
  {
    code: 'RO',
    country: 'Romania',
    label: 'Folk Craft & Ceramics',
    image: ASSETS.stickerRo,
  },
  {
    code: 'UA',
    country: 'Ukraine',
    label: 'Pysanka, Lavender & Charm',
    image: ASSETS.stickerUa,
  },
  {
    code: 'GE',
    country: 'Georgia',
    label: 'Clay Craft & Postcard',
    image: ASSETS.stickerGe,
  },
  {
    code: 'PL',
    country: 'Poland',
    label: 'Painted Mug & Wood Craft',
    image: ASSETS.stickerPl,
  },
  {
    code: 'JO',
    country: 'Jordan',
    label: 'Lantern, Camel & Keychain',
    image: ASSETS.stickerJo,
  },
] as const;

export const BLUESEA_MAPS_URL =
  'https://www.google.com/maps/place/BLUESEA+Puerto+Resort/@28.4152175,-16.537223,17z/data=!3m1!5s0xc6a7ff56ec48a75:0xccbe8808b34cadcd!4m9!3m8!1s0xc6a7ff5569c7025:0x7fc32d4da3f584a1!5m2!4m1!1i2!8m2!3d28.4152175!4d-16.5346481!16s%2Fg%2F1vnnknn3?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D';

export const NAV_ITEMS: NavItem[] = [
  { id: 'why', label: 'About', href: '#why' },
  { id: 'participants', label: 'Participants', href: '#participants' },
  { id: 'venue', label: 'Venue', href: '#venue' },
  { id: 'travel', label: 'Travel', href: '#travel' },
  { id: 'good-to-know', label: 'Good to Know', href: '#good-to-know' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const PARTICIPANT_COUNTRIES: CountryCohort[] = [
  {
    code: 'ES',
    name: 'Spain',
    roleLabel: 'ES · HOST',
    isHost: true,
    organization: 'ASOCIACIÓN EDUCATIVA VIDA Y VALORES DE CANARIAS (AVIVACAN)',
    oid: 'E10357553',
    city: 'La Orotava, Tenerife',
    participantsCount: 3,
    ageRequirement: '3 youth workers (18+)',
    reimbursementLimit: '0 €',
  },
  {
    code: 'RO',
    name: 'Romania',
    roleLabel: 'RO',
    organization: 'Asociatia GEO CLUB',
    oid: 'E10155521',
    city: 'Corbeanca, Ilfov',
    participantsCount: 3,
    ageRequirement: '3 youth workers (18+)',
    reimbursementLimit: '0 €',
  },
  {
    code: 'UA',
    name: 'Ukraine',
    roleLabel: 'UA',
    organization: 'NGO "INFORMATIONAL HUB OF COMMUNITY DEVELOPMENT"',
    oid: 'E10337340',
    city: 'Dnipro',
    participantsCount: 3,
    ageRequirement: '3 youth workers (18+)',
    reimbursementLimit: '0 €',
  },
  {
    code: 'GE',
    name: 'Georgia',
    roleLabel: 'GE',
    organization: 'IISR International Institute for Strategic Research',
    oid: 'E10371211',
    city: 'Tbilisi',
    participantsCount: 3,
    ageRequirement: '3 youth workers (18+)',
    reimbursementLimit: '0 €',
  },
  {
    code: 'PL',
    name: 'Poland',
    roleLabel: 'PL',
    organization: 'D.G.T. POLSKA',
    oid: 'E10283695',
    city: 'Gdynia',
    participantsCount: 3,
    ageRequirement: '3 youth workers (18+)',
    reimbursementLimit: '0 €',
  },
  {
    code: 'JO',
    name: 'Jordan',
    roleLabel: 'JO',
    organization: 'United Religions Initiative Middle East & North Africa (URI MENA)',
    oid: 'E10178713',
    city: 'Amman',
    participantsCount: 3,
    ageRequirement: '3 youth workers (18+)',
    reimbursementLimit: '0 €',
  },
];

export const PROJECT_GOALS: GoalItem[] = [
  {
    id: 'self-awareness',
    number: '01',
    title: 'Deepen self-awareness of stress triggers and boundaries',
    iconName: 'compass',
    methodPreview: 'Personal Stress-Trigger Compass & Energy Audit',
    deliverable: 'Individual boundary map and early warning-signal checklist.',
  },
  {
    id: 'tools',
    number: '02',
    title: 'Equip with 15+ practical stress-management tools',
    iconName: 'brain',
    methodPreview: 'STOP Protocol, 4-7-8 Breathing & Somatic Grounding',
    deliverable: 'Hands-on mastery of 15+ replicable field techniques.',
  },
  {
    id: 'toolkit',
    number: '03',
    title: 'Co-create an open-access Well-being in Youth Work Toolkit',
    iconName: 'book',
    methodPreview: 'Toolkit Task Forces & Bring Your Own Challenge Clinics',
    deliverable: 'Public open-access facilitation manual published post-training.',
  },
  {
    id: 'trios',
    number: '04',
    title: 'Sustain transnational Peer-Support Trios',
    iconName: 'users',
    methodPreview: 'Cross-Country Check-in Agreements & Peer Coaching',
    deliverable: 'Transnational trios meeting monthly for 8 months after Tenerife.',
  },
  {
    id: 'workshops',
    number: '05',
    title: 'Run 30 local follow-up workshops in home communities',
    iconName: 'megaphone',
    methodPreview: 'Dissemination Action Planning (5 workshops per country)',
    deliverable: '30 local sessions reaching 180+ young people and youth workers.',
  },
];

export const OUTCOMES_LIST: OutcomeItem[] = [
  {
    id: 'stress-map',
    title: 'Personal Stress-Mapping Plan',
    iconName: 'compass',
    description:
      'A concrete, individualized map of your triggers, early warning signs, and recovery habits.',
    takeawayPoints: [
      'Early yellow-flag checklist before emotional exhaustion escalates',
      'Weekly boundary, digital rest, and energy protection plan',
      'Rapid 5-minute STOP and 4-7-8 reset protocol for intense workdays',
    ],
  },
  {
    id: 'toolkit-15',
    title: 'Open-Access Toolkit of 15+ Techniques',
    iconName: 'wrench',
    description:
      'A co-created Well-being in Youth Work Toolkit ready to run in 30 local follow-up workshops.',
    takeawayPoints: [
      'Field-tested workshop outlines for youth clubs, NGOs, and volunteer teams',
      'Guidance for reaching 180+ young people across 6 partner countries',
      'Published open-access resource for wider European youth networks',
    ],
  },
  {
    id: 'peer-network',
    title: 'Peer-Support Network & Youthpass',
    iconName: 'network',
    description:
      'Transnational Peer-Support Trios that sustain accountability and connection after Tenerife.',
    takeawayPoints: [
      'Monthly transnational buddy check-ins during the 8-month follow-up',
      'Official Youthpass key-competence recognition certificate',
      'Shared reflection across Spain, Poland, Romania, Ukraine, Georgia, and Jordan',
    ],
  },
];

export const VENUE_PHOTOS: VenuePhoto[] = [
  {
    id: 'pool',
    src: ASSETS.venuePool,
    alt: 'BLUESEA Puerto Resort outdoor pool surrounded by tropical palm trees and sunny balconies',
    caption: 'Pool & Palm Courtyard',
    category: 'Outdoor Rest',
  },
  {
    id: 'entrance',
    src: ASSETS.venueEntrance,
    alt: 'Main entrance and welcome sign of BLUESEA Puerto Resort in Puerto de la Cruz',
    caption: 'Resort Main Entrance',
    category: 'Arrival Point',
  },
  {
    id: 'room',
    src: ASSETS.venueRoom,
    alt: 'Bright guest room with twin beds and seating area at BLUESEA Puerto Resort',
    caption: 'Bright Guest Rooms',
    category: 'Accommodation',
  },
  {
    id: 'dining',
    src: ASSETS.venueDining,
    alt: 'Open, sunlit buffet and dining hall at BLUESEA Puerto Resort',
    caption: 'Dining & Buffet Hall',
    category: 'Full Board',
  },
  {
    id: 'workshop',
    src: ASSETS.venueWorkshop,
    alt: 'Workshop and conference room with natural daylight at BLUESEA Puerto Resort',
    caption: 'Workshop & Session Space',
    category: 'Training Hall',
  },
];

export const AIRPORT_ROUTES: Record<'TFN' | 'TFS', AirportRoute> = {
  TFN: {
    id: 'TFN',
    code: 'TFN',
    name: 'Tenerife North Airport',
    localName: 'Aeropuerto de Tenerife Norte (Ciudad de La Laguna)',
    busLine: 'Bus 30 (TITSA Direct)',
    busColor: 'Yellow Express Route',
    duration: '~25-35 min',
    frequency: 'Every 30-40 mins',
    distanceKm: '26 km east of Puerto de la Cruz',
    summary:
      'Closest airport to Puerto de la Cruz. Step outside the terminal to the TITSA guagua stop and take direct Line 30 straight to Puerto de la Cruz bus station.',
    steps: [
      'Exit arrivals at TFN and follow signs for "Guaguas / Buses" right outside Terminal ground level.',
      'Board green TITSA Guagua Line 30 towards "Puerto de la Cruz (Estación)".',
      'Ride ~30 minutes along the northern coastal highway (TF-5) to the final stop in Puerto de la Cruz.',
      'From the station, take a 7-minute taxi or 20-minute uphill walk to BLUESEA Puerto Resort (C. Aceviño, 8-10).',
    ],
    pinXPercent: 80.5,
    pinYPercent: 12.2,
    accentHex: '#E8B84B',
  },
  TFS: {
    id: 'TFS',
    code: 'TFS',
    name: 'Tenerife South Airport',
    localName: 'Aeropuerto de Tenerife Sur (Reina Sofía)',
    busLine: 'Bus 343 (TITSA Direct)',
    busColor: 'Blue Island Route',
    duration: '~75-90 min',
    frequency: 'Multiple daily departures (or 10/111 + 102/103 via Santa Cruz)',
    distanceKm: '90 km south of Puerto de la Cruz',
    summary:
      'Main international arrival airport on the southern coast. Direct TITSA Guagua Line 343 connects TFS to Puerto de la Cruz without changing buses.',
    steps: [
      'Exit TFS Arrivals directly onto the bus platform just outside the terminal doors.',
      'Look for direct TITSA Guagua Line 343 heading north to "Puerto de la Cruz" (check live times in the TITSA app).',
      'If Line 343 timing does not align, take Line 10 or 111 to Santa Cruz Interchange and transfer to Line 102 or 103 to Puerto de la Cruz.',
      'Arrive at Puerto de la Cruz Estación de Guaguas, then take a short 7-minute taxi or walk to BLUESEA Puerto Resort.',
    ],
    pinXPercent: 30.2,
    pinYPercent: 79.2,
    accentHex: '#38BDF8',
  },
};

export const PUERTO_BASE_COORDS = {
  name: 'Puerto de la Cruz',
  resort: 'BLUESEA Puerto Resort (C. Aceviño, 8-10)',
  pinXPercent: 53.6,
  pinYPercent: 19.6,
};

export const PACKING_ITEMS: PackingItem[] = [
  {
    id: 'insurance',
    label: 'Valid health insurance (EHIC or travel insurance) & personal medication',
    category: 'Documents & Health',
    note: 'Mandatory for all participants prior to departure.',
  },
  {
    id: 'id-docs',
    label: 'Valid Passport or National ID card',
    category: 'Documents & Health',
    note: 'Check passport validity (6+ months recommended for non-EU travel).',
  },
  {
    id: 'clothes',
    label: 'Comfortable clothes for indoor workshops, walks & cool evening layers',
    category: 'Clothing & Climate',
    note: 'Puerto de la Cruz averages 18-22°C in February; evenings and mountain terrain feel brisk.',
  },
  {
    id: 'swimwear',
    label: 'Swimwear for the resort pool & sturdy walking shoes',
    category: 'Clothing & Climate',
    note: 'Useful for outdoor decompression walks and nature sessions.',
  },
  {
    id: 'bottle-maps',
    label: 'Reusable water bottle, European Type-F adapter & offline maps',
    category: 'Sessions & Island',
    note: 'Download Tenerife offline in Google Maps or Maps.me and install TITSA Ten+ Móvil.',
  },
  {
    id: 'cultural-kit',
    label: 'National flag, creative cultural-night items & small souvenirs to swap',
    category: 'Sessions & Island',
    note: 'Bring small keepsakes or non-perishable snacks to share with the 6-country group.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-transfer',
    question: 'Is there an organized shuttle from the airport?',
    answer:
      'No, there is no organized group shuttle. Participants travel independently using public TITSA buses (guaguas): Bus 30 from Tenerife North (TFN) or Bus 343 from Tenerife South (TFS) directly to Puerto de la Cruz. Use the interactive airport map above to locate your arrival airport.',
  },
  {
    id: 'faq-accommodation',
    question: 'How are rooms and meals arranged at BLUESEA Puerto Resort?',
    answer:
      'Accommodation in shared rooms and full-board meals (breakfast, lunch, dinner, plus workshop coffee breaks) are covered 100% by the Erasmus+ grant with zero participation fee. Let our coordination team know by email or phone about any dietary or accessibility requests.',
  },
  {
    id: 'faq-reimbursement',
    question: 'How does Erasmus+ travel reimbursement work?',
    answer:
      'Travel costs are reimbursed after the training course up to your sending country cap (currently listed as 0 € pending final confirmation) once you submit original invoices, e-tickets, and all outbound and return boarding passes.',
  },
  {
    id: 'faq-safeguarding',
    question: 'Is this training course psychological therapy?',
    answer:
      'No. Empower & Recharge is a preventive, non-formal education mobility, not therapy. Every activity honors the "right to pass" rule, and on-site welfare support is available throughout the project.',
  },
];

export const TEAM_CONTACTS: TeamContact[] = [
  {
    name: 'Adrian Cocardan',
    email: 'meisxmaster@yahoo.com',
    phone: '+40748213791',
    accentTone: 'primary',
  },
  {
    name: 'Andrian Posteuca',
    email: 'Andrian.posteuca@gmail.com',
    phone: '+31627521569',
    accentTone: 'tertiary',
  },
];
