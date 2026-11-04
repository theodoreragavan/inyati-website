import {
  CompanyInfo,
  ServiceItem,
  TransformationProject,
  ProjectShowcase,
  ProcessStep,
  RegionalHub,
  Testimonial,
} from '../types/construction.ts';

export const inyatiCompanyInfo: CompanyInfo = {
  legalName: 'Inyati Turnkey Construction and Maintenance (Pty) Ltd',
  shortName: 'Inyati Turnkey Construction',
  tagline: 'You dream it. We build it.',
  founder: 'Yathin Maharaj',
  founderRole: 'Managing Director & Master Builder',
  establishedYear: 2008,
  phone: '0760887418',
  phoneFormatted: '+27 76 088 7418',
  whatsappNumber: '27760887418',
  email: 'inyatiprojects06@gmail.com',
  physicalAddress: {
    complex: 'Burgundy Luxury Apartments',
    street: 'Viridian Street',
    estate: 'Burgundy Estate',
    region: 'Western Cape',
    country: 'South Africa',
  },
  licenses: {
    pirb: 'PIRB Registered Contractor (Plumbing Industry Registration Board)',
    nhbrc: 'NHBRC Enrollment in Progress (National Home Builders Registration Council)',
    insurance: 'Fully Insured with OUTsurance Public Liability Protection',
  },
  licensing: {
    pirbRegistered: true,
    nhbrcInProgress: true,
    outsuranceCover: true,
    publicLiabilityAmount: 'R5,000,000',
  },
  founderStory: {
    experienceYears: 16,
    roots: 'Durban hardware supplier legacy to 20-year Johannesburg master building crew',
    fatherLegacy: 'Trained by father who supplied waterproofing to hardware stores across Durban, instilling trade honesty and uncompromising structural waterproofing.',
    johannesburgBaseYears: 20,
    expansionToCapeTownYear: 2024,
  },
  workingHours: {
    weekdays: '07:00 – 17:30',
    saturday: '08:00 – 13:00',
    sunday: 'Emergency Maintenance & WhatsApp Dispatch Only',
  },
};

export const inyatiServices: ServiceItem[] = [
  {
    id: 'turnkey-residential',
    title: 'Turnkey Residential Homes',
    subtitle: 'Foundation to Roof Master Build',
    description:
      'Complete end-to-end custom home construction. From initial earthworks, slab casting, and brickwork to trusses, roofing, glazing, electrical, plumbing, and luxury turnkey interior finishes.',
    iconName: 'Home',
    scope: [
      'Site Excavation & Foundation Pouring',
      'Structural Brickwork & Concrete Lintels',
      'Engineered Roof Trusses & Tiling/Sheeting',
      'Turnkey Electrical & Certified Plumbing',
      'Kitchen, Bathroom & Flooring Fitment',
    ],
    isTurnkey: true,
    highlightBadge: 'Flagship Service',
  },
  {
    id: 'commercial-renovations',
    title: 'Commercial Renovations & Alterations',
    subtitle: 'High-Capacity Office & Retail Upgrades',
    description:
      'Full structural reconfigurations, facade modernizations, commercial interior overhauls, and compliant maintenance contracts for office parks, retail outlets, and industrial units.',
    iconName: 'Building2',
    scope: [
      'Structural Wall Removals & Steel Beams',
      'Acoustic Suspended Ceilings & Drywalling',
      'Commercial Epoxy & Porcelain Tiling',
      'Façade Cladding & Weatherproofing',
      'PIRB Compliant Commercial Restrooms',
    ],
    isTurnkey: true,
    highlightBadge: 'Corporate & Retail',
  },
  {
    id: 'architectural-design-build',
    title: 'Design-Build & Plan Assistance',
    subtitle: 'Work off Approved Plans or In-House Drafting',
    description:
      'We build directly off your approved municipal plans, or connect you with our vetted competitive architectural partners for compliant drafting, 3D renders, and municipal submission.',
    iconName: 'Compass',
    scope: [
      'Site Feasibility & Architectural Consulting',
      'Municipal Submission Drawing Assistance',
      'Fixed-Price Cost Estimation from Drawings',
      'Engineering Structural Signoffs',
      'Council Compliance & Occupancy Certs',
    ],
    isTurnkey: true,
    highlightBadge: 'Full Accountability',
  },
  {
    id: 'roofing-waterproofing',
    title: 'Roofing, Waterproofing & Ceilings',
    subtitle: '16+ Years Heritage Trade Experience',
    description:
      'Our founding heritage. Decades of mastery in specialized torch-on waterproofing, industrial flat roofs, pitched roof construction, leaks elimination, fascia boards, and ceilings.',
    iconName: 'ShieldAlert',
    scope: [
      'Torch-On Membrane Waterproofing',
      'Pitched Tile & Chromadek Sheeting',
      'Sub-Roof Damp Proofing & Flashing',
      'IsoBoard & Flush-Plastered Ceilings',
      'Long-Term Waterproofing Guarantees',
    ],
    isTurnkey: false,
    highlightBadge: 'Heritage Specialty',
  },
  {
    id: 'turnkey-trades-finishes',
    title: 'Specialized Trades & Finishes',
    subtitle: 'In-House Skilled Artisans',
    description:
      'Precision installation covering all internal and external trades. Certified PIRB plumbing, electrical, tiling, precision paving, painting, and drywall installations.',
    iconName: 'Hammer',
    scope: [
      'PIRB-Registered Plumbing Systems',
      'Electrical Compliance Certificate (CoC) Ready',
      'Porcelain, Ceramic & Natural Stone Tiling',
      'Interlocking Driveway Paving & Kerbing',
      'Interior & Exterior Airless Spray Painting',
    ],
    isTurnkey: true,
  },
];

