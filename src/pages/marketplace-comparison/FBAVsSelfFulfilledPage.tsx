import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { FAQ } from '../../components/FAQ';
import { Link } from '../../router';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import { CheckCircle, XCircle, ArrowRight, ChevronRight, Package, Truck } from 'lucide-react';

const keyDifferences = [
  { feature: 'Shipping', fba: 'Amazon handles', fbm: 'Seller handles' },
  { feature: 'Cost', fba: 'Higher per unit', fbm: 'Lower per unit' },
  { feature: 'Control', fba: 'Low', fbm: 'High' },
  { feature: 'Prime Eligibility', fba: 'Yes (automatic)', fbm: 'No (unless SFP approved)' },
  { feature: 'Buy Box Advantage', fba: 'Strong', fbm: 'Moderate' },
  { feature: 'Returns Handling', fba: 'Amazon manages', fbm: 'Seller manages' },
  { feature: 'Storage Cost', fba: 'Rs 46/cubic ft/month', fbm: 'Own warehouse (variable)' },
  { feature: 'Customer Service', fba: 'Amazon handles fulfillment CS', fbm: 'Seller handles all CS' },
  { feature: 'Inventory Control', fba: 'Limited', fbm: 'Full' },
  { feature: 'Best For', fba: 'Fast-moving, lightweight products', fbm: 'Heavy, bulky, or slow-moving products' },
];

const fbaPros = [
  'Prime badge increases conversions',
  'Amazon handles storage, packing, and shipping',
  'Strong Buy Box eligibility',
  'No operational infrastructure needed',
  'Customer returns handled by Amazon',
];

const fbaCons = [
  'Higher fulfillment fees per unit',
  'Monthly storage fees add up',
  'IPI score requirement restricts slow sellers',
  'Limited control over packaging',
  'Long-term storage fees for unsold stock',
];

const fbmPros = [
  'Lower per-unit fulfillment cost',
  'Full control over packaging and shipping',
  'No storage fees to Amazon',
  'Better for heavy or bulky products',
  'Ideal for slow-moving or seasonal inventory',
];

const fbmCons = [
  'No automatic Prime eligibility',
  'Weaker Buy Box without SFP',
  'Seller handles all returns and CS',
  'Requires warehouse infrastructure',
  'More operational workload',
];

const useCases = [
  {
    title: 'Beginner Seller',
    recommendation: 'FBA',
    reason:
      'FBA removes the complexity of managing logistics. Focus on sourcing and listing while Amazon handles fulfillment. Higher fees are offset by Prime eligibility and easier operations.',
  },
  {
    title: 'High Volume Seller',
    recommendation: 'Hybrid (FBA + FBM)',
    reason:
      'Use FBA for your top-moving SKUs to maximize Buy Box performance. Use FBM as a backup for when FBA stock runs out. This prevents zero-sales days during stockouts.',
  },
  {
    title: 'Low Margin Products',
    recommendation: 'FBM',
    reason:
      'When FBA fees eat more than 15% of your selling price, self-fulfillment protects your margins. Calculate per-unit FBA cost before enrolling any low-ASP product.',
  },
  {
    title: 'Dropshipping Model',
    recommendation: 'FBM',
    reason:
      'Dropshipping requires FBM since inventory ships directly from supplier. Ensure you meet Amazon\'s dispatch SLA requirements or risk account health issues.',
  },
];

