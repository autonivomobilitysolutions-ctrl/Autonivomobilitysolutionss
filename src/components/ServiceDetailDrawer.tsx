import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  MessageCircle,
  RotateCw,
  X,
} from 'lucide-react';
import type { AutomotiveServiceItem } from '../data/services';
import { buildDirectWhatsAppUrl } from '../lib/whatsapp';
import { ServiceVisual } from './ServiceVisual';

interface ServiceDetailDrawerProps {
  service: AutomotiveServiceItem | null;
  onClose: () => void;
  onBookService: (serviceTitle: string) => void;
}

export function ServiceDetailDrawer({
  service,
  onClose,
  onBookService,
}: ServiceDetailDrawerProps) {
  return (
    <AnimatePresence>
      {service && (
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
            className="fixed inset-0 bg-[#101827]/70 backdrop-blur-xs"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl bg-white h-full overflow-y-auto shadow-2xl border-l border-slate-200 flex flex-col"
          >
            <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-[#4B5565] font-medium">
                <span className="font-mono tabular-nums">{service.index}</span>
                <span aria-hidden="true">·</span>
                <span>{service.group}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close service details"
                className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 hover:text-[#101827] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 p-6 space-y-6">
              <div className="rounded-xl overflow-hidden border border-slate-200">
                <ServiceVisual
                  title={service.title}
                  index={service.index}
                  image={service.image}
                  schematic={service.schematic}
                />
              </div>

              <div className="space-y-3">
                <h2
                  id="service-drawer-title"
                  className="font-display text-2xl font-bold text-[#101827] tracking-tight"
                >
                  {service.title}
                </h2>
                <p className="text-sm sm:text-base text-[#4B5565] leading-relaxed">
                  {service.fullDescription}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-[#F5F7FA] border border-slate-200">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#4B5565] mb-1">
                    <RotateCw className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>Recommended Interval</span>
                  </div>
                  <div className="text-sm font-semibold text-[#101827]">
                    {service.recommendedInterval}
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-[#F5F7FA] border border-slate-200">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#4B5565] mb-1">
                    <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>Typical Duration</span>
                  </div>
                  <div className="text-sm font-semibold text-[#101827] tabular-nums">
                    {service.estimatedDuration}
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-200">
                <h3 className="font-display text-sm font-semibold text-[#101827]">
                  Scope of Inspection &amp; Service
                </h3>
                <ul className="space-y-2.5">
                  {service.checklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#172033]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-200">
                <h3 className="font-display text-sm font-semibold text-[#101827]">
                  When to Book This Service
                </h3>
                <ul className="space-y-2">
                  {service.symptoms.map((symptom) => (
                    <li
                      key={symptom}
                      className="flex items-start gap-2.5 text-sm text-[#4B5565]"
                    >
                      <AlertCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white border-t border-slate-200 p-5 flex flex-col sm:flex-row gap-3">
              <a
                href={buildDirectWhatsAppUrl(
                  `Hello Autonivo Mobility, I have a question regarding ${service.title}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-slate-300 text-sm font-semibold text-[#101827] hover:bg-slate-50 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Ask on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  const title = service.title;
                  onClose();
                  onBookService(title);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Book {service.title}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
