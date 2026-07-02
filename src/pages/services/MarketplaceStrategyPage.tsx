import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { FAQ } from '../../components/FAQ';
import { Link } from '../../router';
import { ArrowRight, ShoppingBag, BarChart3, Target, Package, DollarSign, TrendingUp, CheckCircle, AlertCircle, Zap } from 'lucide-react';

const capabilities = [
  {
    icon: DollarSign,
    title: 'Marketplace Contribution Margin Mapping',
    body: 'We build a complete fee-stack model for every platform you sell on: referral fees, closing fees, fulfillment, storage, return processing, and ad spend. SKU-level and category-level. So every pricing and listing decision starts from accurate margin data — not estimates.',
  },
  {
    icon: Package,
    title: 'Fee-Aware Pricing Architecture',
    body: 'Marketplace pricing decisions made without full fee visibility are guesses. We work backwards from your target contribution margin to define minimum viable MRPs for every SKU on every platform — accounting for fee structure differences between Amazon, Flipkart, Nykaa, and others.',
  },
  {
    icon: Target,
    title: 'Sponsored Ads & Organic Rank System',
    body: 'Amazon Sponsored Products and Flipkart PLA are margin-compression risks if not managed against your unit economics. We build ad structures with ACOS targets set from your breakeven ROAS — and organic rank strategies that reduce long-term ad dependency.',
  },
  {
    icon: BarChart3,
    title: 'Channel Profitability Sequencing',
    body: 'When and how to expand to a new marketplace — based on fee structure, category demand, and your working capital capacity. We build a channel expansion scorecard that ranks platforms by net contribution potential for your specific product mix.',
  },
  {
    icon: ShoppingBag,
    title: 'FBA vs FBM Decision Framework',
    body: 'The fulfilment decision is a margin decision, not a logistics decision. We model FBA vs FBM economics per SKU — factoring dimensional weight, return rate, velocity, and storage risk — and give you a clear fulfilment map by product class.',
  },
  {
    icon: TrendingUp,
    title: 'Return Rate Reduction & Listing Quality',
    body: 'High return rates are often a listing problem — images that overpromise, size information that misleads, or product descriptions that don\'t set accurate expectations. We audit listing quality against return data and redesign content to reduce returns at the source.',
  },
];

const platforms = [
  { name: 'Amazon India', detail: 'FBA optimisation, Sponsored Products, A+ Content, pricing architecture, return rate management, account health' },
  { name: 'Flipkart', detail: 'Flipkart Assured strategy, Smart Fulfillment economics, PLA campaigns, catalogue quality, settlement reconciliation' },
  { name: 'Nykaa', detail: 'Beauty category margin modelling, commission structure navigation, editorial merchandising, listing standards compliance' },
  { name: 'Meesho', detail: 'Volume economics assessment, return rate risk modelling, price positioning for value-tier profitability' },
  { name: 'JioMart / Noon', detail: 'Category opportunity analysis, fee structure mapping, launch sequencing, profitability baseline setting' },
];

const whoItsFor = [
  'Brands active on 2+ marketplaces who don\'t have clear visibility into net contribution by platform',
  'Amazon or Flipkart sellers whose margins are thin or negative and don\'t know exactly why',
  'D2C brands planning marketplace expansion who want to model economics before committing inventory',
  'Brands with high return rates on marketplace that are eroding the P&L silently',
  'Founders who suspect their marketplace ad spend is inefficient but can\'t prove it',
];

const faqItems = [
  {
    question: 'Do you manage marketplace accounts directly, or is this strategy only?',
    answer: 'We offer both. Full account management (catalogue, ads, pricing, inventory) is available for brands who want complete operational handover. Strategy-only engagements focus on economics modelling, pricing architecture, and a structured playbook for internal execution. Most brands start with a strategy engagement and move to managed services.',
  },
  {
    question: 'How do you handle Amazon Sponsored Products differently from a typical PPC agency?',
    answer: 'A standard PPC agency optimises for ACOS. We optimise for contribution margin after ACOS. This means campaign structures are built with your margin model as a hard constraint — bid caps are set from breakeven ROAS, not platform recommendations. We also integrate organic rank strategy into the paid approach so ad spend reduces over time, not compounds.',
  },
  {
    question: 'We\'re already on Amazon with ₹5Cr+ revenue. Is there still meaningful improvement?',
    answer: 'Consistently. At that revenue scale, the most impactful areas are usually: (1) Pricing architecture — recovering 2–5% margin from fee-aware repricing, (2) FBA vs FBM rebalancing — moving specific SKUs out of FBA where the economics don\'t work, (3) Return rate improvement — especially in categories with 15%+ return rates, (4) Ad efficiency — rebuilding campaign architecture around contribution margin targets.',
  },
  {
    question: 'Can you help with multi-marketplace inventory and working capital management?',
    answer: 'We\'re not a logistics or ERP consultancy, but we do model inventory and working capital implications as part of channel expansion strategy. We build the economics framework; operational execution of inventory management is usually done by the brand\'s internal team or an existing logistics partner.',
  },
  {
    question: 'How long before we see margin improvement on Amazon?',
    answer: 'Pricing and listing changes can show impact within 2–4 weeks. FBA vs FBM restructuring typically shows 4–8 weeks. Ad architecture rebuild shows meaningful ACOS improvement in 6–10 weeks with proper testing cycles. Return rate reduction through listing quality usually shows 8–12 weeks as new listings replace old. We prioritise quick wins alongside structural changes.',
  },
];

