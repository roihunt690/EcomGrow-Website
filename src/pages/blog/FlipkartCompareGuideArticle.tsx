import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { Link } from '../../router';
import { FAQ } from '../../components/FAQ';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import { CheckCircle, ChevronRight, ShoppingCart, Star, AlertTriangle } from 'lucide-react';

export function FlipkartCompareGuideArticle() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Is product comparison on Flipkart free?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, the product comparison feature on Flipkart is completely free for all users. You do not need an account or any paid subscription to use it."
        }
      },
      {
        "@type": "Question",
        "name": "How many products can be compared on Flipkart at once?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Flipkart typically allows you to compare up to 3 to 4 products side by side at one time, depending on the product category."
        }
      },
      {
        "@type": "Question",
        "name": "Can I compare products from different sellers on Flipkart?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, you can compare products listed by different sellers on Flipkart. The comparison shows product specifications, price, and seller ratings side by side."
        }
      },
      {
        "@type": "Question",
        "name": "Can I compare products on the Flipkart mobile app?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, Flipkart's mobile app supports product comparison. You can select products from search results and tap the compare option to view them side by side."
        }
      },
      {
        "@type": "Question",
        "name": "Does Flipkart show seller ratings during product comparison?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, Flipkart displays seller ratings and other seller details during product comparison, helping buyers evaluate not just the product but also the seller's reliability."
        }
      }
    ]
  };

  const faqItems = [
    {
      question: 'Is product comparison on Flipkart free?',
      answer: 'Yes, the product comparison feature on Flipkart is completely free for all users. You do not need an account or any paid subscription to use it. Simply open Flipkart, search for a product, select the compare option, and view the results at no cost.',
    },
    {
      question: 'How many products can be compared on Flipkart at once?',
      answer: 'Flipkart typically allows you to compare up to 3 to 4 products side by side at one time, depending on the product category. For most categories like smartphones and laptops, you can compare up to 4 products simultaneously. Start with 2 strong candidates to keep the comparison focused and easy to read.',
    },
    {
      question: 'Can I compare products from different sellers on Flipkart?',
      answer: 'Yes, you can compare products listed by different sellers on Flipkart. The comparison table shows each product\'s specifications, price, and seller rating side by side so you can evaluate both the product quality and the seller\'s reliability before buying.',
    },
    {
      question: 'Can I compare products on the Flipkart mobile app?',
      answer: 'Yes, the Flipkart app on Android and iOS supports product comparison. Search for a product, tap the Compare checkbox on product cards in the search results, then tap the Compare button that appears at the bottom of the screen to view products side by side.',
    },
    {
      question: 'Does Flipkart show seller ratings during product comparison?',
      answer: 'Yes, Flipkart displays seller name and seller rating during product comparison. This helps you evaluate not just the product specifications but also the reliability of the seller. Always prefer sellers with a rating of 4.0 or above, especially for high-value purchases.',
    },
    {
      question: 'What should I look for when comparing products on Flipkart?',
      answer: 'Focus on price (effective price after discounts), key specifications for your use case, customer ratings (look for 4+ stars with at least 500 reviews), recent customer reviews including negative ones, seller ratings, and the return/replacement policy. Do not make a decision based on price alone.',
    },
    {
      question: 'Does Flipkart compare work for all product categories?',
      answer: 'The compare feature is available across most major categories including smartphones, laptops, televisions, home appliances, and headphones. It may not be available for all product types — for example, fashion and grocery items typically do not have a formal compare tool. It works best for electronics and appliances.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="How to Compare Products on Flipkart (Step-by-Step Guide) | EcomGrow"
        description="Learn how to compare products on Flipkart step by step. Compare price, features, ratings, and reviews easily."
        canonical="https://ecomgrow.in/blog/how-to-compare-products-on-flipkart"
        keywords="how to compare products on flipkart, flipkart product comparison, compare products flipkart, flipkart compare feature, flipkart shopping guide, compare products flipkart app"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Breadcrumb
        items={[
          { label: 'Blog', href: '/blog' },
          { label: 'Compare Products on Flipkart', href: '/blog/how-to-compare-products-on-flipkart' },
        ]}
      />

      {/* Hero */}
      <section className="bg-[#0B1F33] py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-5">
            <span className="inline-block bg-amber-400/20 text-amber-300 text-xs font-700 px-3 py-1 rounded-full uppercase tracking-wide">
              Buyer Guide
            </span>
            <span className="text-[#5E7F99] text-xs">Last updated: March 2026</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-800 text-white mb-5 leading-tight">
            How to Compare Products on Flipkart (Step-by-Step Guide)
          </h1>
          <p className="text-[#A8C0D6] leading-relaxed text-lg max-w-2xl">
            Searching for the right product on Flipkart is easy — choosing between similar ones is not. This guide shows you exactly how to use Flipkart's compare feature and what to look at before buying.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Quick Answer — very visible at top */}
        <section className="mb-10">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl px-6 py-5">
            <p className="text-xs font-700 text-amber-700 uppercase tracking-wide mb-2">Quick Answer</p>
            <p className="text-[#0B1F33] font-700 text-base leading-relaxed">
              To compare products on Flipkart, search for a product, select multiple items using the Compare checkbox, and click the Compare button to see differences in price, features, and ratings side by side.
            </p>
          </div>
        </section>

        {/* How to Compare — Step by Step */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">How to Compare Products on Flipkart</h2>
          <p className="text-[#374151] leading-relaxed mb-6">
            Follow these 4 steps on either the Flipkart website or mobile app:
          </p>

          <div className="space-y-3 mb-6">
            {[
              {
                step: 1,
                title: 'Search for the product',
                detail: 'Go to Flipkart.com or open the Flipkart app. Use the search bar to find the product category you want — for example, "bluetooth headphones" or "55 inch TV". Browse through the results to find 2–4 products you want to evaluate.',
              },
              {
                step: 2,
                title: 'Select multiple products',
                detail: 'On the search results page, look for a "Compare" checkbox on each product card. Tick the checkbox for 2 or more products you want to compare. On the mobile app, tap the Compare option that appears on the product card.',
              },
              {
                step: 3,
                title: 'Click the Compare option',
                detail: 'Once you have selected your products, a Compare bar appears at the bottom of the screen (website) or bottom of the app. Click or tap it to open the full comparison view. You can compare up to 3–4 products at once depending on the category.',
              },
              {
                step: 4,
                title: 'View the comparison table',
                detail: 'Flipkart loads a side-by-side comparison page showing all selected products with their full specifications, prices, customer ratings, and seller details. Scroll through the table to compare each row and identify the best option for your needs.',
              },
            ].map((item) => (
              <div key={item.step} className="flex items-start gap-4 rounded-2xl border border-[#E6ECF2] px-5 py-4 bg-white">
                <div className="w-8 h-8 bg-[#0B1F33] text-white rounded-full flex items-center justify-center font-800 text-sm shrink-0 mt-0.5">
                  {item.step}
                </div>
                <div>
                  <p className="font-700 text-[#0B1F33] mb-1">{item.title}</p>
                  <p className="text-sm text-[#5E7F99] leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#F2F4F8] border border-[#E6ECF2] rounded-xl px-5 py-4">
            <p className="text-sm text-[#374151]">
              <strong>On the mobile app:</strong> If you do not see the Compare checkbox immediately, tap the three-dot menu on a product card — the option is sometimes tucked inside. The compare bar appears at the bottom once you select your first product.
            </p>
          </div>
        </section>

        {/* What to Compare Before Buying */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">What to Compare Before Buying</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            The comparison table shows many data points. Focus on these four:
          </p>

          <div className="grid sm:grid-cols-2 gap-3">
            {[
              {
                icon: '₹',
                title: 'Price',
                desc: 'Look at the effective price after discounts, bank offers, and coupons. A product with a higher list price but a deeper discount may cost less than it appears. Always compare the final checkout price, not the crossed-out MRP.',
              },
              {
                icon: '⚙',
                title: 'Features & Specifications',
                desc: 'Focus on the specs that matter for your use case. For phones: processor, RAM, battery. For TVs: panel type, resolution, smart OS. Ignore spec differences that will not affect how you actually use the product.',
              },
              {
                icon: '★',
                title: 'Ratings',
                desc: 'A product with 4.5 stars and 200 reviews is less reliable than one with 4.3 stars and 5,000 reviews. Always check both the star rating and the number of reviews together — volume matters as much as the score.',
              },
              {
                icon: '✎',
                title: 'Reviews',
                desc: 'Read at least 5–10 recent reviews for each product before buying. Focus on 1-star and 2-star reviews to find common complaints about build quality, performance after a few months, and after-sales service.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-[#E6ECF2] p-5 bg-white">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-[#F2F4F8] rounded-lg flex items-center justify-center text-[#0B1F33] font-800 text-base">
                    {item.icon}
                  </div>
                  <p className="font-700 text-[#0B1F33]">{item.title}</p>
                </div>
                <p className="text-sm text-[#5E7F99] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Example Comparison Table */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">Example Comparison — Two Smartphones</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            Here is what a typical Flipkart product comparison looks like for two smartphones in the same price range:
          </p>

          <div className="rounded-2xl border border-[#E6ECF2] overflow-hidden mb-4">
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-[#0B1F33]">
                    <th className="px-4 py-3 text-left text-white font-700 border-r border-[#1E3A52]">Feature</th>
                    <th className="px-4 py-3 text-left text-white font-700 border-r border-[#1E3A52]">Product A</th>
                    <th className="px-4 py-3 text-left text-white font-700">Product B</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6ECF2]">
                  {[
                    ['Price', '₹14,999', '₹15,499'],
                    ['Customer Rating', '4.3 / 5 (1,840 reviews)', '4.6 / 5 (3,200 reviews)'],
                    ['Battery', '5000 mAh', '6000 mAh'],
                    ['Processor', 'Octa-core 2.0 GHz', 'Octa-core 2.3 GHz'],
                    ['RAM', '4 GB', '6 GB'],
                    ['Storage', '64 GB', '128 GB'],
                    ['Camera', '48 MP', '50 MP + 5 MP'],
                    ['Return Window', '7 days', '7 days'],
                  ].map(([feature, a, b], i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}>
                      <td className="px-4 py-3 font-700 text-[#0B1F33] border-r border-[#E6ECF2]">{feature}</td>
                      <td className="px-4 py-3 text-[#5E7F99] border-r border-[#E6ECF2]">{a}</td>
                      <td className="px-4 py-3 text-[#5E7F99]">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="bg-[#F0FDF4] border border-emerald-200 rounded-xl px-5 py-4">
            <p className="text-sm text-[#374151] leading-relaxed">
              <strong>Reading this example:</strong> Product B costs ₹500 more but offers a better rating, larger battery, faster processor, double the RAM, and double the storage. For most buyers, Product B is the better value despite the slightly higher price. This is exactly what a comparison makes immediately obvious.
            </p>
          </div>
        </section>

        {/* How to Choose the Best Product */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">How to Choose the Best Product</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            After comparing, use these three simple rules to make a confident decision:
          </p>

          <div className="space-y-3">
            {[
              {
                title: 'Choose based on your budget',
                desc: 'Set a clear price limit before you start comparing. This narrows your options and prevents you from being upsold to products you do not need. The comparison tool is most useful when you compare products within the same price band — not across very different price points.',
                icon: <ShoppingCart className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />,
              },
              {
                title: 'Check ratings above 4 stars',
                desc: 'Aim for products with a rating of 4.0 or above with at least 500 reviews. Below 4 stars, you are accepting meaningful risk that the product will underperform or have quality issues. A product with 4.5 stars and 3,000 reviews is generally a safe choice.',
                icon: <Star className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />,
              },
              {
                title: 'Read reviews before buying',
                desc: 'Never skip the reviews step. Read the most recent reviews — not just the top ones promoted by the platform. Pay close attention to 2-star and 3-star reviews which tend to be the most balanced. Look for repeated complaints about the same issue — these are real problems.',
                icon: <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />,
              },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 rounded-2xl border border-[#E6ECF2] px-5 py-4 bg-white">
                {item.icon}
                <div>
                  <p className="font-700 text-[#0B1F33] text-sm mb-1">{item.title}</p>
                  <p className="text-sm text-[#5E7F99] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Common Mistakes */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">Common Mistakes to Avoid</h2>
          <div className="space-y-3">
            {[
              ['Only comparing price', 'Price is one variable among many. A product priced ₹1,000 lower with worse specs and lower ratings is not a better deal.'],
              ['Ignoring review count', 'A 4.8 rating with 30 reviews is not more trustworthy than a 4.4 rating with 5,000 reviews. Volume matters.'],
              ['Not checking seller rating', 'A poor seller can turn a good product into a bad experience through delays, wrong items, or difficult returns.'],
              ['Skipping the return policy', 'Check the return window before buying — especially for electronics. Know whether returns are accepted for all reasons or only defects.'],
            ].map(([title, desc], i) => (
              <div key={i} className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl px-5 py-4">
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-700 text-[#0B1F33] text-sm mb-0.5">{title}</p>
                  <p className="text-sm text-[#5E7F99] leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related Resources */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Related Resources</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: '/calculators/flipkart-seller-fee-calculator', label: 'Flipkart Seller Fee Calculator', desc: 'Calculate your true Flipkart profit margin after all fees.' },
              { href: '/blog/flipkart-seller-fee-guide-2026', label: 'Flipkart Seller Fee Guide 2026', desc: 'Complete breakdown of every fee Flipkart charges sellers.' },
              { href: '/marketplace-comparison/amazon-vs-flipkart', label: 'Amazon vs Flipkart Comparison', desc: 'Which marketplace is better for your product category?' },
              { href: '/blog/how-to-calculate-amazon-profit-margin-india', label: 'How to Calculate Amazon Profit Margin', desc: 'Formula + step-by-step guide for Amazon sellers in India.' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between rounded-2xl border border-[#E6ECF2] bg-white px-5 py-4 hover:border-[#0B1F33] hover:bg-[#F2F4F8] transition-colors group"
              >
                <div>
                  <p className="font-700 text-[#0B1F33] text-sm">{link.label}</p>
                  <p className="text-xs text-[#5E7F99] mt-0.5">{link.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#5E7F99] group-hover:text-[#0B1F33] transition-colors shrink-0 ml-3" />
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-12">
          <h2 id="faq" className="text-2xl font-800 text-[#0B1F33] mb-6">Frequently Asked Questions</h2>
          <FAQ items={faqItems} />
        </section>

      </div>

      {/* CTA */}
      <section className="bg-[#F2F4F8] py-14 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <ProfitAuditForm />
        </div>
      </section>
    </div>
  );
}
