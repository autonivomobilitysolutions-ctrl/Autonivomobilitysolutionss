import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, ChevronDown, ChevronUp, Search } from 'lucide-react';
import {
  BOOKING_COMMERCIAL_TERMS,
  CATEGORY_FILTER_TABS,
  SERVICE_CATEGORIES,
  VEHICLE_SEGMENTS,
  getServicePriceForSegment,
  type CategoryFilterTab,
  type ServiceCategory,
  type VehicleSegment,
} from '../data/services';
import { ServiceVisual } from './ServiceVisual';

interface ServicesSectionProps {
  vehicleSegment: VehicleSegment;
  onChangeSegment: (seg: VehicleSegment) => void;
  selectedServiceIds: string[];
  onViewRateCard: (category: ServiceCategory) => void;
  onBookCategory: (categoryId: string) => void;
  showSearch?: boolean;
}

export function ServicesSection({
  vehicleSegment,
  onChangeSegment,
  selectedServiceIds,
  onViewRateCard,
  onBookCategory,
  showSearch = true,
}: ServicesSectionProps) {
  const [activeGroup, setActiveGroup] =
    useState<CategoryFilterTab>('All Categories');
  const [searchTerm, setSearchTerm] = useState('');
  const [showTerms, setShowTerms] = useState(false);

  const filteredCategories = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return SERVICE_CATEGORIES.filter((cat) => {
      const matchesGroup =
        activeGroup === 'All Categories' || cat.group === activeGroup;
      const matchesSearch =
        !query ||
        cat.title.toLowerCase().includes(query) ||
        cat.shortDescription.toLowerCase().includes(query) ||
        cat.services.some((s) => s.name.toLowerCase().includes(query));
      return matchesGroup && matchesSearch;
    });
  }, [activeGroup, searchTerm]);

  return (
    <div className="space-y-8">
      {/* Segment Switcher + Search + Group Filter */}
      <div className="bg-white border border-zinc-200 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-zinc-100">
          <div>
            <div className="text-xs font-semibold text-[#DC2626]">
              Vehicle Segment Rate View
            </div>
            <p className="text-xs text-[#52525B] mt-0.5">
              Switch your vehicle type to preview exact Hatchback, Sedan, or SUV / MUV rates.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {VEHICLE_SEGMENTS.slice(0, 3).map((seg) => (
              <button
                key={seg}
                type="button"
                onClick={() => onChangeSegment(seg)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  vehicleSegment === seg
                    ? 'bg-[#DC2626] border-[#DC2626] text-white'
                    : 'bg-[#F6F6F8] border-zinc-200 text-[#111114] hover:border-zinc-300'
                }`}
              >
                {seg}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Service Categories"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
          >
            {CATEGORY_FILTER_TABS.map((tab) => {
              const active = activeGroup === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveGroup(tab)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0B0B0D] text-white'
                      : 'bg-[#F6F6F8] text-[#52525B] hover:text-[#111114]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {showSearch && (
            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search service (e.g. PDI, PPF, AC)..."
                aria-label="Search automotive services"
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#F6F6F8] border border-zinc-200 text-sm text-[#111114] focus:outline-none focus:border-[#DC2626]"
              />
            </div>
          )}
        </div>
      </div>

      {/* 10 Category Cards */}
      {filteredCategories.length === 0 ? (
        <div className="bg-white border border-zinc-200 rounded-2xl p-10 text-center space-y-3">
          <p className="text-sm text-[#52525B]">
            No categories matched &ldquo;{searchTerm}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveGroup('All Categories');
              setSearchTerm('');
            }}
            className="text-sm font-semibold text-[#DC2626] hover:underline cursor-pointer"
          >
            Show all 10 categories
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat, idx) => {
            const previewServices = cat.services.slice(0, 3);
            const selectedCount = cat.services.filter((s) =>
              selectedServiceIds.includes(s.id),
            ).length;

            return (
              <motion.article
                key={cat.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.22, delay: Math.min(idx * 0.03, 0.15) }}
                className="group bg-white border border-zinc-200 rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md"
              >
                <ServiceVisual
                  title={cat.title}
                  index={cat.index}
                  image={cat.image}
                  schematic={cat.schematic}
                />

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#52525B]">
                      <span>{cat.services.length} Services</span>
                      <span className="font-mono font-semibold text-[#DC2626] tabular-nums">
                        {cat.startingPriceLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#111114] tracking-tight">
                      {cat.index}. {cat.title}
                    </h3>

                    <p className="text-sm text-[#52525B] leading-relaxed">
                      {cat.shortDescription}
                    </p>

                    {/* Preview of exact PDF Rate Card lines */}
                    <div className="pt-2 space-y-1.5 border-t border-zinc-100">
                      {previewServices.map((srv) => {
                        const price = getServicePriceForSegment(srv, vehicleSegment);
                        const isPicked = selectedServiceIds.includes(srv.id);
                        return (
                          <div
                            key={srv.id}
                            className="flex items-center justify-between gap-2 text-xs"
                          >
                            <span className="text-[#111114] truncate flex items-center gap-1.5">
                              {isPicked && (
                                <Check className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
                              )}
                              <span className="truncate">{srv.name}</span>
                            </span>
                            <span className="font-mono text-[#52525B] tabular-nums shrink-0">
                              {price.label}
                            </span>
                          </div>
                        );
                      })}
                      {cat.services.length > 3 && (
                        <div className="text-xs text-[#52525B] pt-0.5">
                          + {cat.services.length - 3} more services in rate card
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-zinc-100 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onViewRateCard(cat)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111114] hover:text-[#DC2626] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>View Rate Card</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onBookCategory(cat.id)}
                      className="px-4 py-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {selectedCount > 0
                        ? `Book (${selectedCount} Ticked)`
                        : 'Book Service'}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Commercial & Pricing Terms from PDF Page 7 */}
      <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden">
        <button
          type="button"
          onClick={() => setShowTerms((prev) => !prev)}
          className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-zinc-50 transition-colors cursor-pointer"
        >
          <div>
            <div className="font-display text-sm font-bold text-[#111114]">
              Booking &amp; Commercial Terms (Master Rate Card Basis)
            </div>
            <p className="text-xs text-[#52525B] mt-0.5">
              Indicative INR starting prices exclusive of GST, parts, and inspection estimates.
            </p>
          </div>
          {showTerms ? (
            <ChevronUp className="w-5 h-5 text-zinc-500 shrink-0" />
          ) : (
            <ChevronDown className="w-5 h-5 text-zinc-500 shrink-0" />
          )}
        </button>

        {showTerms && (
          <div className="px-6 pb-6 pt-2 border-t border-zinc-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {BOOKING_COMMERCIAL_TERMS.map((term) => (
              <div
                key={term.title}
                className="p-4 rounded-xl bg-[#F6F6F8] border border-zinc-200 space-y-1"
              >
                <div className="text-xs font-bold text-[#111114]">{term.title}</div>
                <p className="text-xs text-[#52525B] leading-relaxed">{term.detail}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
