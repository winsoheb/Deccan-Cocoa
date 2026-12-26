const GOLD_SPECKS = [
  { left: '12%', top: '68%', delay: '0s', size: 'h-1.5 w-1.5' },
  { left: '26%', top: '42%', delay: '1.1s', size: 'h-1 w-1' },
  { left: '44%', top: '76%', delay: '2.2s', size: 'h-2 w-2' },
  { left: '62%', top: '34%', delay: '0.7s', size: 'h-1.5 w-1.5' },
  { left: '78%', top: '64%', delay: '1.8s', size: 'h-1 w-1' },
  { left: '88%', top: '48%', delay: '2.9s', size: 'h-1.5 w-1.5' },
];

export default function ChocolateFountainBg({ variant = 'hero' }) {
  const isSplash = variant === 'splash';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Modern Ambient Gradient Mesh Orbs */}
      <div
        className={`animate-orb-a absolute -top-24 -left-20 h-96 w-96 rounded-full blur-3xl ${
          isSplash ? 'bg-[#D4AF37]/20' : 'bg-[#D4AF37]/16'
        }`}
      />
      <div
        className={`animate-orb-b absolute top-1/4 -right-24 h-[28rem] w-[28rem] rounded-full blur-3xl ${
          isSplash ? 'bg-[#8E5A3D]/30' : 'bg-[#5A3520]/12'
        }`}
      />
      <div
        className={`animate-orb-a absolute -bottom-28 left-1/3 h-80 w-80 rounded-full blur-3xl ${
          isSplash ? 'bg-[#D4AF37]/15' : 'bg-[#D4AF37]/12'
        }`}
      />

      {/* Fluid Molten Chocolate Silk Waves */}
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        className={`absolute bottom-0 left-0 h-56 w-[108%] sm:h-72 ${
          isSplash ? 'opacity-45' : 'opacity-20'
        }`}
        fill="none"
      >
        <defs>
          <linearGradient id="silkCocoa1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3B2012" />
            <stop offset="55%" stopColor="#5A3520" />
            <stop offset="100%" stopColor="#261309" />
          </linearGradient>
          <linearGradient id="silkCocoa2" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#6F4229" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#3B2012" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        <path
          d="M0 240 C260 150, 480 310, 760 220 C1020 135, 1220 270, 1440 190 L1440 420 L0 420 Z"
          fill="url(#silkCocoa1)"
          className="animate-silk-wave-slow"
        />
        <path
          d="M0 295 C300 230, 560 365, 860 280 C1120 205, 1280 320, 1440 265 L1440 420 L0 420 Z"
          fill="url(#silkCocoa2)"
          className="animate-silk-wave"
        />
      </svg>

      {/* Subtle Floating Champagne-Gold Shimmer Particles */}
      {GOLD_SPECKS.map((speck, idx) => (
        <span
          key={idx}
          style={{ left: speck.left, top: speck.top, animationDelay: speck.delay }}
          className={`animate-shimmer-rise absolute rounded-full bg-[#D4AF37]/70 blur-[0.5px] ${speck.size}`}
        />
      ))}
    </div>
  );
}
