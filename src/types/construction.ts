export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  scope: string[];
  isTurnkey: boolean;
  highlightBadge?: string;
}

export interface TransformationProject {
  id: string;
  title: string;
  subtitle: string;
  category: 'Residential' | 'Commercial' | 'Suburban' | 'Roofing';
  location: string;
  timeline: string;
  scope: string;
  plansStatus: string;
  beforeLabel: string;
  afterLabel: string;
  beforeDescription: string;
  afterDescription: string;
  beforeImage: string;
  afterImage: string;
  keySpecs: string[];
}

export interface ProjectShowcase {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Roofing' | 'Finishes';
  location: string;
  timeline: string;
  description: string;
  image: string;
  tags: string[];
  scope: string;
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  durationEstimate: string;
}

export interface RegionalHub {
  region: string;
  provinces: string[];
  primaryHub: string;
  suburbs: string[];
  teamFocus: string;
  badge: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  location: string;
  projectType: string;
  quote: string;
  date: string;
  rating: number;
  verifiedSource: string;
}

export interface CompanyInfo {
  legalName: string;
  shortName: string;
  tagline: string;
  founder: string;
  founderRole: string;
  establishedYear: number;
  phone: string;
  phoneFormatted: string;
  whatsappNumber: string;
  email: string;
  physicalAddress: {
    complex: string;
    street: string;
    estate: string;
    region: string;
    country: string;
  };
  licenses: {
    pirb: string;
    nhbrc: string;
    insurance: string;
  };
  licensing: {
    pirbRegistered: boolean;
    nhbrcRegistered: boolean;
    nhbrcRegNumber: string;
    nhbrcInProgress: boolean;
    outsuranceCover: boolean;
    publicLiabilityAmount: string;
  };
  founderStory: {
    experienceYears: number;
    roots: string;
    fatherLegacy: string;
    johannesburgBaseYears: number;
    expansionToCapeTownYear: number;
  };
  workingHours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
}
