import { ArrowRight, Sparkles, MapPin, ShieldCheck, Compass } from 'lucide-react';
import ChocolateFountainBg from './ChocolateFountainBg';

export default function Hero({ onStartTour }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#FCF8F5] via-[#FCF8F5] to-[#F5EDE6] py-14 sm:py-20 lg:py-24"
    >
      <ChocolateFountainBg variant="hero" />

      {/* Subtle decorative gold glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#5A3520] shadow-xs">
            <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
            100% Handmade in Pune, Maharashtra
          </div>

          <h1 className="mt-6 font-serif text-4xl font-bold leading-tight tracking-tight text-[#3B2012] sm:text-5xl lg:text-6xl">
            From Deccan&apos;s soil to{' '}
            <span className="italic text-[#5A3520] underline decoration-[#D4AF37]/70 decoration-2 underline-offset-8">
              modern taste.
            </span>
          </h1>

          <p className="mt-5 font-serif text-lg italic text-[#5A3520] sm:text-xl">
            &ldquo;Where tradition melts, and modern elegance lingers.&rdquo;
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A3520]/90">
            Every single bar, praline, and gift hamper at Deccan Cocoa is{' '}
            <strong className="font-semibold text-[#3B2012]">
              100% handmade in small home batches
            </strong>{' '}
            — hand-tempered with Morde compound chocolate, poured into artisanal molds,
            garnished with hand-toasted nuts, and tied with satin ribbons.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#catalog"
              className="inline-flex items-center gap-2 rounded-full bg-[#3B2012] px-6 py-3.5 text-sm font-semibold text-[#FCF8F5] shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#5A3520] hover:shadow-lg"
            >
              Explore Gift Boxes
              <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
            </a>
            <a
              href="#custom-builder"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37] bg-white px-6 py-3.5 text-sm font-semibold text-[#3B2012] shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#FCF8F5] hover:shadow-md"
            >
              <Sparkles className="h-4 w-4 text-[#D4AF37]" />
              Build Your Custom Bar
            </a>
            <button
              type="button"
              onClick={onStartTour}
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-semibold text-[#5A3520] underline decoration-[#D4AF37]/70 underline-offset-4 transition hover:text-[#3B2012] cursor-pointer"
            >
              <Compass className="h-4 w-4 text-[#D4AF37]" />
              Guided Tour
            </button>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#3B2012]/10 pt-6">
            <div>
              <p className="font-serif text-2xl font-bold text-[#3B2012]">100%</p>
              <p className="text-xs font-medium text-[#5A3520]">Handmade &amp; Eggless</p>
            </div>
            <div>
              <p className="font-serif text-2xl font-bold text-[#3B2012]">5 Molds</p>
              <p className="text-xs font-medium text-[#5A3520]">Custom Shapes &amp; Bars</p>
            </div>
            <div className="flex items-start gap-2">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
              <div>
                <p className="text-sm font-bold text-[#3B2012]">Pune Delivery</p>
                <p className="text-xs text-[#5A3520]">Fresh Made-to-Order</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Visual Card */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            <div className="overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-white p-3 shadow-xl">
              <img
                src="/images/hero-chocolate.png"
                alt="Deccan Cocoa handcrafted artisanal chocolate bar wrapped in botanical gold foil with almonds, pistachios, and dried orange"
                className="h-auto w-full rounded-2xl object-cover"
              />
            </div>

            {/* Floating Luxury Badge */}
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#D4AF37]/30 bg-white/95 px-5 py-3.5 shadow-lg backdrop-blur-sm sm:absolute sm:-bottom-5 sm:left-6 sm:right-6 sm:mt-0">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  Signature Craft
                </p>
                <p className="font-serif text-base font-semibold text-[#3B2012]">
                  Festive Boxes starting at ₹150
                </p>
              </div>
              <a
                href="#custom-builder"
                className="rounded-full bg-[#3B2012] px-4 py-2 text-xs font-semibold text-[#FCF8F5] transition hover:bg-[#5A3520]"
              >
                Customize Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
