import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { ABOUT_PILLARS, WHY_CHOOSE_BENEFITS } from '../data/brandContent';
import { AUTONIVO_COMPANY_NAME, buildDirectWhatsAppUrl } from '../lib/whatsapp';

export function AboutPage() {
  return (
    <div className="bg-[#F5F7FA]">
      {/* Page Hero */}
      <section className="bg-[#101827] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="text-xs font-semibold text-[#60A5FA]">
            About {AUTONIVO_COMPANY_NAME}
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl">
            Driving Excellence Through Better Vehicle Care
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            A modern automotive service partner built around disciplined diagnostics,
            transparent communication, and dependable multi-brand vehicle maintenance.
          </p>
        </div>
      </section>

      {/* Story + Image Split */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6">
            <div className="h-full min-h-[340px] rounded-2xl overflow-hidden border border-slate-200">
              <img
                src="/src/assets/images/about_precision_care_1797405031459.jpg"
                alt="Autonivo technician performing digital diagnostics"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
            {ABOUT_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="p-6 rounded-2xl bg-[#F5F7FA] border border-slate-200 space-y-2"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#2563EB] tabular-nums">
                    {pillar.number}
                  </span>
                  <h2 className="font-display text-lg font-bold text-[#101827]">
                    {pillar.title}
                  </h2>
                </div>
                <p className="text-sm text-[#4B5565] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Philosophy */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101827]">
              How We Maintain Vehicle Standards
            </h2>
            <p className="text-sm sm:text-base text-[#4B5565]">
              Every vehicle checked in at Autonivo follows clear service principles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_BENEFITS.map((item) => (
              <div
                key={item.number}
                className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3"
              >
                <div className="flex items-center gap-2 text-[#2563EB]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="font-mono text-xs font-semibold tabular-nums">
                    {item.number}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-[#101827]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4B5565] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors"
            >
              <span>Book a Service</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#101827] hover:bg-[#1B2538] text-white text-sm font-semibold transition-colors"
            >
              <span>Explore Our 12 Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={buildDirectWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-slate-300 bg-white text-[#101827] text-sm font-semibold hover:bg-slate-50 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>Chat With Our Team</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
