import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { FAQ } from '../../components/FAQ';
import { Link } from '../../router';
import { ArrowRight, Target, BarChart3, Users, Repeat2, TrendingUp, DollarSign, CheckCircle, GitBranch, Zap } from 'lucide-react';

const engagementTypes = [
  {
    icon: Target,
    title: 'Revenue Architecture Design',
    body: 'A structured roadmap for how your revenue should be built — by channel, by customer segment, by margin tier. Includes channel sequencing strategy, resource allocation framework, and 12-month profitability milestones. For brands at a strategic inflection point: scaling into new channels, preparing for investment, or restructuring after margin deterioration.',
  },
  {
    icon: DollarSign,
    title: 'Unit Economics Review & Reset',
    body: 'A complete re-examination of your business model from a margin-first perspective. We rebuild your CM1/CM2/CM3 model from scratch, identify structural inefficiencies, and design the operational changes required to make the economics work at your target scale. Often the right starting point before any growth investment.',
  },
  {
    icon: GitBranch,
    title: 'Channel Expansion Planning',
    body: 'Data-driven framework for evaluating whether and when to add a new channel — Amazon, Flipkart, D2C, quick commerce, international. Includes fee structure mapping, working capital modelling, CAC projections, and a phased launch plan with clear go/no-go criteria at each stage.',
  },
  {
    icon: Repeat2,
    title: 'Retention Architecture',
    body: 'Full-stack retention system design: customer lifecycle mapping, email and WhatsApp automation architecture, loyalty and referral framework, and cohort-based LTV modelling. Built around your specific purchase cycle and category dynamics — not generic templates.',
  },
  {
    icon: BarChart3,
    title: 'Fundraising Unit Economics Package',
    body: 'Investor-ready unit economics documentation: CM model, CAC vs LTV analysis, cohort profitability, channel attribution, and a clear narrative on path to profitability. We\'ve built these for brands raising Pre-Seed through Series B — and understand what sophisticated investors in D2C actually want to see.',
  },
  {
    icon: Users,
    title: 'Fractional Revenue Director',
    body: 'For brands that need strategic leadership without a full-time hire. A senior EcomGrow strategist embedded as a fractional revenue partner — attending leadership reviews, owning the revenue architecture, and operating as a thought partner on all growth decisions. Available on a monthly retainer basis.',
  },
];

const engagementProcess = [
  { step: '01', title: 'Discovery Call', desc: 'We learn your current business model, revenue stage, key pain points, and what decisions you\'re trying to make.' },
  { step: '02', title: 'Data Review', desc: 'We review your P&L, channel data, unit economics inputs, and any existing models — identifying gaps and inconsistencies.' },
  { step: '03', title: 'Framework Build', desc: 'We construct the relevant analytical framework: contribution margin model, channel scorecard, LTV model, or revenue architecture — depending on your engagement type.' },
  { step: '04', title: 'Strategic Session', desc: 'A working session where we walk through findings, test assumptions, and align on strategic direction with your leadership team.' },
  { step: '05', title: 'Deliverable & Roadmap', desc: 'Written output: the framework, key findings, prioritised recommendations, and a 90-day action plan with clear ownership.' },
  { step: '06', title: 'Optional: Ongoing Partnership', desc: 'Many clients continue as ongoing Revenue Control partners — where we execute against the framework and maintain operational oversight.' },
];

const whoItsFor = [
  'Founders who need a thinking partner, not just a service provider',
  'Brands at ₹3Cr–₹100Cr revenue facing a strategic decision about growth, channels, or economics',
  'Businesses preparing for investment who need clean, credible unit economics documentation',
  'Operators who have internal teams but need structured strategic input and external accountability',
  'D2C brands that have tried agencies and are ready to work with a revenue operator instead',
];

