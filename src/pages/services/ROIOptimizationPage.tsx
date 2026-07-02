import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { FAQ } from '../../components/FAQ';
import { Link } from '../../router';
import { ArrowRight, TrendingUp, Target, Zap, BarChart3, Repeat2, DollarSign, CheckCircle, AlertCircle } from 'lucide-react';

const capabilities = [
  {
    icon: DollarSign,
    title: 'Blended CAC Architecture',
    body: 'We reconstruct your true blended CAC — not channel-isolated metrics — and set targets by acquisition cohort quality. Then we build a media allocation model that shifts budget toward highest CM-per-acquired-customer, not highest ROAS.',
  },
  {
    icon: Target,
    title: 'Breakeven ROAS Calibration',
    body: 'For every channel and SKU cluster, we calculate the margin-aware breakeven ROAS floor. Campaign targets are then set based on your actual cost structure — not industry averages or platform recommendations.',
  },
  {
    icon: TrendingUp,
    title: 'Meta & Google Profitability Alignment',
    body: 'We restructure campaign architecture on Meta and Google around contribution margin, not conversion volume. Audience segmentation, bidding strategy, and budget allocation are rebuilt with your unit economics as the constraint.',
  },
  {
    icon: Zap,
    title: 'Creative Velocity System',
    body: 'Ad fatigue kills CAC efficiency. We build a structured creative testing infrastructure: hypothesis-driven briefs, controlled variable testing, weekly iteration cycles, and a performance scoring framework tied to margin impact — not CTR.',
  },
  {
    icon: BarChart3,
    title: 'Conversion Architecture Review',
    body: 'Acquisition efficiency is not just an ads problem — it\'s a landing page, offer, and checkout problem. We audit your conversion funnel for margin-impacting leaks and restructure offers, page hierarchy, and checkout flows before recommending spend increases.',
  },
  {
    icon: Repeat2,
    title: 'AOV & Margin-Mix Optimisation',
    body: 'Higher AOV reduces CAC impact on margin. We identify bundle opportunities, upsell sequences, and product mix shifts that improve average order contribution without requiring more ad spend. Often the most capital-efficient ROI lever available.',
  },
];

const pillarFramework = [
  { pillar: 'Margin Clarity', active: false, desc: 'Build a complete CM model. Identify every cost layer.' },
  { pillar: 'Channel Efficiency', active: true, desc: 'Allocate spend to channels where contribution economics are strongest. Optimise for CAC quality, not CAC volume.' },
  { pillar: 'Creative Velocity', active: true, desc: 'Test and iterate creative to improve CAC without increasing spend.' },
  { pillar: 'Retention Compounding', active: false, desc: 'Build repeat purchase systems that reduce blended CAC over time.' },
];

const whoItsFor = [
  'Brands spending ₹15L+ per month on Meta and Google who feel CAC is rising with no clear answer',
  'Founders who\'ve hired multiple agencies and can\'t explain why blended unit economics keep deteriorating',
  'D2C brands with positive contribution margin who want to scale spend without breaking it',
  'Multi-channel operators who need a unified acquisition framework, not siloed channel management',
  'Brands that have tried creative refreshes but haven\'t seen sustained CAC improvement',
];

const faqItems = [
  {
    question: 'How is ROI Optimisation different from standard performance marketing management?',
    answer: 'Standard performance marketing manages to channel-level ROAS targets. ROI Optimisation manages to contribution margin outcomes — which requires combining media management with unit economics modeling, conversion optimisation, and creative architecture. The difference is systematic: every decision is evaluated against its margin impact, not its impression or click volume.',
  },
  {
    question: 'Do you manage Meta and Google campaigns directly, or is this advisory?',
    answer: 'Both models exist. Most ongoing engagements involve us taking full operational ownership of campaign management. Advisory-only engagements are available for brands with strong internal teams who want strategic oversight and margin modeling without day-to-day handover.',
  },
  {
    question: 'How long before we see CAC improvement?',
    answer: 'Structural CAC improvement typically requires 6–10 weeks of conversion architecture work, creative testing cycles, and audience rebuild before meaningful signals emerge. Brands that expect week-2 results are usually either in exceptional situations or being misled. We set a realistic baseline, define the improvement levers, and report against a clear timeline.',
  },
  {
    question: 'What if our CAC is already reasonable — can you still add value?',
    answer: 'Yes. CAC efficiency is only one dimension. We also work on margin-mix optimisation (improving contribution per acquired customer through AOV and product mix), creative velocity (maintaining CAC efficiency at higher spend levels), and retention architecture (reducing the effective CAC per repeat order). There are usually 2–3 significant levers regardless of where current CAC sits.',
  },
  {
    question: 'Do you work with brands on Shopify D2C only, or marketplace sellers too?',
    answer: 'Both. The ROI Optimisation service covers blended acquisition across D2C and marketplace channels. For marketplace-specific paid media (Amazon Sponsored Products, Flipkart PLA), that\'s part of our Marketplace Strategy engagement — though the two are often run together.',
  },
];

