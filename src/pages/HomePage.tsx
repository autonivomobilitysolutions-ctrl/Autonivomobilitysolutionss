import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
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
import { AUTOMOTIVE_SERVICES, type AutomotiveServiceItem } from '../data/services';
import {
  AUTONIVO_LOGO_PATH,
  AUTONIVO_PHONE_DISPLAY,
  buildDirectWhatsAppUrl,
} from '../lib/whatsapp';

import type { ServiceMode } from '../lib/bookingService';

interface HomePageProps {
  preselectedService: string;
  preselectedMode: ServiceMode;
  onSelectServiceForBooking: (serviceTitle: string, mode?: ServiceMode) => void;
  onLearnMoreService: (service: AutomotiveServiceItem) => void;
  onOpenServiceDesk: () => void;
}

function renderBenefitIcon(key: string) {
  switch (key) {
    case 'approach':
      return <Wrench className="w-5 h-5 text-[#2563EB]" />;
    case 'reliable':
      return <ShieldCheck className="w-5 h-5 text-[#2563EB]" />;
    case 'quality':
      return <ClipboardCheck className="w-5 h-5 text-[#2563EB]" />;
    case 'support':
      return <Headset className="w-5 h-5 text-[#2563EB]" />;
    case 'transparent':
      return <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />;
    default:
      return <CalendarCheck className="w-5 h-5 text-[#2563EB]" />;
  }
}

