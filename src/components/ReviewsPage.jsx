import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Star,
  CheckCircle2,
  MapPin,
  MessageSquarePlus,
  Sparkles,
} from 'lucide-react';
import { PUNE_AREAS } from '../data/products';

const REVIEW_CATEGORIES = [
  'All',
  'Festive Boxes',
  'Custom Bars',
  'Kids Return Gifts',
  'Corporate & Wedding',
];

export const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Ananya Kulkarni',
    area: 'Viman Nagar',
    category: 'Kids Return Gifts',
    product: 'Kids Birthday Return Gift Pack (25 Boxes)',
    rating: 5,
    date: 'December 2026',
    comment:
      'Ordered 25 personalized birthday return gift packs for my son’s party. Every box was hand-tied neatly with his name tag, and the kids loved the choco-chip milk bars!',
    verified: true,
  },
  {
    id: 'rev-2',
    name: 'Rohan & Neha Deshmukh',
    area: 'Koregaon Park',
    category: 'Corporate & Wedding',
    product: 'Corporate / Wedding Hamper (40 Boxes)',
    rating: 5,
    date: 'December 2026',
    comment:
      'We chose Deccan Cocoa for our wedding mehendi favors. The champagne-gold packaging looked truly royal, and guests could taste the freshness of roasted almonds and rose pistachio.',
    verified: true,
  },
  {
    id: 'rev-3',
    name: 'Siddharth Joshi',
    area: 'Kharadi',
    category: 'Corporate & Wedding',
    product: 'Corporate Monogram Sleeve Hampers',
    rating: 5,
    date: 'November 2026',
    comment:
      'Ordered 30 custom logo hampers for our IT team in Kharadi. Seamless WhatsApp coordination, zero melting on delivery, and super responsive service.',
    verified: true,
  },
  {
    id: 'rev-4',
    name: 'Meera Patwardhan',
    area: 'Kothrud',
    category: 'Custom Bars',
    product: 'No Added Sugar Dark Custom Bar',
    rating: 5,
    date: 'November 2026',
    comment:
      'Finally found a home-based chocolatier in Pune who makes a genuinely rich No Added Sugar dark chocolate bar with roasted hazelnuts. You can tell it is 100% handmade.',
    verified: true,
  },
  {
    id: 'rev-5',
    name: 'Priya & Vikram Nair',
    area: 'Wakad',
    category: 'Festive Boxes',
    product: 'Premium Assorted Box (12 Cavity)',
    rating: 5,
    date: 'November 2026',
    comment:
      'Gifted the 12-cavity assortment box to family for a housewarming. The satin finish on the chocolates and the gold-foiled box felt like a luxury boutique brand.',
    verified: true,
  },
  {
    id: 'rev-6',
    name: 'Aditi Gokhale',
    area: 'Lohegaon',
    category: 'Festive Boxes',
    product: 'Mini Festive Box (4 Cavity)',
    rating: 4,
    date: 'December 2026',
    comment:
      'Lovely 4-cavity box at ₹150! Super fresh and delivered on time to Lohegaon. Will definitely order the 6-cavity classic box next time.',
    verified: true,
  },
];

