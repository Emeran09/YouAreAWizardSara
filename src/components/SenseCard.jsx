import { useState, useEffect } from 'react';

const CARD_THEMES = {
  touch: {
    bgGradient: 'from-[#3b1518] via-[#270d10] to-[#160709]',
    glow: 'rgba(212, 175, 55, 0.28)',
  },
  hearing: {
    bgGradient: 'from-[#13333d] via-[#0c2229] to-[#061318]',
    glow: 'rgba(212, 175, 55, 0.28)',
  },
  smell: {
    bgGradient: 'from-[#143326] via-[#0d2219] to-[#07140f]',
    glow: 'rgba(212, 175, 55, 0.28)',
  },
  taste: {
    bgGradient: 'from-[#152847] via-[#0e1b33] to-[#081020]',
    glow: 'rgba(212, 175, 55, 0.28)',
  },
  sight: {
    bgGradient: 'from-[#2d1b46] via-[#1e1230] to-[#110a1d]',
    glow: 'rgba(212, 175, 55, 0.28)',
  },
};

function HogwartsFrameOverlay({ showAstrolabe = true }) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 200 300"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <linearGradient id="hogwartsGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9c7a2c" />
          <stop offset="25%" stopColor="#f7e094" />
          <stop offset="50%" stopColor="#c99e32" />
          <stop offset="75%" stopColor="#fbe7a3" />
          <stop offset="100%" stopColor="#8c691e" />
        </linearGradient>

        <linearGradient id="hogwartsGoldSoft" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f7e094" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#c99e32" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#f7e094" stopOpacity="0.85" />
        </linearGradient>
      </defs>

      {/* Subtle celestial / astrolabe watermark in background */}
      {showAstrolabe && (
        <g stroke="#f3d479" strokeOpacity="0.13" strokeWidth="0.85">
          <circle cx="100" cy="158" r="58" />
          <circle cx="100" cy="158" r="45" strokeDasharray="2.5 3" />
          <circle cx="100" cy="158" r="28" />
          <line x1="100" y1="88" x2="100" y2="228" />
          <line x1="32" y1="158" x2="168" y2="158" />
          <polygon points="100,104 146,184 54,184" />
          <polygon points="100,212 146,132 54,132" strokeOpacity="0.08" />
        </g>
      )}

      {/* Darkened upper corner spandrels */}
      <path d="M 9 46 Q 55 37 100 12 L 9 12 Z" fill="#070912" fillOpacity="0.72" />
      <path d="M 191 46 Q 145 37 100 12 L 191 12 Z" fill="#070912" fillOpacity="0.72" />

      {/* 1. Outer metallic border */}
      <rect
        x="3"
        y="3"
        width="194"
        height="294"
        rx="8"
        stroke="url(#hogwartsGold)"
        strokeWidth="2.2"
      />

      {/* 2. Beaded filigree track around perimeter */}
      <rect
        x="6.5"
        y="6.5"
        width="187"
        height="287"
        rx="6"
        stroke="#fae49c"
        strokeOpacity="0.75"
        strokeWidth="1.2"
        strokeDasharray="1.1 3.1"
        strokeLinecap="round"
      />

      {/* 3. Inner architectural frame */}
      <rect
        x="10"
        y="10"
        width="180"
        height="280"
        rx="4"
        stroke="url(#hogwartsGold)"
        strokeWidth="1.1"
      />

      {/* 4. Delicate inner side pillars */}
      <line x1="14" y1="62" x2="14" y2="262" stroke="url(#hogwartsGoldSoft)" strokeWidth="0.6" />
      <line x1="186" y1="62" x2="186" y2="262" stroke="url(#hogwartsGoldSoft)" strokeWidth="0.6" />

      {/* Mid-side diamond ornaments */}
      <polygon points="10,145 14.5,150 10,155 5.5,150" fill="#0b0e17" stroke="url(#hogwartsGold)" strokeWidth="1" />
      <polygon points="190,145 194.5,150 190,155 185.5,150" fill="#0b0e17" stroke="url(#hogwartsGold)" strokeWidth="1" />

      {/* 5. Hogwarts Legacy gothic triple top arch (slightly shallower so text sits cleanly below) */}
      <path
        d="M 10 46 Q 55 37 100 12 Q 145 37 190 46"
        stroke="url(#hogwartsGold)"
        strokeWidth="1.8"
      />
      <path
        d="M 10 49 Q 55.5 40 100 15.5 Q 144.5 40 190 49"
        stroke="#fae49c"
        strokeOpacity="0.75"
        strokeWidth="0.9"
        strokeDasharray="0.9 2.8"
        strokeLinecap="round"
      />
      <path
        d="M 10 52 Q 56 43 100 19 Q 144 43 190 52"
        stroke="url(#hogwartsGold)"
        strokeWidth="0.85"
        strokeOpacity="0.7"
      />

      {/* Spandrel decorative curves */}
      <path d="M 33 15 Q 41 28 25 38" stroke="url(#hogwartsGold)" strokeWidth="0.8" strokeOpacity="0.75" />
      <path d="M 167 15 Q 159 28 175 38" stroke="url(#hogwartsGold)" strokeWidth="0.8" strokeOpacity="0.75" />

      {/* Top center apex crest */}
      <polygon
        points="100,6 105.5,13.5 100,21 94.5,13.5"
        fill="#0b0e17"
        stroke="url(#hogwartsGold)"
        strokeWidth="1.2"
      />
      <circle cx="100" cy="13.5" r="1.6" fill="#fae49c" />

      {/* Top-left corner medallion */}
      <circle cx="21" cy="21" r="10.5" fill="#090c15" stroke="url(#hogwartsGold)" strokeWidth="1.5" />
      <circle cx="21" cy="21" r="7.8" stroke="#fae49c" strokeOpacity="0.45" strokeWidth="0.6" />
      <path
        d="M21 13.5 L22.7 19.3 L28.5 21 L22.7 22.7 L21 28.5 L19.3 22.7 L13.5 21 L19.3 19.3 Z"
        fill="url(#hogwartsGold)"
      />

      {/* Top-right corner medallion */}
      <circle cx="179" cy="21" r="10.5" fill="#090c15" stroke="url(#hogwartsGold)" strokeWidth="1.5" />
      <circle cx="179" cy="21" r="7.8" stroke="#fae49c" strokeOpacity="0.45" strokeWidth="0.6" />
      <path
        d="M179 13.5 L180.7 19.3 L186.5 21 L180.7 22.7 L179 28.5 L177.3 22.7 L171.5 21 L177.3 19.3 Z"
        fill="url(#hogwartsGold)"
      />

      {/* Bottom ornate corner brackets & base filigree */}
      <path d="M 10 266 Q 28 270 33 290" stroke="url(#hogwartsGold)" strokeWidth="1.2" />
      <path d="M 10 272 Q 23 275 27 290" stroke="url(#hogwartsGold)" strokeWidth="0.7" strokeOpacity="0.65" />
      <circle cx="17" cy="283" r="1.5" fill="#fae49c" />

      <path d="M 190 266 Q 172 270 167 290" stroke="url(#hogwartsGold)" strokeWidth="1.2" />
      <path d="M 190 272 Q 177 275 173 290" stroke="url(#hogwartsGold)" strokeWidth="0.7" strokeOpacity="0.65" />
      <circle cx="183" cy="283" r="1.5" fill="#fae49c" />

      {/* Bottom center filigree flourish */}
      <path
        d="M 62 290 Q 82 281 100 285 Q 118 281 138 290"
        stroke="url(#hogwartsGold)"
        strokeWidth="1"
        strokeOpacity="0.8"
      />
      <polygon
        points="100,281 103.5,285 100,289 96.5,285"
        fill="#0b0e17"
        stroke="url(#hogwartsGold)"
        strokeWidth="0.9"
      />
    </svg>
  );
}

