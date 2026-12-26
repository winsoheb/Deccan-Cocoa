import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  deliveryNote,
  onChangeDeliveryNote,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#3B2012]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      {/* Backdrop click */}
      <div className="flex-1" onClick={onClose} />

      {/* Drawer Panel */}
      <aside className="flex h-full w-full max-w-md flex-col bg-[#FCF8F5] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#3B2012]/10 bg-white px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#D4AF37]" />
            <h2 className="font-serif text-xl font-bold text-[#3B2012]">
              Your Hamper Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="rounded-full p-2 text-[#5A3520] transition hover:bg-[#3B2012]/5 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#3B2012]/5 text-[#D4AF37]">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <p className="mt-4 font-serif text-xl font-semibold text-[#3B2012]">
                Your bag is empty
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-[#5A3520]">
                Explore our festive boxes or craft your own signature chocolate bar.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full bg-[#3B2012] px-6 py-2.5 text-sm font-semibold text-[#FCF8F5] hover:bg-[#5A3520] cursor-pointer"
              >
                Browse Chocolates
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 rounded-2xl border border-[#3B2012]/10 bg-white p-4 shadow-xs"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-xl bg-[#F5EDE6] object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-base font-bold text-[#3B2012]">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#5A3520]/60 transition hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs leading-snug text-[#5A3520]/85">
                      {item.subtitle}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#3B2012]/15 bg-[#FCF8F5]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1 text-[#3B2012] hover:text-[#D4AF37] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-6 text-center text-xs font-bold text-[#3B2012]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="px-2.5 py-1 text-[#3B2012] hover:text-[#D4AF37] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-serif text-base font-bold text-[#3B2012]">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Delivery Note */}
              <div className="pt-2">
                <label
                  htmlFor="cart-delivery-note"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5A3520]"
                >
                  Delivery / Gift Note (Optional)
                </label>
                <textarea
                  id="cart-delivery-note"
                  rows={2}
                  value={deliveryNote}
                  onChange={(e) => onChangeDeliveryNote(e.target.value)}
                  placeholder="Any ribbon color preference, gift message, or gate instructions..."
                  className="mt-1.5 w-full rounded-xl border border-[#3B2012]/15 bg-white px-3.5 py-2.5 text-sm text-[#3B2012] placeholder-[#5A3520]/50 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#3B2012]/10 bg-white px-6 py-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#5A3520]">Subtotal</span>
              <span className="font-serif text-2xl font-bold text-[#3B2012]">
                ₹{subtotal}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#5A3520]/75">
              Pune local delivery charges (if any) confirmed upon area selection.
            </p>
            <button
              type="button"
              onClick={onProceedToCheckout}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#3B2012] px-6 py-3.5 text-sm font-semibold text-[#FCF8F5] shadow-md transition hover:bg-[#5A3520] cursor-pointer"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
