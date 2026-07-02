import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { FAQ } from '../../components/FAQ';
import { Link } from '../../router';
import { ArrowRight, Calculator, BarChart3, DollarSign, Package, AlertCircle, CheckCircle, TrendingUp, Search } from 'lucide-react';

const capabilities = [
  {
    icon: Calculator,
    title: 'Complete Fee Stack Modelling',
    body: 'We map every fee touchpoint per order: referral fee, closing fee, FBA fulfillment, dimensional weight charges, storage fees, return processing, payment gateway, and any category-specific surcharges. Built as a dynamic model, not a static spreadsheet — so it updates with your pricing and SKU mix.',
  },
  {
    icon: DollarSign,
    title: 'Fee-Aware Pricing by SKU',
    body: 'For every active SKU on every marketplace, we calculate the minimum viable MRP needed to reach your target contribution margin. This becomes the pricing floor — below which the SKU either reprices upward or is delisted from that channel.',
  },
  {
    icon: Package,
    title: 'Dimensional Weight Audit',
    body: 'Dimensional weight is one of the most commonly miscalculated cost inputs in FBA. We audit your packaging dimensions against Amazon\'s volumetric weight formula and identify where packaging redesign or dimensional rebalancing can meaningfully reduce per-unit FBA costs — often ₹15–40 per unit.',
  },
  {
    icon: Search,
    title: 'Settlement Reconciliation',
    body: 'Marketplace settlement reports are notoriously difficult to reconcile. We build a reconciliation model that cross-references your expected fee rates against actual settlement deductions — identifying systematic discrepancies, incorrect category assignments, and overcharges that are recoverable.',
  },
  {
    icon: BarChart3,
    title: 'Cross-Platform Fee Comparison',
    body: 'For brands active on multiple platforms, we build a side-by-side contribution margin comparison by SKU and category across Amazon, Flipkart, Nykaa, and others. This reveals which channel is actually the most profitable to scale — which is often not the one with highest revenue.',
  },
  {
    icon: TrendingUp,
    title: 'Fee Structure Change Monitoring',
    body: 'Marketplace fee structures change multiple times per year. We monitor category fee updates, closing fee revisions, FBA rate changes, and storage fee adjustments — and proactively remodel the impact on your contribution margin before those changes affect your operations.',
  },
];

const feeCategories = [
  { platform: 'Amazon India', fees: ['Referral Fee: 5–15% by category', 'Closing Fee: ₹2–20 per unit', 'FBA Pick & Pack: ₹35–100+ per unit', 'FBA Weight Handling: volumetric or actual', 'Storage: monthly, with surcharge for aged inventory', 'Return Processing: per unit returned'] },
  { platform: 'Flipkart', fees: ['Commission: 5–13% by category', 'Collection Fee: 1.5–2.5% of settlement', 'Shipping Fee: ₹38–100 by zone and weight', 'Fixed Fee: ₹20–40 per order', 'Return Handling: category-dependent'] },
  { platform: 'Nykaa', fees: ['Commission: 20–30% (Beauty/Wellness)', 'Logistics: self-fulfilled or warehouse program', 'No FBA equivalent; brand responsible for SLA', 'Payment settlement: 7–14 day cycle'] },
];

const whoItsFor = [
  'Brands that have never formally mapped their complete marketplace fee structure',
  'Sellers who suspect settlement reports don\'t match expected fee rates',
  'Brands planning to reprice but need margin-floor data to do it intelligently',
  'Multi-platform operators who need a consolidated fee comparison to guide channel investment',
  'Any brand where FBA or fulfillment costs are unclear or variable month-to-month',
];

