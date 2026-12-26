import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';
import CustomBarBuilder from './components/CustomBarBuilder';
import BulkInquiry from './components/BulkInquiry';
import OrderTracking from './components/OrderTracking';
import TrustFooter from './components/TrustFooter';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';

const CART_STORAGE_KEY = 'deccan_cocoa_cart_v1';
const NOTE_STORAGE_KEY = 'deccan_cocoa_note_v1';
const ORDERS_STORAGE_KEY = 'deccan_cocoa_orders_v1';

export default function App() {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [deliveryNote, setDeliveryNote] = useState(() => {
    try {
      return localStorage.getItem(NOTE_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [activeOrderRef, setActiveOrderRef] = useState('');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(NOTE_STORAGE_KEY, deliveryNote);
    } catch {
      // Ignore storage quota errors
    }
  }, [deliveryNote]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const showToast = (msg) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(''), 4200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const handleAddToCart = (item) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    showToast(`Added "${item.name}" to your bag.`);
  };

  const handleUpdateQty = (id, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: nextQty } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderComplete = () => {
    setCartItems([]);
    setDeliveryNote('');
    setIsCheckoutOpen(false);
    showToast('Order bag cleared. Thank you for choosing Deccan Cocoa!');
  };

  const handleSaveOrder = (newOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
    setActiveOrderRef(newOrder.orderRef);
  };

  const handleAdvanceOrderStage = (orderRef, nextStage) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.orderRef === orderRef ? { ...order, currentStage: nextStage } : order
      )
    );
  };

  const handleTrackOrderFromCheckout = (orderRef) => {
    setActiveOrderRef(orderRef);
    setCartItems([]);
    setDeliveryNote('');
    setIsCheckoutOpen(false);
    const el = document.getElementById('track-order');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FCF8F5] text-[#3B2012]">
      <Navbar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main>
        <Hero />
        <ProductCatalog onAddToCart={handleAddToCart} />
        <CustomBarBuilder onAddToCart={handleAddToCart} />
        <BulkInquiry onShowToast={showToast} />
        <OrderTracking
          orders={orders}
          activeOrderRef={activeOrderRef}
          onAdvanceStage={handleAdvanceOrderStage}
        />
      </main>

      <TrustFooter />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        deliveryNote={deliveryNote}
        onChangeDeliveryNote={setDeliveryNote}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        deliveryNote={deliveryNote}
        onSaveOrder={handleSaveOrder}
        onTrackOrder={handleTrackOrderFromCheckout}
        onOrderComplete={handleOrderComplete}
        onShowToast={showToast}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-2xl border border-[#D4AF37]/50 bg-[#3B2012] px-4 py-3 text-sm font-medium text-[#FCF8F5] shadow-xl"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#D4AF37]" />
          <span className="flex-1">{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage('')}
            aria-label="Dismiss notification"
            className="text-[#FCF8F5]/70 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
