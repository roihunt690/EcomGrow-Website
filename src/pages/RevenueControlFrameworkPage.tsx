import { SEOHead } from '../components/SEOHead';
import { FAQ } from '../components/FAQ';
import { Link } from '../router';
import { ProfitAuditForm } from '../components/ProfitAuditForm';
import {
  BarChart3,
  Target,
  Zap,
  RefreshCw,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  AlertTriangle,
  Layers,
  ChevronRight,
} from 'lucide-react';

const stats = [
  { value: '300+', label: 'Brands Implemented' },
  { value: '4', label: 'Pillars' },
  { value: '8–14%', label: 'Avg Margin Lift' },
  { value: '90 Days', label: 'Full Operation' },
];

const problemCards = [
  {
    title: 'Silo Optimization',
    desc: 'Marketing optimizes ROAS. Logistics optimizes cost-per-shipment. Marketplace optimizes sell-through. Each team wins their own metric while the overall unit economics deteriorate. No single function has visibility into the full contribution margin waterfall.',
  },
  {
    title: 'Blended Metrics',
    desc: 'Blended ROAS, blended margin, blended CAC — all are averages that mask the distribution underneath. A 3.8x blended ROAS can coexist with ten underperforming SKUs destroying margin. Blended numbers tell you the outcome; they never tell you the cause.',
  },
  {
    title: 'Reactive Decision-Making',
    desc: 'Most brands respond to last month\'s data with this month\'s budget changes. By the time the data is visible, the damage is done. Sustainable profitability requires a proactive operating model that flags margin deterioration before it compounds.',
  },
];

const pillars = [
  {
    number: '01',
    name: 'Margin Clarity',
    tagline: 'Know exactly where every rupee goes.',
    icon: BarChart3,
    color: 'blue',
    headerBg: 'bg-blue-600',
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    accentBg: 'bg-blue-50',
    accentBorder: 'border-blue-100',
    description:
      'Margin Clarity is the foundation of the entire framework. Without knowing your true CM1, CM2, and CM3 by SKU and by channel, every other optimization decision is directional at best. Most brands are operating on incomplete cost models — missing two to four cost layers in their per-unit economics. Margin Clarity maps the full variable cost stack and surfaces the decisions that will improve it.',
    components: [
      'SKU-level contribution margin model (CM1, CM2, CM3)',
      'Channel-specific cost allocation by marketplace and format',
      'Returns forensics by SKU and acquisition source',
      'Fee-aware pricing architecture review',
      'Monthly margin monitoring dashboard with anomaly alerts',
    ],
    insight: {
      label: 'Key Insight',
      text: 'Brands that complete a full Margin Clarity audit identify an average of 3–5 immediate cost reduction actions worth 6–12% margin improvement — before changing a single campaign.',
    },
  },
  {
    number: '02',
    name: 'Channel Efficiency',
    tagline: 'Extract maximum value from every channel.',
    icon: Target,
    color: 'emerald',
    headerBg: 'bg-emerald-600',
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
    accentBg: 'bg-emerald-50',
    accentBorder: 'border-emerald-100',
    description:
      'Once you have margin clarity by channel, Channel Efficiency uses that data to systematically allocate inventory, marketing budget, and operational resources to the channels generating the strongest contribution economics. Most brands discover that two or three channels are subsidizing one or two others — and that reallocation alone produces meaningful margin improvement without touching acquisition spend.',
    components: [
      'Channel contribution ranking by CM2 and CM3',
      'Inventory allocation framework by margin priority',
      'Marketplace fee optimization (FBA vs FBM, category review)',
      'D2C website conversion and AOV architecture',
      'Quick commerce eligibility assessment by SKU',
    ],
    insight: {
      label: 'Key Insight',
      text: 'Reallocating 20% of inventory from the lowest-margin channel to the highest-margin channel is often the single highest-ROI action available to a multi-channel brand.',
    },
  },
  {
    number: '03',
    name: 'Creative Velocity',
    tagline: 'Test faster than competitors can react.',
    icon: Zap,
    color: 'amber',
    headerBg: 'bg-amber-500',
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-600',
    accentBg: 'bg-amber-50',
    accentBorder: 'border-amber-100',
    description:
      'Rising CAC is primarily a creative problem. Platforms reward novelty and punish repetition. Brands that maintain a higher creative testing cadence than competitors reduce fatigue faster, discover winning hooks earlier, and maintain lower effective CPAs over time. Creative Velocity is a system for industrializing creative production and testing — not an aesthetic exercise, but an economic one.',
    components: [
      'Weekly creative testing cadence with defined volume targets',
      'Hook rate and CTR benchmarks by ad format and placement',
      'Winning creative scaling protocol with budget guardrails',
      'Creative fatigue detection and retirement triggers',
      'Channel-specific ROAS floors linked to CM2 per product',
    ],
    insight: {
      label: 'Key Insight',
      text: 'Brands running four or more new creative variants per week consistently maintain CPAs 18–30% below category benchmarks, even in competitive ad auctions.',
    },
  },
  {
    number: '04',
    name: 'Retention Compounding',
    tagline: 'Turn customers into a self-funding growth engine.',
    icon: RefreshCw,
    color: 'rose',
    headerBg: 'bg-rose-600',
    iconBg: 'bg-rose-50',
    iconColor: 'text-rose-600',
    accentBg: 'bg-rose-50',
    accentBorder: 'border-rose-100',
    description:
      'Retention Compounding closes the loop. As the repeat purchase rate improves, the effective CAC per order decreases because more revenue is coming from customers already acquired. This improves LTV:CAC, which allows reinvestment in profitable acquisition, which grows the customer base, which improves retention economics further. The compound effect is nonlinear: a 5% retention improvement typically generates a 25–95% improvement in profitability.',
    components: [
      'Post-purchase automation sequence (day 0–3, 7–14, 30, 45)',
      'Cohort-based repeat purchase rate tracking',
      'LTV:CAC ratio monitoring by acquisition channel',
      'VIP program architecture for high-value customers',
      'Win-back flow for lapsed customers by category',
    ],
    insight: {
      label: 'Key Insight',
      text: 'Every 1% improvement in 90-day repeat purchase rate is worth approximately 3–5x its face value in reduced effective CAC for subsequent acquisition spend.',
    },
  },
];