export const inyatiTransformations: TransformationProject[] = [
  {
    id: 'western-cape-villa',
    title: 'Luxury Architectural Villa',
    subtitle: 'Raw Foundation to Modern Turnkey Finish',
    category: 'Residential',
    location: 'Burgundy Estate / Blouberg, Western Cape',
    timeline: '18 Weeks',
    scope: 'Full Turnkey Foundation to Roof',
    plansStatus: 'Built from Approved Architectural Plans',
    beforeLabel: 'Foundation & Brick Stage',
    afterLabel: 'Completed Luxury Home',
    beforeDescription:
      'Bare concrete foundation, exposed red brick structural walls, unglazed window apertures, and open roof frame awaiting truss installation.',
    afterDescription:
      'Pristine modern double-storey residence with charcoal standing-seam roofing, floor-to-ceiling double-glazed aluminium joinery, seamless paving, and manicured landscaping.',
    beforeImage:
      'https://images.unsplash.com/photo-1541888946425-d0fbb18615f8?auto=format&fit=crop&w=1200&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    keySpecs: [
      '380 m² Floor Area',
      'PIRB-Certified Solar Geyser Plumbing',
      'Engineered Mono-Pitch Truss Roof',
      'Turnkey Handover with Occupancy Certificate',
    ],
  },
  {
    id: 'jhb-commercial-overhaul',
    title: 'Commercial Complex & Waterproofing Overhaul',
    subtitle: 'Water-Damaged Warehouse to Modern Corporate Hub',
    category: 'Commercial',
    location: 'Sandton / Midrand Corridor, Gauteng',
    timeline: '8 Weeks',
    scope: 'Structural Renovation & 1,200m² Roof Waterproofing',
    plansStatus: 'Commercial Engineering Signoff',
    beforeLabel: 'Deteriorated Shell & Leaking Roof',
    afterLabel: 'High-Spec Commercial Center',
    beforeDescription:
      'Severely cracked concrete roof, persistent rain leaks, degraded plaster, broken gutters, and decommissioned interior partitions.',
    afterDescription:
      '4mm heat-fused torch-on dual membrane with reflective bitumen coating, modern graphite facade coating, and acoustically insulated drywalling.',
    beforeImage:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    keySpecs: [
      '1,200 m² Torch-On Waterproofing',
      '10-Year Water-Tightness Guarantee',
      'Zero Disruption to Ground Floor Tenants',
      'Commercial SANS Compliance',
    ],
  },
  {
    id: 'gauteng-suburban-build',
    title: 'Contemporary Turnkey Family Home',
    subtitle: 'From Vacant Stand Excavation to Turnkey Living',
    category: 'Suburban',
    location: 'Centurion, Gauteng',
    timeline: '14 Weeks',
    scope: 'Foundation, Superstructure, Roofing & Finishes',
    plansStatus: 'Design-Build with In-House Drawings',
    beforeLabel: 'Excavation & Sub-Structure',
    afterLabel: 'Key-in-Hand Residence',
    beforeDescription:
      'Ground clearing, trenching for continuous strip footings, reinforcing steel cages, and damp-proof membrane installation.',
    afterDescription:
      'Striking contemporary single-storey residence with charcoal concrete tile roof, rendered perimeter walls, automated motor gate, and paved driveway.',
    beforeImage:
      'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    keySpecs: [
      '265 m² Living Footprint',
      'Open-Plan Kitchen & Scullery',
      'Complete Perimeter Paving & Boundary Walls',
      'Double Automated Garage',
    ],
  },
];

