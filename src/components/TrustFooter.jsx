import {
  Award,
  Sparkles,
  FileCheck2,
  Mail,
  MapPin,
  Instagram,
  MessageCircle,
} from 'lucide-react';

export default function TrustFooter({ onOpenLegal }) {
  return (
    <>
      {/* Trust & Quality Section */}
      <section
        id="trust"
        className="border-t border-[#3B2012]/10 bg-[#3B2012] py-14 text-[#FCF8F5]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Purity &amp; Compliance
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold">
              Crafted with Care, Verified for Trust
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* 100% Vegetarian Green Dot */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-emerald-500 bg-white">
                <span className="h-4 w-4 rounded-full bg-emerald-600" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-bold text-[#D4AF37]">
                100% Vegetarian
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#FCF8F5]/80">
                Strictly eggless, vegetarian artisanal chocolates prepared in a dedicated
                home kitchen.
              </p>
            </div>

            {/* Morde Compound */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D4AF37]/15 text-[#D4AF37]">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-bold text-[#D4AF37]">
                Made with Morde
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#FCF8F5]/80">
                Crafted using trusted Morde Dark, Milk, and No Added Sugar compound
                chocolates.
              </p>
            </div>

            {/* Fresh Home-Based Preparation */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D4AF37]/15 text-[#D4AF37]">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-bold text-[#D4AF37]">
                100% Handmade in Small Batches
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#FCF8F5]/80">
                Hand-tempered, hand-poured, and hand-packed to order in Pune — never
                mass-produced, ensuring peak aroma and snap.
              </p>
            </div>

            {/* FSSAI Registration Placeholder */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D4AF37]/15 text-[#D4AF37]">
                <FileCheck2 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-bold text-[#D4AF37]">
                FSSAI Registered
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#FCF8F5]/80">
                FSSAI Reg. No:{' '}
                <span className="font-semibold text-white">21526XXXXXXXXX</span>{' '}
                (Pune, Maharashtra).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#29150B] py-10 text-[#FCF8F5]/85">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="font-serif text-2xl font-bold text-[#FCF8F5]">
              Deccan Cocoa
            </p>
            <p className="mt-1 text-xs italic text-[#D4AF37]">
              &ldquo;From Deccan&apos;s soil to modern taste.&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#D4AF37]" />
              Pune, Maharashtra
            </span>
            <a
              href="mailto:winsoheb@gmail.com"
              className="inline-flex items-center gap-2 transition hover:text-[#D4AF37]"
            >
              <Mail className="h-4 w-4 text-[#D4AF37]" />
              winsoheb@gmail.com
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-[#D4AF37]"
            >
              <Instagram className="h-4 w-4 text-[#D4AF37]" />
              Instagram
            </a>
            <a
              href="https://wa.me/919823000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-[#D4AF37]"
            >
              <MessageCircle className="h-4 w-4 text-[#D4AF37]" />
              WhatsApp
            </a>
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/10 px-4 pt-6 text-xs text-[#FCF8F5]/65 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Deccan Cocoa, Pune. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLegal?.('terms')}
              className="underline decoration-[#D4AF37]/60 underline-offset-4 transition hover:text-[#D4AF37] cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal?.('privacy')}
              className="underline decoration-[#D4AF37]/60 underline-offset-4 transition hover:text-[#D4AF37] cursor-pointer"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
