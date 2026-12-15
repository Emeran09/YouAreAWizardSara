export default function HogwartsPanelFrame({
  children,
  archLabel,
  showCornerMedallions = true,
  bgClass = 'from-[#121726]/95 via-[#0b0f1a]/95 to-[#070a12]/95',
  className = '',
}) {
  return (
    <div
      className={`relative rounded-xl bg-gradient-to-b ${bgClass} shadow-[0_20px_60px_rgba(0,0,0,0.85)] overflow-hidden ${className}`}
    >
      {/* 1. Outer metallic gold border */}
      <div className="pointer-events-none absolute inset-[3px] rounded-[9px] border-[2px] border-[#c99e32]/85" />

      {/* 2. Dotted filigree track */}
      <div className="pointer-events-none absolute inset-[8px] rounded-[6px] border border-dashed border-[#fae49c]/55" />

      {/* 3. Inner architectural frame */}
      <div className="pointer-events-none absolute inset-[12px] rounded-[4px] border border-[#c99e32]/65" />

      {/* 4. Top-left & Top-right corner star medallions (optional) */}
      {showCornerMedallions && (
        <>
          <svg
            className="pointer-events-none absolute top-2.5 left-2.5 h-8 w-8 z-20"
            viewBox="0 0 32 32"
            fill="none"
          >
            <circle cx="16" cy="16" r="13" fill="#090c15" stroke="#d4af37" strokeWidth="1.8" />
            <circle cx="16" cy="16" r="9.5" stroke="#fae49c" strokeOpacity="0.45" strokeWidth="0.8" />
            <path
              d="M16 6.5 L18.2 13.8 L25.5 16 L18.2 18.2 L16 25.5 L13.8 18.2 L6.5 16 L13.8 13.8 Z"
              fill="#e7c666"
            />
          </svg>

          <svg
            className="pointer-events-none absolute top-2.5 right-2.5 h-8 w-8 z-20"
            viewBox="0 0 32 32"
            fill="none"
          >
            <circle cx="16" cy="16" r="13" fill="#090c15" stroke="#d4af37" strokeWidth="1.8" />
            <circle cx="16" cy="16" r="9.5" stroke="#fae49c" strokeOpacity="0.45" strokeWidth="0.8" />
            <path
              d="M16 6.5 L18.2 13.8 L25.5 16 L18.2 18.2 L16 25.5 L13.8 18.2 L6.5 16 L13.8 13.8 Z"
              fill="#e7c666"
            />
          </svg>
        </>
      )}

      {/* 5. Top gothic arch with center diamond apex */}
      <svg
        className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 h-11 w-[260px] sm:w-[320px] z-10"
        viewBox="0 0 320 44"
        fill="none"
      >
        <path d="M 10 38 Q 90 30 160 8 Q 230 30 310 38" stroke="#d4af37" strokeWidth="1.6" />
        <path
          d="M 10 42 Q 90 34 160 12 Q 230 34 310 42"
          stroke="#fae49c"
          strokeOpacity="0.55"
          strokeWidth="0.9"
          strokeDasharray="1.5 3.5"
        />
        <polygon
          points="160,2 167,9 160,16 153,9"
          fill="#090c15"
          stroke="#d4af37"
          strokeWidth="1.4"
        />
        <circle cx="160" cy="9" r="1.8" fill="#fae49c" />
      </svg>

      {/* Optional arch label positioned cleanly below the gothic arch */}
      {archLabel && (
        <div className="relative z-20 pt-14 px-8 text-center">
          <span className="font-magic text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#f3d479]">
            {archLabel}
          </span>
          <div className="mx-auto mt-2.5 flex items-center justify-center gap-2">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-amber-300/45" />
            <span className="text-[10px] text-[#f3d479]/80">◆</span>
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-amber-300/45" />
          </div>
        </div>
      )}

      {/* Mid-side diamond accents */}
      <div className="pointer-events-none absolute left-[7px] top-1/2 -translate-y-1/2 h-2.5 w-2.5 rotate-45 border border-[#d4af37] bg-[#090c15]" />
      <div className="pointer-events-none absolute right-[7px] top-1/2 -translate-y-1/2 h-2.5 w-2.5 rotate-45 border border-[#d4af37] bg-[#090c15]" />

      {/* Bottom center filigree diamond */}
      <div className="pointer-events-none absolute bottom-[7px] left-1/2 -translate-x-1/2 h-2.5 w-2.5 rotate-45 border border-[#d4af37] bg-[#090c15]" />

      {/* Main Content with symmetrical horizontal & bottom padding */}
      <div className={`relative z-10 ${archLabel ? 'pt-4' : 'pt-14'} px-8 sm:px-11 pb-11`}>
        {children}
      </div>
    </div>
  );
}