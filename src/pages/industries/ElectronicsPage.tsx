import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { FAQ } from '../../components/FAQ';
import { Link } from '../../router';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import { CheckCircle, ArrowRight, TrendingUp, Target, BarChart3, AlertTriangle, ChevronRight } from 'lucide-react';

export function ElectronicsPage() {
  const faqItems = [
    {
      question: 'What is Amazon\'s referral fee for electronics in India?',
      answer:
        'Amazon India charges 8% referral fee on most consumer electronics. However, the effective total cost including FBA fulfillment fees (which are significant for heavier electronics), storage, and returns processing typically ranges from 18–28% of the selling price. For bulky electronics using FBA, fulfillment fees can exceed the referral fee.',
    },
    {
      question: 'How should an electronics brand protect against counterfeit listings on Amazon?',
      answer:
        'Enroll in Amazon Brand Registry using your registered trademark. Monitor your ASIN for unauthorized sellers using Brand Registry\'s Manage Your Experiments and seller monitoring tools. For confirmed counterfeits, use Amazon\'s Report a Violation tool. Maintain test buy evidence and engage an IP enforcement specialist for persistent violations.',
    },
    {
      question: 'What is the best strategy for pricing a new electronics product on Amazon?',
      answer:
        'Launch at or slightly above your target long-term price to create headroom for promotional events. Avoid heavy discounting in the first 30 days — early reviews should be earned at near-full price. Plan explicit markdown events at 90-day, 180-day, and 365-day intervals aligned with your margin targets and inventory levels. Never let pricing drift reactively.',
    },
    {
      question: 'How do electronics brands manage warranty liability on marketplaces?',
      answer:
        'Warranty liability on marketplace sales is typically the brand\'s responsibility regardless of fulfillment method. Best practice: set a per-unit warranty provision in your unit economics model (typically 1.5–4% of selling price depending on product complexity), maintain a service center network or authorized repair partner, and design a digital warranty registration flow that captures customer data for retention.',
    },
    {
      question: 'Should electronics brands use FBA or self-fulfill on Amazon India?',
      answer:
        'FBA provides Prime eligibility and better Buy Box performance, which typically justifies the higher fulfillment cost for products below 2kg. For heavy or bulky electronics (>2kg), evaluate FBA versus seller-fulfilled economics carefully — FBA fees for bulky items can reach Rs 150–400+ per shipment. Many electronics brands use a hybrid: FBA for fast-moving SKUs, FBM for heavy or slow-moving items.',
    },
    {
      question: 'What is the most important metric for an electronics D2C brand?',
      answer:
        'CM2 per product after all marketplace fees, fulfillment, and warranty provision — not blended gross margin. Electronics brands routinely overestimate profitability because they calculate margin against selling price without deducting FBA fees, returns handling, and warranty provisions. A product with 35% gross margin can deliver only 12% CM2 after these deductions.',
    },
  ];

  return (
    <>
      <SEOHead
        title="D2C Electronics Marketing India – Marketplace Profitability for Consumer Electronics | EcomGrow"
        description="EcomGrow helps Indian D2C electronics brands optimize Amazon fees, manage warranty operations, and build profitable growth systems for consumer electronics."
        canonical="https://ecomgrow.in/industries/d2c-electronics-marketing"
        keywords="d2c electronics marketing india, consumer electronics amazon profitability, electronics brand warranty, electronics seller india"
      />

      <Breadcrumb
        items={[
          { label: 'Industries', href: '/industries' },
          { label: 'D2C Electronics', href: '/industries/d2c-electronics-marketing' },
        ]}
      />

      {/* Hero */}
      <section className="bg-[#0B1F33] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block bg-white/10 text-white text-sm font-600 px-4 py-1.5 rounded-full mb-6 border border-white/20">
              D2C Electronics · Consumer Tech
            </span>
            <h1 className="text-4xl sm:text-5xl font-800 text-white mb-6 leading-tight">
              D2C Electronics Marketing – Profitable Growth for Indian Consumer Electronics Brands
            </h1>
            <p className="text-lg text-[#A8C0D6] mb-10 leading-relaxed">
              Consumer electronics is the highest-ASP D2C category in India — and one of the most technically demanding to operate profitably. Sub-8% referral fees mask complex warranty obligations, high return rates, and rapid product obsolescence that require specialized operational architecture.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-white text-[#0B1F33] font-700 px-6 py-3 rounded-xl hover:bg-[#F2F4F8] transition-colors"
              >
                Talk to an Electronics Specialist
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
              { label: 'Amazon Electronics referral fee', value: '8%' },
              { label: 'Electronics return rate', value: '8–12%' },
              { label: 'Price erosion per year', value: '15–25%' },
              { label: 'Indian electronics market', value: 'Rs 5.8L Cr' },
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
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">Why Electronics D2C Margins Are Fragile</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Rapid Price Erosion',
                body: 'Electronics products lose 15–25% of their launch price within 12 months due to competitive pricing pressure, next-generation launches, and grey market undercutting. Brands that do not build a launch pricing strategy with planned markdown schedules face margin destruction as they chase price parity reactively.',
              },
              {
                title: 'Warranty and After-Sales Cost',
                body: 'Marketplace-sold electronics carry manufacturer warranty obligations that generate hidden costs — service center coordination, replacement part inventory, and customer-facing warranty claim processing. For brands without a structured warranty operations model, after-sales costs frequently exceed what was budgeted, compressing actual realized margins.',
              },
              {
                title: 'Grey Market and Counterfeit Competition',
                body: 'Electronics brands on Amazon India face persistent grey market and counterfeit listing competition that forces price concessions, generates negative reviews from unauthorized product, and dilutes brand equity. Without active Brand Registry management and listing protection, authentic sellers lose market share to unauthorized inventory.',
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
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">How EcomGrow Helps Electronics Brands</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Electronics Pricing Architecture',
                items: [
                  'Launch pricing strategy with planned markdown schedule',
                  'Bundle pricing to protect margin at volume',
                  'Channel-exclusive SKU strategy to prevent cross-channel price erosion',
                ],
              },
              {
                title: 'Warranty Operations Design',
                items: [
                  'Service center network mapping',
                  'Warranty claim process standardization',
                  'Replacement inventory planning',
                  'After-sales cost budgeting per SKU',
                ],
              },
              {
                title: 'Brand Registry and IP Protection',
                items: [
                  'Amazon Brand Registry enrollment and monitoring',
                  'Counterfeit reporting and enforcement workflow',
                  'Listing hijack detection and response',
                ],
              },
              {
                title: 'Electronics Inventory Lifecycle',
                items: [
                  'Product launch sell-through modeling',
                  'End-of-life clearance strategy',
                  'Refurbished/open-box channel design',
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
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">Electronics D2C Profitability Targets</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { metric: 'CM1 Target', value: '30–45%' },
              { metric: 'CM2 Target', value: '22–35%' },
              { metric: 'CM3 Target', value: '12–22%' },
              { metric: 'Return Rate Target', value: '<8%' },
              { metric: 'Price Erosion Management', value: '<10%/quarter' },
              { metric: 'Warranty Cost Target', value: '<3% of revenue' },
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
              { label: 'Fee Analysis', href: '/services/fee-analysis' },
              { label: 'Amazon India Calculator', href: '/calculators/amazon-india-profit-calculator' },
              { label: 'Revenue Control Framework', href: '/revenue-control-framework' },
              { label: 'Amazon vs Flipkart', href: '/marketplace-comparison/amazon-vs-flipkart' },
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
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-4">Get Your Electronics Brand Profit Audit</h2>
            <p className="text-[#5E7F99]">
              Uncover hidden warranty costs, fee inefficiencies, and pricing vulnerabilities in your electronics operation.
            </p>
          </div>
          <ProfitAuditForm />
        </div>
      </section>
    </>
  );
}
