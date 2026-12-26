import { useState } from 'react';
import { Gift, Building2, PartyPopper, Send } from 'lucide-react';

export default function BulkInquiry({ onShowToast }) {
  const [form, setForm] = useState({
    name: '',
    companyOrEvent: '',
    phone: '',
    occasion: 'Corporate Gifting',
    quantity: '25',
    message: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required.';
    if (!/^[0-9+\s-]{10,15}$/.test(form.phone.trim())) {
      next.phone = 'Valid 10-digit phone number is required.';
    }
    if (!form.quantity || Number(form.quantity) < 10) {
      next.quantity = 'Minimum inquiry quantity is 10 boxes.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onShowToast(
      `Thank you, ${form.name}! Your bulk inquiry for ${form.quantity} boxes has been received. We'll reach out shortly.`
    );
    setForm({
      name: '',
      companyOrEvent: '',
      phone: '',
      occasion: 'Corporate Gifting',
      quantity: '25',
      message: '',
    });
    setErrors({});
  };

  return (
    <section id="bulk-inquiry" className="bg-[#FCF8F5] py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Info */}
        <div className="lg:col-span-5">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            B2B · Weddings · Celebrations
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#3B2012] sm:text-4xl">
            Corporate Hampers &amp; Return Gift Inquiries
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5A3520]">
            Whether you are planning Diwali client hampers in Kharadi, wedding return
            favors in Koregaon Park, or kids&apos; birthday return gifts across Pune, we
            tailor every box to your theme and budget.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-start gap-3.5 rounded-2xl border border-[#3B2012]/10 bg-white p-4 shadow-xs">
              <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
              <div>
                <h3 className="text-sm font-bold text-[#3B2012]">
                  Corporate &amp; Festive Gifting
                </h3>
                <p className="text-xs text-[#5A3520]">
                  Custom logo sleeves, personalized greeting cards, and GST-ready invoicing.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl border border-[#3B2012]/10 bg-white p-4 shadow-xs">
              <PartyPopper className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
              <div>
                <h3 className="text-sm font-bold text-[#3B2012]">
                  Kids&apos; Birthday &amp; Wedding Return Gifts
                </h3>
                <p className="text-xs text-[#5A3520]">
                  Flexible MOQ starting at just 10–25 boxes with custom name tags.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl border border-[#3B2012]/10 bg-white p-4 shadow-xs">
              <Gift className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
              <div>
                <h3 className="text-sm font-bold text-[#3B2012]">
                  Flexible MOQ: 10–25 Boxes
                </h3>
                <p className="text-xs text-[#5A3520]">
                  Tiered pricing from ₹120/box to ₹1,800+ luxury hampers.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-3xl border border-[#D4AF37]/35 bg-white p-6 shadow-lg sm:p-8"
          >
            <h3 className="font-serif text-2xl font-bold text-[#3B2012]">
              Request a Custom Quote
            </h3>
            <p className="mt-1 text-sm text-[#5A3520]">
              Share your event details and we will reply with samples &amp; pricing within 24 hours.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[#3B2012]">
                  Your Name *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Rohan Deshmukh"
                  className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-4 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3B2012]">
                  Company / Event Name
                </label>
                <input
                  type="text"
                  value={form.companyOrEvent}
                  onChange={(e) =>
                    setForm({ ...form, companyOrEvent: e.target.value })
                  }
                  placeholder="Optional (e.g., Aarav's 6th Birthday)"
                  className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-4 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3B2012]">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="98230 12345"
                  className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-4 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3B2012]">
                  Occasion
                </label>
                <select
                  value={form.occasion}
                  onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-4 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
                >
                  <option value="Corporate Gifting">Corporate Gifting</option>
                  <option value="Wedding Return Gifts">Wedding Return Gifts</option>
                  <option value="Kids Birthday Return Gifts">
                    Kids Birthday Return Gifts
                  </option>
                  <option value="Festive Bulk Order">Festive Bulk Order</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#3B2012]">
                  Estimated Box Quantity (Flexible MOQ: 10–25+ boxes) *
                </label>
                <input
                  type="number"
                  min={10}
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-4 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
                />
                {errors.quantity && (
                  <p className="mt-1 text-xs text-red-600">{errors.quantity}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#3B2012]">
                  Flavor, Packaging &amp; Budget Notes
                </label>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your preferred delivery date, budget per box, or custom branding..."
                  className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-4 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#3B2012] px-6 py-3.5 text-sm font-semibold text-[#FCF8F5] shadow-md transition hover:bg-[#5A3520] cursor-pointer"
            >
              <Send className="h-4 w-4 text-[#D4AF37]" />
              Submit Bulk Inquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
