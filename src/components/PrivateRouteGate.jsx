import { Lock, ArrowLeft, ShieldCheck } from 'lucide-react';

export default function PrivateRouteGate({
  user,
  title,
  description,
  onOpenAuth,
  onNavigateHome,
  children,
}) {
  if (user) {
    return children;
  }

  return (
    <section className="min-h-[75vh] bg-[#FCF8F5] py-16 sm:py-24">
      <div className="mx-auto max-w-xl px-4 sm:px-6">
        <button
          type="button"
          onClick={onNavigateHome}
          className="inline-flex items-center gap-2 rounded-full border border-[#3B2012]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#3B2012] shadow-xs transition hover:border-[#D4AF37] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 text-[#D4AF37]" />
          Back to Home
        </button>

        <div className="mt-8 rounded-3xl border border-[#D4AF37]/45 bg-white p-8 text-center shadow-xl sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#3B2012] text-[#D4AF37] shadow-md">
            <Lock className="h-7 w-7" />
          </div>

          <span className="mt-5 inline-block rounded-full bg-[#FCF8F5] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#5A3520] border border-[#D4AF37]/30">
            Private Customer Area
          </span>

          <h1 className="mt-3 font-serif text-3xl font-bold text-[#3B2012]">
            {title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5A3520]">
            {description}
          </p>

          <button
            type="button"
            onClick={onOpenAuth}
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#3B2012] px-6 py-3.5 text-sm font-bold text-[#FCF8F5] shadow-md transition hover:bg-[#5A3520] cursor-pointer sm:w-auto sm:px-8"
          >
            Sign In with WhatsApp, Email or Gmail
          </button>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#5A3520]/80">
            <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
            <span>Your order details are private and visible only when signed in.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
