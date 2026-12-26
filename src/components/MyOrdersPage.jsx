import {
  ArrowLeft,
  Package,
  Clock,
  MapPin,
  LogOut,
  UserCheck,
  ShoppingBag,
} from 'lucide-react';
import { ORDER_STAGES } from './OrderTracking';

export default function MyOrdersPage({
  user,
  orders,
  onTrackOrder,
  onNavigateHome,
  onLogout,
}) {
  return (
    <section className="min-h-[78vh] bg-[#FCF8F5] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 rounded-full border border-[#3B2012]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#3B2012] shadow-xs transition hover:border-[#D4AF37] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 text-[#D4AF37]" />
            Back to Home
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-4 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-50 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>

        {/* Profile Summary Card */}
        <div className="mt-8 rounded-3xl border border-[#D4AF37]/40 bg-[#3B2012] p-6 text-[#FCF8F5] shadow-xl sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#5A3520] font-serif text-2xl font-bold text-[#D4AF37]">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  <UserCheck className="h-3.5 w-3.5" />
                  Private Account · {user.provider}
                </span>
                <h1 className="font-serif text-2xl font-bold sm:text-3xl">
                  Welcome, {user.name}
                </h1>
                <p className="mt-0.5 text-xs text-[#FCF8F5]/75">
                  {user.email || user.phone || 'Pune Customer'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onTrackOrder('')}
              className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-bold text-[#3B2012] shadow-sm transition hover:bg-[#E8D28A] cursor-pointer"
            >
              <Clock className="h-4 w-4" />
              Open Live Order Tracker
            </button>
          </div>
        </div>

        {/* Orders List */}
        <div className="mt-10">
          <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
            Your Orders ({orders.length})
          </h2>

          {orders.length === 0 ? (
            <div className="mt-5 rounded-3xl border border-[#3B2012]/10 bg-white p-10 text-center shadow-xs">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FCF8F5] text-[#D4AF37]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="mt-4 font-serif text-xl font-bold text-[#3B2012]">
                No orders placed yet
              </p>
              <p className="mt-1.5 text-sm text-[#5A3520]">
                Explore our handmade festive boxes or craft a custom chocolate bar to
                place your first order.
              </p>
              <button
                type="button"
                onClick={onNavigateHome}
                className="mt-6 rounded-full bg-[#3B2012] px-6 py-3 text-sm font-semibold text-[#FCF8F5] hover:bg-[#5A3520] cursor-pointer"
              >
                Browse Chocolates
              </button>
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              {orders.map((order) => (
                <article
                  key={order.orderRef}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#3B2012]/10 bg-white p-6 shadow-xs sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full bg-[#3B2012] px-3 py-1 text-xs font-bold text-[#D4AF37]">
                        #{order.orderRef}
                      </span>
                      <span className="text-xs font-medium text-[#5A3520]">
                        {order.createdAt} · {order.orderType}
                      </span>
                    </div>
                    <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-[#3B2012]">
                      <Package className="h-4 w-4 text-[#D4AF37]" />
                      {order.items.map((i) => `${i.name} × ${i.quantity}`).join(', ')}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-[#5A3520]">
                      <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                      {order.area}, Pune · Status:{' '}
                      <strong className="text-emerald-700">
                        {ORDER_STAGES[order.currentStage]?.title}
                      </strong>
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <span className="font-serif text-2xl font-bold text-[#3B2012]">
                      ₹{order.subtotal}
                    </span>
                    <button
                      type="button"
                      onClick={() => onTrackOrder(order.orderRef)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#3B2012] px-4 py-2 text-xs font-semibold text-[#FCF8F5] transition hover:bg-[#5A3520] cursor-pointer"
                    >
                      <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
                      Track Live
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
