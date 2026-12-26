import { useMemo, useState } from 'react';
import {
  Check,
  Sparkles,
  ShoppingBag,
  PenLine,
  Eye,
  Gift,
  HandHeart,
} from 'lucide-react';
import {
  MOLD_OPTIONS,
  BASE_OPTIONS,
  TOPPING_OPTIONS,
  PACKAGING_OPTIONS,
  MESSAGE_PRESETS,
} from '../data/builderOptions';

function MoldIcon({ shape, active }) {
  const stroke = active ? '#D4AF37' : '#5A3520';
  if (shape === 'heart') {
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none">
        <path
          d="M18 30C18 30 6 22.5 6 13.5C6 9.5 9.2 6.5 13 6.5C15.4 6.5 17.2 7.8 18 9.5C18.8 7.8 20.6 6.5 23 6.5C26.8 6.5 30 9.5 30 13.5C30 22.5 18 30 18 30Z"
          stroke={stroke}
          strokeWidth="2"
          fill={active ? '#D4AF37' : 'none'}
          fillOpacity={active ? '0.2' : '0'}
        />
      </svg>
    );
  }
  if (shape === 'festive') {
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none">
        <path
          d="M18 6C15 11 10 15 10 21C10 25.4 13.6 29 18 29C22.4 29 26 25.4 26 21C26 15 21 11 18 6Z"
          stroke={stroke}
          strokeWidth="2"
          fill={active ? '#D4AF37' : 'none'}
          fillOpacity={active ? '0.2' : '0'}
        />
        <path d="M18 6V29" stroke={stroke} strokeWidth="1.2" strokeOpacity="0.6" />
      </svg>
    );
  }
  if (shape === 'diamond') {
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none">
        <polygon
          points="18,5 31,14 26,30 10,30 5,14"
          stroke={stroke}
          strokeWidth="2"
          fill={active ? '#D4AF37' : 'none'}
          fillOpacity={active ? '0.2' : '0'}
        />
        <polyline points="5,14 18,19 31,14" stroke={stroke} strokeWidth="1.2" />
      </svg>
    );
  }
  if (shape === 'bites') {
    return (
      <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none">
        <circle cx="12" cy="12" r="4.5" stroke={stroke} strokeWidth="1.8" />
        <circle cx="24" cy="12" r="4.5" stroke={stroke} strokeWidth="1.8" />
        <circle cx="12" cy="24" r="4.5" stroke={stroke} strokeWidth="1.8" />
        <circle cx="24" cy="24" r="4.5" stroke={stroke} strokeWidth="1.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none">
      <rect
        x="6"
        y="8"
        width="24"
        height="20"
        rx="3"
        stroke={stroke}
        strokeWidth="2"
        fill={active ? '#D4AF37' : 'none'}
        fillOpacity={active ? '0.18' : '0'}
      />
      <line x1="14" y1="8" x2="14" y2="28" stroke={stroke} strokeWidth="1.2" />
      <line x1="22" y1="8" x2="22" y2="28" stroke={stroke} strokeWidth="1.2" />
      <line x1="6" y1="18" x2="30" y2="18" stroke={stroke} strokeWidth="1.2" />
    </svg>
  );
}

const TOPPING_COORDS = [
  { x: 58, y: 52, r: 5 },
  { x: 112, y: 44, r: 4.5 },
  { x: 168, y: 60, r: 5 },
  { x: 224, y: 48, r: 4.5 },
  { x: 84, y: 98, r: 5 },
  { x: 145, y: 92, r: 4.5 },
  { x: 200, y: 105, r: 5 },
  { x: 245, y: 90, r: 4 },
  { x: 70, y: 138, r: 4.5 },
  { x: 132, y: 134, r: 5 },
  { x: 186, y: 140, r: 4.5 },
  { x: 232, y: 130, r: 5 },
];

