import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import Navbar from './components/Navbar';
import SplashLoader from './components/SplashLoader';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';
import CustomBarBuilder from './components/CustomBarBuilder';
import BulkInquiry from './components/BulkInquiry';
import OrderTracking from './components/OrderTracking';
import TrustFooter from './components/TrustFooter';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import AuthModal from './components/AuthModal';
import {
  TermsPage,
  PrivacyPage,
  ShippingRefundPage,
} from './components/LegalPages';
import ReviewsPage, { INITIAL_REVIEWS } from './components/ReviewsPage';
import PrivateRouteGate from './components/PrivateRouteGate';
import MyOrdersPage from './components/MyOrdersPage';
import AdminPanel from './components/AdminPanel';
import { PRODUCTS as DEFAULT_PRODUCTS } from './data/products';
import {
  MOLD_OPTIONS as DEFAULT_MOLDS,
  BASE_OPTIONS as DEFAULT_BASES,
  TOPPING_OPTIONS as DEFAULT_TOPPINGS,
  PACKAGING_OPTIONS as DEFAULT_PACKAGING,
  MESSAGE_PRESETS as DEFAULT_MESSAGE_PRESETS,
} from './data/builderOptions';

const CART_STORAGE_KEY = 'deccan_cocoa_cart_v1';
const NOTE_STORAGE_KEY = 'deccan_cocoa_note_v1';
const ORDERS_STORAGE_KEY = 'deccan_cocoa_orders_v1';
const USER_STORAGE_KEY = 'deccan_cocoa_user_v1';
const REVIEWS_STORAGE_KEY = 'deccan_cocoa_reviews_v1';
const BUILDER_STORAGE_KEY = 'deccan_cocoa_builder_config_v1';
const PRODUCTS_STORAGE_KEY = 'deccan_cocoa_products_v1';

const DEFAULT_BUILDER_CONFIG = {
  molds: DEFAULT_MOLDS,
  bases: DEFAULT_BASES,
  toppings: DEFAULT_TOPPINGS,
  packaging: DEFAULT_PACKAGING,
  messagePresets: DEFAULT_MESSAGE_PRESETS,
};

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
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(USER_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });
  const [builderConfig, setBuilderConfig] = useState(() => {
    try {
      const saved = localStorage.getItem(BUILDER_STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_BUILDER_CONFIG;
    } catch {
      return DEFAULT_BUILDER_CONFIG;
    }
  });
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_PRODUCTS;
    } catch {
      return DEFAULT_PRODUCTS;
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState(
    () => window.location.pathname || '/'
  );
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path) => {
    if (path !== currentPath) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [reviews]);

  useEffect(() => {
    try {
      localStorage.setItem(BUILDER_STORAGE_KEY, JSON.stringify(builderConfig));
    } catch {
      // Ignore storage quota errors
    }
  }, [builderConfig]);

  useEffect(() => {
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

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
    navigateTo('/track-order');
  };

  const handleLoginSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    showToast(`Welcome, ${loggedInUser.name}! Signed in via ${loggedInUser.provider}.`);
  };

  const handleLogout = () => {
    setUser(null);
    showToast('Signed out successfully.');
  };

  const handleAddReview = (newReview) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const isSubPage =
    currentPath === '/terms-and-conditions' ||
    currentPath === '/privacy-policy' ||
    currentPath === '/shipping-and-refund-policy' ||
    currentPath === '/reviews' ||
    currentPath === '/track-order' ||
    currentPath === '/my-orders' ||
    currentPath === '/admin';

  return (
    <div className="min-h-screen bg-[#FCF8F5] text-[#3B2012]">
      <SplashLoader />
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        user={user}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
        onNavigate={navigateTo}
      />

      <main>
        {currentPath === '/terms-and-conditions' ? (
          <TermsPage
            onNavigateHome={() => navigateTo('/')}
            onNavigate={navigateTo}
          />
        ) : currentPath === '/privacy-policy' ? (
          <PrivacyPage
            onNavigateHome={() => navigateTo('/')}
            onNavigate={navigateTo}
          />
        ) : currentPath === '/shipping-and-refund-policy' ? (
          <ShippingRefundPage
            onNavigateHome={() => navigateTo('/')}
            onNavigate={navigateTo}
          />
        ) : currentPath === '/reviews' ? (
          <ReviewsPage
            reviews={reviews}
            onAddReview={handleAddReview}
            onNavigateHome={() => navigateTo('/')}
            onShowToast={showToast}
          />
        ) : currentPath === '/track-order' ? (
          <PrivateRouteGate
            user={user}
            title="Track Your Handmade Order"
            description="Order tracking is private to your account. Sign in with WhatsApp, Email, or Google to view your live kitchen-to-doorstep timeline."
            onOpenAuth={() => setIsAuthOpen(true)}
            onNavigateHome={() => navigateTo('/')}
          >
            <OrderTracking
              orders={orders}
              activeOrderRef={activeOrderRef}
              onAdvanceStage={handleAdvanceOrderStage}
              onNavigateHome={() => navigateTo('/')}
              onOpenMyOrders={() => navigateTo('/my-orders')}
            />
          </PrivateRouteGate>
        ) : currentPath === '/my-orders' ? (
          <PrivateRouteGate
            user={user}
            title="My Orders & Account"
            description="Sign in with WhatsApp, Email, or Google to view your personal order history and saved details."
            onOpenAuth={() => setIsAuthOpen(true)}
            onNavigateHome={() => navigateTo('/')}
          >
            <MyOrdersPage
              user={user}
              orders={orders}
              onTrackOrder={(ref) => {
                if (ref) setActiveOrderRef(ref);
                navigateTo('/track-order');
              }}
              onNavigateHome={() => navigateTo('/')}
              onLogout={() => {
                handleLogout();
                navigateTo('/');
              }}
            />
          </PrivateRouteGate>
        ) : currentPath === '/admin' ? (
          <AdminPanel
            orders={orders}
            onUpdateOrderStage={handleAdvanceOrderStage}
            builderConfig={builderConfig}
            onUpdateBuilderConfig={setBuilderConfig}
            onResetBuilderConfig={() => setBuilderConfig(DEFAULT_BUILDER_CONFIG)}
            products={products}
            onUpdateProducts={setProducts}
            onResetProducts={() => setProducts(DEFAULT_PRODUCTS)}
            onNavigateHome={() => navigateTo('/')}
            onShowToast={showToast}
          />
        ) : (
          <>
            <Hero />
            <ProductCatalog products={products} onAddToCart={handleAddToCart} />
            <CustomBarBuilder
              builderConfig={builderConfig}
              onAddToCart={handleAddToCart}
            />
            <BulkInquiry onShowToast={showToast} />
          </>
        )}
      </main>

      <TrustFooter onNavigate={navigateTo} showTrust={!isSubPage} user={user} />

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
        user={user}
        onOpenAuth={() => {
          setIsCheckoutOpen(false);
          setIsAuthOpen(true);
        }}
        onNavigatePolicy={(path) => {
          setIsCheckoutOpen(false);
          navigateTo(path);
        }}
        onSaveOrder={handleSaveOrder}
        onTrackOrder={handleTrackOrderFromCheckout}
        onOrderComplete={handleOrderComplete}
        onShowToast={showToast}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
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
