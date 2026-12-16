import { ServiceBookingForm } from '../components/ServiceBookingForm';
import { ServicesSection } from '../components/ServicesSection';
import type { AutomotiveServiceItem } from '../data/services';

import type { ServiceMode } from '../lib/bookingService';

interface ServicesPageProps {
  preselectedService: string;
  preselectedMode: ServiceMode;
  onSelectServiceForBooking: (serviceTitle: string) => void;
  onLearnMoreService: (service: AutomotiveServiceItem) => void;
  onOpenServiceDesk: () => void;
}

export function ServicesPage({
  preselectedService,
  preselectedMode,
  onSelectServiceForBooking,
  onLearnMoreService,
  onOpenServiceDesk,
}: ServicesPageProps) {
  const handleBookClick = (serviceTitle: string) => {
    onSelectServiceForBooking(serviceTitle);
    document.getElementById('services-booking-panel')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <div className="bg-[#F5F7FA]">
      <section className="bg-[#101827] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="text-xs font-semibold text-[#60A5FA]">
            Our Automotive Services
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl">
            Complete Automotive Care Across Twelve Service Categories
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Explore technical inspection scopes, intervals, and book any service directly
            with instant WhatsApp confirmation.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServicesSection
            onLearnMore={onLearnMoreService}
            onBookService={handleBookClick}
          />
        </div>
      </section>

      <section
        id="services-booking-panel"
        className="py-16 lg:py-20 bg-white border-t border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold text-[#2563EB]">
              Direct Service Scheduling
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101827]">
              Book Your Selected Service
            </h2>
          </div>

          <ServiceBookingForm
            preselectedService={preselectedService}
            preselectedMode={preselectedMode}
            onOpenServiceDesk={onOpenServiceDesk}
          />
        </div>
      </section>
    </div>
  );
}
