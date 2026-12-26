import { useState } from 'react';
import {
  X,
  MessageCircle,
  Mail,
  Sparkles,
  CheckCircle2,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react';

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [mode, setMode] = useState('choose'); // 'choose' | 'whatsapp' | 'whatsapp-otp' | 'email' | 'gmail'
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const resetAndClose = () => {
    setMode('choose');
    setError('');
    setOtp('');
    onClose();
  };

  const handleWhatsAppSendOtp = (e) => {
    e.preventDefault();
    if (!/^[0-9+\s-]{10,15}$/.test(phone.trim())) {
      setError('Please enter a valid 10-digit WhatsApp number.');
      return;
    }
    setError('');
    setMode('whatsapp-otp');
  };

  const handleWhatsAppVerify = (e) => {
    e.preventDefault();
    if (otp.trim() !== '1234') {
      setError('Enter the demo OTP 1234 to verify.');
      return;
    }
    onLoginSuccess({
      name: name.trim() || 'Deccan Guest',
      phone: phone.trim(),
      email: '',
      provider: 'WhatsApp',
    });
    resetAndClose();
  };

  const handleEmailLogin = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    onLoginSuccess({
      name: name.trim() || email.split('@')[0],
      phone: '',
      email: email.trim(),
      provider: 'Email',
    });
    resetAndClose();
  };

  const handleGmailLogin = (e) => {
    e.preventDefault();
    const cleanEmail = email.trim() || 'guest@gmail.com';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid Gmail address.');
      return;
    }
    onLoginSuccess({
      name: name.trim() || cleanEmail.split('@')[0],
      phone: '',
      email: cleanEmail,
      provider: 'Google',
    });
    resetAndClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2012]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Sign in to Deccan Cocoa"
    >
      <div className="relative w-full max-w-md rounded-3xl border border-[#D4AF37]/40 bg-[#FCF8F5] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close sign in"
          className="absolute top-5 right-5 rounded-full p-2 text-[#5A3520] hover:bg-[#3B2012]/5 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {mode !== 'choose' && (
          <button
            type="button"
            onClick={() => {
              setMode(mode === 'whatsapp-otp' ? 'whatsapp' : 'choose');
              setError('');
            }}
            className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A3520] hover:text-[#3B2012] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>
        )}

        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#3B2012] text-[#D4AF37]">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Deccan Cocoa
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
              {mode === 'choose'
                ? 'Quick Sign In'
                : mode === 'whatsapp' || mode === 'whatsapp-otp'
                  ? 'Sign In with WhatsApp'
                  : mode === 'gmail'
                    ? 'Continue with Google'
                    : 'Sign In with Email'}
            </h2>
          </div>
        </div>

        <p className="mt-2 text-xs text-[#5A3520]">
          Sign in to auto-fill your Pune checkout details and track your handmade orders
          effortlessly.
        </p>

        {/* Choose Mode */}
        {mode === 'choose' && (
          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={() => setMode('gmail')}
              className="flex w-full items-center justify-center gap-3 rounded-full border border-[#3B2012]/15 bg-white px-5 py-3.5 text-sm font-semibold text-[#3B2012] shadow-xs transition hover:border-[#D4AF37] hover:shadow-md cursor-pointer"
            >
              <GoogleIcon />
              Continue with Google / Gmail
            </button>

            <button
              type="button"
              onClick={() => setMode('whatsapp')}
              className="flex w-full items-center justify-center gap-3 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:brightness-95 cursor-pointer"
            >
              <MessageCircle className="h-5 w-5" />
              Continue with WhatsApp OTP
            </button>

            <button
              type="button"
              onClick={() => setMode('email')}
              className="flex w-full items-center justify-center gap-3 rounded-full bg-[#3B2012] px-5 py-3.5 text-sm font-semibold text-[#FCF8F5] shadow-sm transition hover:bg-[#5A3520] cursor-pointer"
            >
              <Mail className="h-4 w-4 text-[#D4AF37]" />
              Continue with Email
            </button>
          </div>
        )}

        {/* WhatsApp Step 1 */}
        {mode === 'whatsapp' && (
          <form onSubmit={handleWhatsAppSendOtp} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3B2012]">
                Your Name (Optional)
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Ananya Kulkarni"
                className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-white px-3.5 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3B2012]">
                WhatsApp Number *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="98230 12345"
                className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-white px-3.5 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
            {error && <p className="text-xs text-red-600">{error}</p>}
            <button
              type="submit"
              className="w-full rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-95 cursor-pointer"
            >
              Send WhatsApp OTP
            </button>
          </form>
        )}

        {/* WhatsApp Step 2: OTP */}
        {mode === 'whatsapp-otp' && (
          <form onSubmit={handleWhatsAppVerify} className="mt-5 space-y-4">
            <div className="rounded-xl border border-[#D4AF37]/40 bg-white p-3 text-xs text-[#3B2012]">
              Demo OTP for <strong>{phone}</strong>:{' '}
              <span className="rounded bg-[#3B2012] px-2 py-0.5 font-bold text-[#D4AF37]">
                1234
              </span>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3B2012]">
                Enter 4-Digit OTP *
              </label>
              <input
                type="text"
                maxLength={4}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="1234"
                className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-white px-3.5 py-2.5 text-center text-lg font-bold tracking-[0.4em] text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
            {error && <p className="text-xs text-red-600">{error}</p>}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#3B2012] px-6 py-3 text-sm font-bold text-[#FCF8F5] shadow-sm transition hover:bg-[#5A3520] cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4 text-[#D4AF37]" />
              Verify &amp; Sign In
            </button>
          </form>
        )}

        {/* Email Login */}
        {mode === 'email' && (
          <form onSubmit={handleEmailLogin} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3B2012]">
                Full Name (Optional)
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Rohan Deshmukh"
                className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-white px-3.5 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3B2012]">
                Email Address *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-white px-3.5 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
            {error && <p className="text-xs text-red-600">{error}</p>}
            <button
              type="submit"
              className="w-full rounded-full bg-[#3B2012] px-6 py-3 text-sm font-bold text-[#FCF8F5] shadow-sm transition hover:bg-[#5A3520] cursor-pointer"
            >
              Sign In with Email
            </button>
          </form>
        )}

        {/* Gmail Login */}
        {mode === 'gmail' && (
          <form onSubmit={handleGmailLogin} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#3B2012]">
                Your Name (Optional)
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Priya Joshi"
                className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-white px-3.5 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#3B2012]">
                Google / Gmail Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="yourname@gmail.com"
                className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-white px-3.5 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
            {error && <p className="text-xs text-red-600">{error}</p>}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2.5 rounded-full border border-[#3B2012]/20 bg-white px-6 py-3 text-sm font-bold text-[#3B2012] shadow-sm transition hover:border-[#D4AF37] cursor-pointer"
            >
              <GoogleIcon />
              Continue as Gmail User
            </button>
          </form>
        )}

        <div className="mt-6 flex items-center gap-2 border-t border-[#3B2012]/10 pt-4 text-[11px] text-[#5A3520]/80">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#D4AF37]" />
          <span>No password needed. Your details stay saved locally on this device.</span>
        </div>
      </div>
    </div>
  );
}
