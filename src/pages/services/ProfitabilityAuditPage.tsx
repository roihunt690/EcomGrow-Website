import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { FAQ } from '../../components/FAQ';
import { Link } from '../../router';
import { ArrowRight, Search, DollarSign, BarChart3, AlertCircle, CheckCircle, TrendingUp, Package, Repeat2, Target } from 'lucide-react';

const capabilities = [
  {
    icon: DollarSign,
    title: 'Full Cost Stack Mapping',
    body: 'We build a complete variable cost model per SKU: COGS, packaging, inbound logistics, marketplace fees, FBA/fulfillment costs, return processing, and payment gateway charges. Most brands are missing 3–5 cost layers when they estimate margin.',
  },
  {
    icon: BarChart3,
    title: 'Contribution Margin by Channel',
    body: 'We calculate CM1, CM2, and CM3 separately for Amazon, Flipkart, D2C Shopify, and any other active channel. Brands frequently discover that their most "successful" channel is actually their least profitable one.',
  },
  {
    icon: Search,
    title: 'Blended CAC Reconstruction',
    body: 'We reconstruct true blended CAC across all acquisition sources — Meta, Google, organic, influencer, marketplace ads — and cross-reference it against actual contribution from those customers, not just first-order revenue.',
  },
  {
    icon: Package,
    title: 'Return Rate Forensics',
    body: 'Returns carry double cost: the outbound fulfillment already spent, and the inbound return processing fee. We analyse return rates by SKU, channel, and customer cohort to identify the highest-impact reduction opportunities.',
  },
  {
    icon: Repeat2,
    title: 'Repeat Purchase & LTV Analysis',
    body: 'Acquisition-only economics are a treadmill. We model 3-month, 6-month, and 12-month LTV by acquisition cohort and channel, and map your repeat purchase rate against industry benchmarks to size the retention revenue opportunity.',
  },
  {
    icon: TrendingUp,
    title: 'Pricing Architecture Review',
    body: 'We audit your pricing across channels for fee-awareness. Most brands are priced reactively. We identify where fee-aware repricing can recover 3–8% margin without touching volume, and where AOV improvement through bundling or upsell architecture can shift the economics meaningfully.',
  },
];

const whoItsFor = [
  'Brands doing ₹50L–₹50Cr in annual revenue who feel margins are thin but can\'t pinpoint why',
  'Founders who\'ve scaled revenue but feel cash flow doesn\'t reflect it',
  'Brands preparing for external investment who need clean unit economics documentation',
  'Multi-channel operators who suspect one channel is subsidising another',
  'Any brand where ROAS or revenue looks strong but the bank account says otherwise',
];

const agencyFailures = [
  { fail: 'They optimise for ROAS', reason: 'ROAS doesn\'t include COGS, marketplace fees, logistics, or returns. It\'s not a profitability metric.' },
  { fail: 'They audit campaigns, not economics', reason: 'A campaign audit tells you if your ads are efficient. A profitability audit tells you if your business is viable.' },
  { fail: 'They look at single channels', reason: 'Multi-channel brands need blended economics. A siloed view of Meta or Amazon will always mislead the overall picture.' },
  { fail: 'They don\'t model returns', reason: 'Agencies that manage acquisition don\'t have visibility into fulfilment and return data. The audit requires both.' },
];

const outcomes = [
  { metric: 'Margin Recovery', value: '8–18%', note: 'typical CM improvement from pricing and cost structure changes alone' },
  { metric: 'Cost Clarity', value: '100%', note: 'of variable costs mapped and assigned per channel and SKU' },
  { metric: 'Decision Speed', value: '10x', note: 'faster channel and pricing decisions with a live contribution margin model' },
];

const faqItems = [
  {
    question: 'How long does a profitability audit take?',
    answer: 'A standard profitability audit takes 2–3 weeks from data receipt to final deliverable. The process involves a structured data intake (P&L, marketplace fee statements, ad account data, logistics invoices), a working session with your team, and a final audit report with prioritised recommendations.',
  },
  {
    question: 'What data do you need to run the audit?',
    answer: 'At minimum: last 6 months of marketplace settlement reports, COGS by SKU, your ad spend by channel, logistics cost per order, and return rate data. The more granular the data, the more precise the output. We provide a structured data checklist at engagement start.',
  },
  {
    question: 'Is this a one-time engagement or ongoing?',
    answer: 'The audit itself is a fixed-scope engagement. Many clients then move to an ongoing Revenue Control partnership where we manage execution against the framework we build. Others take the audit findings and implement internally. Both are fine — the audit delivers value independently.',
  },
  {
    question: 'We\'re growing fast. Do we really need this now?',
    answer: 'Especially if you\'re growing fast. The faster you scale with broken unit economics, the larger the hole you\'re digging. We\'ve seen brands at ₹30Cr revenue with negative contribution margin — and the discovery that\'s happening at ₹5Cr is far less painful than at ₹30Cr.',
  },
  {
    question: 'What does the output look like?',
    answer: 'A structured audit report that includes: (1) Full cost stack model by channel and SKU, (2) Contribution margin waterfall from gross to CM3, (3) Ranked list of margin improvement opportunities with estimated impact, (4) Pricing review and fee-aware repricing recommendations, (5) A 90-day implementation roadmap with clear ownership.',
  },
];

