export type VehicleSegment =
  | 'Hatchback'
  | 'Sedan'
  | 'SUV / MUV'
  | 'Commercial / EV'
  | 'Luxury / Other';

export const RATE_CARD_PDF_PATH =
  '/assets/aistudio/AUTONIVO_MOBILITY_Master_Service_Rate_Card_Updated_b1824abf.pdf';

export type VisualSchematicKind =
  | 'pdi-inspection'
  | 'ac-climate'
  | 'roadside-assist'
  | 'body-paint'
  | 'commercial-reefer'
  | 'spare-parts';

export interface RateCardServiceItem {
  id: string;
  categoryId: string;
  categoryTitle: string;
  name: string;
  /** Numeric base price when flat/tiered, or null when "On inspection" / commercial model */
  flatPriceInr?: number | null;
  tieredPricesInr?: {
    hatchback: number;
    sedan: number;
    suv: number;
  };
  priceLabel: string;
}

export interface ServiceCategory {
  id: string;
  index: string;
  title: string;
  group: 'Inspections & Periodic' | 'Repairs & Tyres' | 'Care, Body & RSA' | 'Commercial & Fleet';
  startingPriceLabel: string;
  shortDescription: string;
  fullDescription: string;
  pricingType: 'flat' | 'tiered' | 'commercial';
  image?: string;
  schematic?: VisualSchematicKind;
  services: RateCardServiceItem[];
}

