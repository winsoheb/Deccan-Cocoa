import { X, FileText, Shield } from 'lucide-react';

export default function LegalModal({ activeTab, onChangeTab, onClose }) {
  if (!activeTab) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2012]/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Legal policies"
    >
      <div className="relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-[#FCF8F5] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#3B2012]/10 bg-white px-6 py-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeTab('terms')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                activeTab === 'terms'
                  ? 'bg-[#3B2012] text-[#D4AF37]'
                  : 'bg-[#FCF8F5] text-[#5A3520] hover:bg-[#3B2012]/5'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('privacy')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                activeTab === 'privacy'
                  ? 'bg-[#3B2012] text-[#D4AF37]'
                  : 'bg-[#FCF8F5] text-[#5A3520] hover:bg-[#3B2012]/5'
              }`}
            >
              <Shield className="h-3.5 w-3.5" />
              Privacy Policy
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal modal"
            className="rounded-full p-2 text-[#5A3520] hover:bg-[#3B2012]/5 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 py-6 text-sm leading-relaxed text-[#3B2012] sm:px-8">
          {activeTab === 'terms' ? (
            <article className="space-y-5">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
                  Terms and Conditions — Deccan Cocoa
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#5A3520]">
                  Effective Date: December 26, 2026
                </p>
                <p className="mt-3 text-[#5A3520]">
                  Welcome to <strong>Deccan Cocoa</strong> (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or
                  &ldquo;us&rdquo;). By accessing our website, placing an order via our site,
                  WhatsApp, or email, or purchasing our homemade chocolates and gift
                  hampers, you agree to be bound by these Terms and Conditions.
                </p>
              </div>

              <section>
                <h3 className="font-serif text-lg font-bold text-[#3B2012]">
                  1. Products &amp; Craftsmanship
                </h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[#5A3520]">
                  <li>
                    <strong>Home-Based Artisanal Preparation:</strong> All Deccan Cocoa
                    chocolates are freshly prepared in a home-based kitchen in Pune,
                    Maharashtra, using quality ingredients including Morde compound
                    chocolate (Dark, Milk, and No Added Sugar variants).
                  </li>
                  <li>
                    <strong>Dietary &amp; Allergen Notice:</strong> Our chocolates are 100%
                    vegetarian. However, products are prepared in a kitchen that handles{' '}
                    <strong>
                      nuts (almonds, cashews, pistachios, etc.), dairy/milk solids, soy
                      lecithin, and seasonal fruit extracts
                    </strong>
                    . Customers with severe food allergies should review ingredient details
                    or contact us before ordering.
                  </li>
                  <li>
                    <strong>Visual Variation:</strong> Because our chocolates and hampers
                    are handcrafted and custom-packed, slight variations in color, swirl
                    patterns, toppings, and ribbon/box finishes may occur compared to
                    product photos.
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="font-serif text-lg font-bold text-[#3B2012]">
                  2. Custom Orders &amp; Bulk/Corporate Gifting
                </h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[#5A3520]">
                  <li>
                    <strong>Custom Chocolate Bars &amp; Messages:</strong> Customers are
                    responsible for reviewing custom text, names, and sleeve labels before
                    confirming an order. We are not liable for spelling errors submitted by
                    the customer.
                  </li>
                  <li>
                    <strong>Minimum Order Quantity (MOQ):</strong> For custom corporate
                    hampers, wedding favors, and kids&apos; birthday return gifts, our
                    flexible MOQ typically ranges from 10 to 25 boxes depending on the
                    packaging tier.
                  </li>
                  <li>
                    <strong>Lead Time:</strong> Standard orders require 24–48 hours&apos;
                    notice. Bulk or custom-branded orders generally require 5–7 business
                    days&apos; advance notice.
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="font-serif text-lg font-bold text-[#3B2012]">
                  3. Pricing &amp; Payments
                </h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[#5A3520]">
                  <li>All prices listed on the website are in Indian Rupees (INR / ₹).</li>
                  <li>
                    Taxes (such as GST, where applicable) and local delivery charges in
                    Pune are calculated and communicated prior to final payment
                    confirmation.
                  </li>
                  <li>
                    Orders are confirmed only upon receipt of full payment (for retail
                    orders) or an agreed advance deposit (for bulk/corporate orders). We
                    accept UPI, bank transfer, and supported online payment gateways (such
                    as Razorpay).
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="font-serif text-lg font-bold text-[#3B2012]">
                  4. Perishability &amp; Storage
                </h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[#5A3520]">
                  <li>
                    Chocolate is heat-sensitive, especially in Pune&apos;s climate. Upon
                    delivery, store chocolates in a cool, dry place (ideally 18°C–22°C)
                    away from direct sunlight and moisture.
                  </li>
                  <li>
                    Consume best within the shelf life indicated on the packaging
                    (typically 30–60 days for compound chocolates without fresh fillings,
                    and shorter for seasonal fruit variants).
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="font-serif text-lg font-bold text-[#3B2012]">
                  5. Intellectual Property
                </h3>
                <p className="mt-2 text-[#5A3520]">
                  All branding, logos, taglines, photography, custom box designs, and
                  website content belong to <strong>Deccan Cocoa</strong> and may not be
                  copied, reproduced, or resold without written permission.
                </p>
              </section>

              <section>
                <h3 className="font-serif text-lg font-bold text-[#3B2012]">
                  6. Governing Law
                </h3>
                <p className="mt-2 text-[#5A3520]">
                  These terms are governed by the laws of India. Any disputes arising from
                  orders or use of this website shall be subject to the exclusive
                  jurisdiction of the courts in Pune, Maharashtra.
                </p>
              </section>

              <section>
                <h3 className="font-serif text-lg font-bold text-[#3B2012]">
                  7. Contact Information
                </h3>
                <ul className="mt-2 space-y-1 text-[#5A3520]">
                  <li>
                    <strong>Brand:</strong> Deccan Cocoa
                  </li>
                  <li>
                    <strong>Location:</strong> Pune, Maharashtra, India
                  </li>
                  <li>
                    <strong>Email:</strong> winsoheb@gmail.com
                  </li>
                  <li>
                    <strong>FSSAI Registration No.:</strong> 21526XXXXXXXXX (Applied / Pune)
                  </li>
                </ul>
              </section>
            </article>
          ) : (
            <article className="space-y-5">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
                  Privacy Policy — Deccan Cocoa
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#5A3520]">
                  Effective Date: December 26, 2026
                </p>
                <p className="mt-3 text-[#5A3520]">
                  At <strong>Deccan Cocoa</strong>, we value your privacy and are
                  committed to protecting the personal information you share with us while
                  browsing our website or ordering our chocolates in Pune.
                </p>
              </div>

              <section>
                <h3 className="font-serif text-lg font-bold text-[#3B2012]">
                  1. Information We Collect
                </h3>
                <p className="mt-2 text-[#5A3520]">
                  When you place an order, submit an inquiry, or use our custom chocolate
                  builder, we may collect:
                </p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[#5A3520]">
                  <li>
                    <strong>Contact Details:</strong> Name, phone/WhatsApp number, and
                    email address.
                  </li>
                  <li>
                    <strong>Delivery Information:</strong> Delivery address, Pune
                    locality/PIN code, and preferred delivery date.
                  </li>
                  <li>
                    <strong>Order Preferences:</strong> Selected flavors, custom
                    sleeve/message notes, occasion type (personal, wedding, corporate,
                    return gift), and order history.
                  </li>
                  <li>
                    <strong>Technical Data:</strong> Basic browser data and{' '}
                    <code className="rounded bg-[#3B2012]/10 px-1 py-0.5 text-xs">
                      localStorage
                    </code>{' '}
                    data (used strictly to keep items in your shopping cart during your
                    visit).
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="font-serif text-lg font-bold text-[#3B2012]">
                  2. How We Use Your Information
                </h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[#5A3520]">
                  <li>Prepare, customize, and deliver your chocolate orders and gift hampers.</li>
                  <li>
                    Send order confirmations, delivery updates, and invoices via WhatsApp
                    or email.
                  </li>
                  <li>Respond to corporate, wedding, or return-gift bulk inquiries.</li>
                  <li>Improve our website, product lineup, and customer service.</li>
                </ul>
              </section>

              <section>
                <h3 className="font-serif text-lg font-bold text-[#3B2012]">
                  3. Payments &amp; Third-Party Services
                </h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[#5A3520]">
                  <li>
                    <strong>Payment Processing:</strong> Online payments are processed
                    securely through third-party payment gateways (e.g., Razorpay/UPI).
                    Deccan Cocoa does not store your credit/debit card details, CVV, or
                    UPI PINs.
                  </li>
                  <li>
                    <strong>Communication &amp; Hosting:</strong> We may use WhatsApp for
                    order confirmation and Netlify/form services to host our website and
                    process inquiry forms.
                  </li>
                  <li>
                    We do <strong>not</strong> sell, rent, or trade your personal
                    information to third-party marketers.
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="font-serif text-lg font-bold text-[#3B2012]">
                  4. Data Retention &amp; Security
                </h3>
                <p className="mt-2 text-[#5A3520]">
                  We retain order and inquiry records only as long as necessary to fulfill
                  your orders, handle customer support, and comply with legal/accounting
                  requirements. Reasonable safeguards are used to keep your data secure.
                </p>
              </section>

              <section>
                <h3 className="font-serif text-lg font-bold text-[#3B2012]">
                  5. Your Rights
                </h3>
                <p className="mt-2 text-[#5A3520]">
                  You may request to access, update, or delete your personal contact
                  information from our records at any time by emailing us at{' '}
                  <strong>winsoheb@gmail.com</strong>.
                </p>
              </section>

              <section>
                <h3 className="font-serif text-lg font-bold text-[#3B2012]">
                  6. Changes to This Policy
                </h3>
                <p className="mt-2 text-[#5A3520]">
                  We may update this Privacy Policy from time to time. Any changes will be
                  posted on this page with an updated effective date.
                </p>
              </section>

              <section>
                <h3 className="font-serif text-lg font-bold text-[#3B2012]">
                  7. Contact Us
                </h3>
                <ul className="mt-2 space-y-1 text-[#5A3520]">
                  <li>
                    <strong>Email:</strong> winsoheb@gmail.com
                  </li>
                  <li>
                    <strong>Location:</strong> Pune, Maharashtra, India
                  </li>
                </ul>
              </section>
            </article>
          )}
        </div>
      </div>
    </div>
  );
}
