import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { FAQ } from '../../components/FAQ';
import { Link } from '../../router';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import { CheckCircle, ArrowRight, TrendingUp, Target, BarChart3, AlertTriangle, ChevronRight } from 'lucide-react';

export function FoodBeveragePage() {
  const faqItems = [
    {
      question: 'What FSSAI license is required to sell food products on Amazon India?',
      answer:
        'Products sold pan-India with annual turnover above Rs 12L require a Central FSSAI License. Brands with turnover below Rs 12L can operate on a State License or Basic Registration. Amazon India requires valid FSSAI documentation for all food product listings and conducts periodic compliance audits. Operating without valid FSSAI documentation risks immediate listing removal.',
    },
    {
      question: 'Can perishable food products use Amazon FBA in India?',
      answer:
        'Amazon India\'s FBA program accepts non-perishable and shelf-stable food products with a minimum remaining shelf life of 50% at the time of inbounding. Perishable and refrigerated products are generally not eligible for standard FBA and must use seller-fulfilled fulfillment with appropriate cold chain logistics.',
    },
    {
      question: 'What is the best pricing model for a food subscription in India?',
      answer:
        'Offer 10–15% subscription discount versus one-time purchase price, with free delivery as the primary value driver. Set replenishment cycles at 15, 30, or 45 days based on product consumption rate data. Avoid excessive discounting that compresses CM3 below 18%. The subscription premium in food is convenience and predictability, not price alone.',
    },
    {
      question: 'What advertising restrictions apply to food products on Amazon and Flipkart?',
      answer:
        'Health and nutrition claims must comply with FSSAI advertising guidelines — no claim of disease treatment or cure is permitted. Amazon additionally restricts specific claims for health supplements. Organic and natural claims require certification documentation. Ensuring your ad copy and listing content comply with both FSSAI and marketplace-specific policies prevents listing suppression.',
    },
    {
      question: 'How do I manage shelf life risk for food products on marketplaces?',
      answer:
        'Implement a four-stage inventory management protocol: (1) inbound with 70%+ remaining shelf life, (2) review at 50% remaining shelf life and initiate promotions, (3) remove from FBA at 35% remaining shelf life, (4) liquidate or donate at 20%. Never hold inventory to within 60 days of expiry on marketplace — the removal cost is always lower than the write-off cost.',
    },
    {
      question: 'What food categories have the best D2C profitability in India?',
      answer:
        'Health supplements (protein, vitamins) achieve the highest CM2 (40–55%) due to premium pricing and low return rates. Packaged snacks have strong volume but face price compression. Ready-to-cook and specialty foods offer good margins with lower competition. Beverages face high logistics costs per order. The highest-margin food D2C brands typically sell concentrated, lightweight, premium products with strong repurchase cycles.',
    },
  ];

  return (
    <>
      <SEOHead
        title="D2C Food & Beverage Marketing India – Marketplace Profitability for FMCG Brands | EcomGrow"
        description="EcomGrow helps Indian D2C food and beverage brands navigate FSSAI compliance, optimize marketplace fees, and build subscription-driven profitability."
        canonical="https://ecomgrow.in/industries/d2c-food-beverage-marketing"
        keywords="d2c food beverage marketing india, fmcg brand profitability, fssai amazon seller, food brand subscription"
      />

      <Breadcrumb
        items={[
          { label: 'Industries', href: '/industries' },
          { label: 'D2C Food & Beverage', href: '/industries/d2c-food-beverage-marketing' },
        ]}
      />

      {/* Hero */}
      <section className="bg-[#0B1F33] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block bg-white/10 text-white text-sm font-600 px-4 py-1.5 rounded-full mb-6 border border-white/20">
              D2C Food &amp; Bev · FMCG &amp; Supplements
            </span>
            <h1 className="text-4xl sm:text-5xl font-800 text-white mb-6 leading-tight">
              D2C Food &amp; Beverage Marketing – Profitable Growth for Indian FMCG Brands
            </h1>
            <p className="text-lg text-[#A8C0D6] mb-10 leading-relaxed">
              Food and beverage D2C in India operates at the intersection of massive TAM and severe margin compression. FSSAI compliance overhead, perishable inventory risk, and high logistics costs create a challenge set that rewards systematic operations and punishes brands running on instinct.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-white text-[#0B1F33] font-700 px-6 py-3 rounded-xl hover:bg-[#F2F4F8] transition-colors"
              >
                Talk to an F&amp;B Specialist
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link
                href="/services/profitability-audit"
                className="inline-flex items-center justify-center border border-white/30 text-white font-600 px-6 py-3 rounded-xl hover:bg-white/10 transition-colors"
              >
                Get a Profitability Audit
                <ChevronRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-[#E6ECF2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[#E6ECF2]">
            {[
              { label: 'Indian D2C F&B market', value: 'Rs 33,000 Cr' },
              { label: 'Subscription food brand LTV', value: '2.8x' },
              { label: 'Avg food return rate', value: '<3%' },
              { label: 'FSSAI mandatory for', value: 'All food brands' },
            ].map((stat) => (
              <div key={stat.label} className="px-8 py-8 text-center">
                <div className="text-3xl font-800 text-[#0B1F33] mb-1">{stat.value}</div>
                <div className="text-sm text-[#5E7F99] font-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="bg-[#F2F4F8] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-sm font-600 text-[#5E7F99] uppercase tracking-wide">Challenges</span>
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">Why F&amp;B D2C Margins Compress</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'FSSAI Compliance Complexity',
                body: 'Every food product sold in India requires FSSAI registration or licensing, with specific requirements for labeling, batch tracking, and nutritional declarations. Non-compliance risks marketplace listing suspension, regulatory action, and recall costs that can destroy a season\'s margin in days.',
              },
              {
                title: 'Perishable Inventory Risk',
                body: 'Shelf-life constraints create a hard deadline on inventory monetization. Brands that over-stock based on GMV targets rather than sell-through velocity face write-offs that never appear in standard revenue reporting — until the year-end reconciliation reveals the true cost.',
              },
              {
                title: 'Cold Chain and Logistics Cost',
                body: 'Temperature-sensitive F&B products require cold chain logistics that can cost 2–3x standard fulfillment. Without careful category selection and packaging engineering, cold chain costs eliminate the margin advantage that premium food commands.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-8 border border-[#E6ECF2]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-red-500" />
                  </div>
                  <h3 className="text-lg font-700 text-[#0B1F33]">{item.title}</h3>
                </div>
                <p className="text-[#5E7F99] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How EcomGrow Helps */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-sm font-600 text-[#5E7F99] uppercase tracking-wide">Our Approach</span>
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">How EcomGrow Helps F&amp;B Brands</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'FSSAI Compliance Operations',
                items: [
                  'Registration audit',
                  'Label compliance review for all marketplace channels',
                  'Batch number tracking system design',
                  'Regulatory documentation management',
                ],
              },
              {
                title: 'Perishable Inventory Optimization',
                items: [
                  'Sell-through velocity modeling by SKU',
                  'Days-of-cover targets with hard reorder points',
                  'Markdown strategy for approaching-expiry stock',
                  'Amazon FBA removal triggers',
                ],
              },
              {
                title: 'Subscription Revenue Architecture',
                items: [
                  'Replenishment cadence design by product type',
                  'Subscription pricing strategy',
                  'Churn reduction flows',
                  'Subscription-exclusive product bundles',
                ],
              },
              {
                title: 'F&B Fee Optimization',
                items: [
                  'Amazon Pantry vs. standard FBA analysis',
                  'Flipkart Grocery commission structure review',
                  'Packaging optimization for dimensional weight reduction',
                ],
              },
            ].map((card) => (
              <div key={card.title} className="rounded-2xl border border-[#E6ECF2] p-8">
                <h3 className="text-xl font-700 text-[#0B1F33] mb-5">{card.title}</h3>
                <ul className="space-y-3">
                  {card.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                      <span className="text-[#5E7F99]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benchmarks */}
      <section className="bg-[#F2F4F8] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-sm font-600 text-[#5E7F99] uppercase tracking-wide">Benchmarks</span>
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">F&amp;B D2C Profitability Targets</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { metric: 'CM1 Target', value: '45–60%' },
              { metric: 'CM2 Target', value: '30–45%' },
              { metric: 'CM3 Target', value: '18–30%' },
              { metric: 'Subscription Revenue Share', value: '>25%' },
              { metric: 'Return Rate Target', value: '<2%' },
              { metric: 'Expiry Write-off Target', value: '<2% COGS' },
            ].map((b) => (
              <div key={b.metric} className="bg-white rounded-2xl border border-[#E6ECF2] px-6 py-5 flex items-center justify-between">
                <span className="text-[#5E7F99] font-600">{b.metric}</span>
                <span className="text-xl font-800 text-[#0B1F33]">{b.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-8">Related Resources</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Marketplace Strategy', href: '/services/marketplace-strategy' },
              { label: 'Flipkart Calculator', href: '/calculators/flipkart-seller-fee-calculator' },
              { label: 'Revenue Control Framework', href: '/revenue-control-framework' },
              { label: 'D2C Growth Guide', href: '/guides/profitable-d2c-growth-india' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between rounded-2xl border border-[#E6ECF2] px-5 py-4 hover:border-[#0B1F33] hover:bg-[#F2F4F8] transition-colors group"
              >
                <span className="font-600 text-[#0B1F33]">{link.label}</span>
                <ChevronRight className="w-4 h-4 text-[#5E7F99] group-hover:text-[#0B1F33] transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 border-t border-[#E6ECF2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-10">Frequently Asked Questions</h2>
          <FAQ items={faqItems} />
        </div>
      </section>

      {/* ProfitAuditForm CTA */}
      <section className="bg-[#F2F4F8] py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-4">Get Your F&amp;B Brand Profit Audit</h2>
            <p className="text-[#5E7F99]">
              Find out where FSSAI compliance, inventory risk, and logistics costs are compressing your food brand's margins.
            </p>
          </div>
          <ProfitAuditForm />
        </div>
      </section>
    </>
  );
}