export function ROIOptimizationPage() {
  return (
    <>
      <SEOHead
        title="ROI Optimisation | Blended CAC & Performance Marketing | EcomGrow"
        description="EcomGrow's ROI Optimisation service rebuilds your Meta and Google acquisition architecture around contribution margin — not ROAS. Blended CAC management, creative velocity, and margin-first media strategy."
        canonical="https://ecomgrow.in/services/roi-optimization"
        keywords="d2c roi optimisation, blended CAC optimisation, performance marketing ecommerce india, meta ads d2c, google ads ecommerce, contribution margin media buying"
      />

      <section className="bg-[#07111E] pt-20 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#0D2137] blur-3xl opacity-60"></div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-[#1E3A5A] to-transparent"></div>
        </div>
        <div className="max-w-5xl mx-auto px-5 sm:px-6 relative z-10">
          <Breadcrumb items={[{ label: 'Services', href: '/#services' }, { label: 'ROI Optimisation', href: '/services/roi-optimization' }]} />
          <div className="mt-8 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#0D2137] border border-[#1E3A5A] rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] inline-block"></span>
              <span className="text-xs font-600 text-[#7EB8E0] tracking-wide uppercase">Revenue Control Framework — Pillars II & III</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-800 text-white mb-5 leading-tight tracking-tight">
              Acquisition That Earns<br className="hidden sm:block" /> Its Way — Every Rupee
            </h1>
            <p className="text-lg sm:text-xl text-[#7EB8E0] leading-relaxed mb-8 max-w-2xl font-400">
              Rising CPMs, declining ROAS, and a CAC that doesn't tie back to your margins. The problem is not the ad platform. It's that acquisition was never built around contribution economics. We fix that.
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
              <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-5 leading-snug">
                Why CAC keeps rising and campaigns keep underdelivering
              </h2>
              <div className="space-y-4 text-[#4B5563] leading-relaxed font-400">
                <p>
                  Most brands treat CAC as an ad platform problem. They test new creatives, adjust audiences, switch bidding strategies — and see temporary improvement before the treadmill starts again.
                </p>
                <p>
                  The real problem is structural. Campaigns are optimised for conversion volume — but the customers being acquired may have low AOV, high return rates, or poor repeat behaviour. A ₹600 CAC looks acceptable if LTV is ₹2,400. It's a disaster if LTV is ₹780.
                </p>
                <p>
                  ROI Optimisation rebuilds acquisition around contribution economics: the right customers, at the right cost, into channels where margins can actually be sustained as spend scales. The media management is operational. The margin modeling is what makes it work.
                </p>
              </div>
            </div>
            <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-6 sm:p-8">
              <h3 className="text-sm font-700 text-[#8CA9C0] uppercase tracking-wide mb-5">Framework Position</h3>
              <div className="space-y-4">
                {pillarFramework.map((p, i) => (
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
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-2">Capabilities</h2>
          <p className="text-[#4B5563] mb-10 font-400">Six integrated workstreams. All connected to your margin model.</p>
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
              <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-6">Outcomes we optimise for</h2>
              <div className="space-y-3">
                {[
                  { metric: 'Blended CAC reduction', note: '15–35% typical improvement in 60–90 days with conversion + creative work' },
                  { metric: 'Contribution margin per order', note: 'Measured and improved — not just inferred from ROAS' },
                  { metric: 'CAC payback period', note: 'Shortened through retention integration and AOV improvement' },
                  { metric: 'Creative performance shelf life', note: 'Extended through structured testing, not reactive creative swaps' },
                ].map((o, i) => (
                  <div key={i} className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-xl p-4">
                    <div className="text-sm font-700 text-[#0B1F33] mb-1">{o.metric}</div>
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
              <h2 className="text-2xl sm:text-3xl font-800 text-white mb-3">Let's look at your acquisition economics</h2>
              <p className="text-[#7EB8E0] mb-8 max-w-xl mx-auto font-400">One strategy session. We'll map where your CAC sits relative to your contribution margin, identify the highest-leverage improvement workstreams, and give you a clear picture of what's achievable.</p>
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
