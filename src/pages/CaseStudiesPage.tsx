import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ } from '../components/FAQ';
import { Link } from '../router';
import { ArrowRight, TrendingUp, Package, Users, Award, BarChart3, Target, Repeat2, CheckCircle, BookOpen, BarChart2, Lightbulb, LineChart } from 'lucide-react';

const stats = [
  { value: '200+', label: 'Revenue Systems Architected', icon: BarChart3 },
  { value: '₹500Cr+', label: 'Profitable Revenue Scaled', icon: TrendingUp },
  { value: '35%+', label: 'Avg Contribution Margin Lift', icon: Target },
  { value: '98%', label: 'Client Retention Rate', icon: Users },
];

const cases = [
  {
    index: '01',
    icon: Package,
    category: 'Marketplace Profitability',
    brand: 'Premium Home Decor Brand',
    context: '₹12Cr annual GMV. Amazon & Flipkart dominant. Contribution margin negative despite strong revenue.',
    challenge: 'The brand was scaling fast but bleeding cash. Every unit sold was generating negative contribution margin once Amazon fees, FBA costs, returns, and ad spend were accounted for. Leadership was confused — the P&L showed revenue growth but cash was disappearing.',
    solution: [
      'Full unit economics deep-dive: mapped CM1, CM2, and CM3 for every SKU across both platforms',
      'Identified top 12 SKUs with negative net margin — restructured pricing with fee-aware models',
      'Redesigned FBA vs FBM decision logic based on actual landed cost per SKU',
      'Built a contribution margin dashboard for daily visibility',
      'Restructured Sponsored Products architecture to optimize for CM, not just ROAS',
    ],
    results: [
      { metric: 'Contribution Margin', value: '+32%', note: 'in 8 weeks' },
      { metric: 'Blended CAC', value: '-18%', note: 'across all channels' },
      { metric: 'Profitable SKU %', value: '91%', note: 'up from 43%' },
    ],
    quote: 'We thought we had a marketing problem. Turns out we had a unit economics blindspot. EcomGrow exposed it and fixed it systematically.',
    timeframe: '8 weeks to positive CM',
  },
  {
    index: '02',
    icon: TrendingUp,
    category: 'Multi-Channel Revenue System',
    brand: 'Fashion Accessories Brand',
    context: '₹3Cr brand. Heavy Meta dependency. No visibility into true acquisition cost or repeat purchase economics.',
    challenge: 'The founder was spending ₹15L/month on Meta ads and generating ₹3Cr revenue — but couldn\'t explain where the profit was going. No unit economics model existed. Every quarter felt like a reset.',
    solution: [
      'Built a complete unit economics model from scratch — COGS, CAC, returns, logistics per order',
      'Identified that 60% of revenue came from first-time customers with negative CM2',
      'Designed a retention architecture: WhatsApp sequences, email lifecycle, loyalty structure',
      'Restructured Meta campaigns around repeat purchase audiences vs cold acquisition',
      'Introduced AOV-boosting offer structures (bundles, upsells) to improve blended economics',
    ],
    results: [
      { metric: 'Contribution Margin', value: '+45%', note: 'within 6 weeks' },
      { metric: 'Repeat Purchase Rate', value: '2.4x', note: 'improvement in 90 days' },
      { metric: 'Cash Flow Positive', value: 'Week 6', note: 'first time in 18 months' },
    ],
    quote: 'For the first time ever, I can open my dashboard and actually understand what\'s happening in my business. The numbers tell a story now.',
    timeframe: '6 weeks to cash flow positive',
  },
  {
    index: '03',
    icon: Users,
    category: 'Profitability Turnaround',
    brand: 'Health & Wellness Brand',
    context: '₹8Cr brand. Losing ₹25L/month. Inverted economics on Amazon and Flipkart. Board pressure mounting.',
    challenge: 'A well-funded brand with strong reviews and good sell-through rates was somehow losing ₹25 lakhs every month. The problem: no one had ever mapped the full cost stack per order. Marketing was optimized for ROAS. Logistics was treated as fixed. Returns were ignored.',
    solution: [
      'Emergency unit economics audit: mapped every rupee of cost per order across all channels',
      'Found that return rate of 22% was costing ₹8L/month that no one was tracking',
      'Redesigned packaging and product descriptions to systematically reduce returns',
      'Rebuilt pricing architecture with full fee stack visibility',
      'Created blended CAC model and restructured media mix accordingly',
    ],
    results: [
      { metric: 'Monthly Burn', value: '-80%', note: 'reduced from ₹25L to ₹5L' },
      { metric: 'Contribution Margin', value: '+38%', note: 'positive for first time' },
      { metric: 'Return Rate', value: '-11pp', note: 'from 22% to 11%' },
    ],
    quote: 'They found ₹20L of monthly savings in the first two weeks. Not by cutting spend — by showing us where the money was actually going.',
    timeframe: '6 weeks to contribution positive',
  },
  {
    index: '04',
    icon: Award,
    category: 'Multi-Channel Expansion',
    brand: 'Electronics Accessories Brand',
    context: '₹15Cr. Amazon-dependent (82% revenue). Wanted diversification but had no framework for evaluating new channels profitably.',
    challenge: 'The brand was over-indexed on Amazon and knew it — but every attempt to expand to Flipkart, D2C Shopify, or quick commerce had either failed or been abandoned after burning cash. They needed a systematic channel economics framework, not another agency promising growth.',
    solution: [
      'Built a channel profitability scorecard — net margin, CAC, payback period, and risk profile per channel',
      'Prioritized Flipkart (lowest CAC, strong category demand) and D2C (highest LTV potential)',
      'Designed Shopify store with conversion-first architecture and retention infrastructure from day one',
      'Introduced Google Shopping as the primary D2C acquisition engine (lower CPCs, high intent)',
      'Structured inventory and working capital allocation by channel margin profile',
    ],
    results: [
      { metric: 'Revenue', value: '2.5x', note: 'in 12 months' },
      { metric: 'Active Channels', value: '5', note: 'up from 1' },
      { metric: 'Blended Margin', value: '+34%', note: 'maintained through expansion' },
    ],
    quote: 'We\'ve tried expanding before and burned cash every time. This time we had a system. The channel scorecard alone was worth the entire engagement.',
    timeframe: '12 months to 2.5x revenue',
  },
  {
    index: '05',
    icon: Repeat2,
    category: 'Retention & LTV Expansion',
    brand: 'Skincare D2C Brand',
    context: '₹5Cr brand. 90% first-time buyers. Zero retention infrastructure. Ad costs rising every quarter.',
    challenge: 'The brand had excellent product-market fit — NPS of 72, strong reviews — but customers weren\'t coming back. Without a retention system, every month meant starting from scratch on acquisition. Rising Meta CPMs were eating into already thin margins.',
    solution: [
      'Mapped customer lifecycle and identified that 68% of LTV came from orders 2-4',
      'Built a 21-day post-purchase WhatsApp sequence driving second purchase',
      'Designed email lifecycle: welcome, education, replenishment, loyalty, and win-back flows',
      'Created a referral program tied to replenishment cycle timing',
      'Restructured Meta campaigns to exclude recent purchasers and focus budget on lookalike of repeat buyers',
    ],
    results: [
      { metric: 'Repeat Purchase Rate', value: '+3.1x', note: 'in 90 days' },
      { metric: 'Blended CAC', value: '-28%', note: 'as retention revenue grew' },
      { metric: '12-Month LTV', value: '+67%', note: 'across all cohorts' },
    ],
    quote: 'We were a treadmill brand — running hard just to stay still. Now retention is our growth engine, not our afterthought.',
    timeframe: '90 days to measurable LTV lift',
  },
];

