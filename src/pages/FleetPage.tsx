import { CheckCircle2, MessageCircle } from 'lucide-react';
import { FleetConsultationForm } from '../components/FleetConsultationForm';
import { FLEET_CAPABILITIES } from '../data/brandContent';
import { AUTONIVO_PHONE_DISPLAY, buildDirectWhatsAppUrl } from '../lib/whatsapp';

export function FleetPage() {
  return (
    <div className="bg-[#F5F7FA]">
      {/* Dark Navy Fleet Hero */}
      <section className="bg-[#101827] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="text-xs font-semibold text-[#60A5FA]">
              Fleet Management Solutions
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Reliable Vehicle Care for Every Fleet.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Dedicated maintenance coordination, periodic inspections, and priority
              mechanical support for corporate cars, executive fleets, and commercial
              mobility operators.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#fleet-consultation-form"
                className="px-6 py-3.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors"
              >
                Request a Fleet Consultation
              </a>
              <a
                href={buildDirectWhatsAppUrl(
                  'Hello Autonivo Mobility, we want to discuss fleet maintenance for our vehicles.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/20 text-white text-sm font-medium hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp ({AUTONIVO_PHONE_DISPLAY})</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-white/15 bg-black">
              <img
                src="/src/assets/images/fleet_mobility_lineup_1797405033335.jpg"
                alt="Autonivo corporate fleet maintenance hub"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities + Consultation Form */}
      <section id="fleet-consultation-form" className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101827]">
                Fleet Support Capabilities
              </h2>
              <p className="text-sm text-[#4B5565] leading-relaxed">
                Minimize unplanned vehicle downtime with predictable maintenance cycles
                and centralized coordination.
              </p>
            </div>

            <div className="space-y-4">
              {FLEET_CAPABILITIES.map((cap) => (
                <div
                  key={cap.title}
                  className="p-5 rounded-xl bg-white border border-slate-200 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#101827]">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-[#4B5565] mt-1">{cap.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <FleetConsultationForm />
          </div>
        </div>
      </section>
    </div>
  );
}