export const inyatiProjects: ProjectShowcase[] = [
  {
    id: 'cpt-atlantic-villa',
    title: 'Atlantic Seaboard Coastal Residence',
    category: 'Residential',
    location: 'Camps Bay, Western Cape',
    timeline: '22 Weeks',
    description:
      'Multi-level architectural home engineered for coastal wind loads, featuring exposed off-shutter concrete, marine-grade aluminium, and seamless indoor-outdoor living.',
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80',
    tags: ['Coastal Build', 'Turnkey', 'Off-Shutter Concrete'],
    scope: 'Full Structural Build & Finishes',
  },
  {
    id: 'sandton-office-fitout',
    title: 'Financial Services Headquarters Fit-Out',
    category: 'Commercial',
    location: 'Sandton CBD, Johannesburg',
    timeline: '6 Weeks',
    description:
      'Turnkey commercial renovation including acoustic board ceilings, executive boardrooms with glass partitions, heavy-traffic vinyl flooring, and emergency plumbing upgrades.',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
    tags: ['Commercial', 'Fit-Out', 'PIRB Plumbing'],
    scope: 'Interior Renovation & HVAC Integration',
  },
  {
    id: 'durban-roof-rebuild',
    title: 'Industrial Warehouse Roof Replacement',
    category: 'Roofing',
    location: 'Durban Industrial Basin',
    timeline: '3 Weeks',
    description:
      'Complete strip-and-rebuild of 1,800m² damaged industrial roofing, installation of heavy-gauge Chromadek IBR sheeting, and custom fabricated box gutters.',
    image:
      'https://images.unsplash.com/photo-1590496793929-36417d3117de?auto=format&fit=crop&w=1000&q=80',
    tags: ['Industrial Roofing', 'Chromadek', 'Waterproofing'],
    scope: '1,800m² Roof Overhaul',
  },
  {
    id: 'centurion-estate-residence',
    title: 'Golf Estate Modern Farmhouse',
    category: 'Residential',
    location: 'Centurion, Gauteng',
    timeline: '16 Weeks',
    description:
      'Turnkey family home built to strict estate architectural guidelines, featuring exposed timber rafters, charcoal face brick accents, and solar-ready electrical infrastructure.',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80',
    tags: ['Estate Build', 'Design-Build', 'Full Turnkey'],
    scope: 'Foundation to Roof Construction',
  },
  {
    id: 'stellenbosch-wine-lodge',
    title: 'Boutique Hospitality Accommodation',
    category: 'Finishes',
    location: 'Stellenbosch Winelands, Western Cape',
    timeline: '10 Weeks',
    description:
      'High-end interior fitment featuring large-format travertine tiling, bespoke bathroom vanity plumbing, skimmed ceilings, and exterior stone cladding.',
    image:
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80',
    tags: ['Luxury Finishes', 'Tiling', 'Plumbing'],
    scope: 'Interior Trades & Stone Cladding',
  },
  {
    id: 'polokwane-commercial-depot',
    title: 'Logistics Distribution Facility',
    category: 'Commercial',
    location: 'Polokwane, Limpopo',
    timeline: '12 Weeks',
    description:
      'Engineered concrete hardstandings, heavy-vehicle loading bays, and administrative offices with steel truss canopy and complete perimeter security walls.',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
    tags: ['Limpopo Projects', 'Concrete Slab', 'Industrial'],
    scope: 'Civil Works & Turnkey Admin Block',
  },
];

