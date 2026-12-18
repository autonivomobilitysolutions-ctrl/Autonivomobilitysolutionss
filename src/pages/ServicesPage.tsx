import { FileText } from 'lucide-react';
import { ServiceBookingForm } from '../components/ServiceBookingForm';
import { ServicesSection } from '../components/ServicesSection';
import {
  BOOKING_COMMERCIAL_TERMS,
  RATE_CARD_PDF_PATH,
  type ServiceCategory,
  type VehicleSegment,
} from '../data/services';
import type { ServiceMode } from '../lib/bookingService';

interface ServicesPageProps {
  vehicleSegment: VehicleSegment;
  onChangeVehicleSegment: (seg: VehicleSegment) => void;
  activeCategoryId: string;
  onChangeActiveCategory: (categoryId: string) => void;
  selectedServiceIds: string[];
  onToggleServiceId: (serviceId: string) => void;
  onClearSelectedServices: () => void;
  preselectedMode: ServiceMode;
  onViewRateCard: (category: ServiceCategory) => void;
  onOpenServiceDesk: () => void;
}

export function ServicesPage({
  vehicleSegment,
  onChangeVehicleSegment,
  activeCategoryId,
  onChangeActiveCategory,
  selectedServiceIds,
  onToggleServiceId,
  onClearSelectedServices,
  preselectedMode,
  onViewRateCard,
  onOpenServiceDesk,
}: ServicesPageProps) {
  const handleBookCategory = (categoryId: string) => {
    onChangeActiveCategory(categoryId);
    document.getElementById('services-booking-panel')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <div className="bg-[#F6F6F8]">
      <section className="bg-[#0B0B0D] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="text-xs font-semibold text-[#EF4444]">
            Master Service Rate Card
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl">
            Ten Automotive &amp; Fleet Service Categories
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed">
            View starting INR prices across every category, tick-mark the exact
            services you need, and send your booking straight to WhatsApp.
          </p>
          <div className="pt-2">
            <a
              href={RATE_CARD_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>Download Master Rate Card (PDF)</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServicesSection
            vehicleSegment={vehicleSegment}
            onChangeSegment={onChangeVehicleSegment}
            selectedServiceIds={selectedServiceIds}
            onViewRateCard={onViewRateCard}
            onBookCategory={handleBookCategory}
          />
        </div>
      </section>

      <section
        id="services-booking-panel"
        className="py-16 lg:py-20 bg-white border-t border-zinc-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold text-[#DC2626]">
              Direct Service Scheduling
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111114]">
              Tick-Mark Your Services &amp; Confirm Booking
            </h2>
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

          <div className="bg-[#F6F6F8] border border-zinc-200 rounded-2xl p-6 sm:p-8 space-y-4">
            <h3 className="font-display text-base font-bold text-[#111114]">
              Booking &amp; Commercial Terms
            </h3>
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
    </div>
  );
}