function SenseIcon({ id, sizeClass = 'w-16 h-16' }) {
  const strokeClass = 'text-[#f4d77b]';

  switch (id) {
    case 'touch':
      return (
        <svg className={`${sizeClass} ${strokeClass}`} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="34" cy="11" rx="13" ry="3.5" strokeWidth="0.8" strokeOpacity="0.45" strokeDasharray="2 2" />
          <path d="M34 5.5 L35.2 9.8 L39.5 11 L35.2 12.2 L34 16.5 L32.8 12.2 L28.5 11 L32.8 9.8 Z" fill="currentColor" fillOpacity="0.9" strokeWidth="0.8" />
          <circle cx="21" cy="13" r="1" fill="currentColor" />
          <circle cx="46" cy="13" r="1" fill="currentColor" />
          <path
            d="M26 35V22.5a2.1 2.1 0 0 1 4.2 0v11.5M30.2 34V19.5a2.1 2.1 0 0 1 4.2 0V34M34.4 34V21a2.1 2.1 0 0 1 4.2 0v13.5M38.6 35V24.5a2.1 2.1 0 0 1 4.2 0v14.5c0 7.5-4.3 13-10.8 13h-2.5c-4.5 0-8-2.8-9.7-7.4l-2-5.4a2 2 0 0 1 3.6-1.8l2.6 3.8c.7 1 1.6.7 1.6-.5V35"
            fill="currentColor"
            fillOpacity="0.1"
            strokeWidth="1.45"
          />
          <path d="M26.5 39.5c3-1.2 6.5-1 9.5.5" strokeWidth="0.9" strokeOpacity="0.7" />
          <path d="M27.5 43.5c2.5-.8 5.2-.5 7.5.8" strokeWidth="0.9" strokeOpacity="0.55" />
          <circle cx="31.5" cy="36.5" r="1.1" fill="currentColor" fillOpacity="0.7" />
          <path d="M24 53.5h15l1.5 4.5h-18l1.5-4.5z" fill="currentColor" fillOpacity="0.18" strokeWidth="1.2" />
          <circle cx="31.5" cy="55.8" r="1" fill="currentColor" />
        </svg>
      );

    case 'hearing':
      return (
        <svg className={`${sizeClass} ${strokeClass}`} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M15 26c0-8.5 6-14.5 14-14.5S43 17.5 43 26c0 9-5.8 13-7.8 18.8-1.4 3.8-3.8 6.7-7.7 6.7-3.8 0-5.8-2.7-5.8-5.7"
            fill="currentColor"
            fillOpacity="0.1"
            strokeWidth="1.5"
          />
          <path d="M20.5 26c0-4.8 3.6-8.5 8.5-8.5s8.5 3.7 8.5 8.5c0 4.2-3 6.3-4.5 9.2" strokeWidth="1.25" />
          <path d="M25.5 30.5c1.6 0 2.8 1.2 2.8 2.8s-1.2 2.8-2.8 2.8" strokeWidth="1.2" />
          <path d="M23.5 23.5c1.5-2 4-3 6.5-2.5" strokeWidth="0.9" strokeOpacity="0.65" />
          <circle cx="24" cy="51.5" r="1.4" strokeWidth="1.1" />
          <path d="M24 53v2.5M24 55.5 L24.8 57.2 L26.5 58 L24.8 58.8 L24 60.5 L23.2 58.8 L21.5 58 L23.2 57.2 Z" fill="currentColor" strokeWidth="0.7" />
          <path d="M46.5 21c2.2 2.8 2.2 7.2 0 10" strokeWidth="1.3" />
          <path d="M50.5 17.5c3.6 4.8 3.6 12.2 0 17" strokeWidth="1.2" strokeOpacity="0.85" />
          <path d="M54.5 14c5 6.8 5 17.2 0 24" strokeWidth="1" strokeOpacity="0.55" strokeDasharray="2.5 2" />
          <path d="M47 41 L47.9 43.1 L50 44 L47.9 44.9 L47 47 L46.1 44.9 L44 44 L46.1 43.1 Z" fill="currentColor" strokeWidth="0.7" />
          <circle cx="53" cy="48" r="1.1" fill="currentColor" />
        </svg>
      );

    case 'smell':
      return (
        <svg className={`${sizeClass} ${strokeClass}`} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v20c0 2.8-1.8 4.6-4.4 4.6-2.2 0-3.9-1.5-3.9-3.6 0-1.8 1.1-3.1 2.8-3.5" strokeWidth="1.45" />
          <path d="M21 35c0 2.6 1.6 4.3 4 4.3" strokeWidth="1.3" />
          <rect x="40.5" y="34" width="5" height="3.5" rx="1" fill="currentColor" fillOpacity="0.35" strokeWidth="1.2" />
          <path d="M41.2 37.5h3.6v3l4.2 4.5c1.5 1.6 1.5 4.2 0 5.8-1.2 1.3-3 2-6 2s-4.8-.7-6-2c-1.5-1.6-1.5-4.2 0-5.8l4.2-4.5v-3z" fill="currentColor" fillOpacity="0.14" strokeWidth="1.35" />
          <path d="M37.5 47.5c3.5 1.2 7.5 1.2 11 0" strokeWidth="0.9" strokeOpacity="0.7" />
          <path d="M43 32c0-3.5-4.5-4.5-4.5-8 0-3.5 5-4.5 5-8.5 0-2.5-1.8-4.5-4-5.5" strokeWidth="1.3" />
          <path d="M34 31c-2.5-2.5-2-6 1-8.5 2.8-2.3 2.5-5.5 0-8" strokeWidth="1" strokeOpacity="0.65" strokeDasharray="2 2" />
          <path d="M32 9 L32.9 11.6 L35.5 12.5 L32.9 13.4 L32 16 L31.1 13.4 L28.5 12.5 L31.1 11.6 Z" fill="currentColor" strokeWidth="0.7" />
          <circle cx="48" cy="19" r="1.1" fill="currentColor" />
          <circle cx="29" cy="24" r="1" fill="currentColor" />
        </svg>
      );

    case 'taste':
      return (
        <svg className={`${sizeClass} ${strokeClass}`} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M12 25c6-6 12-8 16-5 2 1.5 3 1.5 4 1.5s2 0 4-1.5c4-3 10-1 16 5-6 8-13 11.5-20 11.5S18 33 12 25z"
            fill="currentColor"
            fillOpacity="0.14"
            strokeWidth="1.45"
          />
          <path d="M14.5 25c5.5 1.5 11.5 2 17.5 2s12-.5 17.5-2" strokeWidth="1.2" />
          <path d="M23 30.5c3 1.5 6 2 9 2s6-.5 9-2" strokeWidth="0.85" strokeOpacity="0.6" />
          <path d="M25 41h14l-1.5 6.5c-.6 2.5-2.8 4-5.5 4s-4.9-1.5-5.5-4L25 41z" fill="currentColor" fillOpacity="0.16" strokeWidth="1.3" />
          <path d="M32 51.5v5.5M27 57h10" strokeWidth="1.3" />
          <path d="M26 44c4 1 8 1 12 0" strokeWidth="0.9" strokeOpacity="0.7" />
          <circle cx="32" cy="38.5" r="1" fill="currentColor" />
          <path d="M49 13 L49.9 15.6 L52.5 16.5 L49.9 17.4 L49 20 L48.1 17.4 L45.5 16.5 L48.1 15.6 Z" fill="currentColor" strokeWidth="0.7" />
          <path d="M15 37 L15.7 39 L17.7 39.7 L15.7 40.4 L15 42.4 L14.3 40.4 L12.3 39.7 L14.3 39 Z" fill="currentColor" strokeWidth="0.7" />
        </svg>
      );

    case 'sight':
    default:
      return (
        <svg className={`${sizeClass} ${strokeClass}`} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="32" r="24" strokeWidth="0.75" strokeOpacity="0.3" strokeDasharray="2 3" />
          <line x1="32" y1="6.5" x2="32" y2="12" strokeWidth="1.3" />
          <line x1="20" y1="9.5" x2="22.5" y2="14.2" strokeWidth="1.15" />
          <line x1="44" y1="9.5" x2="41.5" y2="14.2" strokeWidth="1.15" />
          <line x1="32" y1="52" x2="32" y2="57.5" strokeWidth="1.3" />
          <line x1="20" y1="54.5" x2="22.5" y2="49.8" strokeWidth="1.15" />
          <line x1="44" y1="54.5" x2="41.5" y2="49.8" strokeWidth="1.15" />
          <path
            d="M9 32c5.8-9.2 14-14 23-14s17.2 4.8 23 14c-5.8 9.2-14 14-23 14S14.8 41.2 9 32z"
            fill="currentColor"
            fillOpacity="0.1"
            strokeWidth="1.5"
          />
          <path d="M13 32c5-6.8 11.5-10.3 19-10.3S46 25.2 51 32" strokeWidth="0.85" strokeOpacity="0.6" />
          <circle cx="32" cy="32" r="9.2" fill="currentColor" fillOpacity="0.12" strokeWidth="1.35" />
          <circle cx="32" cy="32" r="6.2" strokeWidth="0.8" strokeOpacity="0.65" strokeDasharray="1.8 2" />
          <path d="M32 25.8 L33.7 30.3 L38.2 32 L33.7 33.7 L32 38.2 L30.3 33.7 L25.8 32 L30.3 30.3 Z" fill="currentColor" fillOpacity="0.95" strokeWidth="0.7" />
        </svg>
      );
  }
}

