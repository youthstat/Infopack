import type {
  AirportRoute,
  CountryCohort,
  CulturalPhoto,
  ExploreSpot,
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
  titsaBus: `${BASE}assets/aistudio/______________2026-12-14_204634_fe09b506.png`,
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
  exploreSantaCruz: `${BASE}assets/aistudio/Santa_Cruz_de_Tenerife_09fd7958.jpg`,
  exploreLosCristianos: `${BASE}assets/aistudio/download__4__af101141.jpg`,
  exploreBuenavista: `${BASE}assets/aistudio/download__1__4ede87b3.jpg`,
  exploreTeide: `${BASE}assets/aistudio/Teide_d9f18927.jpg`,
  exploreTajao: `${BASE}assets/aistudio/download__3__0c94087e.jpg`,
  explorePlayaJardin: `${BASE}assets/aistudio/__Qu__ver_y_hacer_en_el_Puerto_de_la_Cruz___Travelling_to_live_c9d9f8d3.jpg`,
  exploreAgathaStairs: `${BASE}assets/aistudio/download_0de5c6f9.jpg`,
  explorePuertoOldTown: `${BASE}assets/aistudio/Colourful_houses_and_palm_trees_in_Puerto_de_la_Cruz_town_in_Tenerife__Spain_f9530c1f.jpg`,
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

export const LA_PAZ_MAPS_URL = 'https://maps.app.goo.gl/9sV2fsjUtW9e1S2r8';

export const MOOVIT_LINE_30_URL =
  'https://moovitapp.com/index/en/public_transit-time-30-Tenerife-1422-11388-1070689-3593259-0';

export const MOOVIT_LINE_343_URL =
  'https://moovitapp.com/index/en/public_transit-line-343-Tenerife-1422-11388-469329-1';

export const NAV_ITEMS: NavItem[] = [
  { id: 'why', label: 'About', href: '#why' },
  { id: 'participants', label: 'Participants', href: '#participants' },
  { id: 'venue', label: 'Venue', href: '#venue' },
  { id: 'travel', label: 'Travel', href: '#travel' },
  { id: 'explore', label: 'Free Days', href: '#explore' },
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
    reimbursementLimit: '0 EUR',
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
    reimbursementLimit: '395 EUR',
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
    reimbursementLimit: '580 EUR',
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
    reimbursementLimit: '580 EUR',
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
    reimbursementLimit: '395 EUR',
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
    reimbursementLimit: '580 EUR',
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
    busLine: 'Direct Bus Line 30',
    busColor: 'TITSA Direct Express',
    duration: '~30 min (depending on traffic)',
    frequency: 'Frequent daily departures',
    distanceKm: '26 km east of Puerto de la Cruz',
    timetableUrl: MOOVIT_LINE_30_URL,
    arrivalStop: 'La Paz (Puerto de la Cruz)',
    arrivalStopMapsUrl: LA_PAZ_MAPS_URL,
    paymentNote: 'Pay contactless (debit/credit card inside the bus) or in cash at the driver. Always keep your ticket/receipt.',
    summary:
      'Closest airport to Puerto de la Cruz. Take direct TITSA Bus Line 30 (~30 minutes) and get off at "La Paz" stop, just a few minutes walk from the hotel.',
    steps: [
      'Exit arrivals at TFN to the TITSA bus stop right outside the terminal.',
      'Board direct Bus Line 30 heading towards Puerto de la Cruz.',
      'Pay contactless by card inside the bus or in cash at the driver (keep any ticket/receipt).',
      'Get off at "La Paz" station in Puerto de la Cruz, a few minutes walk to BLUESEA Puerto Resort.',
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
    busLine: 'Direct Bus Line 343',
    busColor: 'TITSA Direct Island Route',
    duration: '~90 min (depending on traffic)',
    frequency: 'Direct daily departures (check Moovit schedule)',
    distanceKm: '90 km south of Puerto de la Cruz',
    timetableUrl: MOOVIT_LINE_343_URL,
    arrivalStop: 'La Paz (Puerto de la Cruz)',
    arrivalStopMapsUrl: LA_PAZ_MAPS_URL,
    paymentNote: 'Pay contactless (debit/credit card inside the bus) or in cash at the driver. Always keep your ticket/receipt.',
    summary:
      'Main international arrival airport in the south. Take direct TITSA Bus Line 343 (~90 minutes depending on traffic) straight to "La Paz" stop in Puerto de la Cruz.',
    steps: [
      'Exit TFS Arrivals directly onto the bus platform outside the terminal doors.',
      'Board direct Bus Line 343 heading north to Puerto de la Cruz.',
      'Pay contactless by card inside the bus or in cash at the driver (keep any ticket/receipt).',
      'Get off at "La Paz" station in Puerto de la Cruz, just a few minutes walk from BLUESEA Puerto Resort.',
    ],
    pinXPercent: 30.2,
    pinYPercent: 79.2,
    accentHex: '#38BDF8',
  },
};

export const PUERTO_BASE_COORDS = {
  name: 'Puerto de la Cruz',
  resort: 'BLUESEA Puerto Resort · Near "La Paz" Bus Stop',
  pinXPercent: 53.6,
  pinYPercent: 19.6,
};

export const EXPLORE_SPOTS: ExploreSpot[] = [
  {
    id: 'santa-cruz',
    cityId: 'santa-cruz',
    name: 'Santa Cruz de Tenerife',
    cityLabel: 'Santa Cruz de Tenerife · East Coast',
    category: 'Recommended Stay',
    shortNote: 'Island capital & Auditorio de Tenerife',
    description:
      'The vibrant capital of Tenerife, offering lively palm boulevards, seaside architecture like the Auditorio de Tenerife, museums, and effortless island bus links.',
    image: ASSETS.exploreSantaCruz,
    alt: 'Sunny boulevard in Santa Cruz de Tenerife with historic clock towers, palm trees, mountains, and the white Auditorio de Tenerife',
    pinXPercent: 86.5,
    pinYPercent: 18.8,
  },
  {
    id: 'buenavista',
    cityId: 'buenavista',
    name: 'Buenavista del Norte',
    cityLabel: 'Buenavista del Norte · North-West Coast',
    category: 'Recommended Stay',
    shortNote: 'Volcanic cliffs & wild Atlantic nature',
    description:
      'A peaceful north-western corner surrounded by dramatic volcanic cliffs, lush green slopes, black-sand coves, and coastal trails toward Punta de Teno.',
    image: ASSETS.exploreBuenavista,
    alt: 'Dramatic black volcanic sand beach beneath lush green cliffs and Atlantic waves near Buenavista del Norte',
    pinXPercent: 10.2,
    pinYPercent: 31.0,
  },
  {
    id: 'los-cristianos',
    cityId: 'los-cristianos',
    name: 'Los Cristianos',
    cityLabel: 'Los Cristianos · South Coast',
    category: 'Recommended Stay',
    shortNote: 'Sandy beaches & sunny harbour',
    description:
      'Popular southern seaside town known for golden sandy beaches, sunny waterfront promenades, coastal cafés, and relaxed ocean views.',
    image: ASSETS.exploreLosCristianos,
    alt: 'Sunny southern Tenerife marina with white coastal buildings, yachts, and deep blue Atlantic water near Los Cristianos',
    pinXPercent: 22.0,
    pinYPercent: 82.0,
  },
  {
    id: 'teide',
    cityId: 'teide',
    name: 'Mount Teide',
    cityLabel: 'Teide National Park · Central Island',
    category: 'Island Highlight',
    shortNote: 'Volcanic peak at 3,715 m',
    description:
      'Spain’s highest volcanic peak rising from a dramatic UNESCO caldera, famous for golden-hour light, volcanic trails, and stargazing above the clouds.',
    image: ASSETS.exploreTeide,
    alt: 'Snow-dusted peak of Mount Teide glowing in warm golden-hour sunlight above Tenerife',
    pinXPercent: 54.8,
    pinYPercent: 31.2,
  },
  {
    id: 'arco-de-tajao',
    cityId: 'arco-de-tajao',
    name: 'Arco de Tajao',
    cityLabel: 'Tajao (Arico) · South-East Coast',
    category: 'Island Highlight',
    shortNote: 'Natural volcanic stone arch',
    description:
      'A striking natural volcanic rock bridge carved by wind and time amidst native Canary Islands candelabra cacti in sunny south-eastern Tenerife.',
    image: ASSETS.exploreTajao,
    alt: 'Hiker standing atop the natural volcanic stone arch of Arco de Tajao framed by wild cacti',
    pinXPercent: 57.5,
    pinYPercent: 69.5,
  },
  {
    id: 'playa-jardin',
    cityId: 'puerto-de-la-cruz',
    name: 'Playa Jardín & Punta Brava',
    cityLabel: 'Puerto de la Cruz · North Coast',
    category: 'Host Town',
    shortNote: 'Colourful coast & black sand',
    description:
      'Painted Canarian waterfront homes overlooking dark volcanic sand and Atlantic surf, an easy stroll from our host venue in Puerto de la Cruz.',
    image: ASSETS.explorePlayaJardin,
    alt: 'Colourful seaside houses overlooking a black volcanic sand beach and turquoise surf in Puerto de la Cruz',
    pinXPercent: 53.6,
    pinYPercent: 19.6,
  },
  {
    id: 'agatha-stairs',
    cityId: 'puerto-de-la-cruz',
    name: 'Agatha Christie Stairs',
    cityLabel: 'Puerto de la Cruz · Paseo de San Amaro',
    category: 'Host Town',
    shortNote: 'Painted literary steps',
    description:
      'Colourful staircase in Puerto de la Cruz inscribed with Agatha Christie’s novel titles and draped in blooming coastal bougainvillea.',
    image: ASSETS.exploreAgathaStairs,
    alt: 'Colourful painted steps inscribed with Agatha Christie book titles beneath flowering trees in Puerto de la Cruz',
    pinXPercent: 53.6,
    pinYPercent: 19.6,
  },
  {
    id: 'puerto-old-town',
    cityId: 'puerto-de-la-cruz',
    name: 'Puerto de la Cruz Old Town',
    cityLabel: 'Puerto de la Cruz · Historic Quarter',
    category: 'Host Town',
    shortNote: 'Palm-lined streets & plazas',
    description:
      'Vibrant ochre and cobalt facades lined with tall palms, sunlit terraces, and peaceful evening walking streets near BLUESEA Puerto Resort.',
    image: ASSETS.explorePuertoOldTown,
    alt: 'Row of tall palm trees beside brightly painted traditional Canarian houses in Puerto de la Cruz',
    pinXPercent: 53.6,
    pinYPercent: 19.6,
  },
];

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
      'No, there is no organized group shuttle. Take direct TITSA Bus Line 30 (~30 min) from Tenerife North (TFN) or direct Bus Line 343 (~90 min) from Tenerife South (TFS) to the "La Paz" station in Puerto de la Cruz, just a few minutes walk from the hotel. Pay contactless by card inside the bus or cash at the driver, and keep your receipt.',
  },
  {
    id: 'faq-accommodation',
    question: 'How are rooms and meals arranged at BLUESEA Puerto Resort?',
    answer:
      'Accommodation in shared rooms and full-board meals (breakfast, lunch, dinner, plus workshop coffee breaks) are covered 100% by the Erasmus+ grant during project dates (13-20 Feb 2027) with zero participation fee. Extra-day stays before or after are self-funded.',
  },
  {
    id: 'faq-reimbursement',
    question: 'How does Erasmus+ travel reimbursement work & can I combine flights?',
    answer:
      'Travel is reimbursed up to your country limit: 395 EUR (Poland, Romania) and 580 EUR (Georgia, Jordan, Ukraine), including local bus/train transit to your departure airport and from TFN/TFS to Tenerife. You may combine 2+ flight bookings via mainland Spain (e.g. Barcelona, Madrid, Valencia, Malaga) and use up to max. 6 extra days across Spain & Tenerife (extra-day stay expenses are self-funded). Keep all e-tickets, invoices, arrival/return boarding passes, and local transport tickets.',
  },
  {
    id: 'faq-free-day',
    question: 'Are organized tours included, or is there a free day?',
    answer:
      'The programme does not include organized group tours or excursions. However, 19 Feb 2027 is set aside as a free day, and we recommend arriving or departing with 2–3 extra days (self-funded) so you can enjoy sightseeing around Tenerife at your own pace.',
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
