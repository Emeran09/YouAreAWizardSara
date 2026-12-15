import { useState, useEffect } from 'react';
import HogwartsPanelFrame from './HogwartsPanelFrame';

// Stars distributed radially from the center to create a sense of forward motion
const STAR_STREAMS = [
  { tx: '-38vw', ty: '-32vh', size: 2.5, dur: '2.2s', delay: '0s' },
  { tx: '36vw', ty: '-28vh', size: 3, dur: '2.5s', delay: '0.3s' },
  { tx: '-42vw', ty: '26vh', size: 2, dur: '2.1s', delay: '0.6s' },
  { tx: '40vw', ty: '30vh', size: 2.8, dur: '2.4s', delay: '0.15s' },
  { tx: '-18vw', ty: '-40vh', size: 2.2, dur: '2.3s', delay: '0.8s' },
  { tx: '22vw', ty: '-38vh', size: 3.2, dur: '2.6s', delay: '0.45s' },
  { tx: '-24vw', ty: '38vh', size: 2.6, dur: '2.2s', delay: '1.1s' },
  { tx: '20vw', ty: '40vh', size: 2, dur: '2.5s', delay: '0.7s' },
  { tx: '-45vw', ty: '-4vh', size: 3, dur: '2.3s', delay: '0.25s' },
  { tx: '45vw', ty: '6vh', size: 2.4, dur: '2.1s', delay: '0.95s' },
  { tx: '-12vw', ty: '-22vh', size: 2, dur: '1.9s', delay: '1.3s' },
  { tx: '14vw', ty: '24vh', size: 2.5, dur: '2.0s', delay: '0.55s' },
  { tx: '-30vw', ty: '-16vh', size: 2.8, dur: '2.4s', delay: '1.45s' },
  { tx: '32vw', ty: '16vh', size: 2.2, dur: '2.2s', delay: '1.05s' },
  { tx: '-8vw', ty: '34vh', size: 3, dur: '2.5s', delay: '0.35s' },
  { tx: '10vw', ty: '-34vh', size: 2.4, dur: '2.3s', delay: '1.2s' },
];

export default function TransitionScreen({ onTransitionEnd }) {
  // 'prompt' (text + button) -> 'flight' (chasing the owl through the stars) -> 'darkness' (blackout before cards drop)
  const [phase, setPhase] = useState('prompt');

  useEffect(() => {
    if (phase === 'flight') {
      const darknessTimer = setTimeout(() => {
        setPhase('darkness');
      }, 4200);

      return () => clearTimeout(darknessTimer);
    }

    if (phase === 'darkness') {
      const endTimer = setTimeout(() => {
        onTransitionEnd();
      }, 1000);

      return () => clearTimeout(endTimer);
    }
  }, [phase, onTransitionEnd]);

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center px-4 bg-[#060811] overflow-hidden">
      {/* PHASE 1: Intro screen with text and button to start the flight */}
      {phase === 'prompt' && (
        <div className="relative z-20 w-full max-w-md animate-fade-in">
          <HogwartsPanelFrame
            archLabel="O.W.L. Trial · Passed"
            showCornerMedallions={false}
          >
            <div className="text-center space-y-5">
              <h2 className="font-magic text-2xl sm:text-3xl font-bold text-[#f3d479]">
                Your Messenger Returns
              </h2>

              <p className="text-sm text-slate-200 leading-relaxed">
                You have proven that your 30-year-old software is still sharp. The owl is waiting outside the window to guide you through the night sky to your rewards.
              </p>

              <div className="pt-2 flex justify-center">
                <button
                  onClick={() => setPhase('flight')}
                  className="group inline-flex items-center gap-3 rounded-lg border border-[#d4af37]/75 bg-[#090c15]/90 px-7 py-3 font-magic text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#f3d479] shadow-[0_0_25px_rgba(212,175,55,0.2)] transition duration-300 hover:scale-[1.03] hover:border-[#fae49c] hover:shadow-[0_0_32px_rgba(243,212,121,0.4)] cursor-pointer"
                >
                  <span className="text-[10px] opacity-75 transition-transform duration-300 group-hover:rotate-45">
                    ◆
                  </span>
                  <span>Follow the Owl</span>
                  <span className="text-[10px] opacity-75 transition-transform duration-300 group-hover:rotate-45">
                    ◆
                  </span>
                </button>
              </div>
            </div>
          </HogwartsPanelFrame>
        </div>
      )}

      {/* PHASES 2 & 3: Flight behind the owl through the stars and smooth fade to black */}
      {phase !== 'prompt' && (
        <div
          className={`pointer-events-none fixed inset-0 z-20 flex items-center justify-center transition-opacity duration-1000 ${
            phase === 'darkness' ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {/* Very subtle celestial glow on the horizon */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(243,212,121,0.11),transparent_58%)]" />

          {/* Stars rushing outward from the center */}
          {STAR_STREAMS.map((star, idx) => (
            <span
              key={idx}
              style={{
                top: '48%',
                left: '50%',
                width: `${star.size}px`,
                height: `${star.size}px`,
                '--tx': star.tx,
                '--ty': star.ty,
                '--star-dur': star.dur,
                '--star-delay': star.delay,
              }}
              className="animate-star-rush absolute rounded-full bg-[#fff7d6] shadow-[0_0_8px_rgba(250,228,156,0.9)]"
            />
          ))}

          {/* Owl flying toward the horizon among the stars */}
          <div className="animate-owl-chase relative z-10 flex flex-col items-center">
            <div className="absolute -inset-6 rounded-full bg-amber-300/15 blur-2xl" />
            <svg
              className="relative w-24 h-24 sm:w-28 sm:h-28 text-slate-100 drop-shadow-[0_0_22px_rgba(250,228,156,0.65)]"
              viewBox="0 0 64 64"
              fill="currentColor"
            >
              {/* Outstretched wings in mid-flight */}
              <path
                d="M20 27C6 18 0 24 2 35c7-3 13-3 18 0z"
                fill="#e2e8f0"
              />
              <path
                d="M44 27c14-9 20-3 18 8-7-3-13-3-18 0z"
                fill="#e2e8f0"
              />
              {/* Owl body */}
              <path d="M22 14l4 5h12l4-5 2 8c3 4 4 10 3 17-1 8-7 13-15 13s-14-5-15-13c-1-7 0-13 3-17l2-8z" />
              <circle cx="27" cy="25" r="3.4" fill="#fef08a" />
              <circle cx="37" cy="25" r="3.4" fill="#fef08a" />
              <circle cx="27" cy="25" r="1.4" fill="#090d16" />
              <circle cx="37" cy="25" r="1.4" fill="#090d16" />
              <path d="M30 28l2 4 2-4z" fill="#d97706" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}