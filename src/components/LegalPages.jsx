import { ArrowLeft, FileText, Shield, Truck } from 'lucide-react';

function PolicyShell({ badge, icon: Icon, title, effectiveDate, onNavigateHome, onNavigate, currentPath, children }) {
  return (
    <div className="min-h-[75vh] bg-[#FCF8F5] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 rounded-full border border-[#3B2012]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#3B2012] shadow-xs transition hover:border-[#D4AF37] hover:shadow-md cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 text-[#D4AF37]" />
            Back to Home
          </button>

          <div className="flex flex-wrap gap-2">
            {[
              { path: '/terms-and-conditions', label: 'Terms' },
              { path: '/privacy-policy', label: 'Privacy' },
              { path: '/shipping-and-refund-policy', label: 'Shipping & Refunds' },
            ].map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.path);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  currentPath === item.path
                    ? 'bg-[#3B2012] text-[#D4AF37]'
                    : 'border border-[#3B2012]/15 bg-white text-[#5A3520] hover:border-[#D4AF37]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <article className="mt-8 rounded-3xl border border-[#D4AF37]/35 bg-white p-6 shadow-lg sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCF8F5] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#5A3520] border border-[#D4AF37]/30">
            <Icon className="h-3.5 w-3.5 text-[#D4AF37]" />
            {badge}
          </span>

          <h1 className="mt-4 font-serif text-3xl font-bold text-[#3B2012] sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-sm font-semibold text-[#D4AF37]">
            Effective Date: {effectiveDate}
          </p>

          <div className="mt-8 space-y-7 text-base leading-relaxed text-[#5A3520]">
            {children}
          </div>
        </article>
      </div>
    </div>
  );
}

export function TermsPage({ onNavigateHome, onNavigate }) {
  return (
    <PolicyShell
      badge="Legal Agreement"
      icon={FileText}
      title="Terms and Conditions — Deccan Cocoa"
      effectiveDate="December 26, 2026"
      onNavigateHome={onNavigateHome}
      onNavigate={onNavigate}
      currentPath="/terms-and-conditions"
    >
      <p>
        Welcome to <strong className="text-[#3B2012]">Deccan Cocoa</strong> (&ldquo;we,&rdquo;
        &ldquo;our,&rdquo; or &ldquo;us&rdquo;). By accessing our website, placing an
        order via our site, WhatsApp, or email, or purchasing our homemade chocolates and
        gift hampers, you agree to be bound by these Terms and Conditions.
      </p>

      <section>
        <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
          1. Products &amp; Craftsmanship
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong className="text-[#3B2012]">Home-Based Artisanal Preparation:</strong> All
            Deccan Cocoa chocolates are freshly prepared in a home-based kitchen in Pune,
            Maharashtra, using quality ingredients including Morde compound chocolate
            (Dark, Milk, and No Added Sugar variants).
          </li>
          <li>
            <strong className="text-[#3B2012]">Dietary &amp; Allergen Notice:</strong> Our
            chocolates are 100% vegetarian. However, products are prepared in a kitchen
            that handles{' '}
            <strong className="text-[#3B2012]">
              nuts (almonds, cashews, pistachios, etc.), dairy/milk solids, soy lecithin,
              and seasonal fruit extracts
            </strong>
            . Customers with severe food allergies should review ingredient details or
            contact us before ordering.
          </li>
          <li>
            <strong className="text-[#3B2012]">Visual Variation:</strong> Because our
            chocolates and hampers are handcrafted and custom-packed, slight variations in
            color, swirl patterns, toppings, and ribbon/box finishes may occur compared to
            product photos.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
          2. Custom Orders &amp; Bulk/Corporate Gifting
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong className="text-[#3B2012]">Custom Chocolate Bars &amp; Messages:</strong>{' '}
            Customers are responsible for reviewing custom text, names, and sleeve labels
            before confirming an order. We are not liable for spelling errors submitted by
            the customer.
          </li>
          <li>
            <strong className="text-[#3B2012]">Minimum Order Quantity (MOQ):</strong> For
            custom corporate hampers, wedding favors, and kids&apos; birthday return gifts,
            our flexible MOQ typically ranges from 10 to 25 boxes depending on the packaging
            tier.
          </li>
          <li>
            <strong className="text-[#3B2012]">Lead Time:</strong> Standard orders require
            24–48 hours&apos; notice. Bulk or custom-branded orders generally require 5–7
            business days&apos; advance notice.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
          3. Pricing &amp; Payments
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>All prices listed on the website are in Indian Rupees (INR / ₹).</li>
          <li>
            Taxes (such as GST, where applicable) and local delivery charges in Pune are
            calculated and communicated prior to final payment confirmation.
          </li>
          <li>
            Orders are confirmed only upon receipt of full payment (for retail orders) or
            an agreed advance deposit (for bulk/corporate orders). We accept UPI, bank
            transfer, and supported online payment gateways (such as Razorpay).
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
          4. Perishability &amp; Storage
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            Chocolate is heat-sensitive, especially in Pune&apos;s climate. Upon delivery,
            store chocolates in a cool, dry place (ideally 18°C–22°C) away from direct
            sunlight and moisture.
          </li>
          <li>
            Consume best within the shelf life indicated on the packaging (typically 30–60
            days for compound chocolates without fresh fillings, and shorter for seasonal
            fruit variants).
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
          5. Intellectual Property
        </h2>
        <p className="mt-3">
          All branding, logos, taglines, photography, custom box designs, and website
          content belong to <strong className="text-[#3B2012]">Deccan Cocoa</strong> and
          may not be copied, reproduced, or resold without written permission.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
          6. Governing Law
        </h2>
        <p className="mt-3">
          These terms are governed by the laws of India. Any disputes arising from orders or
          use of this website shall be subject to the exclusive jurisdiction of the courts
          in Pune, Maharashtra.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
          7. Contact Information
        </h2>
        <ul className="mt-3 space-y-1.5">
          <li>
            <strong className="text-[#3B2012]">Brand:</strong> Deccan Cocoa
          </li>
          <li>
            <strong className="text-[#3B2012]">Location:</strong> Pune, Maharashtra, India
          </li>
          <li>
            <strong className="text-[#3B2012]">Email:</strong>{' '}
            <a
              href="mailto:winsoheb@gmail.com"
              className="font-semibold text-[#3B2012] underline decoration-[#D4AF37]"
            >
              winsoheb@gmail.com
            </a>
          </li>
          <li>
            <strong className="text-[#3B2012]">WhatsApp:</strong> [Your WhatsApp Number]
          </li>
          <li>
            <strong className="text-[#3B2012]">FSSAI Registration No.:</strong> [Your FSSAI
            Number]
          </li>
        </ul>
      </section>
    </PolicyShell>
  );
}