export const inyatiProcessSteps: ProcessStep[] = [
  {
    stepNumber: 1,
    title: 'Plan Review & Architectural Scoping',
    subtitle: 'WhatsApp or In-Person Consultation',
    description:
      'We review your existing municipal-approved building plans, or introduce our architectural partners if you need drawings produced from scratch.',
    deliverables: [
      'Architectural Feasibility Check',
      'Site Constraint & Zoning Assessment',
      'Initial WhatsApp / Phone Briefing',
    ],
    durationEstimate: '1 – 3 Days',
  },
  {
    stepNumber: 2,
    title: 'Transparent Fixed-Price Proposal',
    subtitle: 'Itemized Bill of Quantities',
    description:
      'No vague estimates or surprise escalations. We furnish a thorough, line-by-line quote covering materials, labor, specialized trades, and milestone dates.',
    deliverables: [
      'Line-Item Material & Labor Breakdown',
      'Cashflow & Milestone Draw Schedule',
      'Clear Project Completion Timeline',
    ],
    durationEstimate: '3 – 5 Days',
  },
  {
    stepNumber: 3,
    title: 'Engineering & Municipal Compliance',
    subtitle: 'Permits, Insurance & PIRB Registration',
    description:
      'Before a spade touches ground, our structural engineer confirms foundations, OUTsurance public liability policy is bound to the site, and PIRB plumbing compliance is locked.',
    deliverables: [
      'Structural Engineering Signoff',
      'Site Safety Compliance & Insurance',
      'NHBRC & Municipal Notifications',
    ],
    durationEstimate: '1 – 2 Weeks',
  },
  {
    stepNumber: 4,
    title: 'Active Construction & Milestone Updates',
    subtitle: 'Hands-on Supervision by Yathin',
    description:
      'Our permanent in-house crews execute foundation, brickwork, trusses, roofing, and services. Yathin personally supervises critical milestone pours and quality checks.',
    deliverables: [
      'Weekly WhatsApp Photo & Video Logs',
      'Strict SANS Building Code Adherence',
      'Single Point of Contact Throughout',
    ],
    durationEstimate: 'Milestone-Based Schedule',
  },
  {
    stepNumber: 5,
    title: 'Snagging, Certificates & Handover',
    subtitle: 'Zero-Defect Key-in-Hand Delivery',
    description:
      'We run an exhaustive joint snag inspection with you, issue all Electrical and PIRB Plumbing Compliance Certificates, and hand over the keys with written warranties.',
    deliverables: [
      'Joint Pre-Handover Snag Resolution',
      'Electrical (CoC) & PIRB Plumbing Certs',
      'Waterproofing & Structural Guarantees',
    ],
    durationEstimate: 'Final Sign-Off',
  },
];

export const inyatiRegionalHubs: RegionalHub[] = [
  {
    region: 'Western Cape Operational Hub',
    provinces: ['Western Cape', 'Eastern Cape'],
    primaryHub: 'Burgundy Estate / Cape Town Headquarters',
    suburbs: [
      'Burgundy Estate',
      'Blouberg & Table View',
      'Durbanville & Bellville',
      'Atlantic Seaboard & City Bowl',
      'Southern Suburbs & Constantia',
      'Stellenbosch & Winelands',
      'Eastern Cape Corridor',
    ],
    teamFocus:
      'High-end residential villas, architectural coastal homes, premium renovations, and estate turnkey builds.',
    badge: 'Cape Town HQ',
  },
  {
    region: 'Gauteng & Northern Corridor',
    provinces: ['Gauteng', 'Limpopo'],
    primaryHub: 'Johannesburg Established Contracting Base',
    suburbs: [
      'Johannesburg North & Central',
      'Sandton & Bryanston',
      'Midrand & Waterfall City',
      'Centurion & Pretoria',
      'Bedfordview & East Rand',
      'Polokwane & Limpopo Developments',
    ],
    teamFocus:
      'Our veteran 20-year construction crews: large-scale residential, commercial overhauls, industrial roofing & warehousing.',
    badge: '20+ Years JHB Base',
  },
];

export const inyatiTestimonials: Testimonial[] = [
  {
    id: 't1',
    clientName: 'David & Candice M.',
    location: 'Burgundy Estate, Cape Town',
    projectType: 'Turnkey Residential Home',
    quote:
      'Finding a builder who actually answers his phone and delivers on time is rare. Yathin Maharaj managed our build from foundation excavation to the final tile with zero drama. The WhatsApp photo updates every Friday gave us huge peace of mind.',
    date: 'February 2026',
    rating: 5,
    verifiedSource: 'Verified Homeowner',
  },
  {
    id: 't2',
    clientName: 'Marcus van der Merwe',
    location: 'Sandton, Johannesburg',
    projectType: 'Commercial Roof & Office Renovation',
    quote:
      'Inyati overhauled our 900m² leaking commercial roof and interior offices. His background in waterproofing really shows—heavy summer downpours in JHB tested the building immediately and it was completely watertight. True professionals.',
    date: 'November 2025',
    rating: 5,
    verifiedSource: 'Commercial Property Manager',
  },
  {
    id: 't3',
    clientName: 'Sipho & Lerato K.',
    location: 'Centurion, Gauteng',
    projectType: 'Design-Build Single Storey Home',
    quote:
      'We didn’t have approved plans yet when we contacted Yathin. His architect assisted us with the municipal drawings in record time, and Inyati built the home in 14 weeks flat. The finish on the bathrooms and roofing is top notch.',
    date: 'January 2026',
    rating: 5,
    verifiedSource: 'Verified Homeowner',
  },
];
