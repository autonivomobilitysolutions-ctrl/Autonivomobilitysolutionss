import { useState } from 'react';
import { Wrench } from 'lucide-react';
import type { VisualSchematicKind } from '../data/services';

interface ServiceVisualProps {
  title: string;
  index: string;
  image?: string;
  schematic?: VisualSchematicKind;
}

function TechnicalSchematicSvg({ kind }: { kind: VisualSchematicKind }) {
  switch (kind) {
    case 'suspension-steering':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
          <defs>
            <pattern id="grid-susp" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="320" height="180" fill="url(#grid-susp)" />
          <line x1="40" y1="142" x2="280" y2="142" stroke="#334155" strokeWidth="2" />
          <rect x="78" y="34" width="24" height="84" rx="4" fill="none" stroke="#60A5FA" strokeWidth="2" />
          <path d="M72 52 L108 60 L72 68 L108 76 L72 84 L108 92 L72 100 L108 108" fill="none" stroke="#93C5FD" strokeWidth="2" />
          <line x1="90" y1="118" x2="178" y2="134" stroke="#E2E8F0" strokeWidth="3" />
          <circle cx="90" cy="118" r="6" fill="#2563EB" />
          <circle cx="178" cy="134" r="8" fill="none" stroke="#60A5FA" strokeWidth="2.5" />
          <circle cx="222" cy="94" r="36" fill="none" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="6 4" />
          <circle cx="222" cy="94" r="14" fill="none" stroke="#2563EB" strokeWidth="2.5" />
          <line x1="178" y1="134" x2="222" y2="94" stroke="#60A5FA" strokeWidth="2" />
        </svg>
      );
    case 'battery-power':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
          <defs>
            <pattern id="grid-bat" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="320" height="180" fill="url(#grid-bat)" />
          <rect x="88" y="50" width="144" height="88" rx="8" fill="#172236" stroke="#60A5FA" strokeWidth="2" />
          <rect x="108" y="36" width="24" height="14" rx="2" fill="#2563EB" />
          <rect x="188" y="36" width="24" height="14" rx="2" fill="#64748B" />
          <path d="M164 68 L146 96 L162 96 L154 122 L178 90 L161 90 Z" fill="#60A5FA" />
          <line x1="112" y1="70" x2="128" y2="70" stroke="#93C5FD" strokeWidth="2" />
          <line x1="120" y1="62" x2="120" y2="78" stroke="#93C5FD" strokeWidth="2" />
          <line x1="192" y1="70" x2="208" y2="70" stroke="#94A3B8" strokeWidth="2" />
        </svg>
      );
    case 'tyre-tread':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
          <defs>
            <pattern id="grid-tyre" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="320" height="180" fill="url(#grid-tyre)" />
          <circle cx="160" cy="90" r="60" fill="none" stroke="#E2E8F0" strokeWidth="10" />
          <circle cx="160" cy="90" r="46" fill="none" stroke="#334155" strokeWidth="2" />
          <circle cx="160" cy="90" r="34" fill="none" stroke="#60A5FA" strokeWidth="2.5" />
          <circle cx="160" cy="90" r="10" fill="#2563EB" />
          <line x1="160" y1="56" x2="160" y2="124" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="126" y1="90" x2="194" y2="90" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="136" y1="66" x2="184" y2="114" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="184" y1="66" x2="136" y2="114" stroke="#94A3B8" strokeWidth="1.5" />
        </svg>
      );
    case 'ac-climate':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
          <defs>
            <pattern id="grid-ac" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="320" height="180" fill="url(#grid-ac)" />
          <rect x="74" y="44" width="172" height="92" rx="8" fill="#172236" stroke="#60A5FA" strokeWidth="1.8" />
          <path d="M96 72 Q128 56 160 72 T224 72" fill="none" stroke="#60A5FA" strokeWidth="2.2" />
          <path d="M96 92 Q128 76 160 92 T224 92" fill="none" stroke="#93C5FD" strokeWidth="2.2" />
          <path d="M96 112 Q128 96 160 112 T224 112" fill="none" stroke="#E2E8F0" strokeWidth="2" />
          <circle cx="246" cy="44" r="14" fill="#2563EB" />
          <path d="M246 36 V52 M238 44 H254" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      );
    case 'spare-parts':
    default:
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
          <defs>
            <pattern id="grid-parts" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="320" height="180" fill="url(#grid-parts)" />
          <circle cx="132" cy="92" r="38" fill="none" stroke="#60A5FA" strokeWidth="2.5" strokeDasharray="10 6" />
          <circle cx="132" cy="92" r="16" fill="none" stroke="#E2E8F0" strokeWidth="2" />
          <circle cx="196" cy="76" r="24" fill="none" stroke="#93C5FD" strokeWidth="2" strokeDasharray="6 4" />
          <circle cx="196" cy="76" r="9" fill="#2563EB" />
          <rect x="80" y="136" width="160" height="10" rx="5" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
        </svg>
      );
  }
}

export function ServiceVisual({ title, index, image, schematic }: ServiceVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (image && !imgError) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#101827]">
        <img
          src={image}
          alt={title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101827]/75 via-[#101827]/15 to-transparent" />
        <span className="absolute bottom-3 left-4 font-mono text-xs font-medium text-white/90 tabular-nums">
          {index}
        </span>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#101827] flex items-center justify-center">
      {schematic ? (
        <TechnicalSchematicSvg kind={schematic} />
      ) : (
        <div className="flex flex-col items-center justify-center gap-2 text-slate-300 p-6 text-center">
          <Wrench className="w-8 h-8 text-[#60A5FA]" />
          <span className="font-display text-sm font-semibold text-white">{title}</span>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#101827]/70 via-transparent to-transparent pointer-events-none" />
      <span className="absolute bottom-3 left-4 font-mono text-xs font-medium text-slate-300 tabular-nums">
        {index}
      </span>
    </div>
  );
}