export function PrivacyPage({ onNavigateHome, onNavigate }) {
  return (
    <PolicyShell
      badge="Data & Privacy"
      icon={Shield}
      title="Privacy Policy — Deccan Cocoa"
      effectiveDate="December 26, 2026"
      onNavigateHome={onNavigateHome}
      onNavigate={onNavigate}
      currentPath="/privacy-policy"
    >
      <p>
        At <strong className="text-[#3B2012]">Deccan Cocoa</strong>, we value your privacy
        and are committed to protecting the personal information you share with us while
        browsing our website or ordering our chocolates in Pune.
      </p>

      <section>
        <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
          1. Information We Collect
        </h2>
        <p className="mt-3">
          When you place an order, submit an inquiry, or use our custom chocolate builder,
          we may collect:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong className="text-[#3B2012]">Contact Details:</strong> Name,
            phone/WhatsApp number, and email address.
          </li>
          <li>
            <strong className="text-[#3B2012]">Delivery Information:</strong> Delivery
            address, Pune locality/PIN code, and preferred delivery date.
          </li>
          <li>
            <strong className="text-[#3B2012]">Order Preferences:</strong> Selected flavors,
            custom sleeve/message notes, occasion type (personal, wedding, corporate, return
            gift), and order history.
          </li>
          <li>
            <strong className="text-[#3B2012]">Technical Data:</strong> Basic browser data
            and{' '}
            <code className="rounded bg-[#FCF8F5] px-1.5 py-0.5 text-xs text-[#3B2012] border border-[#3B2012]/10">
              localStorage
            </code>{' '}
            data (used strictly to keep items in your shopping cart during your visit).
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
          2. How We Use Your Information
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            Prepare, customize, and deliver your chocolate orders and gift hampers.
          </li>
          <li>
            Send order confirmations, delivery updates, and invoices via WhatsApp or email.
          </li>
          <li>Respond to corporate, wedding, or return-gift bulk inquiries.</li>
          <li>Improve our website, product lineup, and customer service.</li>
        </ul>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
          3. Payments &amp; Third-Party Services
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong className="text-[#3B2012]">Payment Processing:</strong> Online payments
            are processed securely through third-party payment gateways (e.g.,
            Razorpay/UPI). Deccan Cocoa does not store your credit/debit card details, CVV,
            or UPI PINs.
          </li>
          <li>
            <strong className="text-[#3B2012]">Communication &amp; Hosting:</strong> We may
            use WhatsApp for order confirmation and Netlify/form services to host our
            website and process inquiry forms.
          </li>
          <li>
            We do <strong className="text-[#3B2012]">not</strong> sell, rent, or trade your
            personal information to third-party marketers.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
          4. Data Retention &amp; Security
        </h2>
        <p className="mt-3">
          We retain order and inquiry records only as long as necessary to fulfill your
          orders, handle customer support, and comply with legal/accounting requirements.
          Reasonable safeguards are used to keep your data secure.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-bold text-[#3B2012]">5. Your Rights</h2>
        <p className="mt-3">
          You may request to access, update, or delete your personal contact information
          from our records at any time by emailing us at{' '}
          <a
            href="mailto:winsoheb@gmail.com"
            className="font-semibold text-[#3B2012] underline decoration-[#D4AF37]"
          >
            winsoheb@gmail.com
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
          6. Changes to This Policy
        </h2>
        <p className="mt-3">
          We may update this Privacy Policy from time to time. Any changes will be posted on
          this page with an updated effective date.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-bold text-[#3B2012]">7. Contact Us</h2>
        <ul className="mt-3 space-y-1.5">
          <li>
            <strong className="text-[#3B2012]">Email:</strong>{' '}
            <a
              href="mailto:winsoheb@gmail.com"
              className="font-semibold text-[#3B2012] underline decoration-[#D4AF37]"
            >
              winsoheb@gmail.com
            </a>
          </li>
          <li>
            <strong className="text-[#3B2012]">WhatsApp:</strong> [Your WhatsApp Number]
          </li>
          <li>
            <strong className="text-[#3B2012]">FSSAI Registration No.:</strong> [Your FSSAI
            Number]
          </li>
          <li>
            <strong className="text-[#3B2012]">Location:</strong> Pune, Maharashtra, India
          </li>
        </ul>
      </section>
    </PolicyShell>
  );
}

export function ShippingRefundPage({ onNavigateHome, onNavigate }) {
  return (
    <PolicyShell
      badge="Delivery & Care"
      icon={Truck}
      title="Shipping, Refund & Cancellation Policy — Deccan Cocoa"
      effectiveDate="December 26, 2026"
      onNavigateHome={onNavigateHome}
      onNavigate={onNavigate}
      currentPath="/shipping-and-refund-policy"
    >
      <p>
        Because our chocolates are{' '}
        <strong className="text-[#3B2012]">freshly made perishable food items</strong>,
        please review our delivery, cancellation, and refund guidelines carefully.
      </p>

      <section>
        <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
          1. Delivery Areas &amp; Timelines (Pune)
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            We currently deliver across Pune, including{' '}
            <strong className="text-[#3B2012]">
              Lohegaon, Viman Nagar, Kharadi, Koregaon Park, Kothrud, Wakad
            </strong>
            , and surrounding areas via local courier/delivery partners.
          </li>
          <li>
            <strong className="text-[#3B2012]">Standard Orders:</strong> Delivered within
            24–48 hours of order confirmation.
          </li>
          <li>
            <strong className="text-[#3B2012]">Custom &amp; Bulk Orders:</strong> Delivery
            dates are scheduled based on order volume (typically 5–7 business days).
          </li>
          <li>
            Please ensure someone is available at the delivery address to receive
            perishable chocolate boxes promptly so they are not left in direct heat.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
          2. Cancellation Policy
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong className="text-[#3B2012]">Standard Orders:</strong> May be cancelled
            within <strong className="text-[#3B2012]">4 hours</strong> of placing the order
            (or before preparation begins) for a full refund.
          </li>
          <li>
            <strong className="text-[#3B2012]">Custom &amp; Bulk Orders:</strong> Once raw
            materials are procured, molds are set, or custom sleeves/labels are printed,
            orders cannot be cancelled, and advance deposits are non-refundable.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
          3. Returns &amp; Refunds
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            Due to food safety and hygiene standards, we{' '}
            <strong className="text-[#3B2012]">do not accept returns</strong> of delivered
            food products.
          </li>
          <li>
            <strong className="text-[#3B2012]">Damaged or Incorrect Orders:</strong> If your
            order arrives visibly damaged, melted during transit, or incorrect, please
            contact us within <strong className="text-[#3B2012]">12 hours of delivery</strong>{' '}
            with clear photos/video of the packaging and product via WhatsApp ([Your
            WhatsApp Number]) or email (
            <a
              href="mailto:winsoheb@gmail.com"
              className="font-semibold text-[#3B2012] underline decoration-[#D4AF37]"
            >
              winsoheb@gmail.com
            </a>
            ).
          </li>
          <li>
            Upon verification, we will gladly offer a{' '}
            <strong className="text-[#3B2012]">free replacement</strong> or a{' '}
            <strong className="text-[#3B2012]">partial/full refund</strong> to your original
            payment method (typically processed within 5–7 business days).
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
          4. Weather &amp; Heat Disclaimer
        </h2>
        <p className="mt-3">
          During peak summer months in Pune, we take extra care with insulated/protective
          packing. However, we are not responsible for melting that occurs after the package
          has been delivered and handed over to the recipient or building security.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-bold text-[#3B2012]">
          5. Support &amp; Compliance
        </h2>
        <ul className="mt-3 space-y-1.5">
          <li>
            <strong className="text-[#3B2012]">Email:</strong>{' '}
            <a
              href="mailto:winsoheb@gmail.com"
              className="font-semibold text-[#3B2012] underline decoration-[#D4AF37]"
            >
              winsoheb@gmail.com
            </a>
          </li>
          <li>
            <strong className="text-[#3B2012]">WhatsApp:</strong> [Your WhatsApp Number]
          </li>
          <li>
            <strong className="text-[#3B2012]">FSSAI Registration No.:</strong> [Your FSSAI
            Number]
          </li>
        </ul>
      </section>
    </PolicyShell>
  );
}
