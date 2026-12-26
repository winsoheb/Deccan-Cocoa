import { useState } from 'react';
import {
  ShieldCheck,
  Lock,
  ArrowLeft,
  Package,
  Sliders,
  ShoppingBag,
  Plus,
  Trash2,
  RotateCcw,
  LogOut,
  Search,
  IndianRupee,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { ORDER_STAGES } from './OrderTracking';

const ADMIN_PIN = '2026';

export default function AdminPanel({
  orders,
  onUpdateOrderStage,
  builderConfig,
  onUpdateBuilderConfig,
  onResetBuilderConfig,
  products,
  onUpdateProducts,
  onResetProducts,
  onNavigateHome,
  onShowToast,
}) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem('deccan_cocoa_admin_auth') === 'true';
    } catch {
      return false;
    }
  });
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'customization' | 'products'
  const [orderSearch, setOrderSearch] = useState('');

  // New Topping Form
  const [newTopping, setNewTopping] = useState({
    name: '',
    price: '35',
    tag: 'Special',
    color: '#D4AF37',
  });

  // New Mold Form
  const [newMold, setNewMold] = useState({
    name: '',
    subtitle: '',
    weight: '100g',
    price: '25',
    shape: 'slab',
  });

  // New Packaging Form
  const [newPackaging, setNewPackaging] = useState({
    name: '',
    subtitle: '',
    price: '35',
    boxColor: '#3B2012',
    accentColor: '#D4AF37',
  });

  // New Message Preset Form
  const [newMessage, setNewMessage] = useState({
    occasion: 'Couples',
    text: '',
  });

  // New Product Form
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Festive Boxes',
    packSize: '6 Cavity Box',
    baseFlavor: 'Morde Dark & Milk',
    price: '250',
    priceRange: '₹220 – ₹280',
    description: '',
    badge: 'New',
  });

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (pinInput.trim() === ADMIN_PIN) {
      sessionStorage.setItem('deccan_cocoa_admin_auth', 'true');
      setIsAuthenticated(true);
      setPinError('');
      onShowToast('Signed in to Deccan Cocoa Admin.');
    } else {
      setPinError('Incorrect PIN. Use demo PIN 2026.');
    }
  };

  const handleAdminLogout = () => {
    sessionStorage.removeItem('deccan_cocoa_admin_auth');
    setIsAuthenticated(false);
    setPinInput('');
  };

  if (!isAuthenticated) {
    return (
      <section className="min-h-[80vh] bg-[#FCF8F5] py-16 sm:py-24">
        <div className="mx-auto max-w-md px-4">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 rounded-full border border-[#3B2012]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#3B2012] shadow-xs transition hover:border-[#D4AF37] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 text-[#D4AF37]" />
            Back to Storefront
          </button>

          <form
            onSubmit={handleAdminLogin}
            className="mt-8 rounded-3xl border border-[#D4AF37]/45 bg-white p-8 text-center shadow-xl"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#3B2012] text-[#D4AF37]">
              <Lock className="h-7 w-7" />
            </div>
            <span className="mt-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Deccan Cocoa Admin
            </span>
            <h1 className="mt-1 font-serif text-3xl font-bold text-[#3B2012]">
              Owner Console
            </h1>
            <p className="mt-2 text-xs text-[#5A3520]">
              Manage customer orders, live preparation stages, and custom chocolate
              builder options.
            </p>

            <div className="mt-4 rounded-xl border border-[#D4AF37]/40 bg-[#FCF8F5] p-2.5 text-xs text-[#3B2012]">
              Demo Admin PIN:{' '}
              <span className="rounded bg-[#3B2012] px-2 py-0.5 font-bold text-[#D4AF37]">
                2026
              </span>
            </div>

            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Enter Admin PIN"
              aria-label="Admin PIN"
              className="mt-4 w-full rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-4 py-3 text-center text-lg font-bold tracking-[0.35em] text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
            />
            {pinError && <p className="mt-2 text-xs text-red-600">{pinError}</p>}

            <button
              type="submit"
              className="mt-5 w-full rounded-full bg-[#3B2012] px-6 py-3.5 text-sm font-bold text-[#FCF8F5] shadow-md transition hover:bg-[#5A3520] cursor-pointer"
            >
              Unlock Admin Panel
            </button>
          </form>
        </div>
      </section>
    );
  }

  const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.subtotal) || 0), 0);
  const deliveredCount = orders.filter(
    (o) => o.currentStage === ORDER_STAGES.length - 1
  ).length;
  const activeCount = orders.length - deliveredCount;

  const filteredOrders = orders.filter((o) => {
    const q = orderSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      o.orderRef.toLowerCase().includes(q) ||
      o.name.toLowerCase().includes(q) ||
      o.area.toLowerCase().includes(q)
    );
  });

  // Handlers for Customization Studio
  const handleAddTopping = (e) => {
    e.preventDefault();
    if (!newTopping.name.trim()) return;
    const item = {
      id: `top-${Date.now()}`,
      name: newTopping.name.trim(),
      price: Number(newTopping.price) || 0,
      tag: newTopping.tag.trim() || 'Custom',
      color: newTopping.color,
    };
    onUpdateBuilderConfig({
      ...builderConfig,
      toppings: [...builderConfig.toppings, item],
    });
    setNewTopping({ name: '', price: '35', tag: 'Special', color: '#D4AF37' });
    onShowToast(`Added topping "${item.name}" to Custom Studio.`);
  };

  const handleDeleteTopping = (id) => {
    onUpdateBuilderConfig({
      ...builderConfig,
      toppings: builderConfig.toppings.filter((t) => t.id !== id),
    });
    onShowToast('Topping removed.');
  };

  const handleAddMold = (e) => {
    e.preventDefault();
    if (!newMold.name.trim()) return;
    const item = {
      id: `mold-${Date.now()}`,
      name: newMold.name.trim(),
      subtitle: newMold.subtitle.trim() || '100% handmade artisan mold',
      weight: newMold.weight.trim() || '100g',
      price: Number(newMold.price) || 0,
      shape: newMold.shape,
    };
    onUpdateBuilderConfig({
      ...builderConfig,
      molds: [...builderConfig.molds, item],
    });
    setNewMold({ name: '', subtitle: '', weight: '100g', price: '25', shape: 'slab' });
    onShowToast(`Added mold "${item.name}" to Custom Studio.`);
  };

  const handleDeleteMold = (id) => {
    if (builderConfig.molds.length <= 1) {
      onShowToast('At least one mold must remain active.');
      return;
    }
    onUpdateBuilderConfig({
      ...builderConfig,
      molds: builderConfig.molds.filter((m) => m.id !== id),
    });
    onShowToast('Mold removed.');
  };

  const handleAddPackaging = (e) => {
    e.preventDefault();
    if (!newPackaging.name.trim()) return;
    const item = {
      id: `pack-${Date.now()}`,
      name: newPackaging.name.trim(),
      subtitle: newPackaging.subtitle.trim() || 'Hand-packed luxury finish',
      price: Number(newPackaging.price) || 0,
      boxColor: newPackaging.boxColor,
      accentColor: newPackaging.accentColor,
      ribbonStyle: 'gold',
    };
    onUpdateBuilderConfig({
      ...builderConfig,
      packaging: [...builderConfig.packaging, item],
    });
    setNewPackaging({
      name: '',
      subtitle: '',
      price: '35',
      boxColor: '#3B2012',
      accentColor: '#D4AF37',
    });
    onShowToast(`Added packaging "${item.name}".`);
  };

  const handleDeletePackaging = (id) => {
    if (builderConfig.packaging.length <= 1) {
      onShowToast('At least one packaging option must remain active.');
      return;
    }
    onUpdateBuilderConfig({
      ...builderConfig,
      packaging: builderConfig.packaging.filter((p) => p.id !== id),
    });
    onShowToast('Packaging option removed.');
  };

  const handleAddMessagePreset = (e) => {
    e.preventDefault();
    if (!newMessage.text.trim()) return;
    const updated = builderConfig.messagePresets.map((group) =>
      group.occasion === newMessage.occasion
        ? { ...group, messages: [...group.messages, newMessage.text.trim()] }
        : group
    );
    onUpdateBuilderConfig({
      ...builderConfig,
      messagePresets: updated,
    });
    setNewMessage({ ...newMessage, text: '' });
    onShowToast(`Added message preset under ${newMessage.occasion}.`);
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name.trim()) return;
    const item = {
      id: `prod-${Date.now()}`,
      name: newProduct.name.trim(),
      category: newProduct.category,
      packSize: newProduct.packSize.trim() || 'Custom Box',
      baseFlavor: newProduct.baseFlavor.trim() || 'Morde Compound',
      price: Number(newProduct.price) || 200,
      priceRange: newProduct.priceRange.trim() || `₹${newProduct.price}`,
      description:
        newProduct.description.trim() ||
        '100% handmade in small batches in Pune with Morde compound chocolate.',
      image: '/images/classic-gift-box.png',
      badge: newProduct.badge.trim() || 'New',
    };
    onUpdateProducts([item, ...products]);
    setNewProduct({
      name: '',
      category: 'Festive Boxes',
      packSize: '6 Cavity Box',
      baseFlavor: 'Morde Dark & Milk',
      price: '250',
      priceRange: '₹220 – ₹280',
      description: '',
      badge: 'New',
    });
    onShowToast(`Added "${item.name}" to storefront catalog.`);
  };

  const handleDeleteProduct = (id) => {
    onUpdateProducts(products.filter((p) => p.id !== id));
    onShowToast('Product removed from catalog.');
  };

  return (
    <section className="min-h-[82vh] bg-[#FCF8F5] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-2 rounded-full border border-[#3B2012]/15 bg-white px-4 py-2 text-xs font-semibold text-[#3B2012] shadow-xs hover:border-[#D4AF37] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#D4AF37]" />
              View Storefront
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3B2012] px-3.5 py-1.5 text-xs font-semibold text-[#D4AF37]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin Console
            </span>
          </div>

          <button
            type="button"
            onClick={handleAdminLogout}
            className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Lock Admin
          </button>
        </div>

        {/* KPI Cards */}
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#3B2012]/10 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-[#5A3520]">
              <span>Total Orders</span>
              <Package className="h-4 w-4 text-[#D4AF37]" />
            </div>
            <p className="mt-2 font-serif text-3xl font-bold text-[#3B2012]">
              {orders.length}
            </p>
          </div>
          <div className="rounded-2xl border border-[#3B2012]/10 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-[#5A3520]">
              <span>Total Revenue</span>
              <IndianRupee className="h-4 w-4 text-[#D4AF37]" />
            </div>
            <p className="mt-2 font-serif text-3xl font-bold text-[#3B2012]">
              ₹{totalRevenue}
            </p>
          </div>
          <div className="rounded-2xl border border-[#3B2012]/10 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-[#5A3520]">
              <span>In Preparation</span>
              <Clock className="h-4 w-4 text-[#D4AF37]" />
            </div>
            <p className="mt-2 font-serif text-3xl font-bold text-[#3B2012]">
              {activeCount}
            </p>
          </div>
          <div className="rounded-2xl border border-[#3B2012]/10 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-[#5A3520]">
              <span>Delivered</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 font-serif text-3xl font-bold text-[#3B2012]">
              {deliveredCount}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-8 flex flex-wrap gap-2.5 border-b border-[#3B2012]/10 pb-4">
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-[#3B2012] text-[#D4AF37] shadow-md'
                : 'border border-[#3B2012]/15 bg-white text-[#5A3520] hover:border-[#D4AF37]'
            }`}
          >
            <Package className="h-4 w-4" />
            Orders ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('customization')}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition cursor-pointer ${
              activeTab === 'customization'
                ? 'bg-[#3B2012] text-[#D4AF37] shadow-md'
                : 'border border-[#3B2012]/15 bg-white text-[#5A3520] hover:border-[#D4AF37]'
            }`}
          >
            <Sliders className="h-4 w-4" />
            Customization Options
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('products')}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition cursor-pointer ${
              activeTab === 'products'
                ? 'bg-[#3B2012] text-[#D4AF37] shadow-md'
                : 'border border-[#3B2012]/15 bg-white text-[#5A3520] hover:border-[#D4AF37]'
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            Catalog Products ({products.length})
          </button>
        </div>

        {/* TAB 1: ORDERS */}
        {activeTab === 'orders' && (
          <div className="mt-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
                Customer Orders
              </h2>
              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5A3520]/60" />
                <input
                  type="text"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder="Search Order ID, name, area..."
                  className="w-full rounded-full border border-[#3B2012]/15 bg-white py-2 pr-4 pl-10 text-xs text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>

            {filteredOrders.length === 0 ? (
              <div className="mt-6 rounded-3xl border border-[#3B2012]/10 bg-white p-10 text-center">
                <p className="font-serif text-xl font-bold text-[#3B2012]">
                  No orders found
                </p>
                <p className="mt-1 text-sm text-[#5A3520]">
                  Orders placed from the storefront checkout will appear here
                  automatically.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                {filteredOrders.map((order) => (
                  <div
                    key={order.orderRef}
                    className="rounded-2xl border border-[#3B2012]/10 bg-white p-5 shadow-xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-[#3B2012] px-3 py-1 text-xs font-bold text-[#D4AF37]">
                            #{order.orderRef}
                          </span>
                          <span className="rounded-full bg-[#FCF8F5] px-2.5 py-0.5 text-xs font-semibold text-[#5A3520]">
                            {order.orderType}
                          </span>
                          <span className="text-xs text-[#5A3520]/75">
                            {order.createdAt}
                          </span>
                        </div>
                        <h3 className="mt-2 font-serif text-lg font-bold text-[#3B2012]">
                          {order.name} · {order.phone}
                        </h3>
                        <p className="text-xs text-[#5A3520]">
                          Area: <strong>{order.area}, Pune</strong> · Target Date:{' '}
                          <strong>{order.deliveryDate}</strong>
                        </p>
                        <ul className="mt-2 space-y-1 text-xs text-[#3B2012]/90">
                          {order.items.map((item, idx) => (
                            <li key={idx}>
                              • {item.name} ({item.subtitle}) × {item.quantity} — ₹
                              {item.price * item.quantity}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-col items-start gap-2 sm:items-end">
                        <span className="font-serif text-2xl font-bold text-[#3B2012]">
                          ₹{order.subtotal}
                        </span>
                        <label className="text-[11px] font-semibold uppercase tracking-wider text-[#5A3520]">
                          Update Live Stage
                        </label>
                        <select
                          value={order.currentStage}
                          onChange={(e) => {
                            onUpdateOrderStage(order.orderRef, Number(e.target.value));
                            onShowToast(
                              `Order #${order.orderRef} updated to "${
                                ORDER_STAGES[Number(e.target.value)].title
                              }"`
                            );
                          }}
                          className="rounded-xl border border-[#D4AF37] bg-[#FCF8F5] px-3 py-2 text-xs font-semibold text-[#3B2012] focus:outline-none"
                        >
                          {ORDER_STAGES.map((stage, idx) => (
                            <option key={stage.id} value={idx}>
                              {idx + 1}. {stage.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: CUSTOMIZATION OPTIONS */}
        {activeTab === 'customization' && (
          <div className="mt-7 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
                  Custom Chocolate Studio Options
                </h2>
                <p className="text-xs text-[#5A3520]">
                  Changes made here update the live &ldquo;Craft Your Handmade
                  Chocolate&rdquo; builder on the homepage immediately.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onResetBuilderConfig();
                  onShowToast('Customization options reset to defaults.');
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#3B2012]/20 bg-white px-4 py-2 text-xs font-semibold text-[#3B2012] hover:border-[#D4AF37] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Defaults
              </button>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              {/* Toppings Manager */}
              <div className="rounded-3xl border border-[#3B2012]/10 bg-white p-6 shadow-xs">
                <h3 className="font-serif text-xl font-bold text-[#3B2012]">
                  Toppings &amp; Add-ins ({builderConfig.toppings.length})
                </h3>
                <ul className="mt-4 space-y-2">
                  {builderConfig.toppings.map((t) => (
                    <li
                      key={t.id}
                      className="flex items-center justify-between rounded-xl border border-[#3B2012]/10 bg-[#FCF8F5] px-3.5 py-2.5 text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: t.color }}
                        />
                        <span className="font-semibold text-[#3B2012]">{t.name}</span>
                        <span className="text-[#5A3520]">
                          (+₹{t.price} · {t.tag})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteTopping(t.id)}
                        aria-label={`Remove ${t.name}`}
                        className="text-[#5A3520]/60 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
                <form onSubmit={handleAddTopping} className="mt-4 grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={newTopping.name}
                    onChange={(e) =>
                      setNewTopping({ ...newTopping, name: e.target.value })
                    }
                    placeholder="New topping name"
                    className="col-span-2 rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3 py-2 text-xs"
                  />
                  <input
                    type="number"
                    value={newTopping.price}
                    onChange={(e) =>
                      setNewTopping({ ...newTopping, price: e.target.value })
                    }
                    placeholder="Price (₹)"
                    className="rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={newTopping.tag}
                    onChange={(e) =>
                      setNewTopping({ ...newTopping, tag: e.target.value })
                    }
                    placeholder="Tag (e.g. Crunch)"
                    className="rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3 py-2 text-xs"
                  />
                  <button
                    type="submit"
                    className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#3B2012] py-2.5 text-xs font-semibold text-[#FCF8F5] hover:bg-[#5A3520] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5 text-[#D4AF37]" />
                    Add Topping
                  </button>
                </form>
              </div>

              {/* Molds Manager */}
              <div className="rounded-3xl border border-[#3B2012]/10 bg-white p-6 shadow-xs">
                <h3 className="font-serif text-xl font-bold text-[#3B2012]">
                  Chocolate Molds ({builderConfig.molds.length})
                </h3>
                <ul className="mt-4 space-y-2">
                  {builderConfig.molds.map((m) => (
                    <li
                      key={m.id}
                      className="flex items-center justify-between rounded-xl border border-[#3B2012]/10 bg-[#FCF8F5] px-3.5 py-2.5 text-xs"
                    >
                      <div>
                        <span className="font-semibold text-[#3B2012]">{m.name}</span>
                        <span className="ml-2 text-[#5A3520]">
                          ({m.weight} · {m.price === 0 ? 'Included' : `+₹${m.price}`})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteMold(m.id)}
                        aria-label={`Remove ${m.name}`}
                        className="text-[#5A3520]/60 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
                <form onSubmit={handleAddMold} className="mt-4 grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={newMold.name}
                    onChange={(e) => setNewMold({ ...newMold, name: e.target.value })}
                    placeholder="Mold name (e.g. Lotus Mold)"
                    className="col-span-2 rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={newMold.weight}
                    onChange={(e) => setNewMold({ ...newMold, weight: e.target.value })}
                    placeholder="Weight (e.g. 100g)"
                    className="rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3 py-2 text-xs"
                  />
                  <input
                    type="number"
                    value={newMold.price}
                    onChange={(e) => setNewMold({ ...newMold, price: e.target.value })}
                    placeholder="Extra Price (₹)"
                    className="rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3 py-2 text-xs"
                  />
                  <select
                    value={newMold.shape}
                    onChange={(e) => setNewMold({ ...newMold, shape: e.target.value })}
                    className="col-span-2 rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3 py-2 text-xs"
                  >
                    <option value="slab">Shape: Classic Bar Slab</option>
                    <option value="heart">Shape: Heart Pralines</option>
                    <option value="festive">Shape: Festive Modak/Diya</option>
                    <option value="diamond">Shape: Geometric Diamond</option>
                    <option value="bites">Shape: Mini Bites</option>
                  </select>
                  <button
                    type="submit"
                    className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#3B2012] py-2.5 text-xs font-semibold text-[#FCF8F5] hover:bg-[#5A3520] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5 text-[#D4AF37]" />
                    Add Mold
                  </button>
                </form>
              </div>

              {/* Packaging Manager */}
              <div className="rounded-3xl border border-[#3B2012]/10 bg-white p-6 shadow-xs">
                <h3 className="font-serif text-xl font-bold text-[#3B2012]">
                  Packaging &amp; Sleeves ({builderConfig.packaging.length})
                </h3>
                <ul className="mt-4 space-y-2">
                  {builderConfig.packaging.map((p) => (
                    <li
                      key={p.id}
                      className="flex items-center justify-between rounded-xl border border-[#3B2012]/10 bg-[#FCF8F5] px-3.5 py-2.5 text-xs"
                    >
                      <div>
                        <span className="font-semibold text-[#3B2012]">{p.name}</span>
                        <span className="ml-2 text-[#5A3520]">(+₹{p.price})</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeletePackaging(p.id)}
                        aria-label={`Remove ${p.name}`}
                        className="text-[#5A3520]/60 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
                <form
                  onSubmit={handleAddPackaging}
                  className="mt-4 grid grid-cols-2 gap-2"
                >
                  <input
                    type="text"
                    value={newPackaging.name}
                    onChange={(e) =>
                      setNewPackaging({ ...newPackaging, name: e.target.value })
                    }
                    placeholder="Packaging name (e.g. Velvet Box)"
                    className="col-span-2 rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={newPackaging.subtitle}
                    onChange={(e) =>
                      setNewPackaging({ ...newPackaging, subtitle: e.target.value })
                    }
                    placeholder="Short description"
                    className="rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3 py-2 text-xs"
                  />
                  <input
                    type="number"
                    value={newPackaging.price}
                    onChange={(e) =>
                      setNewPackaging({ ...newPackaging, price: e.target.value })
                    }
                    placeholder="Price (₹)"
                    className="rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3 py-2 text-xs"
                  />
                  <button
                    type="submit"
                    className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#3B2012] py-2.5 text-xs font-semibold text-[#FCF8F5] hover:bg-[#5A3520] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5 text-[#D4AF37]" />
                    Add Packaging
                  </button>
                </form>
              </div>

              {/* Message Presets Manager */}
              <div className="rounded-3xl border border-[#3B2012]/10 bg-white p-6 shadow-xs">
                <h3 className="font-serif text-xl font-bold text-[#3B2012]">
                  Add Sleeve Message Preset
                </h3>
                <p className="mt-1 text-xs text-[#5A3520]">
                  Add quick-select messages for Couples, Kids, Festive, or Corporate.
                </p>
                <form onSubmit={handleAddMessagePreset} className="mt-4 space-y-3">
                  <select
                    value={newMessage.occasion}
                    onChange={(e) =>
                      setNewMessage({ ...newMessage, occasion: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3 py-2.5 text-xs font-semibold text-[#3B2012]"
                  >
                    {builderConfig.messagePresets.map((g) => (
                      <option key={g.occasion} value={g.occasion}>
                        {g.occasion}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    maxLength={60}
                    value={newMessage.text}
                    onChange={(e) =>
                      setNewMessage({ ...newMessage, text: e.target.value })
                    }
                    placeholder='e.g., "Forever Sweet Together ♥"'
                    className="w-full rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3.5 py-2.5 text-xs text-[#3B2012]"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#3B2012] py-2.5 text-xs font-semibold text-[#FCF8F5] hover:bg-[#5A3520] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5 text-[#D4AF37]" />
                    Add Message Preset
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CATALOG PRODUCTS */}
        {activeTab === 'products' && (
          <div className="mt-7 grid gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
                  Active Storefront Products
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    onResetProducts();
                    onShowToast('Catalog products reset to defaults.');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#3B2012]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#3B2012] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              </div>
              {products.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-[#3B2012]/10 bg-white p-4 shadow-xs"
                >
                  <div>
                    <p className="font-serif text-base font-bold text-[#3B2012]">
                      {p.name}
                    </p>
                    <p className="text-xs text-[#5A3520]">
                      {p.category} · {p.packSize} · <strong>₹{p.price}</strong>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteProduct(p.id)}
                    aria-label={`Delete ${p.name}`}
                    className="rounded-full p-2 text-[#5A3520]/60 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5">
              <form
                onSubmit={handleAddProduct}
                className="rounded-3xl border border-[#D4AF37]/40 bg-white p-6 shadow-lg space-y-3"
              >
                <h3 className="font-serif text-xl font-bold text-[#3B2012]">
                  Add New Gift Box / Product
                </h3>
                <input
                  type="text"
                  value={newProduct.name}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, name: e.target.value })
                  }
                  placeholder="Product Name *"
                  className="w-full rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3.5 py-2.5 text-xs"
                />
                <select
                  value={newProduct.category}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, category: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3.5 py-2.5 text-xs"
                >
                  <option value="Festive Boxes">Festive Boxes</option>
                  <option value="Custom Bars">Custom Bars</option>
                  <option value="Kids Return Gifts">Kids Return Gifts</option>
                  <option value="Corporate & Wedding Hampers">
                    Corporate &amp; Wedding Hampers
                  </option>
                </select>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={newProduct.packSize}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, packSize: e.target.value })
                    }
                    placeholder="Pack Size"
                    className="rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3 py-2 text-xs"
                  />
                  <input
                    type="number"
                    value={newProduct.price}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, price: e.target.value })
                    }
                    placeholder="Price (₹)"
                    className="rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3 py-2 text-xs"
                  />
                </div>
                <textarea
                  rows={2}
                  value={newProduct.description}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, description: e.target.value })
                  }
                  placeholder="Short description..."
                  className="w-full rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3.5 py-2 text-xs"
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#3B2012] py-3 text-xs font-bold text-[#FCF8F5] hover:bg-[#5A3520] cursor-pointer"
                >
                  <Plus className="h-4 w-4 text-[#D4AF37]" />
                  Add Product to Catalog
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
