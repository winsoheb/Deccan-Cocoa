import { useState } from 'react';
import { ShoppingBag, Menu, X, User, LogOut, Lock } from 'lucide-react';

export default function Navbar({
  cartCount,
  onOpenCart,
  user,
  onOpenAuth,
  onLogout,
  onNavigate,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Catalog', href: '#catalog' },
    { label: 'Build Your Bar', href: '#custom-builder' },
    { label: 'Bulk & Corporate', href: '#bulk-inquiry' },
    { label: 'Reviews', href: '/reviews', isRoute: true },
    { label: 'Track Order', href: '/track-order', isRoute: true, isPrivate: true },
  ];

  const handleLinkClick = (e, link) => {
    setMobileOpen(false);
    if (link.isRoute) {
      e.preventDefault();
      onNavigate?.(link.href);
      return;
    }
    if (window.location.pathname !== '/') {
      e.preventDefault();
      onNavigate?.('/');
      setTimeout(() => {
        const id = link.href.replace('#', '');
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#3B2012]/10 bg-[#FCF8F5]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            if (window.location.pathname !== '/') {
              e.preventDefault();
              onNavigate?.('/');
            }
          }}
          className="group flex items-center gap-3"
        >
          <img
            src="/images/deccan-cocoa-logo.png"
            alt="Deccan Cocoa emblem logo"
            className="animate-logo-reveal h-11 w-11 rounded-full border border-[#D4AF37]/50 object-cover shadow-xs transition-transform duration-300 group-hover:scale-105"
          />
          <div>
            <span className="font-serif text-xl font-bold tracking-tight text-[#3B2012] sm:text-2xl">
              Deccan Cocoa
            </span>
            <p className="hidden text-[11px] font-medium uppercase tracking-[0.2em] text-[#5A3520] sm:block">
              Pune · Artisanal Chocolates
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link)}
              className="inline-flex items-center gap-1 text-sm font-medium text-[#5A3520] transition-colors hover:text-[#3B2012] hover:underline hover:decoration-[#D4AF37] hover:decoration-2 hover:underline-offset-8"
            >
              {link.isPrivate && !user && (
                <Lock className="h-3 w-3 text-[#D4AF37]" />
              )}
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          {user ? (
            <div className="hidden items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-white py-1.5 pr-3 pl-2 text-xs font-semibold text-[#3B2012] shadow-xs sm:inline-flex">
              <button
                type="button"
                onClick={() => onNavigate?.('/my-orders')}
                className="flex items-center gap-2 hover:text-[#5A3520] cursor-pointer"
                title="View My Orders"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#3B2012] text-[11px] font-bold text-[#D4AF37]">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <span className="max-w-24 truncate">{user.name}</span>
              </button>
              <button
                type="button"
                onClick={onLogout}
                title="Sign out"
                aria-label="Sign out"
                className="ml-1 text-[#5A3520]/70 hover:text-red-600 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden items-center gap-1.5 rounded-full border border-[#3B2012]/15 bg-white px-4 py-2 text-sm font-semibold text-[#3B2012] shadow-xs transition-all hover:border-[#D4AF37] hover:shadow-md sm:inline-flex cursor-pointer"
            >
              <User className="h-4 w-4 text-[#5A3520]" />
              <span>Sign In</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open shopping cart"
            className="relative inline-flex items-center gap-2 rounded-full border border-[#3B2012]/15 bg-white px-4 py-2 text-sm font-semibold text-[#3B2012] shadow-xs transition-all hover:border-[#D4AF37] hover:shadow-md cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 text-[#5A3520]" />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D4AF37] px-1.5 text-xs font-bold text-[#3B2012]">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-lg p-2 text-[#3B2012] hover:bg-[#3B2012]/5 md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#3B2012]/10 bg-[#FCF8F5] px-4 py-4 md:hidden">
          <nav className="flex flex-col space-y-3" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className="rounded-lg px-3 py-2 text-base font-medium text-[#3B2012] transition-colors hover:bg-[#3B2012]/5"
              >
                {link.label}
              </a>
            ))}
            <div className="border-t border-[#3B2012]/10 pt-3">
              {user ? (
                <div className="flex items-center justify-between px-3 py-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onNavigate?.('/my-orders');
                    }}
                    className="text-sm font-semibold text-[#3B2012] underline decoration-[#D4AF37] cursor-pointer"
                  >
                    My Orders ({user.name})
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onLogout();
                      setMobileOpen(false);
                    }}
                    className="text-xs font-semibold text-red-600 underline cursor-pointer"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#3B2012] px-4 py-2.5 text-sm font-semibold text-[#FCF8F5] cursor-pointer"
                >
                  <User className="h-4 w-4 text-[#D4AF37]" />
                  Sign In (WhatsApp / Email / Gmail)
                </button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
