import { useEffect, useState } from 'react';
import ChocolateFountainBg from './ChocolateFountainBg';

export default function SplashLoader() {
  const [phase, setPhase] = useState('visible'); // 'visible' | 'fading' | 'done'

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const fadeTimer = setTimeout(
      () => setPhase('fading'),
      prefersReduced ? 200 : 1200
    );
    const doneTimer = setTimeout(
      () => setPhase('done'),
      prefersReduced ? 350 : 1650
    );

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#3B2012] px-6 text-center transition-opacity duration-500 ${
        phase === 'fading' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <ChocolateFountainBg variant="splash" />
      <div className="relative z-10 flex items-center justify-center">
        <span
          className="animate-gold-ring absolute h-32 w-32 rounded-full border border-[#D4AF37]/60 sm:h-40 sm:w-40"
          aria-hidden="true"
        />
        <img
          src="/images/deccan-cocoa-logo.png"
          alt="Deccan Cocoa"
          className="animate-logo-reveal relative h-28 w-28 rounded-full border-2 border-[#D4AF37] object-cover shadow-2xl sm:h-36 sm:w-36"
        />
      </div>

      <div className="animate-fade-up-slow relative z-10 mt-6">
        <p className="font-serif text-3xl font-bold tracking-wide text-[#FCF8F5] sm:text-4xl">
          Deccan Cocoa
        </p>
        <p className="mt-1.5 font-serif text-sm italic text-[#D4AF37] sm:text-base">
          From Deccan&apos;s soil to modern taste.
        </p>
      </div>
    </div>
  );
}
