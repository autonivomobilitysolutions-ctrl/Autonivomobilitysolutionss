import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Headset,
  MessageCircle,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { ContactFormSection } from '../components/ContactFormSection';
import { ServiceBookingForm } from '../components/ServiceBookingForm';
import { ServicesSection } from '../components/ServicesSection';
import {
  ABOUT_PILLARS,
  FLEET_CAPABILITIES,
  HOW_IT_WORKS_STEPS,
  WHY_CHOOSE_BENEFITS,
} from '../data/brandContent';
import {
  BOOKING_COMMERCIAL_TERMS,
  RATE_CARD_PDF_PATH,
  SERVICE_CATEGORIES,
  VEHICLE_SEGMENTS,
  type ServiceCategory,
  type VehicleSegment,
} from '../data/services';
import type { ServiceMode } from '../lib/bookingService';
import {
  AUTONIVO_LOGO_PATH,
  AUTONIVO_PHONE_DISPLAY,
  AUTONIVO_SLOGAN,
  buildDirectWhatsAppUrl,
} from '../lib/whatsapp';

interface HomePageProps {
  vehicleSegment: VehicleSegment;
  onChangeVehicleSegment: (seg: VehicleSegment) => void;
  activeCategoryId: string;
  onChangeActiveCategory: (categoryId: string) => void;
  selectedServiceIds: string[];
  onToggleServiceId: (serviceId: string) => void;
  onClearSelectedServices: () => void;
  preselectedMode: ServiceMode;
  onSelectMode: (mode: ServiceMode) => void;
  onViewRateCard: (category: ServiceCategory) => void;
  onOpenServiceDesk: () => void;
}

function renderBenefitIcon(key: string) {
  switch (key) {
    case 'approach':
      return <Wrench className="w-5 h-5 text-[#DC2626]" />;
    case 'reliable':
      return <ShieldCheck className="w-5 h-5 text-[#DC2626]" />;
    case 'quality':
      return <ClipboardCheck className="w-5 h-5 text-[#DC2626]" />;
    case 'support':
      return <Headset className="w-5 h-5 text-[#DC2626]" />;
    case 'transparent':
      return <CheckCircle2 className="w-5 h-5 text-[#DC2626]" />;
    default:
      return <CalendarCheck className="w-5 h-5 text-[#DC2626]" />;
  }
}