export function FBAVsSelfFulfilledPage() {
  const faqItems = [
    {
      question: 'Is FBA better than FBM?',
      answer:
        'FBA is better for scaling and Prime eligibility, while FBM is better for control and lower operational cost. The best option depends on your product type, weight, and margin. Most profitable sellers use both depending on the SKU.',
    },
    {
      question: 'Does FBA help win the Buy Box on Amazon India?',
      answer:
        'Yes. FBA is a strong positive signal for Buy Box eligibility. Amazon favors FBA because it controls fulfillment quality. FBM sellers can compete but need excellent metrics — 99%+ on-time shipment and under 1% cancellation rate.',
    },
    {
      question: 'What is the FBA fee structure for products in India?',
      answer:
        'FBA fees in India include fulfillment fees (small standard Rs 29–41, standard Rs 44–100+, heavy and bulky Rs 150–400+), monthly storage fees (Rs 46 per cubic foot standard, Rs 70+ during peak Oct–Dec), and long-term storage fees for inventory older than 181 days.',
    },
    {
      question: 'What IPI score do I need for unrestricted FBA storage?',
      answer:
        'Amazon requires an IPI score above 450 to avoid storage limits. Below 450 results in capacity restrictions that prevent new inbounds. Improve IPI by clearing excess inventory, fixing stranded listings, and improving sell-through rate.',
    },
    {
      question: 'Can I switch between FBA and self-fulfilled on Amazon India?',
      answer:
        'Yes. You can run both FBA and FBM offers on the same ASIN simultaneously. This is called a hybrid strategy and is recommended — use FBM as a backup when FBA stock runs out to avoid losing sales during stockout periods.',
    },
    {
      question: 'What types of products should never use FBA in India?',
      answer:
        'Avoid FBA for products where fees exceed 15% of selling price, perishable or temperature-sensitive items, high-return-rate products, and slow-moving seasonal SKUs with long-term storage risk. Always calculate FBA economics per SKU before enrolling.',
    },
    {
      question: 'What is Seller Fulfilled Prime (SFP) and how do I qualify?',
      answer:
        'SFP lets approved sellers show the Prime badge on self-fulfilled orders. You need 99%+ on-time delivery, same-day or next-day dispatch for Prime orders, and use of Amazon-approved carriers. SFP is not open to all sellers — contact Amazon Seller Support for current eligibility.',
    },
  ];

  return (
    <>
      <SEOHead
        title="FBA vs Self Fulfilled (FBM) – Which Is Better for Amazon Sellers in 2026? | EcomGrow"
        description="Compare Amazon FBA vs self-fulfilled (FBM). Learn costs, pros and cons, and which model is best for your business."
        canonical="https://ecomgrow.in/marketplace-comparison/fba-vs-self-fulfilled"
        keywords="amazon fba vs self fulfilled india, fba vs fbm india, amazon fulfillment india comparison, should i use fba india, fba vs fbm 2026"
      />

      <Breadcrumb
        items={[
          { label: 'Marketplace Comparison', href: '/marketplace-comparison/amazon-vs-flipkart' },
          { label: 'FBA vs Self-Fulfilled', href: '/marketplace-comparison/fba-vs-self-fulfilled' },
        ]}
      />

      {/* Hero */}
      <section className="bg-[#0B1F33] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block text-sm font-600 text-[#A8C0D6] uppercase tracking-wide mb-4">
              Fulfillment Decision Guide
            </span>
            <h1 className="text-4xl sm:text-5xl font-800 text-white mb-6 leading-tight">
              FBA vs Self Fulfilled (FBM) – Which Is Better for Amazon Sellers in 2026?
            </h1>
            <p className="text-lg text-[#A8C0D6] mb-10 leading-relaxed">
              Choosing between Amazon FBA and self-fulfilled (FBM) can directly impact your profit, operations, and scalability. This guide explains the key differences and helps you decide which is best.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-white text-[#0B1F33] font-700 px-6 py-3 rounded-xl hover:bg-[#F2F4F8] transition-colors"
              >
                Get Expert Advice
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link
                href="/calculators/amazon-india-profit-calculator"
                className="inline-flex items-center justify-center border border-white/30 text-white font-600 px-6 py-3 rounded-xl hover:bg-white/10 transition-colors"
              >
                Calculate FBA Profitability
                <ChevronRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Summary */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-sm font-600 text-[#5E7F99] uppercase tracking-wide">Overview</span>
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">Quick Summary</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border-2 border-[#E6ECF2] p-8 hover:border-[#0B1F33] transition-colors">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 bg-[#0B1F33] rounded-xl flex items-center justify-center">
                  <Package className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-700 text-[#0B1F33]">FBA</h3>
                  <p className="text-sm text-[#5E7F99]">Fulfillment by Amazon</p>
                </div>
              </div>
              <p className="text-[#5E7F99] leading-relaxed">
                Amazon handles fulfillment. You send inventory to Amazon's warehouse. Amazon stores, packs, ships, and manages returns on your behalf. You pay Amazon for these services.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-[#E6ECF2] p-8 hover:border-[#0B1F33] transition-colors">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 bg-[#0B1F33] rounded-xl flex items-center justify-center">
                  <Truck className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-700 text-[#0B1F33]">FBM (Self-Fulfilled)</h3>
                  <p className="text-sm text-[#5E7F99]">Fulfilled by Merchant</p>
                </div>
              </div>
              <p className="text-[#5E7F99] leading-relaxed">
                Seller handles fulfillment. You store inventory, pack orders, ship directly to customers, and manage returns. You keep more control but take on more operational responsibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Differences Table */}
      <section className="bg-[#F2F4F8] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-sm font-600 text-[#5E7F99] uppercase tracking-wide">Side by Side</span>
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">FBA vs Self Fulfilled – Key Differences</h2>
          </div>
          <div className="bg-white rounded-2xl border border-[#E6ECF2] overflow-hidden">
            <div className="grid grid-cols-3 bg-[#0B1F33] text-white px-6 py-4">
              <div className="font-700 text-sm">Feature</div>
              <div className="font-700 text-sm">FBA</div>
              <div className="font-700 text-sm">Self Fulfilled (FBM)</div>
            </div>
            {keyDifferences.map((row, index) => (
              <div
                key={row.feature}
                className={`grid grid-cols-3 px-6 py-4 border-t border-[#E6ECF2] ${index % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]'}`}
              >
                <div className="font-600 text-[#0B1F33] text-sm pr-4">{row.feature}</div>
                <div className="text-[#5E7F99] text-sm pr-4">{row.fba}</div>
                <div className="text-[#5E7F99] text-sm">{row.fbm}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pros and Cons */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-sm font-600 text-[#5E7F99] uppercase tracking-wide">Evaluation</span>
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">Pros and Cons of FBA vs FBM</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {/* FBA */}
            <div className="rounded-2xl border border-[#E6ECF2] overflow-hidden">
              <div className="bg-[#0B1F33] px-6 py-4">
                <h3 className="text-lg font-700 text-white">FBA – Fulfillment by Amazon</h3>
              </div>
              <div className="p-6 space-y-6">
                <div>
                  <p className="text-xs font-700 text-green-600 uppercase tracking-wide mb-3">Pros</p>
                  <ul className="space-y-2">
                    {fbaPros.map((p) => (
                      <li key={p} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                        <span className="text-[#5E7F99] text-sm">{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-700 text-red-500 uppercase tracking-wide mb-3">Cons</p>
                  <ul className="space-y-2">
                    {fbaCons.map((c) => (
                      <li key={c} className="flex items-start gap-2">
                        <XCircle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                        <span className="text-[#5E7F99] text-sm">{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            {/* FBM */}
            <div className="rounded-2xl border border-[#E6ECF2] overflow-hidden">
              <div className="bg-[#1A3A52] px-6 py-4">
                <h3 className="text-lg font-700 text-white">FBM – Self-Fulfilled</h3>
              </div>
              <div className="p-6 space-y-6">
                <div>
                  <p className="text-xs font-700 text-green-600 uppercase tracking-wide mb-3">Pros</p>
                  <ul className="space-y-2">
                    {fbmPros.map((p) => (
                      <li key={p} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                        <span className="text-[#5E7F99] text-sm">{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-700 text-red-500 uppercase tracking-wide mb-3">Cons</p>
                  <ul className="space-y-2">
                    {fbmCons.map((c) => (
                      <li key={c} className="flex items-start gap-2">
                        <XCircle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                        <span className="text-[#5E7F99] text-sm">{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Which One Should You Choose */}
      <section className="bg-[#F2F4F8] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-sm font-600 text-[#5E7F99] uppercase tracking-wide">Decision Guide</span>
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">Which One Should You Choose?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white rounded-2xl border border-[#E6ECF2] p-7">
              <h3 className="text-lg font-700 text-[#0B1F33] mb-4">Choose FBA for Scaling</h3>
              <p className="text-[#5E7F99] text-sm leading-relaxed mb-4">
                If your goal is to grow fast without building logistics infrastructure, FBA removes the operational bottleneck. Prime eligibility alone can increase conversion rates by 20–30%.
              </p>
              <ul className="space-y-2">
                {['Products under 2kg', 'High-velocity SKUs', 'Standardized packaging', 'No existing warehouse'].map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                    <span className="text-[#5E7F99] text-sm">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl border border-[#E6ECF2] p-7">
              <h3 className="text-lg font-700 text-[#0B1F33] mb-4">Choose FBM for Control</h3>
              <p className="text-[#5E7F99] text-sm leading-relaxed mb-4">
                If margins are thin or products are heavy, FBM protects your per-unit economics. You keep full control over quality and packaging, and avoid Amazon's storage and long-term fees.
              </p>
              <ul className="space-y-2">
                {['Products over 2kg', 'Fragile or custom items', 'Perishable products', 'Existing warehouse setup'].map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                    <span className="text-[#5E7F99] text-sm">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-[#0B1F33] rounded-2xl p-7">
              <h3 className="text-lg font-700 text-white mb-4">Best Strategy: Go Hybrid</h3>
              <p className="text-[#A8C0D6] text-sm leading-relaxed mb-4">
                Most profitable Amazon sellers don't choose one model — they use both. FBA for fast-moving, lightweight products. FBM as a backup to prevent zero-sales during FBA stockouts.
              </p>
              <ul className="space-y-2">
                {['FBA for top ASINs', 'FBM backup for all listings', 'FBM for heavy SKUs', 'Switch based on unit economics'].map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 shrink-0" />
                    <span className="text-[#A8C0D6] text-sm">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Real Use Cases */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-sm font-600 text-[#5E7F99] uppercase tracking-wide">Scenarios</span>
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">Real Use Cases</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {useCases.map((uc) => (
              <div key={uc.title} className="rounded-2xl border border-[#E6ECF2] p-7">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-700 text-[#0B1F33]">{uc.title}</h3>
                  <span className="text-xs font-700 bg-[#0B1F33] text-white px-3 py-1 rounded-full">
                    {uc.recommendation}
                  </span>
                </div>
                <p className="text-[#5E7F99] text-sm leading-relaxed">{uc.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links */}
      <section className="bg-[#F2F4F8] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-6">Related Resources</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { label: 'Amazon India Profit Calculator', href: '/calculators/amazon-india-profit-calculator' },
              { label: 'Amazon FBA Calculator', href: '/calculators/amazon-fba-calculator' },
              { label: 'Amazon Storage Fee Calculator', href: '/calculators/amazon-storage-fee-calculator-india' },
              { label: 'FBA vs Easy Ship Calculator', href: '/marketplace-comparison-tools/fba-vs-easy-ship-profit-calculator' },
              { label: 'Amazon vs Flipkart Comparison', href: '/marketplace-comparison/amazon-vs-flipkart' },
              { label: 'Amazon FBA Fees India Guide', href: '/blog/amazon-fba-fees-india-complete-guide' },
              { label: 'Amazon FBA Fees & Profit Guide', href: '/guide/amazon-fba-fees-and-profit-guide' },
              { label: 'Amazon Break-Even ACOS Calculator', href: '/calculators/amazon-break-even-acos-calculator' },
              { label: 'Fee Analysis Service', href: '/services/fee-analysis' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between rounded-2xl border border-[#E6ECF2] bg-white px-5 py-4 hover:border-[#0B1F33] hover:bg-[#F2F4F8] transition-colors group"
              >
                <span className="font-600 text-[#0B1F33] text-sm">{link.label}</span>
                <ChevronRight className="w-4 h-4 text-[#5E7F99] group-hover:text-[#0B1F33] transition-colors shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 border-t border-[#E6ECF2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-sm font-600 text-[#5E7F99] uppercase tracking-wide">Common Questions</span>
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">Frequently Asked Questions</h2>
          </div>
          <FAQ items={faqItems} />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F2F4F8] py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-4">Not Sure Which Model Fits Your Products?</h2>
            <p className="text-[#5E7F99]">
              Get a per-SKU fulfillment cost analysis and find out whether FBA or FBM delivers better unit economics for your catalog.
            </p>
          </div>
          <ProfitAuditForm />
        </div>
      </section>
    </>
  );
}