const faqItems = [
  {
    question: 'How is Strategic Consulting different from your other services?',
    answer: 'Other EcomGrow services are operational — we execute specific functions like campaign management or marketplace optimisation. Strategic Consulting is diagnostic and architectural: we help you understand your business economics, make better strategic decisions, and design the revenue system that execution services then implement. Many engagements start here before moving to operational work.',
  },
  {
    question: 'What kind of brands do you work with at this level?',
    answer: 'Primarily D2C brands doing ₹3Cr–₹100Cr in annual revenue — at a stage where strategic decisions have significant financial consequences. This includes brands preparing for Series A/B fundraising, brands restructuring after a period of unprofitable growth, brands making major channel expansion decisions, and brands that need a fractional revenue leadership function.',
  },
  {
    question: 'Can you work alongside our existing agency or team?',
    answer: 'Yes. Many of our strategic consulting clients have existing agencies or internal marketing teams. We operate at the strategic layer — setting the framework, defining the economics model, and owning accountability for revenue architecture — while existing teams execute at the tactical layer. We coordinate, not replace.',
  },
  {
    question: 'What does a Revenue Architecture engagement cost?',
    answer: 'Engagement pricing depends on scope, complexity, and duration. Fixed-scope projects (unit economics review, channel expansion planning, fundraising package) are priced on a project basis. Fractional Revenue Director retainers are structured monthly. We discuss pricing transparently on our first call — there are no hidden costs.',
  },
  {
    question: 'Do you sign NDAs?',
    answer: 'Yes, always. All strategic consulting engagements are covered by a mutual NDA before any confidential data is shared. We understand that unit economics, channel strategies, and financial data are highly sensitive — and we treat client information accordingly.',
  },
  {
    question: 'How do we know if strategic consulting is the right starting point?',
    answer: 'If you\'re clear on what operational service you need (e.g. "I need someone to manage my Amazon ads"), start with that service. Strategic consulting is the right starting point when you\'re not sure which problem to solve first, when your economics feel broken but you can\'t diagnose why, or when you\'re making a major decision (channel launch, fundraise, structural change) and want rigorous external input before acting.',
  },
];

