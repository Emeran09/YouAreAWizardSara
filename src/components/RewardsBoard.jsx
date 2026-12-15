import { useState, useEffect } from 'react';
import { SENSES_DATA } from '../data/sensesData';
import SenseCard from './SenseCard';

export default function RewardsBoard({
  onBackToGate,
  onRetakeQuiz,
  onReplayTransition,
}) {
  const [revealedIds, setRevealedIds] = useState(() => {
    try {
      const saved = localStorage.getItem('hp30_revealed_senses');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [focusedId, setFocusedId] = useState(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    localStorage.setItem('hp30_revealed_senses', JSON.stringify(revealedIds));
  }, [revealedIds]);

  const handleSelectCard = (id) => {
    setRevealedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setFocusedId(id);
  };

  const focusedItem = SENSES_DATA.find((item) => item.id === focusedId);
  const fallDelays = ['0.2s', '0.65s', '1.1s', '1.55s', '2.0s'];
  const radius = isMobile ? 128 : 235;

  return (
    <div className="relative min-h-screen w-full px-4 py-8 bg-[#060811] text-[#f3ead8] flex items-center justify-center overflow-hidden">
      {/* Subtle central mystical aura */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,191,36,0.09),transparent_62%)]" />

      {/* HIDDEN CORNER RELICS (Invisible until hovered) */}
      {/* 1. Top-Left: Owl -> Back to Streetlamp */}
      <button
        onClick={onBackToGate}
        aria-label="Back to Streetlamp"
        className="group fixed top-3 left-3 z-30 p-4 opacity-0 hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-500 cursor-pointer"
      >
        <svg
          className="w-9 h-9 text-[#f4d77b] drop-shadow-[0_0_12px_rgba(244,215,123,0.55)] transition-transform duration-300 group-hover:scale-110"
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Perched Owl silhouette */}
          <path
            d="M22 14l4 5h12l4-5 2 8c3 4 4 10 3 17-1 8-7 13-15 13s-14-5-15-13c-1-7 0-13 3-17l2-8z"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <circle cx="27" cy="26" r="3.2" />
          <circle cx="37" cy="26" r="3.2" />
          <circle cx="27" cy="26" r="1.1" fill="currentColor" />
          <circle cx="37" cy="26" r="1.1" fill="currentColor" />
          <path d="M30.5 29.5L32 32.5l1.5-3" />
          <path d="M23 36c3 2.5 15 2.5 18 0" strokeOpacity="0.65" />
          <path d="M26 52v4M38 52v4" />
        </svg>
      </button>

      {/* 2. Top-Right: Spellbook -> Retake O.W.L. Quiz */}
      <button
        onClick={onRetakeQuiz}
        aria-label="Retake O.W.L. Quiz"
        className="group fixed top-3 right-3 z-30 p-4 opacity-0 hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-500 cursor-pointer"
      >
        <svg
          className="w-9 h-9 text-[#f4d77b] drop-shadow-[0_0_12px_rgba(244,215,123,0.55)] transition-transform duration-300 group-hover:scale-110"
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Floating sparkle above open spellbook */}
          <path
            d="M32 10l1.1 3.4L36.5 14.5l-3.4 1.1L32 19l-1.1-3.4-3.4-1.1 3.4-1.1L32 10z"
            fill="currentColor"
            strokeWidth="0.9"
          />
          {/* Open book pages */}
          <path
            d="M32 26c-5-4-13-5-20-3v24c7-2 15-1 20 3 5-4 13-5 20-3V23c-7-2-15-1-20 3z"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <line x1="32" y1="26" x2="32" y2="50" />
          <path d="M17 30c4-.8 8-.5 11 1M17 36c4-.8 8-.5 11 1M36 31c3-1.5 7-1.8 11-1M36 37c3-1.5 7-1.8 11-1" strokeOpacity="0.7" />
        </svg>
      </button>

      {/* 3. Bottom-Right: Magic Wand -> Replay Owl & Cards Transition */}
      <button
        onClick={onReplayTransition}
        aria-label="Replay Transition"
        className="group fixed bottom-3 right-3 z-30 p-4 opacity-0 hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-500 cursor-pointer"
      >
        <svg
          className="w-9 h-9 text-[#f4d77b] drop-shadow-[0_0_12px_rgba(244,215,123,0.55)] transition-transform duration-300 group-hover:scale-110"
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Wand shaft & carved handle */}
          <path d="M14 50L44 20" strokeWidth="2.2" />
          <path d="M14 50l7-7" strokeWidth="3.6" />
          {/* Lumos star burst at tip */}
          <path
            d="M47 10l1.3 4.2L52.5 15.5l-4.2 1.3L47 21l-1.3-4.2-4.2-1.3 4.2-1.3L47 10z"
            fill="currentColor"
            strokeWidth="0.9"
          />
          <circle cx="37" cy="13" r="1.2" fill="currentColor" />
          <circle cx="52" cy="25" r="1.2" fill="currentColor" />
        </svg>
      </button>

      {focusedItem ? (
        /* FOCUSED SINGLE CARD VIEW */
        <div className="relative z-20 w-full max-w-2xl flex flex-col items-center">
          <SenseCard
            item={focusedItem}
            isRevealed={true}
            isFocused={true}
            onSelect={() => {}}
          />

          <button
            onClick={() => setFocusedId(null)}
            className="mt-7 rounded-xl border border-amber-400/40 bg-slate-900/90 px-8 py-3.5 font-magic text-sm font-bold tracking-wider text-amber-200 shadow-lg shadow-black/50 transition hover:scale-[1.03] hover:border-amber-300 hover:bg-amber-950/50 cursor-pointer"
          >
            ← Return to Chamber
          </button>
        </div>
      ) : (
        /* ROTATING CIRCLE OF 5 CARDS */
        <div className="orbit-container relative z-10 flex items-center justify-center w-[340px] h-[340px] sm:w-[640px] sm:h-[640px]">
          {/* Rotating wheel */}
          <div className="relative w-full h-full flex items-center justify-center animate-orbit">
            {SENSES_DATA.map((item, idx) => {
              const angleDeg = idx * (360 / SENSES_DATA.length) - 90;
              const angleRad = (angleDeg * Math.PI) / 180;
              const x = Math.round(Math.cos(angleRad) * radius);
              const y = Math.round(Math.sin(angleRad) * radius);

              return (
                <div
                  key={item.id}
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                  className="absolute flex items-center justify-center"
                >
                  {/* Counter-rotation keeps each card upright */}
                  <div className="animate-orbit-counter">
                    <SenseCard
                      item={item}
                      isRevealed={revealedIds.includes(item.id)}
                      isFocused={false}
                      fallDelay={fallDelays[idx] || '0.2s'}
                      onSelect={handleSelectCard}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}