export function ProfitabilityAuditPage() {
  return (
    <>
      <SEOHead
        title="D2C Profitability Audit | Contribution Margin Analysis | EcomGrow"
        description="EcomGrow's Profitability Audit maps your full cost stack, reconstructs contribution margin by channel, and identifies exactly where your margin is going — so you can fix it systematically."
        canonical="https://ecomgrow.in/services/profitability-audit"
        keywords="d2c profitability audit, contribution margin analysis, ecommerce unit economics audit, amazon india margin, d2c cost structure, blended CAC analysis"
      />

      <section className="bg-[#07111E] pt-20 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#0D2137] blur-3xl opacity-60"></div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-[#1E3A5A] to-transparent"></div>
        </div>
        <div className="max-w-5xl mx-auto px-5 sm:px-6 relative z-10">
          <Breadcrumb items={[{ label: 'Services', href: '/#services' }, { label: 'Profitability Audit', href: '/services/profitability-audit' }]} />
          <div className="mt-8 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#0D2137] border border-[#1E3A5A] rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] inline-block"></span>
              <span className="text-xs font-600 text-[#7EB8E0] tracking-wide uppercase">Revenue Control Framework — Pillar I: Margin Clarity</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-800 text-white mb-5 leading-tight tracking-tight">
              Stop Guessing Where<br className="hidden sm:block" /> Your Margin Is Going
            </h1>
            <p className="text-lg sm:text-xl text-[#7EB8E0] leading-relaxed mb-8 max-w-2xl font-400">
              Most D2C brands are running on incomplete unit economics. They know revenue. They know ad spend. But the full cost stack — by channel, by SKU, by cohort — is invisible. The Profitability Audit makes it visible.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 bg-white text-[#0B1F33] font-700 text-sm px-7 py-3.5 rounded-xl hover:bg-[#EBF2F8] transition-colors">
                  Book Strategy Call
                  <ArrowRight size={16} />
                </button>
              </Link>
              <Link href="/case-studies">
                <button className="inline-flex items-center gap-2 bg-transparent text-[#7EB8E0] border border-[#1E3A5A] font-600 text-sm px-7 py-3.5 rounded-xl hover:border-[#4ADE80] hover:text-[#4ADE80] transition-colors">
                  See Results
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
              <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-5 leading-snug">
                The problem most agencies never look at
              </h2>
              <div className="space-y-4 text-[#4B5563] leading-relaxed font-400">
                <p>
                  You are not losing money because your ads are inefficient. You are losing money because no one has ever mapped your full unit economics — and decisions are being made with incomplete information.
                </p>
                <p>
                  A 4x ROAS looks like success. But after Amazon's 12% referral fee, ₹70 FBA fulfillment cost, 18% return rate on your apparel SKUs, packaging at ₹45 per unit, and blended ad spend across channels — you may be generating ₹8 of contribution margin per order. Or negative contribution. And scaling spend on top of that makes things worse, not better.
                </p>
                <p>
                  The profitability audit exists to eliminate this blindspot permanently. We build a complete, channel-specific, SKU-level contribution margin model for your business — and identify exactly where the margin is leaking and what will recover it.
                </p>
              </div>
            </div>
            <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-6 sm:p-8">
              <h3 className="text-sm font-700 text-[#8CA9C0] uppercase tracking-wide mb-5">Where This Fits in the Framework</h3>
              <div className="space-y-4">
                {[
                  { pillar: 'Margin Clarity', active: true, desc: 'Build a complete CM model. Identify every cost layer. Map profitability by channel and SKU.' },
                  { pillar: 'Channel Efficiency', active: false, desc: 'Allocate spend to channels where contribution economics are strongest.' },
                  { pillar: 'Creative Velocity', active: false, desc: 'Test and iterate creative to improve CAC without increasing spend.' },
                  { pillar: 'Retention Compounding', active: false, desc: 'Build repeat purchase systems that reduce blended CAC over time.' },
                ].map((p, i) => (
                  <div key={i} className={`flex gap-3 p-4 rounded-xl border ${p.active ? 'bg-[#07111E] border-[#1E3A5A]' : 'bg-white border-[#E6ECF2]'}`}>
                    <div className={`flex-shrink-0 w-2 h-2 rounded-full mt-1.5 ${p.active ? 'bg-[#4ADE80]' : 'bg-[#D9E2EC]'}`}></div>
                    <div>
                      <div className={`text-sm font-700 mb-1 ${p.active ? 'text-white' : 'text-[#0B1F33]'}`}>{p.pillar}</div>
                      <div className={`text-xs leading-relaxed font-400 ${p.active ? 'text-[#7EB8E0]' : 'text-[#6B7280]'}`}>{p.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-2">What the audit covers</h2>
          <p className="text-[#4B5563] mb-10 font-400">Six distinct analytical modules. Each one surfaces a different dimension of your margin structure.</p>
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
              <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-6">Why most audits miss the point</h2>
              <div className="space-y-4">
                {agencyFailures.map((f, i) => (
                  <div key={i} className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-xl p-4">
                    <div className="flex items-start gap-3">
                      <AlertCircle size={15} className="text-[#DC2626] mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="text-sm font-700 text-[#0B1F33] mb-1">{f.fail}</div>
                        <div className="text-xs text-[#4B5563] leading-relaxed font-400">{f.reason}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#07111E] py-14">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <h2 className="text-xl font-700 text-[#7EB8E0] mb-8 uppercase tracking-wide text-sm">Typical Outcomes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {outcomes.map((o, i) => (
              <div key={i} className="bg-[#0A1929] border border-[#1E3A5A] rounded-2xl p-6 text-center">
                <div className="text-3xl font-800 text-[#4ADE80] mb-2">{o.value}</div>
                <div className="text-sm font-700 text-white mb-1">{o.metric}</div>
                <div className="text-xs text-[#4B7A9E] font-400">{o.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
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
              <h2 className="text-2xl sm:text-3xl font-800 text-white mb-3">Ready to see your real unit economics?</h2>
              <p className="text-[#7EB8E0] mb-8 max-w-xl mx-auto font-400">Book a strategy session. We'll walk through your business, identify the most impactful audit modules, and give you a clear picture of the engagement before any commitment.</p>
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
