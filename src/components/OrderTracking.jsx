import { useState, useEffect } from 'react';
import {
  Search,
  CheckCircle2,
  Flame,
  Sparkles,
  Snowflake,
  Gift,
  Truck,
  MessageCircle,
  Clock,
  MapPin,
  ArrowRight,
  ArrowLeft,
  Package,
} from 'lucide-react';

export const ORDER_STAGES = [
  {
    id: 'confirmed',
    title: 'Order Confirmed',
    subtitle: 'Your handmade order is queued & fresh ingredients are reserved.',
    eta: 'Step 1 of 6',
    icon: CheckCircle2,
  },
  {
    id: 'tempering',
    title: 'Hand-Tempering Morde Cocoa',
    subtitle: 'Small-batch melting & tempering for that signature glossy snap.',
    eta: 'Step 2 of 6',
    icon: Flame,
  },
  {
    id: 'pouring',
    title: 'Hand-Poured & Garnished',
    subtitle: 'Poured into your selected mold with hand-placed nuts & toppings.',
    eta: 'Step 3 of 6',
    icon: Sparkles,
  },
  {
    id: 'cooling',
    title: 'Chilled Setting & Quality Check',
    subtitle: 'Slow-cooled for texture perfection and inspected by our chocolatier.',
    eta: 'Step 4 of 6',
    icon: Snowflake,
  },
  {
    id: 'packing',
    title: 'Hand-Packed & Ribboned',
    subtitle: 'Placed in your keepsake box with satin ribbon & personal sleeve note.',
    eta: 'Step 5 of 6',
    icon: Gift,
  },
  {
    id: 'delivered',
    title: 'Out for Pune Delivery / Delivered',
    subtitle: 'Dispatched with insulated care to your Pune delivery location.',
    eta: 'Step 6 of 6',
    icon: Truck,
  },
];

const SAMPLE_ORDER = {
  orderRef: 'DC-849210',
  name: 'Aarav Sharma',
  area: 'Viman Nagar',
  deliveryDate: 'Tomorrow, 4:00 PM – 6:00 PM',
  orderType: 'Personal',
  subtotal: 475,
  currentStage: 2,
  createdAt: 'Today, 10:30 AM',
  items: [
    {
      id: 'sample-1',
      name: 'Premium Assorted Box',
      subtitle: '8–12 Cavity Box • Dark Truffle, Roasted Nuts & Rose Pistachio',
      quantity: 1,
      price: 475,
    },
  ],
};

const WHATSAPP_NUMBER = '919823000000';

