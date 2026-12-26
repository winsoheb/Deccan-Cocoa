import { useState } from 'react';
import { Plus, Package, Sparkles } from 'lucide-react';
import { CATEGORIES, PRODUCTS as DEFAULT_PRODUCTS } from '../data/products';

export default function ProductCatalog({ products = DEFAULT_PRODUCTS, onAddToCart }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <section id="catalog" className="bg-[#FCF8F5] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#5A3520]">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            Small-Batch · 100% Handmade
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold text-[#3B2012] sm:text-4xl lg:text-5xl">
            Handcrafted Gift Boxes &amp; Hampers
          </h2>
          <p className="mt-3 text-base text-[#5A3520]">
            Zero factory lines — every box and bar is hand-tempered, hand-poured into
            artisanal molds, and hand-packed to order in Pune.
          </p>

          {/* 3-Pillar Handmade Craft Strip */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-[#3B2012]/10 bg-white px-5 py-2.5 text-xs font-medium text-[#3B2012] shadow-xs">
            <span>1. Hand-Tempered Morde Cocoa</span>
            <span className="text-[#D4AF37]">•</span>
            <span>2. Hand-Placed Roasted Nuts</span>
            <span className="text-[#D4AF37]">•</span>
            <span>3. Hand-Tied Satin Ribbons</span>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Product categories"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all cursor-pointer ${isActive
                    ? 'bg-[#3B2012] text-[#FCF8F5] shadow-md'
                    : 'border border-[#3B2012]/15 bg-white text-[#5A3520] hover:border-[#D4AF37] hover:text-[#3B2012]'
                  }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#3B2012]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-xl"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F5EDE6]">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {product.badge && (
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-[#3B2012]/90 px-3 py-1 text-xs font-semibold text-[#D4AF37] backdrop-blur-xs">
                    {product.badge}
                  </span>
                )}
                <span className="absolute bottom-3.5 right-3.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#3B2012] shadow-xs">
                  {product.priceRange}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs font-medium text-[#5A3520]">
                  <Package className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>{product.packSize}</span>
                </div>

                <h3 className="mt-2 font-serif text-xl font-bold text-[#3B2012]">
                  {product.name}
                </h3>

                <p className="mt-1 text-xs font-medium text-[#D4AF37]">
                  Base: {product.baseFlavor}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#5A3520]/90">
                  {product.description}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-[#3B2012]/10 pt-4">
                  <div>
                    <span className="text-xs text-[#5A3520]">Price</span>
                    <p className="font-serif text-2xl font-bold text-[#3B2012]">
                      ₹{product.price}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onAddToCart({
                        id: product.id,
                        name: product.name,
                        subtitle: `${product.packSize} • ${product.baseFlavor}`,
                        price: product.price,
                        image: product.image,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#3B2012] px-5 py-2.5 text-sm font-semibold text-[#FCF8F5] transition-all hover:bg-[#5A3520] active:scale-95 cursor-pointer"
                  >
                    <Plus className="h-4 w-4 text-[#D4AF37]" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
