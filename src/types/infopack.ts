export type CountryCode = 'ES' | 'RO' | 'UA' | 'GE' | 'PL' | 'JO';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface CountryCohort {
  code: CountryCode;
  name: string;
  roleLabel: string;
  isHost?: boolean;
  organization: string;
  oid: string;
  city: string;
  participantsCount: number;
  ageRequirement: string;
  reimbursementLimit: string;
}

export interface GoalItem {
  id: string;
  number: string;
  title: string;
  iconName: 'compass' | 'brain' | 'book' | 'users' | 'megaphone';
  methodPreview: string;
  deliverable: string;
}

export interface OutcomeItem {
  id: string;
  title: string;
  iconName: 'compass' | 'wrench' | 'network';
  description: string;
  takeawayPoints: string[];
}

export interface VenuePhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
}

export type AirportId = 'TFN' | 'TFS';

export interface AirportRoute {
  id: AirportId;
  code: AirportId;
  name: string;
  localName: string;
  busLine: string;
  busColor: string;
  duration: string;
  frequency: string;
  distanceKm: string;
  timetableUrl: string;
  arrivalStop: string;
  arrivalStopMapsUrl: string;
  paymentNote: string;
  summary: string;
  steps: string[];
  pinXPercent: number;
  pinYPercent: number;
  accentHex: string;
}

export interface ExploreSpot {
  id: string;
  cityId: string;
  name: string;
  cityLabel: string;
  category: 'Recommended Stay' | 'Island Highlight' | 'Host Town';
  shortNote: string;
  description: string;
  image: string;
  alt: string;
  pinXPercent: number;
  pinYPercent: number;
}

export interface PackingItem {
  id: string;
  label: string;
  category: 'Documents & Health' | 'Clothing & Climate' | 'Sessions & Island' | 'Reimbursement';
  note: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CulturalPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface TeamContact {
  name: string;
  email: string;
  phone?: string;
  accentTone: 'primary' | 'tertiary';
}
