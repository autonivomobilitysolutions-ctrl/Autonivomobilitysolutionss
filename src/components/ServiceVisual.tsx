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
    case 'ac-climate':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
          <defs>
            <pattern id="grid-ac-red" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="320" height="180" fill="url(#grid-ac-red)" />
          <rect x="74" y="44" width="172" height="92" rx="8" fill="#16161A" stroke="#DC2626" strokeWidth="1.8" />
          <path d="M96 72 Q128 56 160 72 T224 72" fill="none" stroke="#EF4444" strokeWidth="2.2" />
          <path d="M96 92 Q128 76 160 92 T224 92" fill="none" stroke="#FCA5A5" strokeWidth="2" />
          <path d="M96 112 Q128 96 160 112 T224 112" fill="none" stroke="#E4E4E7" strokeWidth="2" />
          <circle cx="246" cy="44" r="14" fill="#DC2626" />
          <path d="M246 36 V52 M238 44 H254" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      );
    case 'roadside-assist':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
          <defs>
            <pattern id="grid-rsa" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="320" height="180" fill="url(#grid-rsa)" />
          <line x1="32" y1="138" x2="288" y2="138" stroke="#3F3F46" strokeWidth="2" />
          <path d="M68 120 L92 84 H188 L224 106 V120 Z" fill="#16161A" stroke="#E4E4E7" strokeWidth="2" />
          <circle cx="104" cy="124" r="16" fill="#0B0B0D" stroke="#DC2626" strokeWidth="3" />
          <circle cx="204" cy="124" r="16" fill="#0B0B0D" stroke="#DC2626" strokeWidth="3" />
          <path d="M248 44 L232 72 H246 L238 96 L262 66 H247 Z" fill="#DC2626" />
        </svg>
      );
    case 'body-paint':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
          <defs>
            <pattern id="grid-body" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="320" height="180" fill="url(#grid-body)" />
          <path d="M44 114 C84 70, 184 62, 276 96" fill="none" stroke="#DC2626" strokeWidth="3.5" />
          <path d="M56 126 C100 94, 188 86, 266 112" fill="none" stroke="#E4E4E7" strokeWidth="2" />
          <rect x="78" y="42" width="164" height="24" rx="4" fill="#16161A" stroke="#3F3F46" strokeWidth="1.5" />
          <circle cx="102" cy="54" r="5" fill="#DC2626" />
          <circle cx="122" cy="54" r="5" fill="#71717A" />
          <circle cx="142" cy="54" r="5" fill="#E4E4E7" />
        </svg>
      );
    case 'commercial-reefer':
    default:
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
          <defs>
            <pattern id="grid-comm" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="320" height="180" fill="url(#grid-comm)" />
          <rect x="58" y="48" width="136" height="74" rx="4" fill="#16161A" stroke="#E4E4E7" strokeWidth="2" />
          <path d="M194 72 H242 L258 94 V122 H194 Z" fill="#16161A" stroke="#DC2626" strokeWidth="2" />
          <rect x="70" y="60" width="24" height="24" rx="3" fill="#DC2626" />
          <line x1="108" y1="68" x2="176" y2="68" stroke="#71717A" strokeWidth="2" />
          <line x1="108" y1="84" x2="162" y2="84" stroke="#71717A" strokeWidth="2" />
          <circle cx="96" cy="126" r="14" fill="#0B0B0D" stroke="#E4E4E7" strokeWidth="3" />
          <circle cx="226" cy="126" r="14" fill="#0B0B0D" stroke="#DC2626" strokeWidth="3" />
        </svg>
      );
  }
}

export function ServiceVisual({ title, index, image, schematic }: ServiceVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (image && !imgError) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0B0D]">
        <img
          src={image}
          alt={title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/85 via-[#0B0B0D]/20 to-transparent" />
        <span className="absolute bottom-3 left-4 font-mono text-xs font-semibold text-white tabular-nums">
          {index}
        </span>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0B0D] flex items-center justify-center">
      {schematic ? (
        <TechnicalSchematicSvg kind={schematic} />
      ) : (
        <div className="flex flex-col items-center justify-center gap-2 text-zinc-300 p-6 text-center">
          <Wrench className="w-8 h-8 text-[#DC2626]" />
          <span className="font-display text-sm font-semibold text-white">{title}</span>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/75 via-transparent to-transparent pointer-events-none" />
      <span className="absolute bottom-3 left-4 font-mono text-xs font-semibold text-[#EF4444] tabular-nums">
        {index}
      </span>
    </div>
  );
}
