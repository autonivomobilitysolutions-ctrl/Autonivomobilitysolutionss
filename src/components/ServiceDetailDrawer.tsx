import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, MessageCircle, X } from 'lucide-react';
import {
  VEHICLE_SEGMENTS,
  getServicePriceForSegment,
  type ServiceCategory,
  type VehicleSegment,
} from '../data/services';
import { buildDirectWhatsAppUrl } from '../lib/whatsapp';
import { ServiceVisual } from './ServiceVisual';

interface ServiceDetailDrawerProps {
  category: ServiceCategory | null;
  vehicleSegment: VehicleSegment;
  onChangeSegment: (seg: VehicleSegment) => void;
  selectedServiceIds: string[];
  onToggleServiceId: (serviceId: string) => void;
  onClose: () => void;
  onBookSelected: (categoryId: string) => void;
}

export function ServiceDetailDrawer({
  category,
  vehicleSegment,
  onChangeSegment,
  selectedServiceIds,
  onToggleServiceId,
  onClose,
  onBookSelected,
}: ServiceDetailDrawerProps) {
  const selectedInCategory = category
    ? category.services.filter((s) => selectedServiceIds.includes(s.id)).length
    : 0;

  return (
    <AnimatePresence>
      {category && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B0B0D]/75 backdrop-blur-xs"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl bg-white h-full overflow-y-auto shadow-2xl border-l border-zinc-200 flex flex-col"
          >
            <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-zinc-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-[#52525B] font-medium">
                <span className="font-mono font-semibold text-[#DC2626] tabular-nums">
                  {category.index}
                </span>
                <span aria-hidden="true">·</span>
                <span>{category.services.length} Services</span>
                <span aria-hidden="true">·</span>
                <span>{category.startingPriceLabel}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close rate card drawer"
                className="w-9 h-9 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-zinc-100 hover:text-[#111114] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 p-6 space-y-6">
              <div className="rounded-xl overflow-hidden border border-zinc-200">
                <ServiceVisual
                  title={category.title}
                  index={category.index}
                  image={category.image}
                  schematic={category.schematic}
                />
              </div>

              <div className="space-y-2">
                <h2
                  id="service-drawer-title"
                  className="font-display text-2xl font-bold text-[#111114] tracking-tight"
                >
                  {category.index}. {category.title}
                </h2>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  {category.fullDescription}
                </p>
              </div>

              {category.pricingType === 'tiered' && (
                <div className="p-4 rounded-xl bg-[#F6F6F8] border border-zinc-200 space-y-2">
                  <div className="text-xs font-semibold text-[#111114]">
                    Select Vehicle Segment to View Exact Starting Rate
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {VEHICLE_SEGMENTS.slice(0, 3).map((seg) => (
                      <button
                        key={seg}
                        type="button"
                        onClick={() => onChangeSegment(seg)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                          vehicleSegment === seg
                            ? 'bg-[#0B0B0D] border-[#0B0B0D] text-white'
                            : 'bg-white border-zinc-300 text-[#52525B] hover:border-zinc-400'
                        }`}
                      >
                        {seg}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-[#111114]">
                    Tick Services to Add to Your Booking
                  </h3>
                  <span className="text-xs text-[#52525B] tabular-nums">
                    {selectedInCategory} selected in this category
                  </span>
                </div>

                <div className="divide-y divide-zinc-200 border border-zinc-200 rounded-xl overflow-hidden">
                  {category.services.map((srv) => {
                    const checked = selectedServiceIds.includes(srv.id);
                    const price = getServicePriceForSegment(srv, vehicleSegment);
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => onToggleServiceId(srv.id)}
                        className={`w-full px-4 py-3.5 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                          checked
                            ? 'bg-red-50/70'
                            : 'bg-white hover:bg-zinc-50'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                              checked
                                ? 'bg-[#DC2626] border-[#DC2626] text-white'
                                : 'bg-white border-zinc-300 text-transparent'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </span>
                          <span className="text-sm font-medium text-[#111114] truncate">
                            {srv.name}
                          </span>
                        </div>
                        <span className="font-mono text-xs sm:text-sm font-semibold text-[#111114] tabular-nums whitespace-nowrap shrink-0">
                          {price.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-[#52525B]">
                  All prices are indicative starting prices in INR, exclusive of
                  applicable GST and parts/consumables unless included.
                </p>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white border-t border-zinc-200 p-5 flex flex-col sm:flex-row gap-3">
              <a
                href={buildDirectWhatsAppUrl(
                  `Hello Autonivo Mobility, I have a question about ${category.title}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-zinc-300 text-sm font-semibold text-[#111114] hover:bg-zinc-50 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Ask on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  const catId = category.id;
                  onClose();
                  onBookSelected(catId);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>
                  {selectedServiceIds.length > 0
                    ? `Proceed to Booking (${selectedServiceIds.length} Selected)`
                    : `Book ${category.title}`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