const faqItems = [
  {
    question: 'Can you identify settlement discrepancies and help us recover overcharges?',
    answer: 'Yes. Marketplace settlement reconciliation is a core part of the fee analysis service. We build a model that compares expected fees based on your category and product attributes against actual settlement deductions. Where systematic discrepancies exist, we document them with the detail required to raise a formal dispute through the platform\'s seller support process.',
  },
  {
    question: 'How often should a fee analysis be done?',
    answer: 'At minimum, annually — but for active marketplace sellers doing ₹50L+ per month, quarterly fee reviews are recommended. Amazon and Flipkart update fee structures multiple times per year, and a single category fee change on a high-velocity SKU can represent ₹2–5L of annual margin impact if not caught and repriced promptly.',
  },
  {
    question: 'We\'re a Shopify-first brand. Is fee analysis relevant for us?',
    answer: 'Fee analysis for pure Shopify brands focuses on payment gateway costs, app fees, logistics cost per order, and return processing — the same principle of full cost stack visibility applied to your D2C environment. The methodology is identical; the fee categories differ.',
  },
  {
    question: 'What do you deliver at the end of the fee analysis?',
    answer: 'A complete fee model in Excel or Google Sheets format — dynamic, so you can update pricing inputs and see margin outputs in real time. Plus: a prioritised list of margin improvement opportunities (repricing recommendations, packaging changes, FBA vs FBM switches), settlement reconciliation findings, and a channel comparison matrix if you\'re on multiple platforms.',
  },
  {
    question: 'Is this a one-time service or can it be part of an ongoing engagement?',
    answer: 'Fee Analysis is available as a standalone fixed-scope engagement. It\'s also built into our Profitability Audit and forms the foundation of our Marketplace Strategy work. For ongoing clients, we maintain and update the fee model monthly as part of our standard Revenue Control framework.',
  },
];