const interactions = [
  {
    from: 'Margin Clarity',
    to: 'Channel Efficiency',
    desc: 'Cost data from Margin Clarity drives the channel allocation decisions in Channel Efficiency. Without CM2 by channel, there is no rational basis for inventory or spend prioritization.',
  },
  {
    from: 'Channel Efficiency',
    to: 'Creative Velocity',
    desc: 'Channel allocation determines where creative resources are deployed. Creative Velocity operates at the channel level, with different testing cadences and ROAS floors per channel.',
  },
  {
    from: 'Creative Velocity',
    to: 'Retention Compounding',
    desc: 'More efficient acquisition (lower CAC from better creative) means more customers entering the retention architecture at lower cost — amplifying the compounding effect.',
  },
  {
    from: 'Retention Compounding',
    to: 'Margin Clarity',
    desc: 'Improved repeat rate changes the unit economics model. Higher LTV shifts the break-even CAC calculation, allowing higher acquisition spend while maintaining positive CM3.',
  },
];

const diagnosticQuestions = [
  { pillar: 'Margin Clarity', question: 'Do you know the exact net margin per SKU after all marketplace fees, returns, and fulfillment costs?' },
  { pillar: 'Margin Clarity', question: 'Can you identify your top 3 SKUs by margin contribution versus top 3 by revenue?' },
  { pillar: 'Channel Efficiency', question: 'Do you have a written channel priority hierarchy guiding new inventory allocation?' },
  { pillar: 'Channel Efficiency', question: 'Have you calculated effective cost-per-rupee-of-revenue for each channel in the last 30 days?' },
  { pillar: 'Creative Velocity', question: 'Do you have a new ad creative in production right now?' },
  { pillar: 'Creative Velocity', question: 'Do you have defined CTR and hook rate benchmarks for each ad format?' },
  { pillar: 'Retention Compounding', question: 'Do you have an automated post-purchase sequence running within 48 hours of every first order?' },
  { pillar: 'Retention Compounding', question: 'Do you know your repeat purchase rate by cohort?' },
];