export const VEHICLE_SEGMENTS: VehicleSegment[] = [
  'Hatchback',
  'Sedan',
  'SUV / MUV',
  'Commercial / EV',
  'Luxury / Other',
];

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getServicePriceForSegment(
  item: RateCardServiceItem,
  segment: VehicleSegment,
): { label: string; numericInr: number | null } {
  if (item.tieredPricesInr) {
    if (segment === 'Hatchback') {
      return {
        label: formatInr(item.tieredPricesInr.hatchback),
        numericInr: item.tieredPricesInr.hatchback,
      };
    }
    if (segment === 'Sedan') {
      return {
        label: formatInr(item.tieredPricesInr.sedan),
        numericInr: item.tieredPricesInr.sedan,
      };
    }
    return {
      label: formatInr(item.tieredPricesInr.suv),
      numericInr: item.tieredPricesInr.suv,
    };
  }
  if (typeof item.flatPriceInr === 'number') {
    return {
      label: item.priceLabel || formatInr(item.flatPriceInr),
      numericInr: item.flatPriceInr,
    };
  }
  return {
    label: item.priceLabel,
    numericInr: null,
  };
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'new-car-pdi-inspection',
    index: '01',
    title: 'New Car PDI & Inspection',
    group: 'Inspections & Periodic',
    startingPriceLabel: 'Starting ₹499',
    shortDescription:
      'Pre-delivery inspections for new, used, luxury, and EV vehicles, plus pre-trip checks and OBD-II scans.',
    fullDescription:
      'Comprehensive multi-point verification before vehicle delivery, pre-owned purchase, or long highway journeys—covering paint thickness, electrical modules, OBD fault memory, and EV battery health.',
    pricingType: 'flat',
    image: '/src/assets/images/about_precision_care_1797405031459.jpg',
    services: [
      { id: 'pdi-hatchback', categoryId: 'new-car-pdi-inspection', categoryTitle: 'New Car PDI & Inspection', name: 'New Car PDI – Hatchback', flatPriceInr: 1499, priceLabel: '₹1,499' },
      { id: 'pdi-sedan', categoryId: 'new-car-pdi-inspection', categoryTitle: 'New Car PDI & Inspection', name: 'New Car PDI – Sedan', flatPriceInr: 1799, priceLabel: '₹1,799' },
      { id: 'pdi-suv', categoryId: 'new-car-pdi-inspection', categoryTitle: 'New Car PDI & Inspection', name: 'New Car PDI – SUV / MUV', flatPriceInr: 1999, priceLabel: '₹1,999' },
      { id: 'pdi-luxury', categoryId: 'new-car-pdi-inspection', categoryTitle: 'New Car PDI & Inspection', name: 'Premium / Luxury Car PDI', flatPriceInr: 2999, priceLabel: '₹2,999' },
      { id: 'used-hatchback', categoryId: 'new-car-pdi-inspection', categoryTitle: 'New Car PDI & Inspection', name: 'Used Car Inspection – Hatchback', flatPriceInr: 1799, priceLabel: '₹1,799' },
      { id: 'used-sedan', categoryId: 'new-car-pdi-inspection', categoryTitle: 'New Car PDI & Inspection', name: 'Used Car Inspection – Sedan', flatPriceInr: 1999, priceLabel: '₹1,999' },
      { id: 'used-suv', categoryId: 'new-car-pdi-inspection', categoryTitle: 'New Car PDI & Inspection', name: 'Used Car Inspection – SUV / MUV', flatPriceInr: 2499, priceLabel: '₹2,499' },
      { id: 'ev-inspection', categoryId: 'new-car-pdi-inspection', categoryTitle: 'New Car PDI & Inspection', name: 'EV Vehicle Inspection', flatPriceInr: 2999, priceLabel: '₹2,999' },
      { id: 'pre-trip-inspection', categoryId: 'new-car-pdi-inspection', categoryTitle: 'New Car PDI & Inspection', name: 'Pre-Trip Vehicle Inspection', flatPriceInr: 699, priceLabel: '₹699' },
      { id: 'obd-scan', categoryId: 'new-car-pdi-inspection', categoryTitle: 'New Car PDI & Inspection', name: 'Computer Diagnostics / OBD Scan', flatPriceInr: 499, priceLabel: '₹499' },
    ],
  },
  {
    id: 'periodic-maintenance-general-service',
    index: '02',
    title: 'Periodic Maintenance & General Service',
    group: 'Inspections & Periodic',
    startingPriceLabel: 'Starting ₹299',
    shortDescription:
      'Basic, Standard, and Comprehensive scheduled packages plus engine oil labour, brake, and general inspections.',
    fullDescription:
      'Structured periodic maintenance tailored by vehicle body segment (Hatchback, Sedan, SUV / MUV) to preserve engine performance, warranty readiness, and everyday reliability.',
    pricingType: 'tiered',
    image: '/src/assets/images/service_engine_diagnostics_1797405031518.jpg',
    services: [
      { id: 'pm-basic', categoryId: 'periodic-maintenance-general-service', categoryTitle: 'Periodic Maintenance & General Service', name: 'Basic Service', tieredPricesInr: { hatchback: 1499, sedan: 1799, suv: 1999 }, priceLabel: '₹1,499 – ₹1,999' },
      { id: 'pm-standard', categoryId: 'periodic-maintenance-general-service', categoryTitle: 'Periodic Maintenance & General Service', name: 'Standard Service', tieredPricesInr: { hatchback: 2499, sedan: 2999, suv: 3499 }, priceLabel: '₹2,499 – ₹3,499' },
      { id: 'pm-comprehensive', categoryId: 'periodic-maintenance-general-service', categoryTitle: 'Periodic Maintenance & General Service', name: 'Comprehensive Service', tieredPricesInr: { hatchback: 3999, sedan: 4499, suv: 4999 }, priceLabel: '₹3,999 – ₹4,999' },
      { id: 'pm-oil-labour', categoryId: 'periodic-maintenance-general-service', categoryTitle: 'Periodic Maintenance & General Service', name: 'Engine Oil Replacement Labour', tieredPricesInr: { hatchback: 399, sedan: 499, suv: 599 }, priceLabel: '₹399 – ₹599' },
      { id: 'pm-brake-inspect', categoryId: 'periodic-maintenance-general-service', categoryTitle: 'Periodic Maintenance & General Service', name: 'Brake Inspection', tieredPricesInr: { hatchback: 299, sedan: 399, suv: 499 }, priceLabel: '₹299 – ₹499' },
      { id: 'pm-general-inspect', categoryId: 'periodic-maintenance-general-service', categoryTitle: 'Periodic Maintenance & General Service', name: 'General Vehicle Inspection', tieredPricesInr: { hatchback: 499, sedan: 599, suv: 699 }, priceLabel: '₹499 – ₹699' },
    ],
  },
  {
    id: 'ac-cooling-services',
    index: '03',
    title: 'AC & Cooling Services',
    group: 'Care, Body & RSA',
    startingPriceLabel: 'Starting ₹299',
    shortDescription:
      'AC inspections, performance testing, refrigerant gas refills, leak detection, evaporator cleaning, and compressor repairs.',
    fullDescription:
      'Complete cabin climate diagnostics and cooling recovery covering refrigerant levels, condenser airflow, evaporator coil hygiene, and compressor health.',
    pricingType: 'flat',
    schematic: 'ac-climate',
    services: [
      { id: 'ac-general', categoryId: 'ac-cooling-services', categoryTitle: 'AC & Cooling Services', name: 'AC General Inspection', flatPriceInr: 399, priceLabel: '₹399' },
      { id: 'ac-perf', categoryId: 'ac-cooling-services', categoryTitle: 'AC & Cooling Services', name: 'AC Performance Check', flatPriceInr: 499, priceLabel: '₹499' },
      { id: 'ac-gas', categoryId: 'ac-cooling-services', categoryTitle: 'AC & Cooling Services', name: 'AC Gas Refill', flatPriceInr: 1499, priceLabel: '₹1,499' },
      { id: 'ac-leak', categoryId: 'ac-cooling-services', categoryTitle: 'AC & Cooling Services', name: 'AC Leak Detection', flatPriceInr: 799, priceLabel: '₹799' },
      { id: 'ac-filter', categoryId: 'ac-cooling-services', categoryTitle: 'AC & Cooling Services', name: 'AC Filter Replacement Labour', flatPriceInr: 299, priceLabel: '₹299' },
      { id: 'ac-evaporator', categoryId: 'ac-cooling-services', categoryTitle: 'AC & Cooling Services', name: 'AC Evaporator Cleaning', flatPriceInr: 1499, priceLabel: '₹1,499' },
      { id: 'ac-comp-repair', categoryId: 'ac-cooling-services', categoryTitle: 'AC & Cooling Services', name: 'AC Compressor Repair', flatPriceInr: null, priceLabel: 'On inspection' },
      { id: 'ac-comp-replace', categoryId: 'ac-cooling-services', categoryTitle: 'AC & Cooling Services', name: 'AC Compressor Replacement', flatPriceInr: null, priceLabel: 'On inspection' },
    ],
  },
  {
    id: 'mechanical-electrical-repairs',
    index: '04',
    title: 'Mechanical & Electrical Repairs',
    group: 'Repairs & Tyres',
    startingPriceLabel: 'Starting ₹199',
    shortDescription:
      'Battery, brake pads & discs, suspension, clutch, starter motor, alternator, engine, and transmission repairs.',
    fullDescription:
      'Component-level mechanical and electrical diagnostics and labour services executed with calibrated instrumentation and transparent inspection estimates.',
    pricingType: 'flat',
    image: '/src/assets/images/service_engine_diagnostics_1797405031518.jpg',
    services: [
      { id: 'mech-diag', categoryId: 'mechanical-electrical-repairs', categoryTitle: 'Mechanical & Electrical Repairs', name: 'Computer Diagnostics', flatPriceInr: 499, priceLabel: '₹499' },
      { id: 'mech-bat-inspect', categoryId: 'mechanical-electrical-repairs', categoryTitle: 'Mechanical & Electrical Repairs', name: 'Battery Inspection', flatPriceInr: 199, priceLabel: '₹199' },
      { id: 'mech-bat-replace', categoryId: 'mechanical-electrical-repairs', categoryTitle: 'Mechanical & Electrical Repairs', name: 'Battery Replacement Labour', flatPriceInr: 299, priceLabel: '₹299' },
      { id: 'mech-brake-pad', categoryId: 'mechanical-electrical-repairs', categoryTitle: 'Mechanical & Electrical Repairs', name: 'Brake Pad Replacement Labour', flatPriceInr: 599, priceLabel: '₹599' },
      { id: 'mech-brake-disc', categoryId: 'mechanical-electrical-repairs', categoryTitle: 'Mechanical & Electrical Repairs', name: 'Brake Disc Replacement Labour', flatPriceInr: 799, priceLabel: '₹799' },
      { id: 'mech-suspension', categoryId: 'mechanical-electrical-repairs', categoryTitle: 'Mechanical & Electrical Repairs', name: 'Suspension Inspection', flatPriceInr: 399, priceLabel: '₹399' },
      { id: 'mech-clutch-inspect', categoryId: 'mechanical-electrical-repairs', categoryTitle: 'Mechanical & Electrical Repairs', name: 'Clutch Inspection', flatPriceInr: 499, priceLabel: '₹499' },
      { id: 'mech-clutch-replace', categoryId: 'mechanical-electrical-repairs', categoryTitle: 'Mechanical & Electrical Repairs', name: 'Clutch Replacement Labour', flatPriceInr: 2499, priceLabel: '₹2,499' },
      { id: 'mech-starter', categoryId: 'mechanical-electrical-repairs', categoryTitle: 'Mechanical & Electrical Repairs', name: 'Starter Motor Inspection', flatPriceInr: 499, priceLabel: '₹499' },
      { id: 'mech-alternator', categoryId: 'mechanical-electrical-repairs', categoryTitle: 'Mechanical & Electrical Repairs', name: 'Alternator Inspection', flatPriceInr: 499, priceLabel: '₹499' },
      { id: 'mech-engine', categoryId: 'mechanical-electrical-repairs', categoryTitle: 'Mechanical & Electrical Repairs', name: 'Engine Repair', flatPriceInr: null, priceLabel: 'On inspection' },
      { id: 'mech-transmission', categoryId: 'mechanical-electrical-repairs', categoryTitle: 'Mechanical & Electrical Repairs', name: 'Transmission Repair', flatPriceInr: null, priceLabel: 'On inspection' },
    ],
  },
  {
    id: 'tyres-wheel-services',
    index: '05',
    title: 'Tyres & Wheel Services',
    group: 'Repairs & Tyres',
    startingPriceLabel: 'Starting ₹150',
    shortDescription:
      'Wheel alignment, 4-wheel balancing, alignment combos, tyre rotation, puncture repair, fitment, and nitrogen filling.',
    fullDescription:
      'Precision steering geometry alignment, high-speed dynamic balancing, and tread-preserving tyre care for smoother highway stability and longer tyre life.',
    pricingType: 'flat',
    image: '/src/assets/images/service_brakes_alignment_1797405031630.jpg',
    services: [
      { id: 'tyre-align', categoryId: 'tyres-wheel-services', categoryTitle: 'Tyres & Wheel Services', name: 'Wheel Alignment', flatPriceInr: 499, priceLabel: '₹499' },
      { id: 'tyre-balance', categoryId: 'tyres-wheel-services', categoryTitle: 'Tyres & Wheel Services', name: 'Wheel Balancing – 4 Wheels', flatPriceInr: 599, priceLabel: '₹599' },
      { id: 'tyre-combo', categoryId: 'tyres-wheel-services', categoryTitle: 'Tyres & Wheel Services', name: 'Alignment & Balancing Combo', flatPriceInr: 999, priceLabel: '₹999' },
      { id: 'tyre-rotation', categoryId: 'tyres-wheel-services', categoryTitle: 'Tyres & Wheel Services', name: 'Tyre Rotation', flatPriceInr: 299, priceLabel: '₹299' },
      { id: 'tyre-puncture', categoryId: 'tyres-wheel-services', categoryTitle: 'Tyres & Wheel Services', name: 'Puncture Repair', flatPriceInr: 150, priceLabel: '₹150' },
      { id: 'tyre-replace', categoryId: 'tyres-wheel-services', categoryTitle: 'Tyres & Wheel Services', name: 'Tyre Replacement Labour', flatPriceInr: 250, priceLabel: '₹250' },
      { id: 'tyre-nitrogen', categoryId: 'tyres-wheel-services', categoryTitle: 'Tyres & Wheel Services', name: 'Nitrogen Filling – 4 Tyres', flatPriceInr: 250, priceLabel: '₹250' },
    ],
  },
  {
    id: 'detailing-paint-protection',
    index: '06',
    title: 'Detailing & Paint Protection',
    group: 'Care, Body & RSA',
    startingPriceLabel: 'Starting ₹399',
    shortDescription:
      'Exterior foam wash, interior deep cleaning, rubbing & polishing, ceramic coating, graphene coating, and full body PPF.',
    fullDescription:
      'Showroom-grade aesthetic preservation and surface armour priced transparently across Hatchback, Sedan, and SUV / MUV body sizes.',
    pricingType: 'tiered',
    image: '/src/assets/images/service_detailing_care_1797405031619.jpg',
    services: [
      { id: 'det-wash', categoryId: 'detailing-paint-protection', categoryTitle: 'Detailing & Paint Protection', name: 'Exterior Foam Wash', tieredPricesInr: { hatchback: 399, sedan: 499, suv: 599 }, priceLabel: '₹399 – ₹599' },
      { id: 'det-interior', categoryId: 'detailing-paint-protection', categoryTitle: 'Detailing & Paint Protection', name: 'Interior Deep Cleaning', tieredPricesInr: { hatchback: 1999, sedan: 2499, suv: 2999 }, priceLabel: '₹1,999 – ₹2,999' },
      { id: 'det-polish', categoryId: 'detailing-paint-protection', categoryTitle: 'Detailing & Paint Protection', name: 'Rubbing & Polishing', tieredPricesInr: { hatchback: 2499, sedan: 2999, suv: 3499 }, priceLabel: '₹2,499 – ₹3,499' },
      { id: 'det-ceramic', categoryId: 'detailing-paint-protection', categoryTitle: 'Detailing & Paint Protection', name: 'Ceramic Coating', tieredPricesInr: { hatchback: 7999, sedan: 9999, suv: 12999 }, priceLabel: '₹7,999 – ₹12,999' },
      { id: 'det-graphene', categoryId: 'detailing-paint-protection', categoryTitle: 'Detailing & Paint Protection', name: 'Graphene Coating', tieredPricesInr: { hatchback: 9999, sedan: 12999, suv: 15999 }, priceLabel: '₹9,999 – ₹15,999' },
      { id: 'det-ppf', categoryId: 'detailing-paint-protection', categoryTitle: 'Detailing & Paint Protection', name: 'Full Body PPF', tieredPricesInr: { hatchback: 55000, sedan: 70000, suv: 90000 }, priceLabel: '₹55,000 – ₹90,000' },
    ],
  },
  {
    id: 'roadside-assistance',
    index: '07',
    title: 'Roadside Assistance',
    group: 'Care, Body & RSA',
    startingPriceLabel: 'Starting ₹499',
    shortDescription:
      'On-spot battery jump start, emergency tyre assistance, minor breakdown support, towing, fuel delivery, and mechanic visit.',
    fullDescription:
      'Fast-response roadside dispatch when your vehicle is immobilized—providing immediate jump starts, tyre support, emergency fuel, or recovery towing.',
    pricingType: 'flat',
    schematic: 'roadside-assist',
    services: [
      { id: 'rsa-jump', categoryId: 'roadside-assistance', categoryTitle: 'Roadside Assistance', name: 'Battery Jump Start', flatPriceInr: 499, priceLabel: '₹499' },
      { id: 'rsa-tyre', categoryId: 'roadside-assistance', categoryTitle: 'Roadside Assistance', name: 'Emergency Tyre Assistance', flatPriceInr: 499, priceLabel: '₹499' },
      { id: 'rsa-minor', categoryId: 'roadside-assistance', categoryTitle: 'Roadside Assistance', name: 'Minor Breakdown Assistance', flatPriceInr: 699, priceLabel: '₹699' },
      { id: 'rsa-towing', categoryId: 'roadside-assistance', categoryTitle: 'Roadside Assistance', name: 'Towing Assistance', flatPriceInr: 1499, priceLabel: '₹1,499' },
      { id: 'rsa-fuel', categoryId: 'roadside-assistance', categoryTitle: 'Roadside Assistance', name: 'Emergency Fuel Delivery', flatPriceInr: 499, priceLabel: '₹499 + fuel cost' },
      { id: 'rsa-mechanic', categoryId: 'roadside-assistance', categoryTitle: 'Roadside Assistance', name: 'Emergency Mechanic Visit', flatPriceInr: 799, priceLabel: '₹799' },
    ],
  },
  {
    id: 'denting-painting-body-repairs',
    index: '08',
    title: 'Denting, Painting & Body Repairs',
    group: 'Care, Body & RSA',
    startingPriceLabel: 'Starting ₹799',
    shortDescription:
      'Scratch removal, single panel & bumper denting/painting, full body paint, windshield labour, and headlight restoration.',
    fullDescription:
      'Color-matched automotive refinishing, panel dent extraction, bumper restoration, and optical glass/headlamp clarity services.',
    pricingType: 'flat',
    schematic: 'body-paint',
    services: [
      { id: 'body-scratch', categoryId: 'denting-painting-body-repairs', categoryTitle: 'Denting, Painting & Body Repairs', name: 'Minor Scratch Removal', flatPriceInr: 799, priceLabel: '₹799' },
      { id: 'body-panel-dent', categoryId: 'denting-painting-body-repairs', categoryTitle: 'Denting, Painting & Body Repairs', name: 'Single Panel Dent Repair', flatPriceInr: 1499, priceLabel: '₹1,499' },
      { id: 'body-panel-paint', categoryId: 'denting-painting-body-repairs', categoryTitle: 'Denting, Painting & Body Repairs', name: 'Single Panel Painting', flatPriceInr: 2999, priceLabel: '₹2,999' },
      { id: 'body-bumper-repair', categoryId: 'denting-painting-body-repairs', categoryTitle: 'Denting, Painting & Body Repairs', name: 'Bumper Repair', flatPriceInr: 1499, priceLabel: '₹1,499' },
      { id: 'body-bumper-paint', categoryId: 'denting-painting-body-repairs', categoryTitle: 'Denting, Painting & Body Repairs', name: 'Bumper Painting', flatPriceInr: 2499, priceLabel: '₹2,499' },
      { id: 'body-full-paint', categoryId: 'denting-painting-body-repairs', categoryTitle: 'Denting, Painting & Body Repairs', name: 'Full Body Painting', flatPriceInr: 25000, priceLabel: '₹25,000' },
      { id: 'body-windshield', categoryId: 'denting-painting-body-repairs', categoryTitle: 'Denting, Painting & Body Repairs', name: 'Windshield Replacement Labour', flatPriceInr: 999, priceLabel: '₹999' },
      { id: 'body-headlight', categoryId: 'denting-painting-body-repairs', categoryTitle: 'Denting, Painting & Body Repairs', name: 'Headlight Restoration', flatPriceInr: 799, priceLabel: '₹799' },
    ],
  },
  {
    id: 'commercial-vehicle-reefer-services',
    index: '09',
    title: 'Commercial Vehicle & Reefer Services',
    group: 'Commercial & Fleet',
    startingPriceLabel: 'Starting ₹699',
    shortDescription:
      'LCV & pickup inspections, commercial AC, reefer cooling performance checks, compressor diagnostics, and fleet AMCs.',
    fullDescription:
      'Specialized upkeep for commercial transport, light commercial vehicles (LCVs), and temperature-controlled reefer fleets requiring dependable uptime.',
    pricingType: 'flat',
    schematic: 'commercial-reefer',
    services: [
      { id: 'comm-inspect', categoryId: 'commercial-vehicle-reefer-services', categoryTitle: 'Commercial Vehicle & Reefer Services', name: 'Commercial Vehicle Inspection', flatPriceInr: 999, priceLabel: '₹999' },
      { id: 'comm-lcv', categoryId: 'commercial-vehicle-reefer-services', categoryTitle: 'Commercial Vehicle & Reefer Services', name: 'Pickup / LCV General Inspection', flatPriceInr: 699, priceLabel: '₹699' },
      { id: 'comm-periodic', categoryId: 'commercial-vehicle-reefer-services', categoryTitle: 'Commercial Vehicle & Reefer Services', name: 'Commercial Vehicle Periodic Maintenance', flatPriceInr: null, priceLabel: 'On inspection' },
      { id: 'comm-ac', categoryId: 'commercial-vehicle-reefer-services', categoryTitle: 'Commercial Vehicle & Reefer Services', name: 'Commercial Vehicle AC Service', flatPriceInr: 1499, priceLabel: '₹1,499' },
      { id: 'reefer-inspect', categoryId: 'commercial-vehicle-reefer-services', categoryTitle: 'Commercial Vehicle & Reefer Services', name: 'Reefer Unit Inspection', flatPriceInr: 1499, priceLabel: '₹1,499' },
      { id: 'reefer-cooling', categoryId: 'commercial-vehicle-reefer-services', categoryTitle: 'Commercial Vehicle & Reefer Services', name: 'Reefer Cooling Performance Check', flatPriceInr: 1999, priceLabel: '₹1,999' },
      { id: 'reefer-comp', categoryId: 'commercial-vehicle-reefer-services', categoryTitle: 'Commercial Vehicle & Reefer Services', name: 'Reefer Compressor Diagnostics', flatPriceInr: 1499, priceLabel: '₹1,499' },
      { id: 'reefer-pm', categoryId: 'commercial-vehicle-reefer-services', categoryTitle: 'Commercial Vehicle & Reefer Services', name: 'Reefer Unit Preventive Maintenance', flatPriceInr: null, priceLabel: 'On inspection' },
      { id: 'comm-breakdown', categoryId: 'commercial-vehicle-reefer-services', categoryTitle: 'Commercial Vehicle & Reefer Services', name: 'Fleet Vehicle Breakdown Support', flatPriceInr: null, priceLabel: 'On inspection' },
      { id: 'comm-amc', categoryId: 'commercial-vehicle-reefer-services', categoryTitle: 'Commercial Vehicle & Reefer Services', name: 'Fleet Vehicle Annual Maintenance Contract', flatPriceInr: null, priceLabel: 'Custom quotation' },
    ],
  },
  {
    id: 'fleet-corporate-solutions',
    index: '10',
    title: 'Fleet & Corporate Solutions',
    group: 'Commercial & Fleet',
    startingPriceLabel: 'Contract / Per Vehicle',
    shortDescription:
      'Monthly preventive contracts, breakdown management, tyre & AC programs, pickup & drop, and monthly fleet reporting.',
    fullDescription:
      'End-to-end corporate mobility agreements featuring scheduled preventive servicing, consolidated monthly reporting, and dedicated fleet support.',
    pricingType: 'commercial',
    image: '/src/assets/images/fleet_mobility_lineup_1797405033335.jpg',
    services: [
      { id: 'flt-pm', categoryId: 'fleet-corporate-solutions', categoryTitle: 'Fleet & Corporate Solutions', name: 'Fleet Preventive Maintenance', flatPriceInr: null, priceLabel: 'Monthly contract' },
      { id: 'flt-breakdown', categoryId: 'fleet-corporate-solutions', categoryTitle: 'Fleet & Corporate Solutions', name: 'Fleet Breakdown Management', flatPriceInr: null, priceLabel: 'Per incident / contract' },
      { id: 'flt-inspect', categoryId: 'fleet-corporate-solutions', categoryTitle: 'Fleet & Corporate Solutions', name: 'Vehicle Inspection Programme', flatPriceInr: null, priceLabel: 'Per vehicle' },
      { id: 'flt-ac', categoryId: 'fleet-corporate-solutions', categoryTitle: 'Fleet & Corporate Solutions', name: 'Fleet AC Maintenance', flatPriceInr: null, priceLabel: 'Per vehicle' },
      { id: 'flt-tyre', categoryId: 'fleet-corporate-solutions', categoryTitle: 'Fleet & Corporate Solutions', name: 'Tyre Management', flatPriceInr: null, priceLabel: 'Per vehicle' },
      { id: 'flt-repair', categoryId: 'fleet-corporate-solutions', categoryTitle: 'Fleet & Corporate Solutions', name: 'Fleet Repair Management', flatPriceInr: null, priceLabel: 'Per job' },
      { id: 'flt-pickup', categoryId: 'fleet-corporate-solutions', categoryTitle: 'Fleet & Corporate Solutions', name: 'Vehicle Pickup & Drop', flatPriceInr: null, priceLabel: 'Per trip' },
      { id: 'flt-reporting', categoryId: 'fleet-corporate-solutions', categoryTitle: 'Fleet & Corporate Solutions', name: 'Monthly Fleet Reporting', flatPriceInr: null, priceLabel: 'Monthly subscription' },
      { id: 'flt-support', categoryId: 'fleet-corporate-solutions', categoryTitle: 'Fleet & Corporate Solutions', name: 'Dedicated Fleet Support', flatPriceInr: null, priceLabel: 'Corporate contract' },
    ],
  },
];