export default function SenseCard({
  item,
  isRevealed,
  isFocused,
  fallDelay = '0s',
  onSelect,
}) {
  const [flippedInFocus, setFlippedInFocus] = useState(false);
  const [justFlashed, setJustFlashed] = useState(false);
  const theme = CARD_THEMES[item.id] || CARD_THEMES.sight;

  useEffect(() => {
    if (isFocused) {
      const flipTimer = setTimeout(() => {
        setFlippedInFocus(true);
        setJustFlashed(true);
      }, 60);
      const flashTimer = setTimeout(() => {
        setJustFlashed(false);
      }, 1000);

      return () => {
        clearTimeout(flipTimer);
        clearTimeout(flashTimer);
      };
    } else {
      setFlippedInFocus(false);
      setJustFlashed(false);
    }
  }, [isFocused]);

  // FOCUSED / ZOOMED-IN CARD VIEW
  if (isFocused) {
    return (
      <div className="perspective-1000 w-full max-w-[410px] mx-auto">
        <div
          className={`relative min-h-[550px] w-full transition-transform duration-700 transform-style-3d ${
            flippedInFocus ? 'rotate-y-180' : ''
          }`}
        >
          {/* Front briefly visible at start of flip */}
          <div
            className={`absolute inset-0 backface-hidden rounded-xl bg-gradient-to-b ${theme.bgGradient} p-8 flex flex-col items-center justify-center overflow-hidden`}
          >
            <HogwartsFrameOverlay />
            <SenseIcon id={item.id} sizeClass="relative z-10 w-24 h-24" />
          </div>

          {/* Back: Enlarged Hogwarts Legacy Scroll Card */}
          <div
            style={{ boxShadow: `0 0 50px ${theme.glow}` }}
            className={`relative min-h-[550px] w-full backface-hidden rotate-y-180 rounded-xl bg-gradient-to-b ${theme.bgGradient} px-9 pt-24 pb-14 flex flex-col justify-between overflow-hidden text-amber-50 ${
              justFlashed ? 'animate-card-flash' : ''
            }`}
          >
            <HogwartsFrameOverlay showAstrolabe={false} />

            {/* Zone 1: Header cleanly positioned below the gothic arch */}
            <div className="relative z-10 text-center">
              <p className="font-magic text-sm sm:text-base font-bold uppercase tracking-[0.16em] text-[#f3d479]">
                {item.latinSpell}
              </p>

              <div className="mx-auto my-2.5 flex items-center justify-center gap-2">
                <span className="h-px w-12 bg-gradient-to-r from-transparent to-amber-300/45" />
                <span className="text-[10px] text-[#f3d479]/80">◆</span>
                <span className="h-px w-12 bg-gradient-to-l from-transparent to-amber-300/45" />
              </div>

              {item.teaser && (
                <p className="mx-auto max-w-[260px] text-center text-xs italic leading-snug text-amber-200/80">
                  &ldquo;{item.teaser}&rdquo;
                </p>
              )}
            </div>

            {/* Zone 2: Main Content vertically centered so spacing stays balanced */}
            <div className="relative z-10 my-auto py-5">
              <h3 className="text-center font-magic text-xl sm:text-2xl font-bold leading-snug text-amber-50">
                {item.title}
              </h3>

              <ul className="mt-5 space-y-3.5 text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                {item.highlights.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1 text-xs text-[#f3d479]">✦</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Zone 3: Centered Footer Note */}
            <div className="relative z-10 pt-3.5 px-6 text-center">
              <div className="mx-auto mb-3 h-px w-3/4 bg-gradient-to-r from-transparent via-amber-300/30 to-transparent" />
              {item.spotifyUrl ? (
                <div className="flex flex-col items-center space-y-2.5">
                  <p className="text-xs italic text-[#f3d479]/85 leading-snug">
                    {item.footerNote}
                  </p>
                  <a
                    href={item.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2 text-xs font-bold text-white shadow-lg shadow-emerald-950/50 transition hover:bg-emerald-500"
                  >
                    <span>♫ {item.spotifyLabel}</span>
                  </a>
                </div>
              ) : (
                <p className="text-xs italic text-[#f3d479]/85 leading-snug">
                  {item.footerNote}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ORBITING CIRCLE CARD VIEW
  return (
    <div style={{ animationDelay: fallDelay }} className="animate-card-fall">
      <div
        onClick={() => onSelect(item.id)}
        style={{
          boxShadow: isRevealed
            ? `0 0 32px ${theme.glow}, 0 12px 28px rgba(0,0,0,0.85)`
            : '0 12px 28px rgba(0,0,0,0.85)',
        }}
        className={`relative w-28 h-44 sm:w-40 sm:h-60 rounded-xl bg-gradient-to-b ${theme.bgGradient} p-4 flex items-center justify-center overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-110`}
      >
        <HogwartsFrameOverlay />

        <div className="relative z-10 mt-3 flex items-center justify-center">
          <SenseIcon
            id={item.id}
            sizeClass="w-16 h-16 sm:w-24 sm:h-24 drop-shadow-[0_0_14px_rgba(244,215,123,0.32)]"
          />
        </div>
      </div>
    </div>
  );
}