export function FeeAnalysisPage() {
  return (
    <>
      <SEOHead
        title="Marketplace Fee Analysis | Amazon & Flipkart Fee Mapping | EcomGrow"
        description="EcomGrow's Fee Analysis service maps your complete marketplace cost stack — Amazon India fees, Flipkart commissions, FBA charges, and return processing — and builds a dynamic contribution margin model by SKU and channel."
        canonical="https://ecomgrow.in/services/fee-analysis"
        keywords="amazon india fee analysis, flipkart commission analysis, marketplace fee mapping, fba cost optimisation, ecommerce fee structure india, amazon seller fee calculator"
      />

      <section className="bg-[#07111E] pt-20 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#0D2137] blur-3xl opacity-60"></div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-[#1E3A5A] to-transparent"></div>
        </div>
        <div className="max-w-5xl mx-auto px-5 sm:px-6 relative z-10">
          <Breadcrumb items={[{ label: 'Services', href: '/#services' }, { label: 'Fee Analysis', href: '/services/fee-analysis' }]} />
          <div className="mt-8 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#0D2137] border border-[#1E3A5A] rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] inline-block"></span>
              <span className="text-xs font-600 text-[#7EB8E0] tracking-wide uppercase">Revenue Control Framework — Margin Clarity</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-800 text-white mb-5 leading-tight tracking-tight">
              Know Every Rupee<br className="hidden sm:block" /> the Platform Takes
            </h1>
            <p className="text-lg sm:text-xl text-[#7EB8E0] leading-relaxed mb-8 max-w-2xl font-400">
              Marketplace fees are not a line item. They are a margin environment — one that requires a complete, SKU-level model to navigate with any precision. Most brands are making pricing and channel decisions without one.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 bg-white text-[#0B1F33] font-700 text-sm px-7 py-3.5 rounded-xl hover:bg-[#EBF2F8] transition-colors">
                  Book Strategy Call
                  <ArrowRight size={16} />
                </button>
              </Link>
              <Link href="/calculators/amazon-india-profit-calculator">
                <button className="inline-flex items-center gap-2 bg-transparent text-[#7EB8E0] border border-[#1E3A5A] font-600 text-sm px-7 py-3.5 rounded-xl hover:border-[#4ADE80] hover:text-[#4ADE80] transition-colors">
                  Try Free Calculator
                  <ArrowRight size={16} />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-5">The cost stack most brands are still estimating</h2>
              <div className="space-y-4 text-[#4B5563] leading-relaxed font-400">
                <p>
                  Sellers know the referral fee percentage. Most also know FBA costs exist. But the complete fee stack — closing fee, dimensional weight handling, storage, return processing, and settlement currency rounding — is rarely mapped precisely at the SKU level.
                </p>
                <p>
                  The result: pricing decisions are made on estimated margin. Channels are scaled based on revenue, not net contribution. And when the P&L doesn't match expectations, there's no model to explain the gap.
                </p>
                <p>
                  Fee Analysis builds the model that should have existed from the beginning. Dynamic, SKU-level, channel-specific — so that every pricing, listing, and channel investment decision has accurate margin data behind it.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              {feeCategories.map((fc, i) => (
                <div key={i} className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-5">
                  <div className="text-sm font-700 text-[#0B1F33] mb-3">{fc.platform}</div>
                  <ul className="space-y-1.5">
                    {fc.fees.map((fee, fi) => (
                      <li key={fi} className="flex items-start gap-2">
                        <span className="text-[#8CA9C0] text-xs mt-0.5 flex-shrink-0">—</span>
                        <span className="text-xs text-[#4B5563] font-400">{fee}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-2">What the fee analysis covers</h2>
          <p className="text-[#4B5563] mb-10 font-400">Six analytical modules. The output is a single, unified margin model your team can use for every decision.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {capabilities.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <div key={i} className="bg-white border border-[#E6ECF2] rounded-2xl p-6 hover:border-[#0B1F33] transition-colors duration-300">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-[#F7F9FC] rounded-xl flex items-center justify-center">
                      <Icon size={18} className="text-[#0B1F33]" />
                    </div>
                    <div>
                      <h3 className="text-base font-700 text-[#0B1F33] mb-2">{cap.title}</h3>
                      <p className="text-sm text-[#4B5563] leading-relaxed font-400">{cap.body}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-6">Who this is for</h2>
              <ul className="space-y-3">
                {whoItsFor.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-[#2E7D32] mt-0.5 flex-shrink-0" />
                    <span className="text-[#4B5563] text-sm leading-relaxed font-400">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-6">The most common findings</h2>
              <div className="space-y-3">
                {[
                  { finding: 'Dimensional weight overcharging', note: 'Packaging dimensions triggering volumetric weight calculations higher than actual weight — recoverable through packaging redesign' },
                  { finding: 'Incorrect category fee rate applied', note: 'Products listed in categories with higher referral fees than the correct classification — direct pricing correction opportunity' },
                  { finding: 'FBA economics wrong on specific SKUs', note: 'Slow-velocity or heavy SKUs where FBM would deliver 8–18% better contribution margin' },
                  { finding: 'Settlement discrepancies', note: 'Actual deductions higher than modelled rates — often worth ₹2–8L annually for a ₹5Cr brand' },
                ].map((f, i) => (
                  <div key={i} className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-xl p-4">
                    <div className="text-sm font-700 text-[#0B1F33] mb-1">{f.finding}</div>
                    <div className="text-xs text-[#4B5563] font-400">{f.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 border-t border-[#F0F4F8]">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-8">Common questions</h2>
          <FAQ items={faqItems} />
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-14">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <div className="bg-[#07111E] rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#0D2137] blur-3xl opacity-70 pointer-events-none"></div>
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl font-800 text-white mb-3">Get complete fee clarity for your business</h2>
              <p className="text-[#7EB8E0] mb-8 max-w-xl mx-auto font-400">Book a strategy session. We'll walk through your current fee visibility, identify the highest-impact analysis modules, and give you a clear scoping of the engagement.</p>
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 bg-white text-[#0B1F33] font-700 text-sm px-7 py-3.5 rounded-xl hover:bg-[#EBF2F8] transition-colors">
                  Book Strategy Call
                  <ArrowRight size={16} />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
