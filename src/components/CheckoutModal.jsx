import { useEffect, useState } from 'react';
import {
  X,
  MessageCircle,
  CreditCard,
  CheckCircle2,
  ShieldCheck,
  Clock,
  UserCheck,
} from 'lucide-react';
import { PUNE_AREAS } from '../data/products';

const WHATSAPP_NUMBER = '919823000000'; // Replace with live business WhatsApp number

export default function CheckoutModal({
  isOpen,
  onClose,
  items,
  deliveryNote,
  user,
  onOpenAuth,
  onNavigatePolicy,
  onSaveOrder,
  onTrackOrder,
  onOrderComplete,
  onShowToast,
}) {
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    area: PUNE_AREAS[0],
    deliveryDate: '',
    orderType: 'Personal',
  });
  const [errors, setErrors] = useState({});
  const [submittedSummary, setSubmittedSummary] = useState(null);
  const [razorpayStubStatus, setRazorpayStubStatus] = useState('');

  useEffect(() => {
    if (!user) return;
    setForm((prev) => ({
      ...prev,
      name: prev.name || user.name || '',
      phone: prev.phone || user.phone || '',
      email: prev.email || user.email || '',
    }));
  }, [user]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!/^[0-9+\s-]{10,15}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Enter a valid 10-digit WhatsApp/phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!form.deliveryDate) {
      nextErrors.deliveryDate = 'Please select a preferred delivery date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsAppUrl = () => {
    const itemLines = items
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name} (${item.subtitle}) x ${item.quantity} = ₹${
            item.price * item.quantity
          }`
      )
      .join('\n');

    const message = [
      `Hello Deccan Cocoa! I would like to place an order:`,
      ``,
      `*Order Items:*`,
      itemLines,
      ``,
      `*Subtotal:* ₹${subtotal}`,
      `*Order Type:* ${form.orderType}`,
      `*Customer:* ${form.name}`,
      `*Phone:* ${form.phone}`,
      `*Email:* ${form.email}`,
      `*Pune Delivery Area:* ${form.area}`,
      `*Preferred Delivery Date:* ${form.deliveryDate}`,
      deliveryNote.trim() ? `*Note:* ${deliveryNote.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  const handleGenerateOrder = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const orderRef = `DC-${Date.now().toString().slice(-6)}`;
    const newOrder = {
      orderRef,
      whatsappUrl: buildWhatsAppUrl(),
      subtotal,
      items: [...items],
      currentStage: 0,
      createdAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      ...form,
    };
    setSubmittedSummary(newOrder);
    onSaveOrder?.(newOrder);
    setRazorpayStubStatus('');
  };

  const handleRazorpayStub = () => {
    // Payment Gateway integration stub ready for Razorpay/UPI SDK
    setRazorpayStubStatus(
      `Razorpay / UPI checkout initialized for ₹${subtotal} (Ref: ${submittedSummary.orderRef}). Connect your live Razorpay Key ID in production to accept instant UPI, Cards & NetBanking.`
    );
    onShowToast('Razorpay / UPI payment stub triggered!');
  };

  const handleFinishAndClear = () => {
    setSubmittedSummary(null);
    setRazorpayStubStatus('');
    onOrderComplete();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2012]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
    >
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#D4AF37]/40 bg-[#FCF8F5] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close checkout"
          className="absolute top-5 right-5 rounded-full p-2 text-[#5A3520] hover:bg-[#3B2012]/5 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {!submittedSummary ? (
          <>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Pune Checkout
            </span>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#3B2012] sm:text-3xl">
              Delivery &amp; Order Details
            </h2>

            {user ? (
              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-emerald-600/25 bg-emerald-50 px-3.5 py-1 text-xs font-medium text-emerald-800">
                <UserCheck className="h-3.5 w-3.5" />
                Signed in as {user.name} ({user.provider}) — details pre-filled
              </div>
            ) : (
              <p className="mt-2 text-xs text-[#5A3520]">
                Want faster checkout?{' '}
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="font-bold text-[#3B2012] underline decoration-[#D4AF37] cursor-pointer"
                >
                  Quick Sign In with WhatsApp, Email or Gmail
                </button>
              </p>
            )}

            {/* Mini Order Summary */}
            <div className="mt-5 rounded-2xl border border-[#3B2012]/10 bg-white p-4">
              <div className="flex items-center justify-between text-sm font-semibold text-[#3B2012]">
                <span>{items.reduce((s, i) => s + i.quantity, 0)} Item(s) in Order</span>
                <span className="font-serif text-lg text-[#3B2012]">₹{subtotal}</span>
              </div>
              <ul className="mt-2 space-y-1 text-xs text-[#5A3520]">
                {items.map((item) => (
                  <li key={item.id} className="flex justify-between">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span>₹{item.price * item.quantity}</span>
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={handleGenerateOrder} className="mt-6 space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#3B2012]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g., Ananya Kulkarni"
                    className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-white px-3.5 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3B2012]">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="e.g., 98230 12345"
                    className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-white px-3.5 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#3B2012]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-white px-3.5 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3B2012]">
                    Pune Delivery Area *
                  </label>
                  <select
                    value={form.area}
                    onChange={(e) => setForm({ ...form, area: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-white px-3.5 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
                  >
                    {PUNE_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#3B2012]">
                    Preferred Delivery Date *
                  </label>
                  <input
                    type="date"
                    value={form.deliveryDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) =>
                      setForm({ ...form, deliveryDate: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-white px-3.5 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
                  />
                  {errors.deliveryDate && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.deliveryDate}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3B2012]">
                    Order Type
                  </label>
                  <select
                    value={form.orderType}
                    onChange={(e) =>
                      setForm({ ...form, orderType: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-white px-3.5 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
                  >
                    <option value="Personal">Personal</option>
                    <option value="Corporate Bulk">Corporate Bulk</option>
                    <option value="Return Gift">Return Gift</option>
                  </select>
                </div>
              </div>

              <p className="text-center text-[11px] text-[#5A3520]/80">
                By placing this order, you agree to our{' '}
                <button
                  type="button"
                  onClick={() => onNavigatePolicy?.('/terms-and-conditions')}
                  className="font-semibold text-[#3B2012] underline decoration-[#D4AF37] cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => onNavigatePolicy?.('/privacy-policy')}
                  className="font-semibold text-[#3B2012] underline decoration-[#D4AF37] cursor-pointer"
                >
                  Privacy Policy
                </button>
                , and{' '}
                <button
                  type="button"
                  onClick={() => onNavigatePolicy?.('/shipping-and-refund-policy')}
                  className="font-semibold text-[#3B2012] underline decoration-[#D4AF37] cursor-pointer"
                >
                  Shipping &amp; Refund Policy
                </button>
                .
              </p>

              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-[#3B2012] px-6 py-3.5 text-sm font-semibold text-[#FCF8F5] shadow-md transition hover:bg-[#5A3520] cursor-pointer"
              >
                Review Order &amp; Choose Payment Method
              </button>
            </form>
          </>
        ) : (
          /* Order Summary & Payment Options */
          <div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-8 w-8 text-emerald-700" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  Order Reference #{submittedSummary.orderRef}
                </p>
                <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
                  Your Order Summary is Ready
                </h2>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-[#3B2012]/10 bg-white p-5 text-sm">
              <div className="grid gap-2 sm:grid-cols-2">
                <p>
                  <span className="text-[#5A3520]">Customer:</span>{' '}
                  <strong className="text-[#3B2012]">{submittedSummary.name}</strong>
                </p>
                <p>
                  <span className="text-[#5A3520]">Area:</span>{' '}
                  <strong className="text-[#3B2012]">{submittedSummary.area}, Pune</strong>
                </p>
                <p>
                  <span className="text-[#5A3520]">Delivery Date:</span>{' '}
                  <strong className="text-[#3B2012]">
                    {submittedSummary.deliveryDate}
                  </strong>
                </p>
                <p>
                  <span className="text-[#5A3520]">Order Type:</span>{' '}
                  <strong className="text-[#3B2012]">
                    {submittedSummary.orderType}
                  </strong>
                </p>
              </div>
              <div className="mt-4 border-t border-[#3B2012]/10 pt-3 flex justify-between font-serif text-lg font-bold text-[#3B2012]">
                <span>Total Payable</span>
                <span>₹{submittedSummary.subtotal}</span>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <a
                href={submittedSummary.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:brightness-95"
              >
                <MessageCircle className="h-5 w-5" />
                Confirm Order via WhatsApp
              </a>

              <button
                type="button"
                onClick={handleRazorpayStub}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#3B2012] bg-white px-6 py-3.5 text-sm font-bold text-[#3B2012] transition hover:bg-[#3B2012] hover:text-[#FCF8F5] cursor-pointer"
              >
                <CreditCard className="h-5 w-5 text-[#D4AF37]" />
                Pay Online via Razorpay / UPI (Stub)
              </button>

              <button
                type="button"
                onClick={() => {
                  const ref = submittedSummary.orderRef;
                  setSubmittedSummary(null);
                  setRazorpayStubStatus('');
                  onTrackOrder?.(ref);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#3B2012] px-6 py-3.5 text-sm font-bold text-[#D4AF37] shadow-md transition hover:bg-[#5A3520] cursor-pointer"
              >
                <Clock className="h-4 w-4" />
                Track This Order Live (#{submittedSummary.orderRef})
              </button>
            </div>

            {razorpayStubStatus && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#D4AF37]/50 bg-white p-4 text-xs text-[#3B2012]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <p>{razorpayStubStatus}</p>
              </div>
            )}

            <div className="mt-5 flex items-center justify-between border-t border-[#3B2012]/10 pt-4">
              <button
                type="button"
                onClick={() => setSubmittedSummary(null)}
                className="text-xs font-semibold text-[#5A3520] underline cursor-pointer"
              >
                Edit Details
              </button>
              <button
                type="button"
                onClick={handleFinishAndClear}
                className="rounded-full bg-[#3B2012]/10 px-4 py-2 text-xs font-semibold text-[#3B2012] hover:bg-[#3B2012]/20 cursor-pointer"
              >
                Done &amp; Clear Bag
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