const scoreTiers = [
  { range: '0–3 Yes', label: 'Critical Gaps', desc: 'The fundamentals are not in place. Scaling now will amplify structural problems. Prioritize Margin Clarity and one other pillar immediately.', color: 'text-red-400' },
  { range: '4–6 Yes', label: 'Significant Gaps', desc: 'Partial infrastructure exists but the system is not connected. Identify the two weakest pillars and build out systematically over the next 60 days.', color: 'text-amber-400' },
  { range: '7–8 Yes', label: 'Ready to Scale', desc: 'The framework foundations are in place. Focus on deepening each pillar and connecting the data flows between them for compounding returns.', color: 'text-emerald-400' },
];

const resourceLinks = [
  { label: 'D2C Growth Guide', desc: 'Complete guide to profitable D2C growth in India', href: '/guides/profitable-d2c-growth-india' },
  { label: 'Profitability Audit', desc: 'Full SKU-level margin analysis and roadmap', href: '/services/profitability-audit' },
  { label: 'Amazon India Calculator', desc: 'Calculate true net margin after all Amazon fees', href: '/calculators/amazon-india-profit-calculator' },
  { label: 'Case Studies', desc: 'Real results from brands using the framework', href: '/case-studies' },
];

const faqItems = [
  {
    question: 'What is the Revenue Control Framework?',
    answer: 'The Revenue Control Framework is EcomGrow\'s proprietary operating model that organizes the four critical leverage points of D2C profitability — Margin Clarity, Channel Efficiency, Creative Velocity, and Retention Compounding — into a connected system. Each pillar is independently valuable but the compounding returns come from operating all four together.',
  },
  {
    question: 'How is it different from performance marketing?',
    answer: 'Performance marketing operates on one variable: acquisition cost. The Revenue Control Framework operates across the entire profit stack — cost structure, channel allocation, creative efficiency, and retention economics. It treats marketing as one variable in a larger system, not the primary lever for profitability.',
  },
  {
    question: 'Which pillar should we focus on first?',
    answer: 'Always Margin Clarity. Without knowing your true CM1, CM2, and CM3 by SKU and channel, every other decision is directional. Channel Efficiency decisions, ROAS floors for Creative Velocity, and LTV:CAC targets for Retention Compounding all require the cost data that Margin Clarity produces.',
  },
  {
    question: 'How long does it take to implement?',
    answer: 'Initial Margin Clarity work takes four to six weeks — data gathering, modeling, and validation. Channel Efficiency and Creative Velocity systems are typically operational within sixty days of starting. Full framework operation, including a functioning Retention Compounding architecture, is achievable in ninety to one hundred twenty days.',
  },
  {
    question: 'What business size is the framework designed for?',
    answer: 'The framework is applicable from ₹25L/month to ₹50Cr+ monthly revenue. The complexity of implementation scales with the number of SKUs and channels, but the principles apply at any scale. Brands at ₹25L/month benefit from building the infrastructure early rather than retrofitting it later.',
  },
  {
    question: 'Can I implement the framework without EcomGrow?',
    answer: 'The principles are available to any brand willing to build the infrastructure. The guides and calculators on this site cover the methodology in detail. EcomGrow accelerates implementation by bringing benchmark data, tooling, and experienced analysts — but a capable internal team can implement the framework independently.',
  },
  {
    question: 'How does it integrate with existing tech stack?',
    answer: 'The framework is platform-agnostic. It works with Shopify, WooCommerce, or custom D2C platforms. It integrates with Meta, Google, and Amazon Ads. Data flows are typically built on standard reporting outputs from marketplace settlement reports, ad platforms, and your WMS or 3PL. No proprietary software is required.',
  },
  {
    question: 'What does a EcomGrow framework engagement look like?',
    answer: 'Engagements start with a two-week diagnostic covering all four pillars — a structured data review, team interviews, and gap identification. This produces a framework gap report and implementation roadmap. Subsequent work runs in thirty-day sprints, each focused on specific pillar milestones, with weekly reporting and monthly business reviews.',
  },
];

