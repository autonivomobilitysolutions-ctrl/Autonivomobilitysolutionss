import { useState } from 'react';
import { ContactFormSection } from '../components/ContactFormSection';
import { ServiceBookingForm } from '../components/ServiceBookingForm';
import type { VehicleSegment } from '../data/services';
import type { ServiceMode } from '../lib/bookingService';

interface ContactPageProps {
  vehicleSegment: VehicleSegment;
  onChangeVehicleSegment: (seg: VehicleSegment) => void;
  activeCategoryId: string;
  onChangeActiveCategory: (categoryId: string) => void;
  selectedServiceIds: string[];
  onToggleServiceId: (serviceId: string) => void;
  onClearSelectedServices: () => void;
  preselectedMode: ServiceMode;
  onOpenServiceDesk: () => void;
}

export function ContactPage({
  vehicleSegment,
  onChangeVehicleSegment,
  activeCategoryId,
  onChangeActiveCategory,
  selectedServiceIds,
  onToggleServiceId,
  onClearSelectedServices,
  preselectedMode,
  onOpenServiceDesk,
}: ContactPageProps) {
  const [activeTab, setActiveTab] = useState<'booking' | 'enquiry'>('booking');

  return (
    <div className="bg-[#F6F6F8]">
      <section className="bg-[#0B0B0D] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="text-xs font-semibold text-[#EF4444]">
            Contact &amp; Service Booking
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl">
            Book a Service or Contact Autonivo Mobility
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed">
            Tick-mark the services you need and dispatch your booking straight to
            WhatsApp, or send a general enquiry to our team.
          </p>

          <div className="pt-2 inline-flex p-1 rounded-xl bg-white/10 border border-white/15">
            <button
              type="button"
              onClick={() => setActiveTab('booking')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'booking'
                  ? 'bg-[#DC2626] text-white'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              Tick-Mark Service Booking
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('enquiry')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'enquiry'
                  ? 'bg-[#DC2626] text-white'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              General Contact &amp; Location
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {activeTab === 'booking' ? (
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
          ) : (
            <ContactFormSection />
          )}
        </div>
      </section>

      {activeTab === 'booking' && (
        <section className="py-16 bg-white border-t border-zinc-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ContactFormSection />
          </div>
        </section>
      )}
    </div>
  );
}