function StarRow({ rating, size = 'h-4 w-4' }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${size} ${
            star <= rating
              ? 'fill-[#D4AF37] text-[#D4AF37]'
              : 'fill-transparent text-[#3B2012]/20'
          }`}
        />
      ))}
    </div>
  );
}

export default function ReviewsPage({
  reviews,
  onAddReview,
  onNavigateHome,
  onShowToast,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [form, setForm] = useState({
    name: '',
    area: PUNE_AREAS[1],
    category: 'Festive Boxes',
    product: '',
    rating: 5,
    comment: '',
  });
  const [error, setError] = useState('');

  const avgRating = useMemo(() => {
    if (reviews.length === 0) return '5.0';
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const filteredReviews =
    selectedCategory === 'All'
      ? reviews
      : reviews.filter((r) => r.category === selectedCategory);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.comment.trim()) {
      setError('Please enter your name and your review.');
      return;
    }

    onAddReview({
      id: `rev-${Date.now()}`,
      name: form.name.trim(),
      area: form.area,
      category: form.category,
      product: form.product.trim() || form.category,
      rating: form.rating,
      date: 'Just now',
      comment: form.comment.trim(),
      verified: false,
    });

    setForm({
      name: '',
      area: PUNE_AREAS[1],
      category: 'Festive Boxes',
      product: '',
      rating: 5,
      comment: '',
    });
    setError('');
    onShowToast('Thank you! Your review has been published.');
  };

  return (
    <div className="min-h-[80vh] bg-[#FCF8F5] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Back Button */}
        <button
          type="button"
          onClick={onNavigateHome}
          className="inline-flex items-center gap-2 rounded-full border border-[#3B2012]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#3B2012] shadow-xs transition hover:border-[#D4AF37] hover:shadow-md cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 text-[#D4AF37]" />
          Back to Home
        </button>

        {/* Header + Rating Summary */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#5A3520]">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              Pune Customer Love
            </span>
            <h1 className="mt-3 font-serif text-3xl font-bold text-[#3B2012] sm:text-5xl">
              Customer Reviews &amp; Stories
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#5A3520]">
              Hear from families, brides, parents, and corporate teams across Pune who
              celebrated their moments with Deccan Cocoa&apos;s 100% handmade chocolates.
            </p>
          </div>

          <div className="rounded-3xl border border-[#D4AF37]/40 bg-[#3B2012] p-6 text-[#FCF8F5] shadow-xl lg:col-span-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
                  Average Rating
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-serif text-5xl font-bold text-[#FCF8F5]">
                    {avgRating}
                  </span>
                  <span className="text-sm text-[#FCF8F5]/70">/ 5.0</span>
                </div>
                <div className="mt-2">
                  <StarRow rating={5} size="h-5 w-5" />
                </div>
              </div>
              <div className="text-right">
                <p className="font-serif text-3xl font-bold text-[#D4AF37]">
                  {reviews.length}
                </p>
                <p className="text-xs text-[#FCF8F5]/80">Verified &amp; Guest Reviews</p>
                <p className="mt-2 text-[11px] text-[#D4AF37]">
                  100% Handmade in Pune
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          className="mt-10 flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="Filter reviews by category"
        >
          {REVIEW_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer sm:text-sm ${
                  active
                    ? 'bg-[#3B2012] text-[#D4AF37] shadow-md'
                    : 'border border-[#3B2012]/15 bg-white text-[#5A3520] hover:border-[#D4AF37]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Reviews Grid + Write a Review Sidebar */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Reviews List */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {filteredReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-[#3B2012]/10 bg-white p-6 shadow-xs transition hover:border-[#D4AF37]/50 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <StarRow rating={review.rating} />
                    <span className="text-xs text-[#5A3520]/70">{review.date}</span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#3B2012]/90">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                <div className="mt-5 border-t border-[#3B2012]/10 pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-serif text-base font-bold text-[#3B2012]">
                      {review.name}
                    </p>
                    {review.verified && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3 w-3" />
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="mt-1 flex items-center gap-1 text-xs text-[#5A3520]">
                    <MapPin className="h-3 w-3 text-[#D4AF37]" />
                    {review.area}, Pune · {review.product}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Write a Review Form */}
          <div className="lg:col-span-4">
            <form
              onSubmit={handleSubmit}
              className="sticky top-24 rounded-3xl border border-[#D4AF37]/40 bg-white p-6 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <MessageSquarePlus className="h-5 w-5 text-[#D4AF37]" />
                <h2 className="font-serif text-xl font-bold text-[#3B2012]">
                  Share Your Experience
                </h2>
              </div>
              <p className="mt-1 text-xs text-[#5A3520]">
                Ordered from Deccan Cocoa? Leave a quick rating and note below.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#3B2012]">
                    Your Rating *
                  </label>
                  <div className="mt-1.5 flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setForm({ ...form, rating: star })}
                        aria-label={`Rate ${star} stars`}
                        className="rounded-md p-1 transition hover:scale-110 cursor-pointer"
                      >
                        <Star
                          className={`h-6 w-6 ${
                            star <= form.rating
                              ? 'fill-[#D4AF37] text-[#D4AF37]'
                              : 'text-[#3B2012]/25'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3B2012]">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g., Sneha Kulkarni"
                    className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3.5 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#3B2012]">
                      Pune Area
                    </label>
                    <select
                      value={form.area}
                      onChange={(e) => setForm({ ...form, area: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3 py-2.5 text-xs text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
                    >
                      {PUNE_AREAS.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#3B2012]">
                      Category
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3 py-2.5 text-xs text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
                    >
                      {REVIEW_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3B2012]">
                    Box / Bar Ordered (Optional)
                  </label>
                  <input
                    type="text"
                    value={form.product}
                    onChange={(e) => setForm({ ...form, product: e.target.value })}
                    placeholder="e.g., Classic 6-Cavity Box"
                    className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3.5 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3B2012]">
                    Your Review *
                  </label>
                  <textarea
                    rows={3}
                    value={form.comment}
                    onChange={(e) => setForm({ ...form, comment: e.target.value })}
                    placeholder="Tell us about the taste, freshness, and packaging..."
                    className="mt-1 w-full rounded-xl border border-[#3B2012]/20 bg-[#FCF8F5] px-3.5 py-2.5 text-sm text-[#3B2012] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                {error && <p className="text-xs text-red-600">{error}</p>}

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#3B2012] px-6 py-3 text-sm font-bold text-[#FCF8F5] shadow-md transition hover:bg-[#5A3520] cursor-pointer"
                >
                  Publish Review
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