export default function OrderTracking({
  orders,
  activeOrderRef,
  onAdvanceStage,
  onNavigateHome,
  onOpenMyOrders,
}) {
  const [searchInput, setSearchInput] = useState(activeOrderRef || SAMPLE_ORDER.orderRef);
  const [selectedOrderRef, setSelectedOrderRef] = useState(
    activeOrderRef || SAMPLE_ORDER.orderRef
  );
  const [sampleStage, setSampleStage] = useState(SAMPLE_ORDER.currentStage);

  useEffect(() => {
    if (activeOrderRef) {
      setSearchInput(activeOrderRef);
      setSelectedOrderRef(activeOrderRef);
    }
  }, [activeOrderRef]);

  const matchedUserOrder = orders.find(
    (o) => o.orderRef.toUpperCase() === selectedOrderRef.trim().toUpperCase()
  );

  const isSample =
    !matchedUserOrder &&
    selectedOrderRef.trim().toUpperCase() === SAMPLE_ORDER.orderRef;

  const displayedOrder = matchedUserOrder
    ? matchedUserOrder
    : isSample
      ? { ...SAMPLE_ORDER, currentStage: sampleStage }
      : null;

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchInput.trim()) return;
    setSelectedOrderRef(searchInput.trim().toUpperCase());
  };

  const handleAdvance = () => {
    if (!displayedOrder) return;
    const nextStage = Math.min(displayedOrder.currentStage + 1, ORDER_STAGES.length - 1);
    if (matchedUserOrder) {
      onAdvanceStage(matchedUserOrder.orderRef, nextStage);
    } else if (isSample) {
      setSampleStage(nextStage);
    }
  };

  const handleResetDemo = () => {
    if (matchedUserOrder) {
      onAdvanceStage(matchedUserOrder.orderRef, 0);
    } else if (isSample) {
      setSampleStage(0);
    }
  };

  return (
    <section
      id="track-order"
      className="min-h-[78vh] bg-[#FCF8F5] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Top Navigation Controls */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 rounded-full border border-[#3B2012]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#3B2012] shadow-xs transition hover:border-[#D4AF37] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 text-[#D4AF37]" />
            Back to Home
          </button>

          {onOpenMyOrders && (
            <button
              type="button"
              onClick={onOpenMyOrders}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-white px-4 py-2 text-xs font-semibold text-[#3B2012] shadow-xs transition hover:border-[#D4AF37] cursor-pointer"
            >
              <Package className="h-3.5 w-3.5 text-[#D4AF37]" />
              View All My Orders
            </button>
          )}
        </div>

        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#5A3520]">
            <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
            Live Handmade Journey
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold text-[#3B2012] sm:text-4xl">
            Track Your Order from Kitchen to Doorstep
          </h2>
          <p className="mt-3 text-base text-[#5A3520]">
            Follow every handmade milestone — from tempering Morde cocoa in our Pune
            kitchen to ribboning your gift box and doorstep delivery.
          </p>
        </div>

        {/* Lookup Bar */}
        <form
          onSubmit={handleSearch}
          className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#5A3520]/60" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Enter Order ID (e.g., DC-849210)"
              aria-label="Order ID"
              className="w-full rounded-full border border-[#3B2012]/20 bg-white py-3 pr-4 pl-11 text-sm font-medium text-[#3B2012] placeholder-[#5A3520]/50 shadow-xs focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#3B2012] px-6 py-3 text-sm font-semibold text-[#FCF8F5] shadow-md transition hover:bg-[#5A3520] cursor-pointer"
          >
            Track Order
            <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
          </button>
        </form>

        {/* Quick Order Pills */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="text-[#5A3520]">Quick view:</span>
          <button
            type="button"
            onClick={() => {
              setSearchInput(SAMPLE_ORDER.orderRef);
              setSelectedOrderRef(SAMPLE_ORDER.orderRef);
            }}
            className={`rounded-full border px-3 py-1 font-semibold transition cursor-pointer ${
              selectedOrderRef === SAMPLE_ORDER.orderRef
                ? 'border-[#3B2012] bg-[#3B2012] text-[#D4AF37]'
                : 'border-[#3B2012]/15 bg-white text-[#5A3520] hover:border-[#D4AF37]'
            }`}
          >
            Demo #{SAMPLE_ORDER.orderRef}
          </button>
          {orders.map((order) => (
            <button
              key={order.orderRef}
              type="button"
              onClick={() => {
                setSearchInput(order.orderRef);
                setSelectedOrderRef(order.orderRef);
              }}
              className={`rounded-full border px-3 py-1 font-semibold transition cursor-pointer ${
                selectedOrderRef === order.orderRef
                  ? 'border-[#3B2012] bg-[#3B2012] text-[#D4AF37]'
                  : 'border-[#3B2012]/15 bg-white text-[#5A3520] hover:border-[#D4AF37]'
              }`}
            >
              Your Order #{order.orderRef}
            </button>
          ))}
        </div>

        {/* Timeline Card */}
        {displayedOrder ? (
          <div className="mt-10 rounded-3xl border border-[#D4AF37]/35 bg-white p-6 shadow-xl sm:p-8">
            {/* Order Summary Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#3B2012]/10 pb-6">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full bg-[#3B2012] px-3 py-1 text-xs font-bold text-[#D4AF37]">
                    #{displayedOrder.orderRef}
                  </span>
                  <span className="text-xs font-medium text-[#5A3520]">
                    Placed {displayedOrder.createdAt}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-bold text-[#3B2012]">
                  {displayedOrder.name} · {displayedOrder.orderType}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#5A3520]">
                  <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                  Delivery to <strong>{displayedOrder.area}, Pune</strong> · Target:{' '}
                  {displayedOrder.deliveryDate}
                </p>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-xs text-[#5A3520]">Order Total</p>
                <p className="font-serif text-2xl font-bold text-[#3B2012]">
                  ₹{displayedOrder.subtotal}
                </p>
                <p className="text-xs font-semibold text-emerald-700">
                  {ORDER_STAGES[displayedOrder.currentStage].title}
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-6">
              <div className="flex justify-between text-xs font-semibold text-[#5A3520]">
                <span>Craft Progress</span>
                <span>
                  {Math.round(
                    ((displayedOrder.currentStage + 1) / ORDER_STAGES.length) * 100
                  )}
                  % Complete
                </span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#F5EDE6]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#3B2012] via-[#5A3520] to-[#D4AF37] transition-all duration-500"
                  style={{
                    width: `${
                      ((displayedOrder.currentStage + 1) / ORDER_STAGES.length) * 100
                    }%`,
                  }}
                />
              </div>
            </div>

            {/* Vertical Timeline */}
            <ol className="mt-8 space-y-6">
              {ORDER_STAGES.map((stage, index) => {
                const Icon = stage.icon;
                const isCompleted = index < displayedOrder.currentStage;
                const isCurrent = index === displayedOrder.currentStage;
                const isPending = index > displayedOrder.currentStage;

                return (
                  <li key={stage.id} className="relative flex gap-4">
                    {/* Connector line */}
                    {index !== ORDER_STAGES.length - 1 && (
                      <span
                        aria-hidden="true"
                        className={`absolute top-10 left-5 -ml-px h-full w-0.5 ${
                          isCompleted ? 'bg-[#D4AF37]' : 'bg-[#3B2012]/15'
                        }`}
                      />
                    )}

                    {/* Node Icon */}
                    <div
                      className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                        isCompleted
                          ? 'border-[#D4AF37] bg-[#3B2012] text-[#D4AF37]'
                          : isCurrent
                            ? 'border-[#D4AF37] bg-[#D4AF37] text-[#3B2012] ring-4 ring-[#D4AF37]/25'
                            : 'border-[#3B2012]/15 bg-[#FCF8F5] text-[#5A3520]/40'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    {/* Stage Content */}
                    <div
                      className={`flex-1 rounded-2xl border p-4 transition-all ${
                        isCurrent
                          ? 'border-[#D4AF37] bg-[#FCF8F5] shadow-xs'
                          : isCompleted
                            ? 'border-[#3B2012]/10 bg-white'
                            : 'border-transparent bg-[#FCF8F5]/50 opacity-65'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-serif text-base font-bold text-[#3B2012]">
                          {stage.title}
                        </h4>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            isCompleted
                              ? 'bg-emerald-50 text-emerald-700'
                              : isCurrent
                                ? 'bg-[#3B2012] text-[#D4AF37]'
                                : 'bg-[#3B2012]/5 text-[#5A3520]'
                          }`}
                        >
                          {isCompleted
                            ? 'Completed'
                            : isCurrent
                              ? 'In Progress'
                              : 'Upcoming'}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#5A3520]">
                        {stage.subtitle}
                      </p>
                      {!isPending && (
                        <p className="mt-1.5 text-[11px] font-medium text-[#D4AF37]">
                          {stage.eta}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Footer Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#3B2012]/10 pt-6">
              <div className="flex flex-wrap items-center gap-2">
                {displayedOrder.currentStage < ORDER_STAGES.length - 1 ? (
                  <button
                    type="button"
                    onClick={handleAdvance}
                    className="rounded-full border border-[#3B2012]/20 bg-[#FCF8F5] px-4 py-2 text-xs font-semibold text-[#3B2012] transition hover:border-[#D4AF37] hover:bg-white cursor-pointer"
                  >
                    Simulate Next Stage →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleResetDemo}
                    className="rounded-full border border-[#3B2012]/20 bg-[#FCF8F5] px-4 py-2 text-xs font-semibold text-[#3B2012] transition hover:border-[#D4AF37] cursor-pointer"
                  >
                    Replay Timeline
                  </button>
                )}
              </div>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  `Hi Deccan Cocoa! Checking status for Order #${displayedOrder.orderRef} (${displayedOrder.name}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" />
                Ask Chocolatier on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-[#3B2012]/10 bg-white p-8 text-center shadow-sm">
            <p className="font-serif text-xl font-bold text-[#3B2012]">
              No order found for &ldquo;{selectedOrderRef}&rdquo;
            </p>
            <p className="mt-2 text-sm text-[#5A3520]">
              Try demo order{' '}
              <button
                type="button"
                onClick={() => {
                  setSearchInput(SAMPLE_ORDER.orderRef);
                  setSelectedOrderRef(SAMPLE_ORDER.orderRef);
                }}
                className="font-bold text-[#3B2012] underline decoration-[#D4AF37] cursor-pointer"
              >
                #{SAMPLE_ORDER.orderRef}
              </button>{' '}
              or place a new order in checkout to track it live.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
