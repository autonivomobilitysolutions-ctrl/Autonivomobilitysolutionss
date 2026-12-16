import { useState } from 'react';
import { ContactFormSection } from '../components/ContactFormSection';
import { ServiceBookingForm } from '../components/ServiceBookingForm';

import type { ServiceMode } from '../lib/bookingService';

interface ContactPageProps {
  preselectedService: string;
  preselectedMode: ServiceMode;
  onOpenServiceDesk: () => void;
}

export function ContactPage({
  preselectedService,
  preselectedMode,
  onOpenServiceDesk,
}: ContactPageProps) {
  const [activeTab, setActiveTab] = useState<'booking' | 'enquiry'>('booking');

  return (
    <div className="bg-[#F5F7FA]">
      <section className="bg-[#101827] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="text-xs font-semibold text-[#60A5FA]">
            Contact &amp; Service Booking
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl">
            Book a Service or Contact Autonivo Mobility
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Schedule your vehicle appointment with direct WhatsApp confirmation or reach
            out to our support desk for custom enquiries.
          </p>

          <div className="pt-2 inline-flex p-1 rounded-xl bg-white/10 border border-white/15">
            <button
              type="button"
              onClick={() => setActiveTab('booking')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'booking'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Advanced Service Booking
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('enquiry')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'enquiry'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-slate-300 hover:text-white'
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
              preselectedService={preselectedService}
              preselectedMode={preselectedMode}
              onOpenServiceDesk={onOpenServiceDesk}
            />
          ) : (
            <ContactFormSection />
          )}
        </div>
      </section>

      {activeTab === 'booking' && (
        <section className="py-16 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ContactFormSection />
          </div>
        </section>
      )}
    </div>
  );
}
