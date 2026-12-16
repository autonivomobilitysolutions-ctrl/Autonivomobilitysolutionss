import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Search } from 'lucide-react';
import {
  AUTOMOTIVE_SERVICES,
  SERVICE_CATEGORY_TABS,
  type AutomotiveServiceItem,
  type ServiceCategoryGroup,
} from '../data/services';
import { ServiceVisual } from './ServiceVisual';

interface ServicesSectionProps {
  onLearnMore: (service: AutomotiveServiceItem) => void;
  onBookService: (serviceTitle: string) => void;
  showSearch?: boolean;
}

export function ServicesSection({
  onLearnMore,
  onBookService,
  showSearch = true,
}: ServicesSectionProps) {
  const [activeGroup, setActiveGroup] = useState<ServiceCategoryGroup>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredServices = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return AUTOMOTIVE_SERVICES.filter((srv) => {
      const matchesGroup = activeGroup === 'All' || srv.group === activeGroup;
      const matchesSearch =
        !query ||
        srv.title.toLowerCase().includes(query) ||
        srv.shortDescription.toLowerCase().includes(query) ||
        srv.checklist.some((c) => c.toLowerCase().includes(query));
      return matchesGroup && matchesSearch;
    });
  }, [activeGroup, searchTerm]);

  return (
    <div className="space-y-8">
      {/* Filter & Search Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Service Categories"
          className="flex items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-xl overflow-x-auto"
        >
          {SERVICE_CATEGORY_TABS.map((tab) => {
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
                    ? 'bg-[#101827] text-white'
                    : 'text-[#4B5565] hover:text-[#101827] hover:bg-slate-50'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {showSearch && (
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search service or symptom..."
              aria-label="Search automotive services"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-[#101827] focus:outline-none focus:border-[#2563EB]"
            />
          </div>
        )}
      </div>

      {/* 12 Service Cards Grid */}
      {filteredServices.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
          <p className="text-sm text-[#4B5565]">
            No automotive services matched &ldquo;{searchTerm}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveGroup('All');
              setSearchTerm('');
            }}
            className="text-sm font-semibold text-[#2563EB] hover:underline cursor-pointer"
          >
            Reset service filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((srv, idx) => (
            <motion.article
              key={srv.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.18) }}
              className="group bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
            >
              <ServiceVisual
                title={srv.title}
                index={srv.index}
                image={srv.image}
                schematic={srv.schematic}
              />

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-[#4B5565]">
                    <span>{srv.group}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{srv.estimatedDuration}</span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#101827] tracking-tight">
                    {srv.title}
                  </h3>

                  <p className="text-sm text-[#4B5565] leading-relaxed">
                    {srv.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onLearnMore(srv)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#172033] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onBookService(srv.title)}
                    className="px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Book Service
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}