export function StrategicConsultingPage() {
  return (
    <>
      <SEOHead
        title="Strategic Consulting | D2C Revenue Architecture | EcomGrow"
        description="EcomGrow's Strategic Consulting service provides revenue architecture design, unit economics modeling, channel expansion planning, and fractional revenue leadership for serious D2C brands."
        canonical="https://ecomgrow.in/services/consulting"
        keywords="d2c strategic consulting india, ecommerce revenue architecture, d2c unit economics consulting, fractional cmo ecommerce, d2c fundraising unit economics, ecommerce profit strategy india"
      />

      <section className="bg-[#07111E] pt-20 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#0D2137] blur-3xl opacity-60"></div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-[#1E3A5A] to-transparent"></div>
        </div>
        <div className="max-w-5xl mx-auto px-5 sm:px-6 relative z-10">
          <Breadcrumb items={[{ label: 'Services', href: '/#services' }, { label: 'Strategic Consulting', href: '/services/consulting' }]} />
          <div className="mt-8 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#0D2137] border border-[#1E3A5A] rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] inline-block"></span>
              <span className="text-xs font-600 text-[#7EB8E0] tracking-wide uppercase">Revenue Control Framework — Full System</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-800 text-white mb-5 leading-tight tracking-tight">
              Revenue Architecture<br className="hidden sm:block" /> for Serious Operators
            </h1>
            <p className="text-lg sm:text-xl text-[#7EB8E0] leading-relaxed mb-8 max-w-2xl font-400">
              Some problems require more than campaign management. They require a complete re-examination of your revenue model — how channels connect, how margins accumulate, and how execution needs to be restructured to build a business that compounds rather than just grows.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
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

      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-5">Why execution isn't the problem</h2>
              <div className="space-y-4 text-[#4B5563] leading-relaxed font-400">
                <p>
                  Most D2C brands at ₹5Cr–₹50Cr don't have an execution problem. They have a framework problem. They've accumulated channels, teams, tools, and metrics — but there's no unified model connecting them to margin outcomes.
                </p>
                <p>
                  Meta is optimised for ROAS. Amazon is managed for rank. Flipkart is tracked by sell-through. Retention is an afterthought. Each function is doing something — but no one owns the integrated revenue architecture that determines whether the sum of those parts actually builds a profitable business.
                </p>
                <p>
                  Strategic Consulting at EcomGrow is about building that architecture: the margin model, the channel sequencing, the resource allocation logic, and the decision frameworks that connect daily execution to long-term profitability outcomes.
                </p>
              </div>
            </div>
            <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-6 sm:p-8">
              <h3 className="text-sm font-700 text-[#8CA9C0] uppercase tracking-wide mb-5">The Revenue Control Framework™</h3>
              <div className="space-y-3">
                {[
                  { pillar: 'Margin Clarity', desc: 'CM model by channel, SKU, and cohort. Every cost layer visible. Every decision grounded in real economics.' },
                  { pillar: 'Channel Efficiency', desc: 'Media allocation governed by contribution economics. CAC targets set from margin models, not platform benchmarks.' },
                  { pillar: 'Creative Velocity', desc: 'Structured testing infrastructure. Weekly iteration cycles. Creative performance measured against margin impact.' },
                  { pillar: 'Retention Compounding', desc: 'LTV architecture built into the acquisition model. Repeat purchase velocity as a margin multiplier.' },
                ].map((p, i) => (
                  <div key={i} className="flex gap-3 p-4 bg-white border border-[#E6ECF2] rounded-xl">
                    <div className="flex-shrink-0 w-2 h-2 rounded-full bg-[#4ADE80] mt-1.5"></div>
                    <div>
                      <div className="text-sm font-700 text-[#0B1F33] mb-0.5">{p.pillar}</div>
                      <div className="text-xs text-[#4B5563] font-400 leading-relaxed">{p.desc}</div>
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
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-2">Engagement types</h2>
          <p className="text-[#4B5563] mb-10 font-400">Structured to match where your business is and what decision you need to make.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {engagementTypes.map((type, i) => {
              const Icon = type.icon;
              return (
                <div key={i} className="bg-white border border-[#E6ECF2] rounded-2xl p-6 hover:border-[#0B1F33] transition-colors duration-300">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-[#F7F9FC] rounded-xl flex items-center justify-center">
                      <Icon size={18} className="text-[#0B1F33]" />
                    </div>
                    <div>
                      <h3 className="text-base font-700 text-[#0B1F33] mb-2">{type.title}</h3>
                      <p className="text-sm text-[#4B5563] leading-relaxed font-400">{type.body}</p>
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
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-10">How engagements work</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {engagementProcess.map((step, i) => (
              <div key={i} className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-6">
                <div className="text-3xl font-800 text-[#D6E6F2] mb-3">{step.step}</div>
                <h3 className="text-base font-700 text-[#0B1F33] mb-2">{step.title}</h3>
                <p className="text-sm text-[#4B5563] leading-relaxed font-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 border-t border-[#F0F4F8]">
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
              <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-6">What we are not</h2>
              <div className="space-y-3">
                {[
                  { label: 'Not a management consultancy', note: 'We don\'t deliver decks with frameworks you can\'t execute. Every recommendation is operational and specific to your business.' },
                  { label: 'Not an ad agency', note: 'We don\'t lead with media buying. Strategy precedes execution — and when we execute, it\'s within a margin framework, not a ROAS framework.' },
                  { label: 'Not a generalist growth partner', note: 'We work exclusively with ecommerce and D2C brands. This is our domain. We bring depth, not breadth.' },
                ].map((o, i) => (
                  <div key={i} className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-xl p-4">
                    <div className="text-sm font-700 text-[#0B1F33] mb-1">{o.label}</div>
                    <div className="text-xs text-[#4B5563] font-400">{o.note}</div>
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
              <h2 className="text-2xl sm:text-3xl font-800 text-white mb-3">Start with a strategy call</h2>
              <p className="text-[#7EB8E0] mb-8 max-w-xl mx-auto font-400">We'll spend 45 minutes understanding your business — current economics, strategic priorities, and where you feel stuck. No pitch. No proposal until we've earned it. Just a structured conversation that will give you clarity regardless of what you decide next.</p>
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
