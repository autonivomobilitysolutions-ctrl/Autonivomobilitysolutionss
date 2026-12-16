export type ServiceCategoryGroup =
  | 'All'
  | 'Mechanical & Engine'
  | 'Wheels & Safety'
  | 'Care & Climate'
  | 'Fleet & Parts';

export type VisualSchematicKind =
  | 'general-maintenance'
  | 'suspension-steering'
  | 'battery-power'
  | 'tyre-tread'
  | 'ac-climate'
  | 'spare-parts';

export interface AutomotiveServiceItem {
  id: string;
  index: string;
  title: string;
  group: Exclude<ServiceCategoryGroup, 'All'>;
  shortDescription: string;
  fullDescription: string;
  recommendedInterval: string;
  estimatedDuration: string;
  image?: string;
  schematic?: VisualSchematicKind;
  checklist: string[];
  symptoms: string[];
}

export const AUTOMOTIVE_SERVICES: AutomotiveServiceItem[] = [
  {
    id: 'general-car-maintenance',
    index: '01',
    title: 'General Car Maintenance',
    group: 'Mechanical & Engine',
    shortDescription:
      'Multi-point preventative inspections, fluid top-ups, and everyday reliability checks tailored to your driving mileage.',
    fullDescription:
      'A structured multi-point vehicle checkup designed to catch minor wear before it escalates into costly mechanical repairs. Ideal for daily commuters and pre-trip readiness.',
    recommendedInterval: 'Every 5,000 km or 4 months',
    estimatedDuration: '90 – 120 mins',
    image: '/src/assets/images/about_precision_care_1797405031459.jpg',
    checklist: [
      'Engine oil level, coolant & brake fluid inspection',
      'Wiper blades, lighting & horn safety verification',
      'Belts, hoses & underbody leak screening',
      'Battery health voltage & terminal cleaning',
    ],
    symptoms: [
      'Upcoming long highway trip',
      'Dashboard service reminder light',
      'Minor fluid drops under parked vehicle',
    ],
  },
  {
    id: 'periodic-vehicle-servicing',
    index: '02',
    title: 'Periodic Vehicle Servicing',
    group: 'Mechanical & Engine',
    shortDescription:
      'Manufacturer-aligned scheduled servicing covering synthetic oil changes, OEM filters, and full diagnostic scanning.',
    fullDescription:
      'Comprehensive scheduled servicing aligned to manufacturer mileage intervals. Includes full synthetic lubrication, genuine filter replacements, and OBD-II electronic system scanning.',
    recommendedInterval: 'Every 10,000 km or 12 months',
    estimatedDuration: '3 – 4 hours',
    image: '/src/assets/images/service_engine_diagnostics_1797405031518.jpg',
    checklist: [
      'Full synthetic engine oil & OEM oil filter replacement',
      'Air filter, cabin filter & spark plug inspection',
      'OBD-II digital fault-code scan & reset',
      'Brake pad thickness & caliper lubrication check',
    ],
    symptoms: [
      'Reached 10,000 km service interval',
      'Reduced fuel efficiency or sluggish throttle',
      'Engine running rougher than normal at idle',
    ],
  },
  {
    id: 'brake-system-maintenance',
    index: '03',
    title: 'Brake System Maintenance',
    group: 'Wheels & Safety',
    shortDescription:
      'Precision brake pad replacement, rotor resurfacing, caliper servicing, and high-grade DOT brake fluid bleeding.',
    fullDescription:
      'Critical stopping-power assurance covering front and rear pads, ventilated disc rotors, master cylinder pressure, and moisture-free DOT 4 hydraulic fluid flushing.',
    recommendedInterval: 'Inspect every 10,000 km',
    estimatedDuration: '2 – 3 hours',
    image: '/src/assets/images/service_brakes_alignment_1797405031630.jpg',
    checklist: [
      'Front & rear brake pad wear measurement & replacement',
      'Disc rotor runout check, skimming or replacement',
      'Caliper slide pin cleaning & high-temp lubrication',
      'DOT 4 brake fluid flush & ABS sensor inspection',
    ],
    symptoms: [
      'Squealing or grinding sound when braking',
      'Vibration or pulsation in the brake pedal',
      'Soft, spongy pedal feel or longer stopping distance',
    ],
  },
  {
    id: 'engine-and-mechanical-repairs',
    index: '04',
    title: 'Engine and Mechanical Repairs',
    group: 'Mechanical & Engine',
    shortDescription:
      'Advanced powertrain diagnostics, timing assemblies, clutch overhauls, cooling systems, and precision mechanical restoration.',
    fullDescription:
      'In-depth mechanical troubleshooting and component-level repair for petrol, diesel, and hybrid powertrains using calibrated diagnostic instrumentation and OEM-spec tooling.',
    recommendedInterval: 'As diagnosed or fault-triggered',
    estimatedDuration: '4 hours – 2 days',
    image: '/src/assets/images/service_engine_diagnostics_1797405031518.jpg',
    checklist: [
      'Compression, fuel pressure & injector flow testing',
      'Timing belt / chain tensioner & water pump service',
      'Clutch kit, flywheel & transmission mount replacement',
      'Radiator, thermostat & cooling system pressure test',
    ],
    symptoms: [
      'Check Engine warning light illuminated',
      'Unusual knocking, overheating or excessive smoke',
      'Hard gear shifts or clutch slippage under acceleration',
    ],
  },
  {
    id: 'suspension-and-steering',
    index: '05',
    title: 'Suspension and Steering',
    group: 'Wheels & Safety',
    shortDescription:
      'Shock absorbers, control arms, tie-rod ends, and power steering calibration for composed ride comfort and stability.',
    fullDescription:
      'Complete chassis ride-control and steering geometry care. Restores factory-grade damping over rough urban roads and eliminates wandering or body roll at highway speeds.',
    recommendedInterval: 'Inspect every 15,000 km',
    estimatedDuration: '2 – 4 hours',
    schematic: 'suspension-steering',
    checklist: [
      'Shock absorber, strut mount & coil spring inspection',
      'Lower control arm bushes & ball joint play check',
      'Steering rack, tie-rod & EPS calibration',
      'Anti-roll bar link replacement & road-test validation',
    ],
    symptoms: [
      'Clunking noise over speed breakers or potholes',
      'Car bouncing excessively after hitting bumps',
      'Loose steering wheel or uneven ride height',
    ],
  },
  {
    id: 'battery-services',
    index: '06',
    title: 'Battery Services',
    group: 'Mechanical & Engine',
    shortDescription:
      'Load-testing, alternator charging verification, terminal anti-corrosion care, and genuine warranty-backed battery replacement.',
    fullDescription:
      'Accurate cold-cranking amp (CCA) diagnostics, parasitic drain detection, and rapid replacement with brand-authorized automotive batteries including start-stop AGM units.',
    recommendedInterval: 'Check every 6 months',
    estimatedDuration: '30 – 60 mins',
    schematic: 'battery-power',
    checklist: [
      'Digital CCA & state-of-health load testing',
      'Alternator output & starter draw measurement',
      'Terminal cleaning & dielectric protection coating',
      'ECU memory-saver battery swap with warranty registration',
    ],
    symptoms: [
      'Slow engine cranking on morning start',
      'Dimming headlamps or flickering electronics',
      'Battery warning indicator on instrument cluster',
    ],
  },
  {
    id: 'wheel-alignment-and-balancing',
    index: '07',
    title: 'Wheel Alignment and Balancing',
    group: 'Wheels & Safety',
    shortDescription:
      'Computerized 3D camber, caster, and toe calibration paired with high-speed dynamic wheel weight balancing.',
    fullDescription:
      'Sub-millimeter 3D laser alignment calibrated to OEM suspension geometry, eliminating steering pull and maximizing tread longevity across all four tyres.',
    recommendedInterval: 'Every 5,000 – 8,000 km',
    estimatedDuration: '45 – 60 mins',
    image: '/src/assets/images/service_brakes_alignment_1797405031630.jpg',
    checklist: [
      '3D four-wheel camber, caster & toe angle measurement',
      'Precision tie-rod & rear axle geometry adjustment',
      'Dynamic spin balancing & concealed adhesive weights',
      'Steering angle sensor zero-point calibration',
    ],
    symptoms: [
      'Vehicle pulls left or right on a straight road',
      'Steering wheel sits off-center when driving straight',
      'Steering wheel vibration above 70 km/h',
    ],
  },
  {
    id: 'tyre-services',
    index: '08',
    title: 'Tyre Services',
    group: 'Wheels & Safety',
    shortDescription:
      'Tyre rotation, mushroom puncture repair, nitrogen inflation, valve stem replacement, and new tyre fitment.',
    fullDescription:
      'End-to-end tyre care including tread-depth auditing, cross-pattern rotation, tubeless internal patch-plug repair, and alloy-safe mounting.',
    recommendedInterval: 'Rotate every 8,000 km',
    estimatedDuration: '30 – 90 mins',
    schematic: 'tyre-tread',
    checklist: [
      'Digital tread depth & sidewall bulge inspection',
      'Four-wheel tyre rotation for uniform wear',
      'Internal mushroom-plug tubeless puncture repair',
      'Nitrogen purge & precision TPMS pressure calibration',
    ],
    symptoms: [
      'Uneven inner or outer shoulder wear',
      'Frequent air pressure loss in one tyre',
      'Tyre tread nearing legal safety wear bars',
    ],
  },
  {
    id: 'ac-maintenance',
    index: '09',
    title: 'AC Maintenance',
    group: 'Care & Climate',
    shortDescription:
      'Refrigerant recovery & recharge, evaporator coil sanitization, condenser cleaning, and cabin blower performance tuning.',
    fullDescription:
      'Restores crisp cabin cooling performance through automated R134a / R1234yf refrigerant recycling, UV leak testing, compressor oil replenishment, and anti-bacterial vent misting.',
    recommendedInterval: 'Annually before peak summer',
    estimatedDuration: '90 – 120 mins',
    schematic: 'ac-climate',
    checklist: [
      'Automated AC gas recovery, vacuum & exact recharge',
      'UV dye leak screening across hoses & condenser',
      'Cooling coil, blower motor & cabin filter sanitization',
      'Vent outlet temperature & compressor clutch test',
    ],
    symptoms: [
      'Warm or weak airflow from cabin vents',
      'Musty odor when switching on the air conditioning',
      'Compressor cycling noisily under load',
    ],
  },
  {
    id: 'vehicle-interior-and-exterior-care',
    index: '10',
    title: 'Vehicle Interior and Exterior Care',
    group: 'Care & Climate',
    shortDescription:
      'Deep interior sanitization, leather conditioning, multi-stage paint correction, and hydrophobic ceramic protection.',
    fullDescription:
      'Studio-grade aesthetic preservation using pH-neutral snow foam, clay-bar decontamination, swirl-mark machine polishing, and deep steam extraction for upholstery and carpets.',
    recommendedInterval: 'Every 3 – 6 months',
    estimatedDuration: '3 – 6 hours',
    image: '/src/assets/images/service_detailing_care_1797405031619.jpg',
    checklist: [
      'Two-bucket pH-neutral wash & iron decontamination',
      'Multi-stage paint gloss enhancement & sealant',
      'Deep steam cabin sanitization & leather nourishment',
      'Engine bay dressing & headlamp clarity restoration',
    ],
    symptoms: [
      'Dull paintwork, water spots or light swirl marks',
      'Stained fabric seats or dry leather upholstery',
      'Preparing a vehicle for resale or special occasion',
    ],
  },
  {
    id: 'spare-parts-and-accessories',
    index: '11',
    title: 'Spare Parts and Accessories',
    group: 'Fleet & Parts',
    shortDescription:
      'Genuine OEM and OES replacement components, wiper assemblies, lighting upgrades, dashcams, and protective accessories.',
    fullDescription:
      'Traceable sourcing and professional installation of genuine manufacturer spares, wear-and-tear consumables, and utility accessories fitted to clean electrical standards.',
    recommendedInterval: 'On requirement or upgrade',
    estimatedDuration: '30 – 120 mins',
    schematic: 'spare-parts',
    checklist: [
      'VIN-matched OEM & OES mechanical component sourcing',
      'LED headlamp, fog lamp & wiper blade upgrades',
      'Hardwired dashcam, TPMS & parking sensor installation',
      'All-weather floor mats & custom interior protection',
    ],
    symptoms: [
      'Need verified genuine replacement components',
      'Upgrading nighttime visibility or cabin utility',
      'Replacing damaged mirrors, trims or lighting housings',
    ],
  },
  {
    id: 'fleet-vehicle-maintenance',
    index: '12',
    title: 'Fleet Vehicle Maintenance',
    group: 'Fleet & Parts',
    shortDescription:
      'Coordinated preventive schedules, multi-vehicle inspections, priority turnaround, and consolidated billing for business fleets.',
    fullDescription:
      'Dedicated commercial and executive fleet maintenance programs designed to minimize vehicle downtime, standardize safety inspections, and streamline service coordination.',
    recommendedInterval: 'Monthly or mileage-tiered SLA',
    estimatedDuration: 'Priority Same-Day Bays',
    image: '/src/assets/images/fleet_mobility_lineup_1797405033335.jpg',
    checklist: [
      'Dedicated fleet coordinator & priority service bays',
      'Scheduled odometer-based preventive servicing',
      'Consolidated digital inspection & repair reports',
      'Emergency roadside & breakdown repair coordination',
    ],
    symptoms: [
      'Managing 2+ corporate cars, SUVs or commercial vans',
      'High vehicle downtime affecting business operations',
      'Need single-partner maintenance across multiple vehicles',
    ],
  },
];

export const SERVICE_CATEGORY_TABS: ServiceCategoryGroup[] = [
  'All',
  'Mechanical & Engine',
  'Wheels & Safety',
  'Care & Climate',
  'Fleet & Parts',
];
