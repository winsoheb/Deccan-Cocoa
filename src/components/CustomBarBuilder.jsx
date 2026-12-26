import { useMemo, useState } from 'react';
import { Check, Sparkles, ShoppingBag, PenLine } from 'lucide-react';
import {
  BASE_OPTIONS,
  TOPPING_OPTIONS,
  PACKAGING_OPTIONS,
} from '../data/builderOptions';

export default function CustomBarBuilder({ onAddToCart }) {
  const [selectedBaseId, setSelectedBaseId] = useState(BASE_OPTIONS[0].id);
  const [selectedToppings, setSelectedToppings] = useState(['roasted-almonds']);
  const [selectedPackagingId, setSelectedPackagingId] = useState(PACKAGING_OPTIONS[0].id);
  const [personalNote, setPersonalNote] = useState('');

  const selectedBase = useMemo(
    () => BASE_OPTIONS.find((b) => b.id === selectedBaseId) || BASE_OPTIONS[0],
    [selectedBaseId]
  );

  const selectedPackaging = useMemo(
    () =>
      PACKAGING_OPTIONS.find((p) => p.id === selectedPackagingId) ||
      PACKAGING_OPTIONS[0],
    [selectedPackagingId]
  );

  const activeToppings = useMemo(
    () => TOPPING_OPTIONS.filter((t) => selectedToppings.includes(t.id)),
    [selectedToppings]
  );

  const totalPrice = useMemo(() => {
    const toppingsSum = activeToppings.reduce((sum, t) => sum + t.price, 0);
    return selectedBase.price + toppingsSum + selectedPackaging.price;
  }, [selectedBase, activeToppings, selectedPackaging]);

  const toggleTopping = (id) => {
    setSelectedToppings((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddCustomBar = () => {
    const toppingNames =
      activeToppings.length > 0
        ? activeToppings.map((t) => t.name).join(', ')
        : 'Pure Plain Bar';
    const notePart = personalNote.trim()
      ? ` • Note: "${personalNote.trim()}"`
      : '';

    onAddToCart({
      id: `custom-${selectedBase.id}-${selectedToppings.sort().join('_')}-${selectedPackaging.id}-${personalNote.trim()}`,
      name: `Custom ${selectedBase.name.replace(' Compound', '')} Bar`,
      subtitle: `${toppingNames} • ${selectedPackaging.name}${notePart}`,
      price: totalPrice,
      image: '/images/hero-chocolate.svg',
      isCustom: true,
    });
  };

  return (
    <section
      id="custom-builder"
      className="border-y border-[#3B2012]/10 bg-[#F5EDE6]/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            <Sparkles className="h-3.5 w-3.5" />
            Bespoke Atelier
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#3B2012] sm:text-4xl">
            Build Your Custom Chocolate Bar
          </h2>
          <p className="mt-3 text-base text-[#5A3520]">
            Craft your signature 100g bar in four simple steps — choose your Morde base,
            layer gourmet add-ins, select packaging, and add a personal sleeve message.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Steps Column */}
          <div className="space-y-8 lg:col-span-8">
            {/* Step 1: Base */}
            <div className="rounded-2xl border border-[#3B2012]/10 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl font-bold text-[#3B2012]">
                  Step 1: Choose Your Chocolate Base
                </h3>
                <span className="rounded-full bg-[#FCF8F5] px-3 py-1 text-xs font-semibold text-[#5A3520]">
                  Required
                </span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {BASE_OPTIONS.map((base) => {
                  const active = base.id === selectedBaseId;
                  return (
                    <button
                      key={base.id}
                      type="button"
                      onClick={() => setSelectedBaseId(base.id)}
                      className={`flex flex-col rounded-xl border p-4 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#D4AF37] bg-[#FCF8F5] ring-2 ring-[#D4AF37]/40'
                          : 'border-[#3B2012]/10 bg-white hover:border-[#3B2012]/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="h-6 w-6 rounded-full border border-[#D4AF37]/50 shadow-inner"
                          style={{ backgroundColor: base.swatch }}
                        />
                        <span className="text-sm font-bold text-[#3B2012]">
                          ₹{base.price}
                        </span>
                      </div>
                      <p className="mt-3 text-sm font-semibold text-[#3B2012]">
                        {base.name}
                      </p>
                      <p className="mt-1 text-xs text-[#5A3520]/80">{base.subtitle}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Toppings */}
            <div className="rounded-2xl border border-[#3B2012]/10 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl font-bold text-[#3B2012]">
                  Step 2: Select Toppings &amp; Add-ins
                </h3>
                <span className="rounded-full bg-[#FCF8F5] px-3 py-1 text-xs font-semibold text-[#5A3520]">
                  Multi-select
                </span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                {TOPPING_OPTIONS.map((topping) => {
                  const selected = selectedToppings.includes(topping.id);
                  return (
                    <button
                      key={topping.id}
                      type="button"
                      onClick={() => toggleTopping(topping.id)}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all cursor-pointer ${
                        selected
                          ? 'border-[#D4AF37] bg-[#FCF8F5] ring-1 ring-[#D4AF37]'
                          : 'border-[#3B2012]/10 bg-white hover:border-[#3B2012]/30'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#3B2012]">
                          {topping.name}
                        </p>
                        <p className="text-xs text-[#5A3520]">
                          +₹{topping.price} · {topping.tag}
                        </p>
                      </div>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                          selected
                            ? 'border-[#3B2012] bg-[#3B2012] text-[#D4AF37]'
                            : 'border-[#3B2012]/25 bg-white'
                        }`}
                      >
                        {selected && <Check className="h-3.5 w-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Packaging */}
            <div className="rounded-2xl border border-[#3B2012]/10 bg-white p-6 shadow-xs">
              <h3 className="font-serif text-xl font-bold text-[#3B2012]">
                Step 3: Packaging &amp; Occasion
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {PACKAGING_OPTIONS.map((pack) => {
                  const active = pack.id === selectedPackagingId;
                  return (
                    <button
                      key={pack.id}
                      type="button"
                      onClick={() => setSelectedPackagingId(pack.id)}
                      className={`flex items-start justify-between rounded-xl border p-4 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#D4AF37] bg-[#FCF8F5] ring-2 ring-[#D4AF37]/40'
                          : 'border-[#3B2012]/10 bg-white hover:border-[#3B2012]/30'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#3B2012]">
                          {pack.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#5A3520]/80">
                          {pack.subtitle}
                        </p>
                      </div>
                      <span className="ml-3 shrink-0 text-sm font-bold text-[#3B2012]">
                        +₹{pack.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Personal Note */}
            <div className="rounded-2xl border border-[#3B2012]/10 bg-white p-6 shadow-xs">
              <label
                htmlFor="custom-bar-note"
                className="flex items-center gap-2 font-serif text-xl font-bold text-[#3B2012]"
              >
                <PenLine className="h-5 w-5 text-[#D4AF37]" />
                Step 4: Personal Note / Sleeve Label (Optional)
              </label>
              <p className="mt-1 text-xs text-[#5A3520]">
                Printed on a complimentary gold-bordered sleeve tag (max 60 characters).
              </p>
              <input
                id="custom-bar-note"
                type="text"
                maxLength={60}
                value={personalNote}
                onChange={(e) => setPersonalNote(e.target.value)}
                placeholder='e.g., "Happy Birthday Aarav!" or "Warm Diwali Wishes — Team Nova"'
                className="mt-3 w-full rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-4 py-3 text-sm text-[#3B2012] placeholder-[#5A3520]/50 focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
              />
            </div>
          </div>

          {/* Right Live Preview Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-[#D4AF37]/40 bg-[#3B2012] p-6 text-[#FCF8F5] shadow-xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                Live Creation Preview
              </span>
              <h3 className="mt-1 font-serif text-2xl font-bold">
                Your Signature Bar
              </h3>

              {/* Visual Bar Representation */}
              <div
                className="mt-5 rounded-2xl border border-[#D4AF37]/50 p-5 shadow-inner transition-colors duration-300"
                style={{ backgroundColor: selectedBase.swatch }}
              >
                <div className="grid grid-cols-4 gap-2 opacity-90">
                  {Array.from({ length: 8 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="h-8 rounded-md border border-[#D4AF37]/30 bg-black/15"
                    />
                  ))}
                </div>
                {personalNote.trim() && (
                  <div className="mt-4 rounded-lg border border-[#D4AF37]/50 bg-[#FCF8F5] px-3 py-1.5 text-center font-serif text-xs font-semibold italic text-[#3B2012]">
                    &ldquo;{personalNote.trim()}&rdquo;
                  </div>
                )}
              </div>

              {/* Breakdown */}
              <dl className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-[#FCF8F5]/75">Base</dt>
                  <dd className="text-right font-medium">
                    {selectedBase.name} (₹{selectedBase.price})
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#FCF8F5]/75">Add-ins ({activeToppings.length})</dt>
                  <dd className="text-right font-medium">
                    {activeToppings.length > 0
                      ? activeToppings.map((t) => t.name).join(', ')
                      : 'None'}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#FCF8F5]/75">Packaging</dt>
                  <dd className="text-right font-medium">
                    {selectedPackaging.name} (+₹{selectedPackaging.price})
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex items-baseline justify-between border-t border-white/15 pt-5">
                <span className="text-sm text-[#FCF8F5]/80">Total Price</span>
                <span className="font-serif text-3xl font-bold text-[#D4AF37]">
                  ₹{totalPrice}
                </span>
              </div>

              <button
                type="button"
                onClick={handleAddCustomBar}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3.5 text-sm font-bold text-[#3B2012] shadow-md transition-all hover:bg-[#E8D28A] active:scale-98 cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                Add Custom Creation to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
