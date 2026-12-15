import { useState } from 'react';
import HogwartsPanelFrame from './HogwartsPanelFrame';

export default function GatekeeperScreen({
  onStartQuiz,
  onSkipToRewards,
  hasCompletedQuiz,
}) {
  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);

  const handleVerify = (e) => {
    e.preventDefault();
    const cleanName = name.trim().toLowerCase();

    if (!cleanName) {
      setErrorMsg(
        'At least we need a name...we are not able to read minds (yet).'
      )
      return
    }

    if (!cleanName.includes('sara')) {
      setErrorMsg(
        'Nice try, impostor! Even Polyjuice Potion cannot fool this Deluminator. Only Sara may ignite this lantern.'
      );
      return;
    }

    if (!birthDate) {
      setErrorMsg('The stars require a valid date of birth.');
      return;
    }

    const minValidDate = '1996-12-16';
    const maxValidDate = '1996-12-18';

    if (birthDate < minValidDate) {
      setErrorMsg(
        'Whoa, slow down with that Time-Turner! You are not THAT old yet.'
      );
      return;
    }

    if (birthDate > maxValidDate) {
      setErrorMsg(
        'Nice try trying to shave off some years, youngling — check the calendar again!'
      );
      return;
    }

    setErrorMsg('');
    setIsUnlocked(true);
    setTimeout(() => {
      setShowWelcome(true);
    }, 3100);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-10 overflow-hidden">
      {/* Warm ambient glow when streetlamp ignites */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${isUnlocked
            ? 'opacity-100 bg-[radial-gradient(circle_at_50%_22%,rgba(251,191,36,0.22),transparent_62%)]'
            : 'opacity-40 bg-[radial-gradient(circle_at_50%_22%,rgba(148,163,184,0.08),transparent_55%)]'
          }`}
      />

      {/* Shortcut if she already completed the quiz */}
      {hasCompletedQuiz && (
        <button
          onClick={onSkipToRewards}
          title="Return directly to the Chamber"
          className="fixed top-4 right-4 z-30 flex items-center gap-2 rounded-full border border-[#d4af37]/50 bg-[#0d1220]/90 px-3.5 py-1.5 font-magic text-xs text-[#f3d479] shadow-lg transition hover:scale-105 hover:border-[#f3d479] cursor-pointer"
        >
          <span>✦ Enter Chamber</span>
        </button>
      )}

      {/* Streetlamp & Owl */}
      <div className="relative z-10 mb-5 flex flex-col items-center">
        <div
          className={`mb-[-10px] z-20 transition-all ${isUnlocked ? 'animate-owl-fly' : 'animate-float'
            }`}
        >
          <svg
            className="w-16 h-16 text-slate-200 drop-shadow-[0_0_15px_rgba(251,191,36,0.35)]"
            viewBox="0 0 64 64"
            fill="currentColor"
          >
            <path d="M17 26C5 21 1 28 3 36c6-2 11-2 14 0z" fill="#cbd5e1" />
            <path d="M47 26c12-5 16 2 14 10-6-2-11-2-14 0z" fill="#cbd5e1" />
            <path d="M22 14l4 5h12l4-5 2 8c3 4 4 10 3 17-1 8-7 13-15 13s-14-5-15-13c-1-7 0-13 3-17l2-8z" />
            <circle cx="27" cy="25" r="3.4" fill="#fef08a" />
            <circle cx="37" cy="25" r="3.4" fill="#fef08a" />
            <circle cx="27" cy="25" r="1.4" fill="#090d16" />
            <circle cx="37" cy="25" r="1.4" fill="#090d16" />
            <path d="M30 28l2 4 2-4z" fill="#d97706" />
          </svg>
        </div>

        {/* Victorian Streetlamp */}
        <svg className="w-24 h-36" viewBox="0 0 100 150" fill="none">
          <path d="M32 32 L50 14 L68 32 Z" fill="#1e293b" stroke="#d4af37" strokeWidth="1.5" />
          <circle cx="50" cy="11" r="3" fill="#d4af37" />
          <polygon
            points="35,32 65,32 60,64 40,64"
            fill={isUnlocked ? 'rgba(253, 224, 71, 0.45)' : 'rgba(30, 41, 59, 0.65)'}
            stroke="#d4af37"
            strokeWidth="1.8"
          />
          <circle
            cx="50"
            cy="48"
            r={isUnlocked ? '9' : '3'}
            fill={isUnlocked ? '#fef08a' : '#64748b'}
            className="transition-all duration-1000"
          />
          <line x1="30" y1="68" x2="70" y2="68" stroke="#d4af37" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="47" y="64" width="6" height="80" fill="#1e293b" stroke="#9c7a2c" strokeWidth="1.2" />
          <path d="M38 144 H62 L58 136 H42 Z" fill="#1e293b" stroke="#d4af37" strokeWidth="1.4" />
        </svg>
      </div>

      {/* Main Field Guide Gatekeeper Panel */}
      <div
        className={`relative z-10 w-full transition-all duration-500 ${showWelcome ? 'max-w-xl' : 'max-w-md'
          }`}
      >
        <HogwartsPanelFrame
          archLabel="Privet Drive · Deluminator"
          showCornerMedallions={false}
        >
          {!showWelcome ? (
            <form onSubmit={handleVerify} className="space-y-5">
              <div className="text-center">
                <h1 className="font-magic text-2xl sm:text-3xl font-bold text-amber-50">
                  Identity Enchantment
                </h1>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Speak your name and the day you arrived in the wizarding world to release the light.
                </p>
              </div>

              <div>
                <label className="block font-magic text-[11px] uppercase tracking-[0.2em] text-[#f3d479] mb-1.5">
                  Witch&apos;s Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name..."
                  disabled={isUnlocked}
                  className="w-full rounded-lg border border-[#c99e32]/45 bg-[#070a12]/90 px-4 py-3 text-sm text-amber-50 placeholder-slate-500 outline-none transition focus:border-[#f3d479] focus:shadow-[0_0_15px_rgba(243,212,121,0.2)]"
                />
              </div>

              <div>
                <label className="block font-magic text-[11px] uppercase tracking-[0.2em] text-[#f3d479] mb-1.5">
                  Date of Birth
                </label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  disabled={isUnlocked}
                  className="w-full rounded-lg border border-[#c99e32]/45 bg-[#070a12]/90 px-4 py-3 text-sm text-amber-50 outline-none transition focus:border-[#f3d479] focus:shadow-[0_0_15px_rgba(243,212,121,0.2)] [color-scheme:dark]"
                />
              </div>

              {errorMsg && (
                <div className="rounded-lg border border-red-800/70 bg-red-950/45 px-3.5 py-2.5 text-center text-xs text-red-200">
                  ⚡ {errorMsg}
                </div>
              )}

              <div className="pt-2 flex justify-center">
                <button
                  type="submit"
                  disabled={isUnlocked}
                  className="rounded-lg border border-[#f7e094]/80 bg-gradient-to-b from-[#d4af37] via-[#b88f28] to-[#8c691e] px-8 py-3 font-magic text-sm font-bold uppercase tracking-[0.18em] text-[#090c15] shadow-[0_0_25px_rgba(212,175,55,0.3)] transition hover:scale-[1.03] hover:brightness-110 disabled:opacity-60 cursor-pointer"
                >
                  {isUnlocked ? 'Lumos Maxima...' : '✦ Ignite Lantern'}
                </button>
              </div>
            </form>
          ) : (
            /* Welcome block*/
            <div className="text-center space-y-5">
              <h2 className="font-magic text-2xl sm:text-3xl font-bold text-[#f3d479]">
                I solemnly swear that I am 30
              </h2>
              <div className="text-sm sm:text-base text-slate-300 mb-5 leading-relaxed space-y-3">
                <p>
                  Yes. You are officially one of us now. Welcome (I suppose). Try to see turning 30, like, upgrading your software: you get more features, but slower performance (even your hardware starts to decay). If it gets hard to wake up in the morning, remember: this is still you, not you in your 30s, dorminhoca.
                </p>
                
                <p>
                  However, just to make sure that you are ready to face this new era, you will be tested (we want to ensure that all your functions are still up-to-date). Otherwise, this could be you:
                </p>
              </div>

              <div className="mx-auto w-full max-w-[440px] overflow-hidden rounded-lg border border-[#d4af37]/60 shadow-[0_0_25px_rgba(0,0,0,0.75)]">
                <img
                  src={`${import.meta.env.BASE_URL}turning30MemeHarryDumbledore.PNG`}
                  alt="Turning 30 Meme"
                  className="w-full h-auto object-contain"
                />
              </div>

              <div className="pt-2 flex justify-center">
                <button
                  onClick={onStartQuiz}
                  className="rounded-lg border border-[#f7e094]/80 bg-gradient-to-b from-[#d4af37] via-[#b88f28] to-[#8c691e] px-8 py-3 font-magic text-sm font-bold uppercase tracking-[0.16em] text-[#090c15] shadow-[0_0_25px_rgba(212,175,55,0.35)] transition hover:scale-[1.03] hover:brightness-110 cursor-pointer"
                >
                  Begin O.W.L. Trial →
                </button>
              </div>
            </div>
          )}
        </HogwartsPanelFrame>
      </div>
    </div>
  );
}