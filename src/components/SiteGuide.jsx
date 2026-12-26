import { useState } from 'react';
import {
  Compass,
  X,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

const PUBLIC_GUIDE_STEPS = [
  {
    id: 'catalog',
    badge: 'Step 1 of 4',
    title: 'Explore Handmade Gift Boxes',
    description:
      'Browse our 4, 6 & 12-cavity festive boxes, kids birthday return packs, and luxury corporate hampers crafted fresh in Pune.',
    cta: 'Next: Custom Studio',
  },
  {
    id: 'custom-builder',
    badge: 'Step 2 of 4',
    title: 'Design Your Own Chocolate',
    description:
      'Pick from 5 artisan molds, Morde Dark/Milk/Sugar-Free bases, hand-placed toppings, and toggle between Craft & Gift Box views.',
    cta: 'Next: Bulk & Corporate',
  },
  {
    id: 'bulk-inquiry',
    badge: 'Step 3 of 4',
    title: 'Corporate, Wedding & Return Gifts',
    description:
      'Request custom quotes with flexible MOQ (10–25+ boxes), logo sleeves, and personalized birthday tags.',
    cta: 'Next: Customer Reviews',
  },
  {
    id: 'reviews',
    route: '/reviews',
    badge: 'Step 4 of 4',
    title: 'Pune Customer Reviews',
    description:
      'Read verified stories from families, weddings, and corporate teams across Pune who gifted Deccan Cocoa.',
    cta: 'Finish Tour',
  },
];

const PRIVATE_STEP = {
  id: 'track-order',
  route: '/track-order',
  badge: 'Step 4 of 4',
  title: 'Track Your Handmade Order',
  description:
    'Follow your live order from tempering Morde cocoa in our Pune kitchen to doorstep delivery.',
  cta: 'Finish Tour',
};

export default function SiteGuide({ isOpen, onOpen, onClose, onNavigate, user }) {
  const [stepIndex, setStepIndex] = useState(0);
  const steps = user
    ? [...PUBLIC_GUIDE_STEPS.slice(0, 3), PRIVATE_STEP]
    : PUBLIC_GUIDE_STEPS;
  const currentStep = steps[stepIndex] || steps[0];

  const scrollToSection = (step) => {
    if (step.route) {
      onNavigate?.(step.route);
      return;
    }
    const scrollNow = () => {
      const el = document.getElementById(step.id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.classList.add('ring-2', 'ring-[#D4AF37]', 'ring-offset-4');
        setTimeout(() => {
          el.classList.remove('ring-2', 'ring-[#D4AF37]', 'ring-offset-4');
        }, 1600);
      }
    };

    if (window.location.pathname !== '/') {
      onNavigate?.('/');
      setTimeout(scrollNow, 120);
    } else {
      scrollNow();
    }
  };

  const handleStartTour = () => {
    setStepIndex(0);
    onOpen();
    scrollToSection(steps[0]);
  };

  const handleNext = () => {
    if (stepIndex < steps.length - 1) {
      const next = stepIndex + 1;
      setStepIndex(next);
      scrollToSection(steps[next]);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (stepIndex > 0) {
      const prev = stepIndex - 1;
      setStepIndex(prev);
      scrollToSection(GUIDE_STEPS[prev]);
    }
  };

  return (
    <>
      {/* Floating Guide Trigger (Bottom-Left) */}
      {!isOpen && (
        <button
          type="button"
          onClick={handleStartTour}
          className="animate-guide-float fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#D4AF37] bg-[#3B2012] px-4 py-2.5 text-xs font-bold text-[#FCF8F5] shadow-xl transition hover:bg-[#5A3520] cursor-pointer"
        >
          <Compass className="h-4 w-4 text-[#D4AF37]" />
          <span>Guided Site Tour</span>
        </button>
      )}

      {/* Active Guided Walkthrough Card */}
      {isOpen && (
        <aside
          aria-label="Interactive site guide"
          className="fixed bottom-5 left-5 z-50 w-[calc(100vw-2.5rem)] max-w-sm rounded-3xl border border-[#D4AF37]/60 bg-[#3B2012] p-5 text-[#FCF8F5] shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
              <Sparkles className="h-3 w-3" />
              {currentStep.badge}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close site guide"
              className="rounded-full p-1 text-[#FCF8F5]/70 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <h3 className="mt-3 font-serif text-xl font-bold text-[#FCF8F5]">
            {currentStep.title}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#FCF8F5]/80">
            {currentStep.description}
          </p>

          {/* Progress Dots */}
          <div className="mt-4 flex items-center gap-1.5">
            {steps.map((step, idx) => (
              <button
                key={step.id}
                type="button"
                onClick={() => {
                  setStepIndex(idx);
                  scrollToSection(step);
                }}
                aria-label={`Go to ${step.title}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === stepIndex
                    ? 'w-7 bg-[#D4AF37]'
                    : idx < stepIndex
                      ? 'w-2.5 bg-[#D4AF37]/60'
                      : 'w-2.5 bg-white/20'
                }`}
              />
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handlePrev}
              disabled={stepIndex === 0}
              className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3.5 py-2 text-xs font-semibold text-[#FCF8F5] transition hover:bg-white/10 disabled:opacity-35 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#3B2012] shadow-sm transition hover:bg-[#E8D28A] cursor-pointer"
            >
              {stepIndex === steps.length - 1 ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {currentStep.cta}
                </>
              ) : (
                <>
                  {currentStep.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