function LiveChocolatePreview({
  mold,
  base,
  toppings,
  packaging,
  personalNote,
  previewMode,
}) {
  if (previewMode === 'packaged') {
    return (
      <div className="relative flex h-56 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-b from-[#2A150B] to-[#1C0D06] p-4 shadow-inner">
        <svg viewBox="0 0 300 185" className="h-full w-full max-w-[290px]">
          <defs>
            <linearGradient id="boxGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={packaging.boxColor} />
              <stop offset="100%" stopColor="#1A0C05" />
            </linearGradient>
            <linearGradient id="ribbonGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={packaging.accentColor} />
              <stop offset="50%" stopColor="#FFF0B8" />
              <stop offset="100%" stopColor={packaging.accentColor} />
            </linearGradient>
          </defs>
          {/* Gift Box */}
          <rect
            x="22"
            y="20"
            width="256"
            height="145"
            rx="14"
            fill="url(#boxGrad)"
            stroke={packaging.accentColor}
            strokeWidth="2"
          />
          {/* Inner Foil Border */}
          <rect
            x="30"
            y="28"
            width="240"
            height="129"
            rx="10"
            fill="none"
            stroke={packaging.accentColor}
            strokeOpacity="0.35"
            strokeDasharray="4 3"
          />
          {/* Sleeve or Ribbon */}
          {packaging.ribbonStyle === 'corporate' ||
          packaging.ribbonStyle === 'playful' ? (
            <rect
              x="22"
              y="64"
              width="256"
              height="56"
              fill="url(#ribbonGrad)"
              fillOpacity="0.92"
            />
          ) : (
            <>
              <rect x="136" y="20" width="28" height="145" fill="url(#ribbonGrad)" />
              <rect x="22" y="80" width="256" height="24" fill="url(#ribbonGrad)" />
              <circle
                cx="150"
                cy="92"
                r="16"
                fill={packaging.boxColor}
                stroke={packaging.accentColor}
                strokeWidth="2"
              />
              <circle cx="150" cy="92" r="7" fill={packaging.accentColor} />
            </>
          )}

          {/* Custom Note Tag */}
          <rect
            x="55"
            y="72"
            width="190"
            height="40"
            rx="8"
            fill="#FCF8F5"
            stroke={packaging.accentColor}
            strokeWidth="1.5"
          />
          <text
            x="150"
            y="89"
            textAnchor="middle"
            fill="#3B2012"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="1.5"
          >
            DECCAN COCOA · HANDMADE
          </text>
          <text
            x="150"
            y="104"
            textAnchor="middle"
            fill="#5A3520"
            fontSize="9.5"
            fontStyle="italic"
          >
            {personalNote.trim()
              ? `"${personalNote.trim().slice(0, 28)}"`
              : `${mold.name.split(' ')[0]} · ${packaging.name.split(' ')[0]}`}
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-56 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-b from-[#2A150B] to-[#1C0D06] p-4 shadow-inner">
      <svg viewBox="0 0 300 185" className="h-full w-full max-w-[290px]">
        <defs>
          <linearGradient id="chocGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={base.highlight} />
            <stop offset="50%" stopColor={base.swatch} />
            <stop offset="100%" stopColor={base.shadow} />
          </linearGradient>
        </defs>

        {/* Mold Shape Silhouettes */}
        {mold.shape === 'slab' && (
          <g>
            <rect
              x="26"
              y="22"
              width="248"
              height="140"
              rx="14"
              fill="url(#chocGrad)"
              stroke="#D4AF37"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            {[0, 1, 2, 3].map((col) =>
              [0, 1].map((row) => (
                <rect
                  key={`${col}-${row}`}
                  x={38 + col * 58}
                  y={34 + row * 60}
                  width="50"
                  height="52"
                  rx="6"
                  fill={base.swatch}
                  stroke={base.highlight}
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                />
              ))
            )}
          </g>
        )}

        {mold.shape === 'heart' && (
          <g>
            {[0, 1, 2].map((col) =>
              [0, 1].map((row) => (
                <g
                  key={`${col}-${row}`}
                  transform={`translate(${46 + col * 78}, ${26 + row * 72}) scale(1.7)`}
                >
                  <path
                    d="M18 30C18 30 6 22.5 6 13.5C6 9.5 9.2 6.5 13 6.5C15.4 6.5 17.2 7.8 18 9.5C18.8 7.8 20.6 6.5 23 6.5C26.8 6.5 30 9.5 30 13.5C30 22.5 18 30 18 30Z"
                    fill="url(#chocGrad)"
                    stroke="#D4AF37"
                    strokeOpacity="0.45"
                    strokeWidth="0.9"
                  />
                </g>
              ))
            )}
          </g>
        )}

        {mold.shape === 'festive' && (
          <g>
            {[0, 1, 2].map((col) =>
              [0, 1].map((row) => (
                <g
                  key={`${col}-${row}`}
                  transform={`translate(${48 + col * 78}, ${24 + row * 74}) scale(1.75)`}
                >
                  <path
                    d="M18 4C14 10 9 14 9 20.5C9 25.5 13 29 18 29C23 29 27 25.5 27 20.5C27 14 22 10 18 4Z"
                    fill="url(#chocGrad)"
                    stroke="#D4AF37"
                    strokeOpacity="0.5"
                    strokeWidth="0.9"
                  />
                  <path
                    d="M18 5V28"
                    stroke={base.highlight}
                    strokeWidth="0.8"
                    strokeOpacity="0.7"
                  />
                </g>
              ))
            )}
          </g>
        )}

        {mold.shape === 'diamond' && (
          <g>
            <polygon
              points="150,18 272,56 244,164 56,164 28,56"
              fill="url(#chocGrad)"
              stroke="#D4AF37"
              strokeOpacity="0.5"
              strokeWidth="1.5"
            />
            <polyline
              points="28,56 150,92 272,56"
              fill="none"
              stroke={base.highlight}
              strokeWidth="1.5"
            />
            <line
              x1="150"
              y1="18"
              x2="150"
              y2="164"
              stroke={base.highlight}
              strokeWidth="1.2"
            />
            <line
              x1="56"
              y1="164"
              x2="150"
              y2="92"
              stroke={base.highlight}
              strokeWidth="1.2"
            />
            <line
              x1="244"
              y1="164"
              x2="150"
              y2="92"
              stroke={base.highlight}
              strokeWidth="1.2"
            />
          </g>
        )}

        {mold.shape === 'bites' && (
          <g>
            {[0, 1, 2, 3].map((col) =>
              [0, 1].map((row) => (
                <circle
                  key={`${col}-${row}`}
                  cx={62 + col * 58}
                  cy={60 + row * 66}
                  r="24"
                  fill="url(#chocGrad)"
                  stroke="#D4AF37"
                  strokeOpacity="0.5"
                  strokeWidth="1.4"
                />
              ))
            )}
          </g>
        )}

        {/* Hand-placed Toppings scattered visually */}
        {toppings.map((topping, tIdx) =>
          TOPPING_COORDS.filter((_, cIdx) => cIdx % toppings.length === tIdx).map(
            (pt, pIdx) => (
              <g key={`${topping.id}-${pIdx}`}>
                <ellipse
                  cx={pt.x}
                  cy={pt.y}
                  rx={pt.r + 2}
                  ry={pt.r - 1}
                  transform={`rotate(${(pIdx * 37 + tIdx * 23) % 180} ${pt.x} ${pt.y})`}
                  fill={topping.color}
                  stroke="#FCF8F5"
                  strokeOpacity="0.35"
                  strokeWidth="0.6"
                />
              </g>
            )
          )
        )}

        {/* Subtle Gloss Sheen */}
        <path
          d="M45 32 Q150 22 255 34"
          stroke="#FFFFFF"
          strokeOpacity="0.16"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      <span className="absolute bottom-2.5 right-3 rounded-full bg-[#3B2012]/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#D4AF37] border border-[#D4AF37]/30">
        {mold.weight} · Handmade
      </span>
    </div>
  );
}

export default function CustomBarBuilder({ builderConfig, onAddToCart }) {
  const moldOptions = builderConfig?.molds || MOLD_OPTIONS;
  const baseOptions = builderConfig?.bases || BASE_OPTIONS;
  const toppingOptions = builderConfig?.toppings || TOPPING_OPTIONS;
  const packagingOptions = builderConfig?.packaging || PACKAGING_OPTIONS;
  const messagePresets = builderConfig?.messagePresets || MESSAGE_PRESETS;

  const [selectedMoldId, setSelectedMoldId] = useState(moldOptions[0]?.id || '');
  const [selectedBaseId, setSelectedBaseId] = useState(baseOptions[0]?.id || '');
  const [selectedToppings, setSelectedToppings] = useState([
    'roasted-almonds',
    'rose-pistachio',
  ]);
  const [selectedPackagingId, setSelectedPackagingId] = useState(
    packagingOptions[0]?.id || ''
  );
  const [personalNote, setPersonalNote] = useState('');
  const [noteOccasion, setNoteOccasion] = useState(
    messagePresets[0]?.occasion || 'Couples'
  );
  const [previewMode, setPreviewMode] = useState('craft');

  const selectedMold = useMemo(
    () => moldOptions.find((m) => m.id === selectedMoldId) || moldOptions[0],
    [moldOptions, selectedMoldId]
  );

  const selectedBase = useMemo(
    () => baseOptions.find((b) => b.id === selectedBaseId) || baseOptions[0],
    [baseOptions, selectedBaseId]
  );

  const selectedPackaging = useMemo(
    () =>
      packagingOptions.find((p) => p.id === selectedPackagingId) ||
      packagingOptions[0],
    [packagingOptions, selectedPackagingId]
  );

  const activeToppings = useMemo(
    () => toppingOptions.filter((t) => selectedToppings.includes(t.id)),
    [toppingOptions, selectedToppings]
  );

  const totalPrice = useMemo(() => {
    const toppingsSum = activeToppings.reduce((sum, t) => sum + t.price, 0);
    return (
      selectedMold.price +
      selectedBase.price +
      toppingsSum +
      selectedPackaging.price
    );
  }, [selectedMold, selectedBase, activeToppings, selectedPackaging]);

  const toggleTopping = (id) => {
    setSelectedToppings((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddCustomBar = () => {
    const toppingNames =
      activeToppings.length > 0
        ? activeToppings.map((t) => t.name).join(', ')
        : 'Pure Hand-Tempered Chocolate';
    const notePart = personalNote.trim()
      ? ` • Note: "${personalNote.trim()}"`
      : '';

    onAddToCart({
      id: `custom-${selectedMold.id}-${selectedBase.id}-${[...selectedToppings].sort().join('_')}-${selectedPackaging.id}-${personalNote.trim()}`,
      name: `Handmade ${selectedMold.name.replace(' Mold', '')}`,
      subtitle: `${selectedBase.name} • ${toppingNames} • ${selectedPackaging.name}${notePart}`,
      price: totalPrice,
      image: '/images/artisanal-signature-bar.png',
      isCustom: true,
    });
  };

  return (
    <section
      id="custom-builder"
      className="border-y border-[#3B2012]/10 bg-gradient-to-b from-[#F5EDE6]/80 to-[#FCF8F5] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#5A3520] shadow-xs">
            <HandHeart className="h-3.5 w-3.5 text-[#D4AF37]" />
            Interactive Chocolatier Studio
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold text-[#3B2012] sm:text-4xl lg:text-5xl">
            Craft Your Handmade Chocolate
          </h2>
          <p className="mt-3 text-base text-[#5A3520]">
            Design every detail just as our Pune chocolatiers pour it by hand — choose
            your mold silhouette, Morde chocolate base, hand-placed toppings, and
            luxury gift packaging.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Steps Column */}
          <div className="space-y-7 lg:col-span-7">
            {/* Step 1: Mold Selection */}
            <div className="rounded-3xl border border-[#3B2012]/10 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl font-bold text-[#3B2012]">
                  1. Choose Your Chocolate Mold
                </h3>
                <span className="rounded-full bg-[#FCF8F5] px-3 py-1 text-xs font-semibold text-[#5A3520]">
                  Hand-Poured
                </span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {moldOptions.map((mold) => {
                  const active = mold.id === selectedMoldId;
                  return (
                    <button
                      key={mold.id}
                      type="button"
                      onClick={() => {
                        setSelectedMoldId(mold.id);
                        setPreviewMode('craft');
                      }}
                      className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#D4AF37] bg-[#FCF8F5] ring-2 ring-[#D4AF37]/40'
                          : 'border-[#3B2012]/10 bg-white hover:border-[#3B2012]/30'
                      }`}
                    >
                      <div className="shrink-0 rounded-xl bg-[#3B2012]/5 p-1.5">
                        <MoldIcon shape={mold.shape} active={active} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-[#3B2012]">
                            {mold.name}
                          </p>
                          <span className="text-xs font-bold text-[#5A3520]">
                            {mold.price === 0 ? 'Included' : `+₹${mold.price}`}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#5A3520]/80">
                          {mold.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Base */}
            <div className="rounded-3xl border border-[#3B2012]/10 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl font-bold text-[#3B2012]">
                  2. Choose Hand-Tempered Base
                </h3>
                <span className="rounded-full bg-[#FCF8F5] px-3 py-1 text-xs font-semibold text-[#5A3520]">
                  Morde Quality
                </span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {baseOptions.map((base) => {
                  const active = base.id === selectedBaseId;
                  return (
                    <button
                      key={base.id}
                      type="button"
                      onClick={() => {
                        setSelectedBaseId(base.id);
                        setPreviewMode('craft');
                      }}
                      className={`flex flex-col rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#D4AF37] bg-[#FCF8F5] ring-2 ring-[#D4AF37]/40'
                          : 'border-[#3B2012]/10 bg-white hover:border-[#3B2012]/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="h-7 w-7 rounded-full border border-[#D4AF37]/60 shadow-inner"
                          style={{ backgroundColor: base.swatch }}
                        />
                        <span className="text-sm font-bold text-[#3B2012]">
                          ₹{base.price}
                        </span>
                      </div>
                      <p className="mt-3 text-sm font-semibold text-[#3B2012]">
                        {base.name}
                      </p>
                      <p className="mt-1 text-xs text-[#5A3520]/80">
                        {base.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Toppings */}
            <div className="rounded-3xl border border-[#3B2012]/10 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl font-bold text-[#3B2012]">
                  3. Hand-Placed Toppings &amp; Add-ins
                </h3>
                <span className="rounded-full bg-[#FCF8F5] px-3 py-1 text-xs font-semibold text-[#5A3520]">
                  Multi-select
                </span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                {toppingOptions.map((topping) => {
                  const selected = selectedToppings.includes(topping.id);
                  return (
                    <button
                      key={topping.id}
                      type="button"
                      onClick={() => {
                        toggleTopping(topping.id);
                        setPreviewMode('craft');
                      }}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all cursor-pointer ${
                        selected
                          ? 'border-[#D4AF37] bg-[#FCF8F5] ring-1 ring-[#D4AF37]'
                          : 'border-[#3B2012]/10 bg-white hover:border-[#3B2012]/30'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                          style={{ backgroundColor: topping.color }}
                        />
                        <div>
                          <p className="text-sm font-semibold text-[#3B2012]">
                            {topping.name}
                          </p>
                          <p className="text-xs text-[#5A3520]">
                            +₹{topping.price} · {topping.tag}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                          selected
                            ? 'border-[#3B2012] bg-[#3B2012] text-[#D4AF37]'
                            : 'border-[#3B2012]/25 bg-white'
                        }`}
                      >
                        {selected && <Check className="h-3.5 w-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Packaging */}
            <div className="rounded-3xl border border-[#3B2012]/10 bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl font-bold text-[#3B2012]">
                  4. Hand-Packed Gift Box &amp; Sleeve
                </h3>
                <span className="rounded-full bg-[#FCF8F5] px-3 py-1 text-xs font-semibold text-[#5A3520]">
                  Luxury Finish
                </span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {packagingOptions.map((pack) => {
                  const active = pack.id === selectedPackagingId;
                  return (
                    <button
                      key={pack.id}
                      type="button"
                      onClick={() => {
                        setSelectedPackagingId(pack.id);
                        setPreviewMode('packaged');
                      }}
                      className={`flex items-start justify-between rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#D4AF37] bg-[#FCF8F5] ring-2 ring-[#D4AF37]/40'
                          : 'border-[#3B2012]/10 bg-white hover:border-[#3B2012]/30'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#3B2012]">
                          {pack.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#5A3520]/80">
                          {pack.subtitle}
                        </p>
                      </div>
                      <span className="ml-3 shrink-0 text-sm font-bold text-[#3B2012]">
                        +₹{pack.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 5: Personal Note */}
            <div className="rounded-3xl border border-[#3B2012]/10 bg-white p-6 shadow-xs">
              <label
                htmlFor="custom-bar-note"
                className="flex items-center gap-2 font-serif text-xl font-bold text-[#3B2012]"
              >
                <PenLine className="h-5 w-5 text-[#D4AF37]" />
                5. Personal Note / Sleeve Label (Optional)
              </label>
              <p className="mt-1 text-xs text-[#5A3520]">
                Pick a quick message for Couples, Kids, Festive, or Corporate gifting — or
                type your own (max 60 characters).
              </p>

              {/* Occasion Tabs */}
              <div className="mt-4 flex flex-wrap gap-2">
                {messagePresets.map((group) => {
                  const active = group.occasion === noteOccasion;
                  return (
                    <button
                      key={group.occasion}
                      type="button"
                      onClick={() => setNoteOccasion(group.occasion)}
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold transition cursor-pointer ${
                        active
                          ? 'bg-[#3B2012] text-[#D4AF37]'
                          : 'border border-[#3B2012]/15 bg-[#FCF8F5] text-[#5A3520] hover:border-[#D4AF37]'
                      }`}
                    >
                      {group.occasion}
                    </button>
                  );
                })}
              </div>

              {/* Quick-fill Message Chips */}
              <div className="mt-3 flex flex-wrap gap-2">
                {(
                  messagePresets.find((g) => g.occasion === noteOccasion)?.messages ||
                  []
                ).map((msg) => (
                  <button
                    key={msg}
                    type="button"
                    onClick={() => {
                      setPersonalNote(msg);
                      setPreviewMode('packaged');
                    }}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                      personalNote === msg
                        ? 'border-[#D4AF37] bg-[#FCF8F5] font-semibold text-[#3B2012] ring-1 ring-[#D4AF37]'
                        : 'border-[#3B2012]/15 bg-white text-[#5A3520] hover:border-[#D4AF37] hover:text-[#3B2012]'
                    }`}
                  >
                    + {msg}
                  </button>
                ))}
              </div>

              <input
                id="custom-bar-note"
                type="text"
                maxLength={60}
                value={personalNote}
                onChange={(e) => setPersonalNote(e.target.value)}
                onFocus={() => setPreviewMode('packaged')}
                placeholder='e.g., "Happy Birthday Aarav!" or "Made for Each Other ♥"'
                className="mt-4 w-full rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-4 py-3 text-sm text-[#3B2012] placeholder-[#5A3520]/50 focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
              />
            </div>
          </div>

          {/* Right Live Studio Preview */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-[#D4AF37]/40 bg-[#3B2012] p-6 text-[#FCF8F5] shadow-2xl">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Live Studio Preview
                  </span>
                  <h3 className="mt-0.5 font-serif text-2xl font-bold">
                    How Your Creation Looks
                  </h3>
                </div>
              </div>

              {/* View Mode Switcher */}
              <div className="mt-4 grid grid-cols-2 gap-2 rounded-full bg-black/25 p-1">
                <button
                  type="button"
                  onClick={() => setPreviewMode('craft')}
                  className={`flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-semibold transition cursor-pointer ${
                    previewMode === 'craft'
                      ? 'bg-[#D4AF37] text-[#3B2012] shadow-xs'
                      : 'text-[#FCF8F5]/80 hover:text-white'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  Chocolate Craft
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('packaged')}
                  className={`flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-semibold transition cursor-pointer ${
                    previewMode === 'packaged'
                      ? 'bg-[#D4AF37] text-[#3B2012] shadow-xs'
                      : 'text-[#FCF8F5]/80 hover:text-white'
                  }`}
                >
                  <Gift className="h-3.5 w-3.5" />
                  Gift Packaging
                </button>
              </div>

              {/* Real-time SVG Visual */}
              <div className="mt-4">
                <LiveChocolatePreview
                  mold={selectedMold}
                  base={selectedBase}
                  toppings={activeToppings}
                  packaging={selectedPackaging}
                  personalNote={personalNote}
                  previewMode={previewMode}
                />
              </div>

              {/* Breakdown */}
              <dl className="mt-5 space-y-2.5 border-t border-white/15 pt-4 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-[#FCF8F5]/75">Mold</dt>
                  <dd className="text-right font-medium">
                    {selectedMold.name}{' '}
                    {selectedMold.price > 0 && `(+₹${selectedMold.price})`}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#FCF8F5]/75">Base</dt>
                  <dd className="text-right font-medium">
                    {selectedBase.name} (₹{selectedBase.price})
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#FCF8F5]/75">
                    Toppings ({activeToppings.length})
                  </dt>
                  <dd className="text-right font-medium">
                    {activeToppings.length > 0
                      ? activeToppings.map((t) => t.name).join(', ')
                      : 'Pure Chocolate'}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#FCF8F5]/75">Packaging</dt>
                  <dd className="text-right font-medium">
                    {selectedPackaging.name} (+₹{selectedPackaging.price})
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex items-baseline justify-between border-t border-white/15 pt-4">
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#FCF8F5]/70">
                    Handcrafted Total
                  </span>
                  <p className="text-[11px] text-[#D4AF37]">
                    Made fresh to order in Pune
                  </p>
                </div>
                <span className="font-serif text-3xl font-bold text-[#D4AF37]">
                  ₹{totalPrice}
                </span>
              </div>

              <button
                type="button"
                onClick={handleAddCustomBar}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3.5 text-sm font-bold text-[#3B2012] shadow-md transition-all hover:bg-[#E8D28A] active:scale-98 cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                Add Handmade Creation to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