export function MarketplaceStrategyPage() {
  return (
    <>
      <SEOHead
        title="Marketplace Strategy | Amazon & Flipkart Margin Optimisation | EcomGrow"
        description="EcomGrow's Marketplace Strategy service builds contribution margin-first operations across Amazon India, Flipkart, Nykaa, and other Indian marketplaces — fee-aware pricing, FBA optimisation, and margin-driven ad strategy."
        canonical="https://ecomgrow.in/services/marketplace-strategy"
        keywords="amazon india marketplace strategy, flipkart seller strategy, d2c marketplace marketing india, amazon fba optimisation, marketplace margin optimisation, amazon sponsored products india"
      />

      <section className="bg-[#07111E] pt-20 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#0D2137] blur-3xl opacity-60"></div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-[#1E3A5A] to-transparent"></div>
        </div>
        <div className="max-w-5xl mx-auto px-5 sm:px-6 relative z-10">
          <Breadcrumb items={[{ label: 'Services', href: '/#services' }, { label: 'Marketplace Strategy', href: '/services/marketplace-strategy' }]} />
          <div className="mt-8 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#0D2137] border border-[#1E3A5A] rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] inline-block"></span>
              <span className="text-xs font-600 text-[#7EB8E0] tracking-wide uppercase">Revenue Control Framework — Channel Efficiency</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-800 text-white mb-5 leading-tight tracking-tight">
              Marketplace Revenue<br className="hidden sm:block" /> With Margin Discipline
            </h1>
            <p className="text-lg sm:text-xl text-[#7EB8E0] leading-relaxed mb-8 max-w-2xl font-400">
              Amazon, Flipkart, Nykaa — these are not just distribution channels. They are margin environments with specific fee structures, return dynamics, and ad economics. Operating in them without a margin model is how brands grow revenue and lose money simultaneously.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 bg-white text-[#0B1F33] font-700 text-sm px-7 py-3.5 rounded-xl hover:bg-[#EBF2F8] transition-colors">
                  Book Strategy Call
                  <ArrowRight size={16} />
                </button>
              </Link>
              <Link href="/marketplace">
                <button className="inline-flex items-center gap-2 bg-transparent text-[#7EB8E0] border border-[#1E3A5A] font-600 text-sm px-7 py-3.5 rounded-xl hover:border-[#4ADE80] hover:text-[#4ADE80] transition-colors">
                  View Fee Guide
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
              <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-5">The margin problem hiding inside marketplace revenue</h2>
              <div className="space-y-4 text-[#4B5563] leading-relaxed font-400">
                <p>
                  A brand doing ₹1Cr/month on Amazon looks like a success. But the referral fee, closing fee, FBA stack, Sponsored Products ACOS, and return processing combined can consume 35–45% of that revenue before a single variable cost is deducted.
                </p>
                <p>
                  Marketplace strategy that doesn't start with a complete fee model is marketing strategy — not business strategy. We build the economics first, then build the execution around it.
                </p>
                <p>
                  Specifically: fee-aware pricing by SKU and platform, FBA vs FBM decisions modelled on real cost data, ad spend governed by margin-calibrated ACOS limits, and return rates treated as a profitability variable, not a logistics afterthought.
                </p>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-700 text-[#8CA9C0] uppercase tracking-wide mb-4">Platforms We Work Across</h3>
              <div className="space-y-3">
                {platforms.map((p, i) => (
                  <div key={i} className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-xl px-5 py-4">
                    <div className="text-sm font-700 text-[#0B1F33] mb-1">{p.name}</div>
                    <div className="text-xs text-[#4B5563] font-400">{p.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-2">Service capabilities</h2>
          <p className="text-[#4B5563] mb-10 font-400">From fee structure analysis to account management — all built on a margin-first operating model.</p>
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
              <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-6">What success looks like</h2>
              <div className="space-y-3">
                {[
                  { label: 'Net contribution per order', value: 'Positive and tracked — not inferred from revenue growth' },
                  { label: 'Ad spend governed by ACOS floors', value: 'Set from your margin model, not platform defaults' },
                  { label: 'FBA costs aligned to SKU economics', value: 'Not uniform — optimised per product class' },
                  { label: 'Return rate treated as a margin lever', value: 'Monitored, analysed, and actively reduced' },
                ].map((o, i) => (
                  <div key={i} className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-xl p-4">
                    <div className="text-sm font-700 text-[#0B1F33] mb-1">{o.label}</div>
                    <div className="text-xs text-[#4B5563] font-400">{o.value}</div>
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
              <h2 className="text-2xl sm:text-3xl font-800 text-white mb-3">Let's map your marketplace economics</h2>
              <p className="text-[#7EB8E0] mb-8 max-w-xl mx-auto font-400">One strategy session. We'll identify your highest-impact margin improvement opportunities across every platform you sell on — before any engagement begins.</p>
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