export const ALL_RATE_CARD_SERVICES: RateCardServiceItem[] = SERVICE_CATEGORIES.flatMap(
  (cat) => cat.services,
);

export const CATEGORY_FILTER_TABS = [
  'All Categories',
  'Inspections & Periodic',
  'Repairs & Tyres',
  'Care, Body & RSA',
  'Commercial & Fleet',
] as const;

export type CategoryFilterTab = (typeof CATEGORY_FILTER_TABS)[number];

export const BOOKING_COMMERCIAL_TERMS = [
  {
    title: 'Starting prices',
    detail:
      'Prices are indicative starting rates in INR and may vary by vehicle make, model, variant, age, condition, and service location.',
  },
  {
    title: 'GST',
    detail:
      'All prices are exclusive of applicable GST. GST is charged at the legally applicable rate based on service classification.',
  },
  {
    title: 'Parts and consumables',
    detail:
      'Unless included in a confirmed package, spare parts, oils, filters, fluids, materials, and consumables are additional.',
  },
  {
    title: 'Inspection and estimates',
    detail:
      'Services marked "On inspection" require vehicle assessment before a final quotation can be confirmed.',
  },
  {
    title: 'Additional work',
    detail:
      'Any additional repairs or component replacements are communicated to the customer and approved before execution.',
  },
  {
    title: 'Roadside assistance',
    detail:
      'Travel distance, tolls, parking, waiting time, after-hours fees, and third-party towing costs may be additional.',
  },
  {
    title: 'PPF and coating',
    detail:
      'Final pricing depends on film/coating brand, coverage, warranty duration, vehicle size, and paint surface condition.',
  },
  {
    title: 'Fleet contracts',
    detail:
      'Corporate rates, service levels, credit terms, and reporting scope are subject to a separate written agreement.',
  },
  {
    title: 'Availability',
    detail:
      'All services are subject to location coverage, technician availability, parts availability, and booking confirmation.',
  },
];