export function CaseStudiesPage() {
  return (
    <>
      <SEOHead
        title="eCommerce Case Studies | EcomGrow Real Growth Results"
        description="Explore EcomGrow case studies showcasing real results in digital marketing, eCommerce growth, and performance marketing. See how brands scaled revenue and improved ROI."
        canonical="https://ecomgrow.in/case-studies"
        keywords="ecommerce case studies india, d2c growth case study, amazon seller profitability, digital marketing results india, contribution margin improvement, EcomGrow case studies"
      />

      <section className="bg-[#F7F9FC] pt-16 pb-14 border-b border-[#E6ECF2]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <Breadcrumb items={[{ label: 'Case Studies', href: '/case-studies' }]} />
          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white border border-[#D6E6F2] rounded-full px-4 py-1.5 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32] inline-block"></span>
              <span className="text-xs font-600 text-[#113A63] tracking-wide uppercase">Real Results. Real Brands.</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-800 text-[#0B1F33] mb-4 leading-tight tracking-tight">
              Revenue Architecture<br className="hidden sm:block" /> in Action
            </h1>
            <p className="text-lg text-[#4B5563] leading-relaxed max-w-2xl font-400">
              Explore EcomGrow case studies showcasing real results in digital marketing, eCommerce growth, and performance marketing. See how brands scaled revenue and improved ROI.
            </p>
            <p className="text-sm text-[#8CA9C0] mt-3 max-w-2xl font-400">
              We don't measure success in impressions or clicks — we measure it in contribution margin, sustainable CAC, and profitable revenue that compounds.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white pt-14 pb-4">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-xl p-5 text-center">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mx-auto mb-3 shadow-[0_2px_8px_rgba(11,31,51,0.06)]">
                    <Icon size={20} className="text-[#0B1F33]" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-1">{stat.value}</div>
                  <div className="text-xs text-[#6B7280] font-500 leading-tight">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-12 border-b border-[#E6ECF2]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-2">What You Will Find in These Case Studies</h2>
          <p className="text-[#6B7280] text-sm mb-6 max-w-2xl">Each case study is built around a real brand challenge with measurable outcomes — not vanity metrics.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: BarChart2, title: 'Real Growth Results', desc: 'Verified numbers — contribution margin, CAC reduction, and revenue uplift from actual client engagements.' },
              { icon: LineChart, title: 'Revenue Scaling Examples', desc: 'See how brands moved from ₹3Cr to ₹8Cr, turned negative margins positive, and scaled profitably.' },
              { icon: Lightbulb, title: 'Marketing Strategies Used', desc: 'The exact approaches — Meta restructuring, Amazon fee audits, retention architecture, and channel expansion.' },
              { icon: BookOpen, title: 'Performance Insights', desc: 'Key learnings on unit economics, logistics cost stacks, and repeat purchase frameworks you can apply today.' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="bg-white border border-[#E6ECF2] rounded-xl p-5 hover:border-[#0B1F33] transition-colors">
                  <div className="w-9 h-9 bg-[#F7F9FC] rounded-lg flex items-center justify-center mb-3 shadow-[0_2px_6px_rgba(11,31,51,0.06)]">
                    <Icon size={18} className="text-[#0B1F33]" />
                  </div>
                  <h3 className="text-sm font-700 text-[#0B1F33] mb-1">{item.title}</h3>
                  <p className="text-xs text-[#6B7280] leading-relaxed font-400">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <div className="space-y-10">
            {cases.map((c, i) => {
              const Icon = c.icon;
              return (
                <article
                  key={i}
                  className="border border-[#E6ECF2] rounded-2xl overflow-hidden hover:border-[#0B1F33] hover:shadow-[0_8px_32px_rgba(11,31,51,0.07)] transition-all duration-300"
                >
                  <div className="bg-[#F7F9FC] px-6 sm:px-8 py-5 border-b border-[#E6ECF2] flex items-center gap-4">
                    <div className="flex-shrink-0 text-4xl font-800 text-[#D6E6F2] leading-none">{c.index}</div>
                    <div className="flex-shrink-0 w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-[0_2px_8px_rgba(11,31,51,0.06)]">
                      <Icon size={22} className="text-[#0B1F33]" />
                    </div>
                    <div>
                      <div className="text-xs font-600 text-[#8CA9C0] uppercase tracking-wide mb-0.5">{c.category}</div>
                      <h2 className="text-lg font-700 text-[#0B1F33] leading-snug">{c.brand}</h2>
                    </div>
                  </div>

                  <div className="px-6 sm:px-8 py-6 sm:py-8">
                    <div className="bg-[#FEF9EC] border border-[#F5E0A0] rounded-xl px-5 py-4 mb-6">
                      <span className="text-xs font-700 text-[#92400E] uppercase tracking-wide">Context: </span>
                      <span className="text-sm text-[#78350F] font-400">{c.context}</span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h3 className="text-xs font-700 text-[#8CA9C0] uppercase tracking-wide mb-3">The Challenge</h3>
                        <p className="text-[#4B5563] text-sm leading-relaxed font-400">{c.challenge}</p>
                      </div>
                      <div>
                        <h3 className="text-xs font-700 text-[#8CA9C0] uppercase tracking-wide mb-3">Our Approach</h3>
                        <ul className="space-y-2">
                          {c.solution.map((s, si) => (
                            <li key={si} className="flex items-start gap-2">
                              <CheckCircle size={14} className="text-[#2E7D32] mt-0.5 flex-shrink-0" />
                              <span className="text-[#4B5563] text-sm leading-relaxed font-400">{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                      {c.results.map((r, ri) => (
                        <div key={ri} className="bg-[#07111E] rounded-xl p-4 text-center">
                          <div className="text-2xl font-800 text-[#4ADE80] mb-1">{r.value}</div>
                          <div className="text-xs font-600 text-white mb-0.5">{r.metric}</div>
                          <div className="text-xs text-[#4B7A9E] font-400">{r.note}</div>
                        </div>
                      ))}
                    </div>

                    <blockquote className="border-l-4 border-[#0B1F33] pl-5 py-1">
                      <p className="text-[#4B5563] text-sm italic leading-relaxed font-400">"{c.quote}"</p>
                      <div className="mt-2 text-xs text-[#8CA9C0] font-600">{c.brand} — {c.timeframe}</div>
                    </blockquote>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-14 border-t border-[#E6ECF2] pt-14">
            <h2 className="text-2xl font-800 text-[#0B1F33] mb-6">Frequently Asked Questions</h2>
            <FAQ items={[
              {
                question: 'What is included in a EcomGrow case study?',
                answer: 'Each case study includes the business context, the core challenge the brand faced, the strategy and execution approach taken by EcomGrow, and the measurable results achieved. Results include contribution margin improvement, CAC reduction, revenue growth, and return rate changes — all from real client engagements.',
              },
              {
                question: 'What types of brands are featured in these case studies?',
                answer: 'The case studies cover D2C brands across home decor, fashion accessories, health and wellness, electronics, and skincare. Most brands were in the ₹3Cr to ₹15Cr revenue range when they engaged EcomGrow, operating on Amazon, Flipkart, Meta, and their own Shopify stores.',
              },
              {
                question: 'Can EcomGrow achieve similar results for my brand?',
                answer: 'Results depend on your current unit economics, channel mix, and cost structure. EcomGrow starts every engagement with a profitability audit to identify exactly where margin is leaking. Book a strategy call to see what\'s possible for your specific situation.',
              },
            ]} />
          </div>

          <div className="mt-14 bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-6 sm:p-8">
            <h2 className="text-lg font-700 text-[#0B1F33] mb-4">Explore Related Resources</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { label: 'Profitability Audit Service', href: '/services/profitability-audit', desc: 'See how we identify margin leaks' },
                { label: 'Marketplace Strategy', href: '/services/marketplace-strategy', desc: 'Multi-channel expansion framework' },
                { label: 'ROI Optimization', href: '/services/roi-optimization', desc: 'CAC reduction and LTV improvement' },
                { label: 'Amazon India Profit Calculator', href: '/calculators/amazon-india-profit-calculator', desc: 'Estimate per-SKU profitability' },
                { label: 'How to Calculate Amazon Profit Margin', href: '/blog/how-to-calculate-amazon-profit-margin', desc: 'Step-by-step margin guide' },
                { label: 'D2C Brand Profitability Guide', href: '/blog/d2c-brand-profitability', desc: 'Unit economics for D2C founders' },
              ].map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex flex-col gap-0.5 px-4 py-3.5 bg-white border border-[#E6ECF2] rounded-xl hover:border-[#0B1F33] hover:shadow-[0_4px_12px_rgba(11,31,51,0.06)] transition-all"
                >
                  <span className="text-sm font-600 text-[#0B1F33]">{link.label}</span>
                  <span className="text-xs text-[#8CA9C0] font-400">{link.desc}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-14 bg-[#07111E] rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#0D2137] blur-3xl opacity-70 pointer-events-none"></div>
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl font-800 text-white mb-3">
                Want results like these for your brand?
              </h2>
              <p className="text-[#7EB8E0] mb-8 max-w-xl mx-auto font-400">
                Every case study started with one conversation. Book a strategy session and we\'ll show you exactly where your margin is going — and how to get it back.
              </p>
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