export function RevenueControlFrameworkPage() {
  return (
    <>
      <SEOHead
        title="Revenue Control Framework™ – EcomGrow's D2C Profit Operating System"
        description="The Revenue Control Framework is EcomGrow's 4-pillar system for sustainable D2C profitability: Margin Clarity, Channel Efficiency, Creative Velocity, and Retention Compounding."
        canonical="https://ecomgrow.in/revenue-control-framework"
        keywords="revenue control framework, d2c profitability system, ecommerce profit optimization, margin clarity, channel efficiency, creative velocity, retention compounding"
      />

      {/* Hero */}
      <section className="bg-[#0B1F33] pt-20 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full bg-[#0D2A44] blur-3xl opacity-60" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[1px] bg-gradient-to-r from-transparent via-[#1E3A5A] to-transparent" />
        </div>
        <div className="max-w-5xl mx-auto px-5 sm:px-6 relative z-10">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-[#B3C5D6]">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li className="flex items-center gap-2"><span>/</span><span className="text-white">Revenue Control Framework</span></li>
            </ol>
          </nav>
          <div className="inline-flex items-center gap-2 bg-[#0D2A44] border border-[#1E3A5A] rounded-full px-4 py-1.5 mb-6">
            <Layers size={13} className="text-[#7EB8E0]" />
            <span className="text-xs font-600 text-[#7EB8E0] tracking-wide uppercase">Proprietary Operating System</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-800 text-white mb-5 leading-tight tracking-tight">
            Revenue Control{' '}
            <span className="text-blue-300">Framework™</span>
          </h1>
          <p className="text-lg sm:text-xl text-[#7EB8E0] leading-relaxed mb-8 max-w-2xl font-400">
            A four-pillar operating system that replaces reactive optimization with a proactive, interconnected approach to D2C profitability — built for brands that want margin to compound with scale, not erode.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/contact">
              <button className="inline-flex items-center gap-2 bg-white text-[#0B1F33] font-700 text-sm px-7 py-3.5 rounded-xl hover:bg-[#EBF2F8] transition-colors">
                Request a Framework Audit
                <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/guides/profitable-d2c-growth-india">
              <button className="inline-flex items-center gap-2 bg-transparent text-[#7EB8E0] border border-[#1E3A5A] font-600 text-sm px-7 py-3.5 rounded-xl hover:border-[#4ADE80] hover:text-[#4ADE80] transition-colors">
                Read the D2C Growth Guide
                <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#07111E] border-b border-[#1E3A5A] py-8">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl sm:text-3xl font-800 text-white mb-1">{s.value}</div>
                <div className="text-xs font-500 text-[#5E7F99] uppercase tracking-wide">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Most Brands Fail */}
      <section className="bg-[#F2F4F8] py-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-4 leading-snug">
            Why Most Brands Never Achieve Consistent Profitability
          </h2>
          <p className="text-[#5E7F99] leading-relaxed mb-8 max-w-3xl">
            The majority of D2C brands in India have the same profitability problem: three structural patterns that individually are manageable but together create an environment where margin is perpetually elusive despite growing revenue.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {problemCards.map((card, i) => (
              <div key={i} className="bg-white border border-[#E6ECF2] rounded-2xl p-6">
                <div className="flex items-start gap-3 mb-3">
                  <AlertTriangle size={16} className="text-amber-500 flex-shrink-0 mt-0.5" />
                  <h3 className="text-base font-700 text-[#0B1F33]">{card.title}</h3>
                </div>
                <p className="text-sm text-[#5E7F99] leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-[#0B1F33] rounded-2xl p-6 sm:p-8">
            <p className="text-[#7EB8E0] leading-relaxed font-500">
              The Revenue Control Framework replaces reactive optimization with a proactive system. Each pillar addresses one of these structural failure modes — and together they create a self-reinforcing operating model where improving one dimension automatically strengthens the others.
            </p>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-3 leading-snug">The Four Pillars</h2>
            <p className="text-[#5E7F99] leading-relaxed max-w-2xl">
              Each pillar targets a distinct layer of the profitability stack. Implemented individually, each generates meaningful improvement. Implemented together, they produce compounding returns.
            </p>
          </div>
          <div className="space-y-8">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div key={i} className="border border-[#E6ECF2] rounded-2xl overflow-hidden">
                  <div className={`${pillar.headerBg} px-6 py-4 flex items-center gap-3`}>
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-white" />
                    </div>
                    <div>
                      <span className="text-xs font-700 text-white/60 uppercase tracking-wide">Pillar {pillar.number}</span>
                      <h3 className="text-base font-800 text-white leading-none mt-0.5">{pillar.name} — {pillar.tagline}</h3>
                    </div>
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="lg:col-span-2">
                        <p className="text-sm text-[#5E7F99] leading-relaxed mb-5">{pillar.description}</p>
                        <h4 className="text-xs font-700 text-[#0B1F33] uppercase tracking-wide mb-3">Pillar Components</h4>
                        <ul className="space-y-2">
                          {pillar.components.map((comp, j) => (
                            <li key={j} className="flex items-start gap-2.5">
                              <CheckCircle size={14} className="text-[#2E7D32] flex-shrink-0 mt-0.5" />
                              <span className="text-sm text-[#5E7F99] leading-relaxed">{comp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className={`${pillar.accentBg} border ${pillar.accentBorder} rounded-2xl p-5 h-full`}>
                          <div className="flex items-center gap-2 mb-3">
                            <TrendingUp size={14} className={pillar.iconColor} />
                            <span className={`text-xs font-700 ${pillar.iconColor} uppercase tracking-wide`}>{pillar.insight.label}</span>
                          </div>
                          <p className="text-sm text-[#0B1F33] leading-relaxed font-500">{pillar.insight.text}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How the Pillars Interact */}
      <section className="bg-[#F2F4F8] py-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-3 leading-snug">How the Pillars Interact</h2>
          <p className="text-[#5E7F99] leading-relaxed mb-8 max-w-2xl">
            The four pillars are not independent programs — they form a closed-loop system. Each pillar feeds data and outcomes into the next, creating a self-reinforcing cycle of margin improvement.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {interactions.map((item, i) => (
              <div key={i} className="bg-white border border-[#E6ECF2] rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm font-700 text-[#0B1F33]">{item.from}</span>
                  <ArrowRight size={14} className="text-[#5E7F99] flex-shrink-0" />
                  <span className="text-sm font-700 text-[#0B1F33]">{item.to}</span>
                </div>
                <p className="text-xs text-[#5E7F99] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl p-6 sm:p-8">
            <h3 className="text-base font-700 text-[#0B1F33] mb-4">30 / 60 / 90 Day Timeline</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { period: 'Days 1–30', label: 'Diagnostic and Foundation', items: ['Full cost stack mapping complete', 'CM1, CM2, CM3 by SKU and channel', 'Channel contribution ranking established', 'Quick wins identified and actioned'] },
                { period: 'Days 31–60', label: 'Systems and Execution', items: ['Channel allocation optimized', 'Creative testing cadence live', 'Post-purchase automation deployed', 'Weekly reporting cadence running'] },
                { period: 'Days 61–90', label: 'Compounding and Scale', items: ['Retention architecture fully live', 'LTV:CAC monitoring active', 'Break-even ROAS floors enforced', 'Framework operating as closed loop'] },
              ].map((phase, i) => (
                <div key={i} className="bg-[#F2F4F8] border border-[#E6ECF2] rounded-xl p-5">
                  <div className="text-xs font-700 text-[#5E7F99] uppercase tracking-wide mb-1">{phase.period}</div>
                  <div className="text-sm font-700 text-[#0B1F33] mb-3">{phase.label}</div>
                  <ul className="space-y-1.5">
                    {phase.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2">
                        <CheckCircle size={12} className="text-[#2E7D32] flex-shrink-0 mt-0.5" />
                        <span className="text-xs text-[#5E7F99] leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Framework Self-Diagnostic */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-3 leading-snug">Framework Self-Diagnostic</h2>
          <p className="text-[#5E7F99] leading-relaxed mb-8">
            Eight questions — two per pillar. If you cannot answer yes to all eight, you have framework gaps that are costing you margin right now. Be honest. Partial answers count as no.
          </p>
          <div className="space-y-3 mb-8">
            {diagnosticQuestions.map((q, i) => (
              <div key={i} className="flex items-start gap-4 bg-[#F2F4F8] border border-[#E6ECF2] rounded-2xl px-5 py-4">
                <span className="flex-shrink-0 w-7 h-7 bg-[#0B1F33] text-white text-xs font-700 rounded-lg flex items-center justify-center">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-600 text-[#5E7F99] uppercase tracking-wide">{q.pillar}</span>
                  <p className="text-sm text-[#0B1F33] leading-relaxed mt-1">{q.question}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-[#0B1F33] rounded-2xl p-6 sm:p-8 mb-6">
            <h3 className="text-sm font-700 text-[#7EB8E0] uppercase tracking-wide mb-5">Score Your Diagnostic</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {scoreTiers.map((tier, i) => (
                <div key={i} className="bg-[#07111E] border border-[#1E3A5A] rounded-xl p-5">
                  <div className={`text-base font-800 mb-1 ${tier.color}`}>{tier.range}</div>
                  <div className="text-sm font-700 text-white mb-2">{tier.label}</div>
                  <div className="text-xs text-[#5E7F99] leading-relaxed">{tier.desc}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="text-center">
            <Link href="/contact">
              <button className="inline-flex items-center gap-2 bg-[#0B1F33] text-white font-700 text-sm px-7 py-3.5 rounded-xl hover:bg-[#113A63] transition-colors">
                Request Your Framework Audit
                <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Resource Links */}
      <section className="bg-[#F2F4F8] py-12 border-t border-[#E6ECF2]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <h2 className="text-sm font-700 text-[#5E7F99] uppercase tracking-wide mb-5">Related Resources</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {resourceLinks.map((link, i) => (
              <Link
                key={i}
                href={link.href}
                className="group bg-white border border-[#E6ECF2] rounded-2xl p-5 hover:border-[#0B1F33] hover:shadow-sm transition-all duration-200 block"
              >
                <div className="text-sm font-700 text-[#0B1F33] mb-1 group-hover:text-[#113A63] transition-colors">{link.label}</div>
                <div className="text-xs text-[#5E7F99] leading-relaxed mb-3">{link.desc}</div>
                <div className="flex items-center gap-1 text-xs font-600 text-[#0B1F33] group-hover:gap-2 transition-all">
                  View
                  <ChevronRight size={12} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-8 leading-snug">
            Frequently Asked Questions
          </h2>
          <FAQ items={faqItems} />
        </div>
      </section>

      {/* ProfitAuditForm CTA */}
      <section className="bg-[#F2F4F8] py-16">
        <div className="max-w-3xl mx-auto px-5 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-3 leading-snug">
              Get Your Revenue Control Framework Audit
            </h2>
            <p className="text-[#5E7F99] leading-relaxed max-w-xl mx-auto">
              Tell us about your brand. Our analysts will review your current framework gaps and prepare a prioritized diagnostic before our first call.
            </p>
          </div>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl p-6 sm:p-8">
            <ProfitAuditForm />
          </div>
        </div>
      </section>
    </>
  );
}