export function HomePage({
  preselectedService,
  preselectedMode,
  onSelectServiceForBooking,
  onLearnMoreService,
  onOpenServiceDesk,
}: HomePageProps) {
  const [quickService, setQuickService] = useState(AUTOMOTIVE_SERVICES[0].title);
  const [quickMode, setQuickMode] = useState<ServiceMode>('Workshop Drop-Off');

  const scrollToServices = () => {
    document.getElementById('our-services')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToBooking = (serviceName?: string, mode?: ServiceMode) => {
    if (serviceName) {
      onSelectServiceForBooking(serviceName, mode);
    }
    document.getElementById('book-service')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#101827] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/src/assets/images/hero_autonivo_bay_1797405029463.jpg"
            alt="Autonivo Mobility Solutions precision automotive service bay"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#101827] via-[#101827]/85 to-[#101827]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101827] via-transparent to-[#101827]/30" />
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
                  className="h-10 w-10 rounded-lg object-cover bg-black border border-white/20"
                />
                <span className="text-xs sm:text-sm font-medium tracking-wide text-slate-300">
                  Autonivo Mobility Solutions · Precision Automotive Care
                </span>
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

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Experience smarter automotive maintenance, professional vehicle care and
                reliable service solutions with Autonivo Mobility Solutions.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToBooking()}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Book Your Service</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={scrollToServices}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/25 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Our Services</span>
                </button>
              </div>
            </motion.div>

            {/* Quick Interactive Service Launcher Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="bg-[#101827]/90 backdrop-blur-md border border-white/15 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-bold text-white">
                    Quick Service Scheduler
                  </h2>
                  <span className="text-xs font-mono text-[#60A5FA] tabular-nums">
                    WhatsApp {AUTONIVO_PHONE_DISPLAY}
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="hero-service-select"
                      className="block text-xs text-slate-300 mb-1"
                    >
                      Select Required Service
                    </label>
                    <select
                      id="hero-service-select"
                      value={quickService}
                      onChange={(e) => setQuickService(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:border-[#2563EB]"
                    >
                      {AUTOMOTIVE_SERVICES.map((srv) => (
                        <option key={srv.id} value={srv.title} className="text-[#101827]">
                          {srv.index}. {srv.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs text-slate-300 mb-1.5">
                      Service Mode
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {(['Workshop Drop-Off', 'Doorstep Pickup & Drop'] as ServiceMode[]).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setQuickMode(mode)}
                          className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                            quickMode === mode
                              ? 'bg-[#2563EB] border-[#2563EB] text-white'
                              : 'bg-white/5 border-white/15 text-slate-300 hover:bg-white/10'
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
                    onClick={() => scrollToBooking(quickService, quickMode)}
                    className="flex-1 px-4 py-2.5 rounded-lg bg-white text-[#101827] hover:bg-slate-100 text-xs font-bold transition-colors cursor-pointer"
                  >
                    Continue to Booking Form
                  </button>
                  <a
                    href={buildDirectWhatsAppUrl(
                      `Hello Autonivo Mobility, I want to enquire about ${quickService} (${quickMode}).`,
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
                12 Core Categories
              </div>
              <div className="text-xs text-slate-400">
                Mechanical, electrical, tyres &amp; detailing
              </div>
            </div>
            <div className="space-y-1">
              <div className="font-display text-sm font-bold text-white">
                Instant WhatsApp Desk
              </div>
              <div className="text-xs text-slate-400 tabular-nums">
                Direct updates via {AUTONIVO_PHONE_DISPLAY}
              </div>
            </div>
            <div className="space-y-1">
              <div className="font-display text-sm font-bold text-white">
                Doorstep Pickup Option
              </div>
              <div className="text-xs text-slate-400">
                Workshop drop-off or scheduled collection
              </div>
            </div>
            <div className="space-y-1">
              <div className="font-display text-sm font-bold text-white">
                Corporate Fleet Care
              </div>
              <div className="text-xs text-slate-400">
                Dedicated fleet inspection &amp; scheduling
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT AUTONIVO */}
      <section className="py-20 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[320px] rounded-2xl overflow-hidden border border-slate-200 bg-[#101827]">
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
                <div className="text-xs font-semibold text-[#2563EB]">
                  About Autonivo Mobility Solutions
                </div>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold text-[#101827] tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Driving Excellence Through Better Vehicle Care
                </h2>
                <p className="text-base text-[#4B5565] leading-relaxed max-w-2xl">
                  Autonivo Mobility Solutions is a customer-focused automotive service
                  provider built to make dependable vehicle maintenance straightforward,
                  transparent, and reliably engineered for modern drivers and fleet
                  operators.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-slate-200">
                {ABOUT_PILLARS.map((pillar) => (
                  <div key={pillar.number} className="space-y-2">
                    <div className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                      {pillar.number}
                    </div>
                    <h3 className="font-display text-base font-bold text-[#101827]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#4B5565] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
                >
                  <span>Read more about our approach</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR AUTOMOTIVE SERVICES */}
      <section id="our-services" className="py-20 lg:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-semibold text-[#2563EB]">
                Our Automotive Services
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101827] tracking-tight">
                Twelve Specialized Service Categories
              </h2>
              <p className="text-base text-[#4B5565]">
                From routine periodic servicing and precision wheel alignment to deep
                cabin care and fleet support.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#101827] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Full Service Directory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <ServicesSection
            onLearnMore={onLearnMoreService}
            onBookService={(title) => scrollToBooking(title)}
          />
        </div>
      </section>

      {/* 4. WHY CHOOSE AUTONIVO */}
      <section
        id="why-autonivo"
        className="py-20 lg:py-24 bg-white border-y border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold text-[#2563EB]">
              Why Choose Autonivo
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101827] tracking-tight">
              Built Around Reliability and Clear Communication
            </h2>
            <p className="text-base text-[#4B5565]">
              Six foundational standards that guide every vehicle inspection and repair
              at Autonivo Mobility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_BENEFITS.map((benefit) => (
              <div
                key={benefit.number}
                className="p-6 rounded-2xl bg-[#F5F7FA] border border-slate-200 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center">
                    {renderBenefitIcon(benefit.key)}
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#4B5565] tabular-nums">
                    {benefit.number}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-bold text-[#101827]">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-[#4B5565] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FLEET MANAGEMENT SOLUTIONS */}
      <section className="py-20 lg:py-24 bg-[#101827] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="text-xs font-semibold text-[#60A5FA]">
                  Fleet Management Solutions
                </div>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Reliable Vehicle Care for Every Fleet.
                </h2>
                <p className="text-base text-slate-300 leading-relaxed">
                  Keep corporate vehicles, executive sedans, and commercial mobility units
                  road-ready with structured preventive maintenance and priority bay
                  coordination.
                </p>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-6">
                {FLEET_CAPABILITIES.map((cap) => (
                  <div key={cap.title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#60A5FA] shrink-0 mt-1" />
                    <div>
                      <span className="text-sm font-semibold text-white">
                        {cap.title}:{' '}
                      </span>
                      <span className="text-sm text-slate-300">{cap.detail}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/fleet"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors"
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
      <section className="py-20 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold text-[#2563EB]">How It Works</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101827] tracking-tight">
              Four Steps from Enquiry to Handover
            </h2>
          </div>

          {/* Horizontal Timeline Desktop / Vertical Mobile */}
          <div className="relative">
            <div
              className="hidden lg:block absolute top-6 left-8 right-8 h-px bg-slate-200"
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
                      className="lg:hidden absolute left-4 top-10 bottom-0 w-px bg-slate-200"
                      aria-hidden="true"
                    />
                  )}
                  <div className="absolute left-0 top-0 lg:left-0 lg:top-0 w-9 h-9 lg:w-12 lg:h-12 rounded-xl bg-[#101827] text-white font-mono text-xs lg:text-sm font-bold flex items-center justify-center tabular-nums border-4 border-white">
                    {item.step}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#101827]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4B5565] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CUSTOMER ENQUIRY AND ADVANCED BOOKING */}
      <section id="book-service" className="py-20 lg:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold text-[#2563EB]">
              Advanced Service Booking
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101827] tracking-tight">
              Schedule Your Vehicle Service
            </h2>
            <p className="text-base text-[#4B5565]">
              Choose your service mode, add extra checks, select a time window, and
              dispatch your booking straight to our WhatsApp desk ({AUTONIVO_PHONE_DISPLAY}).
            </p>
          </div>

          <ServiceBookingForm
            preselectedService={preselectedService}
            preselectedMode={preselectedMode}
            onOpenServiceDesk={onOpenServiceDesk}
          />
        </div>
      </section>

      {/* 8. CONTACT SECTION */}
      <section className="py-20 lg:py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold text-[#2563EB]">Contact Us</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101827] tracking-tight">
              Connect With Autonivo Mobility
            </h2>
            <p className="text-base text-[#4B5565]">
              Reach our service coordination team by phone, WhatsApp, or enquiry form.
            </p>
          </div>

          <ContactFormSection />
        </div>
      </section>
    </div>
  );
}
