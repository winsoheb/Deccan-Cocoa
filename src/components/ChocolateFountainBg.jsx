export default function ChocolateFountainBg({ variant = 'hero' }) {
  const isDark = variant === 'splash';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${
        isDark ? 'opacity-30' : 'opacity-25'
      }`}
    >
      <svg
        viewBox="0 0 1200 720"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id="fountainDark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6F4229" />
            <stop offset="50%" stopColor="#3B2012" />
            <stop offset="100%" stopColor="#241108" />
          </linearGradient>
          <linearGradient id="fountainGloss" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#8E5A3D" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#3B2012" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Central Chocolate Fountain Tiers (Right-center aesthetic) */}
        <g transform="translate(650 40)">
          {/* Top Spire */}
          <path
            d="M220 40 C205 60, 195 85, 195 110 L245 110 C245 85, 235 60, 220 40 Z"
            fill="url(#fountainDark)"
          />
          {/* Tier 1 Bowl */}
          <ellipse cx="220" cy="145" rx="95" ry="26" fill="url(#fountainDark)" />
          {/* Cascading Streams Tier 1 -> Tier 2 */}
          <path
            d="M135 148 C130 190, 118 220, 115 260"
            stroke="#5A3520"
            strokeWidth="18"
            strokeLinecap="round"
            className="animate-choc-flow"
          />
          <path
            d="M185 156 C182 195, 178 225, 175 265"
            stroke="#3B2012"
            strokeWidth="22"
            strokeLinecap="round"
            className="animate-choc-flow-slow"
          />
          <path
            d="M255 156 C258 195, 262 225, 265 265"
            stroke="#3B2012"
            strokeWidth="22"
            strokeLinecap="round"
            className="animate-choc-flow"
          />
          <path
            d="M305 148 C310 190, 322 220, 325 260"
            stroke="#5A3520"
            strokeWidth="18"
            strokeLinecap="round"
            className="animate-choc-flow-slow"
          />
          <path
            d="M220 158 L220 268"
            stroke="url(#fountainGloss)"
            strokeWidth="10"
            strokeLinecap="round"
            className="animate-choc-flow"
          />

          {/* Tier 2 Bowl */}
          <ellipse
            cx="220"
            cy="275"
            rx="155"
            ry="34"
            fill="url(#fountainDark)"
            className="animate-choc-wave"
          />
          {/* Cascading Streams Tier 2 -> Tier 3 */}
          <path
            d="M80 282 C72 340, 58 385, 52 440"
            stroke="#5A3520"
            strokeWidth="24"
            strokeLinecap="round"
            className="animate-choc-flow-slow"
          />
          <path
            d="M150 295 C144 350, 136 390, 130 445"
            stroke="#3B2012"
            strokeWidth="28"
            strokeLinecap="round"
            className="animate-choc-flow"
          />
          <path
            d="M220 300 L220 452"
            stroke="#6F4229"
            strokeWidth="26"
            strokeLinecap="round"
            className="animate-choc-flow-slow"
          />
          <path
            d="M290 295 C296 350, 304 390, 310 445"
            stroke="#3B2012"
            strokeWidth="28"
            strokeLinecap="round"
            className="animate-choc-flow"
          />
          <path
            d="M360 282 C368 340, 382 385, 388 440"
            stroke="#5A3520"
            strokeWidth="24"
            strokeLinecap="round"
            className="animate-choc-flow-slow"
          />

          {/* Tier 3 Grand Basin */}
          <ellipse cx="220" cy="462" rx="215" ry="44" fill="url(#fountainDark)" />
          <ellipse
            cx="220"
            cy="456"
            rx="195"
            ry="32"
            stroke="#D4AF37"
            strokeOpacity="0.45"
            strokeWidth="2"
          />

          {/* Pedestal Base */}
          <path
            d="M165 504 L275 504 L305 620 L135 620 Z"
            fill="url(#fountainDark)"
          />
        </g>

        {/* Ambient Flowing Cocoa Ribbons across Left Side */}
        <path
          d="M-40 160 C160 240, 280 90, 480 210 C620 295, 760 150, 960 240"
          stroke="#5A3520"
          strokeOpacity="0.22"
          strokeWidth="12"
          strokeLinecap="round"
          className="animate-choc-flow-slow"
        />
        <path
          d="M-20 520 C190 430, 340 590, 560 480"
          stroke="#D4AF37"
          strokeOpacity="0.25"
          strokeWidth="5"
          strokeLinecap="round"
          className="animate-choc-flow"
        />
      </svg>
    </div>
  );
}