export function HomePage({
  vehicleSegment,
  onChangeVehicleSegment,
  activeCategoryId,
  onChangeActiveCategory,
  selectedServiceIds,
  onToggleServiceId,
  onClearSelectedServices,
  preselectedMode,
  onSelectMode,
  onViewRateCard,
  onOpenServiceDesk,
}: HomePageProps) {
  const [quickCategoryId, setQuickCategoryId] = useState(
    SERVICE_CATEGORIES[0].id,
  );
  const [quickMode, setQuickMode] = useState<ServiceMode>('Workshop Drop-Off');

  const scrollToServices = () => {
    document
      .getElementById('our-services')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToBooking = (catId?: string, mode?: ServiceMode) => {
    if (catId) {
      onChangeActiveCategory(catId);
    }
    if (mode) {
      onSelectMode(mode);
    }
    document
      .getElementById('book-service')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const quickCategoryTitle =
    SERVICE_CATEGORIES.find((c) => c.id === quickCategoryId)?.title ||
    SERVICE_CATEGORIES[0].title;

  return (
    <div>
      {/* 1. HERO SECTION (Obsidian Black & Crimson Red) */}
      <section className="relative bg-[#0B0B0D] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/src/assets/images/hero_autonivo_bay_1797405029463.jpg"
            alt="Autonivo Mobility Solutions automotive service studio"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D] via-[#0B0B0D]/88 to-[#0B0B0D]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-transparent to-[#0B0B0D]/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="flex items-center gap-3">
                <img
                  src={AUTONIVO_LOGO_PATH}
                  alt="Autonivo Mobility"
                  referrerPolicy="no-referrer"
                  className="h-11 w-11 rounded-lg object-cover bg-black border border-[#DC2626]/50"
                />
                <div className="text-xs sm:text-sm font-medium tracking-wide text-zinc-300">
                  AUTONIVO MOBILITY ·{' '}
                  <span className="text-[#EF4444]">{AUTONIVO_SLOGAN}</span>
                </div>
              </div>

              <h1
                className="font-display font-extrabold tracking-tight text-white leading-[1.08] max-w-2xl"
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                Complete Vehicle Care. One Trusted Partner.
              </h1>

              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl">
                Experience smarter automotive maintenance, transparent INR rate
                cards across 10 service categories, and instant WhatsApp booking
                with Autonivo Mobility Solutions.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToBooking()}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Book Your Service</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={scrollToServices}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/25 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore 10 Categories</span>
                </button>

                <a
                  href={RATE_CARD_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3.5 text-xs sm:text-sm font-medium text-zinc-300 hover:text-white transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#EF4444]" />
                  <span>Rate Card PDF</span>
                </a>
              </div>
            </motion.div>

            {/* Quick Interactive Service Launcher Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="bg-[#141417]/95 backdrop-blur-md border border-white/15 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-bold text-white">
                    Quick Booking Launcher
                  </h2>
                  <span className="text-xs font-mono text-[#EF4444] tabular-nums">
                    {AUTONIVO_PHONE_DISPLAY}
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <span className="block text-xs text-zinc-300 mb-1.5">
                      Vehicle Segment
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {VEHICLE_SEGMENTS.slice(0, 3).map((seg) => (
                        <button
                          key={seg}
                          type="button"
                          onClick={() => onChangeVehicleSegment(seg)}
                          className={`px-2.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                            vehicleSegment === seg
                              ? 'bg-[#DC2626] border-[#DC2626] text-white'
                              : 'bg-white/5 border-white/15 text-zinc-300 hover:bg-white/10'
                          }`}
                        >
                          {seg}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="hero-category-select"
                      className="block text-xs text-zinc-300 mb-1"
                    >
                      Choose Service Category
                    </label>
                    <select
                      id="hero-category-select"
                      value={quickCategoryId}
                      onChange={(e) => setQuickCategoryId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:border-[#DC2626]"
                    >
                      {SERVICE_CATEGORIES.map((cat) => (
                        <option
                          key={cat.id}
                          value={cat.id}
                          className="text-[#111114]"
                        >
                          {cat.index}. {cat.title} ({cat.startingPriceLabel})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs text-zinc-300 mb-1.5">
                      Service Mode
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {(
                        [
                          'Workshop Drop-Off',
                          'Doorstep Pickup & Drop',
                        ] as ServiceMode[]
                      ).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setQuickMode(mode)}
                          className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                            quickMode === mode
                              ? 'bg-[#DC2626] border-[#DC2626] text-white'
                              : 'bg-white/5 border-white/15 text-zinc-300 hover:bg-white/10'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={() => scrollToBooking(quickCategoryId, quickMode)}
                    className="flex-1 px-4 py-2.5 rounded-lg bg-white text-[#0B0B0D] hover:bg-zinc-100 text-xs font-bold transition-colors cursor-pointer"
                  >
                    Tick Services &amp; Book
                  </button>
                  <a
                    href={buildDirectWhatsAppUrl(
                      `Hello Autonivo Mobility, I want to enquire about ${quickCategoryTitle} for my ${vehicleSegment} (${quickMode}).`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-emerald-400/35 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 text-xs font-semibold transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Service Highlights Strip below Hero Split */}
          <div className="mt-14 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-1">
              <div className="font-display text-sm font-bold text-white">
                10 Service Categories
              </div>
              <div className="text-xs text-zinc-400">
                82+ services from PDI &amp; AC to PPF &amp; Reefer care
              </div>
            </div>
            <div className="space-y-1">
              <div className="font-display text-sm font-bold text-white">
                Simple Tick-Mark Booking
              </div>
              <div className="text-xs text-zinc-400">
                Tick multiple services with instant INR estimate
              </div>
            </div>
            <div className="space-y-1">
              <div className="font-display text-sm font-bold text-white">
                Direct WhatsApp Dispatch
              </div>
              <div className="text-xs text-zinc-400 tabular-nums">
                Instant confirmation on {AUTONIVO_PHONE_DISPLAY}
              </div>
            </div>
            <div className="space-y-1">
              <div className="font-display text-sm font-bold text-white">
                Commercial &amp; Fleet Care
              </div>
              <div className="text-xs text-zinc-400">
                LCV, Reefer units &amp; monthly corporate plans
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT AUTONIVO */}
      <section className="py-20 lg:py-24 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[320px] rounded-2xl overflow-hidden border border-zinc-200 bg-[#0B0B0D]">
                <img
                  src="/src/assets/images/about_precision_care_1797405031459.jpg"
                  alt="Technician performing digital diagnostics on a vehicle"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <div className="text-xs font-semibold text-[#DC2626]">
                  About Autonivo Mobility Solutions
                </div>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold text-[#111114] tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Driving Excellence Through Better Vehicle Care
                </h2>
                <p className="text-base text-zinc-600 leading-relaxed max-w-2xl">
                  Autonivo Mobility Solutions serves individual car owners, fleet
                  operators, and commercial vehicle businesses with clear
                  starting rates, structured diagnostics, and direct WhatsApp
                  service coordination.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-zinc-200">
                {ABOUT_PILLARS.map((pillar) => (
                  <div key={pillar.number} className="space-y-2">
                    <div className="font-mono text-xs font-bold text-[#DC2626] tabular-nums">
                      {pillar.number}
                    </div>
                    <h3 className="font-display text-base font-bold text-[#111114]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-zinc-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#DC2626] hover:text-[#B91C1C] transition-colors"
                >
                  <span>Read more about our approach</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR 10 AUTOMOTIVE SERVICE CATEGORIES */}
      <section id="our-services" className="py-20 lg:py-24 bg-[#F6F6F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-semibold text-[#DC2626]">
                Master Service Rate Card · 10 Categories
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111114] tracking-tight">
                Complete Vehicle &amp; Fleet Service Catalog
              </h2>
              <p className="text-base text-zinc-600">
                Open any category to inspect full starting INR rates or press
                Book Service to tick-mark your exact requirements.
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <a
                href={RATE_CARD_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC2626] hover:underline"
              >
                <FileText className="w-4 h-4" />
                <span>Download Rate Card PDF</span>
              </a>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#111114] hover:text-[#DC2626] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Full Directory</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <ServicesSection
            vehicleSegment={vehicleSegment}
            onChangeSegment={onChangeVehicleSegment}
            selectedServiceIds={selectedServiceIds}
            onViewRateCard={onViewRateCard}
            onBookCategory={(catId) => scrollToBooking(catId)}
          />
        </div>
      </section>

      {/* 4. WHY CHOOSE AUTONIVO */}
      <section
        id="why-autonivo"
        className="py-20 lg:py-24 bg-white border-y border-zinc-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold text-[#DC2626]">
              Why Choose Autonivo
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111114] tracking-tight">
              Built Around Reliability and Clear Communication
            </h2>
            <p className="text-base text-zinc-600">
              Six foundational standards that guide every vehicle inspection,
              repair, and fleet contract at Autonivo Mobility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_BENEFITS.map((benefit) => (
              <div
                key={benefit.number}
                className="p-6 rounded-2xl bg-[#F6F6F8] border border-zinc-200 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-white border border-zinc-200 flex items-center justify-center">
                    {renderBenefitIcon(benefit.key)}
                  </div>
                  <span className="font-mono text-xs font-semibold text-zinc-500 tabular-nums">
                    {benefit.number}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-bold text-[#111114]">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FLEET MANAGEMENT SOLUTIONS */}
      <section className="py-20 lg:py-24 bg-[#0B0B0D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="text-xs font-semibold text-[#EF4444]">
                  Commercial &amp; Fleet Solutions
                </div>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Reliable Vehicle Care for Every Fleet.
                </h2>
                <p className="text-base text-zinc-300 leading-relaxed">
                  Keep corporate cars, LCV pickups, and refrigerated reefer
                  units road-ready with monthly preventive contracts, tyre
                  management, and consolidated reporting.
                </p>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-6">
                {FLEET_CAPABILITIES.map((cap) => (
                  <div key={cap.title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#DC2626] shrink-0 mt-1" />
                    <div>
                      <span className="text-sm font-semibold text-white">
                        {cap.title}:{' '}
                      </span>
                      <span className="text-sm text-zinc-300">{cap.detail}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/fleet#fleet-consultation-form"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors"
                >
                  <span>Request a Fleet Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={buildDirectWhatsAppUrl(
                    'Hello Autonivo Mobility, we would like to discuss a corporate fleet maintenance plan.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/20 text-white text-sm font-medium hover:bg-white/10 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>Fleet WhatsApp Desk</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[340px] rounded-2xl overflow-hidden border border-white/15 bg-black">
                <img
                  src="/src/assets/images/fleet_mobility_lineup_1797405033335.jpg"
                  alt="Coordinated corporate fleet vehicles at mobility hub"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS */}
      <section className="py-20 lg:py-24 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold text-[#DC2626]">
              How It Works
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111114] tracking-tight">
              Simple Four-Step Booking Flow
            </h2>
          </div>

          <div className="relative">
            <div
              className="hidden lg:block absolute top-6 left-8 right-8 h-px bg-zinc-200"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative">
              {HOW_IT_WORKS_STEPS.map((item, idx) => (
                <div
                  key={item.step}
                  className="relative pl-12 lg:pl-0 lg:pt-14 space-y-2"
                >
                  {idx < HOW_IT_WORKS_STEPS.length - 1 && (
                    <div
                      className="lg:hidden absolute left-4 top-10 bottom-0 w-px bg-zinc-200"
                      aria-hidden="true"
                    />
                  )}
                  <div className="absolute left-0 top-0 lg:left-0 lg:top-0 w-9 h-9 lg:w-12 lg:h-12 rounded-xl bg-[#0B0B0D] text-white font-mono text-xs lg:text-sm font-bold flex items-center justify-center tabular-nums border-4 border-white">
                    <span className="text-[#EF4444]">{item.step}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#111114]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. SIMPLE TICK-MARK SERVICE BOOKING SECTION */}
      <section id="book-service" className="py-20 lg:py-24 bg-[#F6F6F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold text-[#DC2626]">
              Book Your Service
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111114] tracking-tight">
              Tick Your Services &amp; Confirm on WhatsApp
            </h2>
            <p className="text-base text-zinc-600">
              Select your vehicle segment, tick-mark any services from the 10
              categories, enter your contact details, and send directly to{' '}
              {AUTONIVO_PHONE_DISPLAY}.
            </p>
          </div>

          <ServiceBookingForm
            activeCategoryId={activeCategoryId}
            onChangeActiveCategoryId={onChangeActiveCategory}
            vehicleSegment={vehicleSegment}
            onChangeVehicleSegment={onChangeVehicleSegment}
            selectedServiceIds={selectedServiceIds}
            onToggleServiceId={onToggleServiceId}
            onClearSelectedServices={onClearSelectedServices}
            preselectedMode={preselectedMode}
            onOpenServiceDesk={onOpenServiceDesk}
          />

          {/* Pricing Basis & Commercial Terms Summary */}
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 pb-4">
              <div>
                <h3 className="font-display text-base font-bold text-[#111114]">
                  Pricing Basis &amp; Commercial Terms
                </h3>
                <p className="text-xs text-zinc-500">
                  Indicative INR starting prices exclusive of applicable GST.
                </p>
              </div>
              <a
                href={RATE_CARD_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DC2626] hover:underline"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Full Rate Card PDF</span>
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {BOOKING_COMMERCIAL_TERMS.map((term) => (
                <div key={term.title} className="space-y-1">
                  <div className="text-xs font-bold text-[#111114]">
                    {term.title}
                  </div>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    {term.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. CONTACT SECTION */}
      <section className="py-20 lg:py-24 bg-white border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold text-[#DC2626]">
              Contact Us
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111114] tracking-tight">
              Connect With Autonivo Mobility
            </h2>
            <p className="text-base text-zinc-600">
              Reach our service coordination team by phone, WhatsApp, or enquiry
              form.
            </p>
          </div>

          <ContactFormSection />
        </div>
      </section>
    </div>
  );
}
