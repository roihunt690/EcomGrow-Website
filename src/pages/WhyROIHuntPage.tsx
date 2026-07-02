import { TrendingUp, BarChart3, Target, Zap, Users, ArrowRight, DollarSign, Eye, LayoutGrid, TrendingDown, CheckCircle, HelpCircle } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Link } from '../router';
import { SEOHead } from '../components/SEOHead';
import { useState } from 'react';

export function WhyROIHuntPage() {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: 'What makes EcomGrow different from other ecommerce agencies?',
      answer: 'Most agencies chase ROAS and revenue without understanding contribution margins. We optimize for net profitability. We architect integrated revenue systems across paid channels, marketplaces, and retention—not siloed campaign execution. We report on blended CAC, contribution margin, and sustainable unit economics. Our recommendations are grounded in real marketplace fee structures and cohort profitability analysis, not platform benchmarks.'
    },
    {
      question: 'How does EcomGrow approach D2C scaling?',
      answer: 'We start with unit economics clarity. We audit your full cost stack, identify margin leaks, and build a contribution margin model. Then we architect channel strategy using your margin constraints. Every scaling decision is governed by contribution economics. We integrate paid acquisition, marketplace strategy, and retention systems under one profitability framework. Execution is systematic: weekly creative testing, daily performance reviews, and monthly economic reporting.'
    },
    {
      question: 'Do you guarantee ROAS?',
      answer: 'No. We guarantee disciplined execution and systematic improvement of your unit economics. ROAS is a vanity metric that ignores your cost structure. We focus on blended CAC, contribution margin impact, and profitable revenue growth. We commit to a structured testing roadmap, weekly optimization cycles, and transparent reporting. Results compound over time with disciplined execution, not promises.'
    },
    {
      question: 'Is EcomGrow suitable for early-stage brands?',
      answer: 'Yes, if you have product-market fit and clear unit economics. We work with brands from ₹10L to ₹10Cr+ monthly revenue. Early-stage brands benefit most from our profitability audit and revenue architecture design. You learn where your margins are leaking before scaling ad spend. For brands still finding product-market fit or without clear unit economics, we recommend first solidifying those foundations.'
    },
    {
      question: 'How long does it take to see results?',
      answer: 'Quick wins: 2-4 weeks (conversion optimization, creative testing, channel reallocation). Meaningful impact: 2-3 months (margin improvement, blended CAC reduction, scaling infrastructure). Compounding growth: 6-12 months (retention systems, multi-channel revenue expansion, brand value growth). We measure progress against contribution margin, not just revenue spike. Sustainable scaling takes discipline, but results compound significantly after month three.'
    },
    {
      question: 'What channels do you specialize in?',
      answer: 'We architect integrated multi-channel strategies: Meta Ads (DTC scaling), Google Ads (marketplace integration), Amazon & Flipkart (marketplace expansion), Email & WhatsApp (retention loops), and emerging platforms. We understand the economics of each channel and how they interact. Channel selection is driven by your unit economics, not hype. We often find that brands allocate media inefficiently across channels. Our integration approach fixes that systematically.'
    }
  ];

  const authorityBlocks = [
    {
      title: 'Profit First Growth Framework',
      icon: DollarSign,
      description: 'We optimize for net profit and contribution margin, not ROAS. Every channel decision is governed by your unit economics. We build margin models that account for COGs, fulfilment, platform fees, ad spend, and operational costs. Then we calculate blended CAC targets that protect your profitability at scale.'
    },
    {
      title: 'Structured Scaling Systems',
      icon: BarChart3,
      description: 'Growth without systems is just expense. We architect integrated revenue systems with clear campaign logic, creative testing frameworks, and audience layering strategies. Execution moves fast because infrastructure is sound. Channel allocation is systematic. Testing cadence is disciplined. Performance feedback loops are weekly, not monthly.'
    },
    {
      title: 'Creative Engine for D2C',
      icon: Zap,
      description: 'Creative fatigue kills profitability. We build structured angle testing frameworks with hooks, messaging angles, and performance storytelling. Weekly iteration cycles keep creative fresh. We measure creative against contribution margin impact—not CTR. Messaging evolves based on audience response data, not creative hunches.'
    },
    {
      title: 'Channel Diversification Strategy',
      icon: Target,
      description: 'We diversify across Meta, Google, Amazon, Flipkart, and emerging platforms. Multi-channel approach reduces platform risk and accelerates growth velocity. Retention loops (email, WhatsApp) reduce effective CAC with every cohort. Marketplace expansion opens non-paid growth channels. Website optimization captures organic demand. Integrated execution means channels compound.'
    },
    {
      title: 'Data-Driven Decision Making',
      icon: Eye,
      description: 'We report on metrics that matter: contribution margin by channel, cohort profitability, CAC trends, and LTV growth. Weekly growth syncs keep execution aligned with economics. KPI dashboards are transparent and real-time. We make daily performance decisions backed by data, not intuition. Accountability is built into the execution model.'
    },
    {
      title: 'Built for Premium Brands',
      icon: Users,
      description: 'We practice selective client onboarding. We partner with serious operators who understand unit economics and commit to long-term growth. Short-term wins-focused brands are not a fit. We build 12-month+ relationships with brands that care about profitable scale. Minimum retainer reflects the caliber of execution and strategic depth.'
    }
  ];

  return (
    <>
      <SEOHead
        title="Why EcomGrow | Premium D2C Performance Marketing Agency"
        description="EcomGrow is a profit-first performance marketing partner for D2C brands. We optimize for contribution margin, not ROAS. Strategic growth partner for serious ecommerce founders."
        canonical="https://ecomgrow.in/why-roi-hunt"
        keywords="d2c performance marketing agency, premium ecommerce marketing agency, roi driven ecommerce growth, profit focused digital marketing"
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "EcomGrow",
            "url": "https://ecomgrow.in",
            "description": "Profit-first D2C performance marketing agency optimizing for contribution margin and sustainable growth",
            "mainEntity": {
              "@type": "Service",
              "name": "D2C Performance Marketing & Growth Strategy",
              "description": "Strategic consulting and execution for profitable ecommerce scaling"
            }
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map(faq => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
              }
            }))
          }
        ]}
      />

      <section className="bg-white pt-28 pb-20 lg:pt-44 lg:pb-36 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-[#EBF2F8] blur-3xl opacity-60"></div>
          <div className="absolute -bottom-16 -left-16 w-[320px] h-[320px] rounded-full bg-[#F0F6FB] blur-3xl opacity-50"></div>
        </div>

        <div className="max-w-5xl mx-auto px-5 sm:px-6 relative z-10">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-[#F0F6FB] border border-[#D6E6F2] rounded-full px-4 py-1.5 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32] inline-block"></span>
              <span className="text-xs font-600 text-[#113A63] tracking-wide uppercase">Strategic Agency Positioning</span>
            </div>

            <h1 className="text-[2.6rem] sm:text-6xl lg:text-[5.5rem] hero-title text-[#0B1F33] mb-6" style={{ lineHeight: '1.18' }}>
              Why EcomGrow
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-[#4B5563] mb-6 leading-relaxed max-w-2xl font-400">
              Built for D2C Brands That Care About Profitable Growth
            </p>

            <p className="text-base sm:text-lg text-[#6B7280] mb-10 leading-relaxed max-w-2xl font-400">
              Most agencies optimize for revenue. We optimize for profit. Most platforms chase spend. We chase unit economics. Most partnerships feel transactional. Ours are strategic.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-[#0B1F33] mb-6 leading-tight">
              The Problem in D2C Today
            </h2>
            <p className="text-lg text-[#4B5563] font-400 max-w-2xl leading-relaxed">
              Brands chase revenue while ignoring margin clarity. Agencies optimize for ROAS while contribution margins collapse. Creative fatigue sets in. Scaling happens without systems. Short-term wins destroy long-term brand equity.
            </p>
          </div>

          <div className="space-y-4">
            {[
              'Brands have revenue numbers but no clarity on contribution margins by channel',
              'Agencies pump ad spend before fixing conversion leaks or AOV',
              'Creative testing is random—there\'s no structured framework',
              'Scaling happens without integrated systems. Channels compete instead of compound',
              'Performance reporting focuses on ROAS, not the metrics that matter',
              'Retention is an afterthought, not part of the scaling strategy'
            ].map((problem, i) => (
              <div key={i} className="flex gap-4 items-start p-5 bg-[#F7F9FC] rounded-lg border border-[#E6ECF2]">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#DC2626] flex items-center justify-center mt-0.5">
                  <span className="text-white text-xs font-700">×</span>
                </div>
                <p className="text-[#4B5563] leading-relaxed font-400">{problem}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-[#0B1F33] mb-6 leading-tight">
              Our Positioning
            </h2>
            <p className="text-lg text-[#4B5563] font-400 max-w-2xl leading-relaxed">
              EcomGrow is a profit-first performance marketing partner. Not a freelancer. Not a campaign executor. But a strategic operator focused on systematic profitable growth.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { label: 'A Profit-First Performance Partner', desc: 'We optimize for net profit and contribution margin, not vanity metrics.' },
              { label: 'A Structured Scaling System', desc: 'We architect integrated revenue systems with clear logic, discipline, and systems.' },
              { label: 'A Long-Term Growth Partner', desc: 'We build 12-month+ relationships with brands committed to sustainable profitable growth.' },
              { label: 'Built on Unit Economics', desc: 'Every decision is grounded in your contribution margins, CAC, and LTV architecture.' }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start p-5 bg-white rounded-lg border border-[#E6ECF2]">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#2E7D32] flex items-center justify-center mt-0.5">
                  <span className="text-white text-xs font-700">✓</span>
                </div>
                <div>
                  <p className="text-[#0B1F33] font-600 mb-1">{item.label}</p>
                  <p className="text-[#4B5563] text-sm font-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-[#0B1F33] mb-14 leading-tight">
            How We Operate
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {authorityBlocks.map((block, i) => {
              const Icon = block.icon;
              return (
                <Card key={i} hover={true}>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#F7F9FC] rounded-xl flex items-center justify-center">
                      <Icon size={24} className="text-[#0B1F33]" />
                    </div>
                  </div>
                  <h3 className="text-lg font-700 text-[#0B1F33] mb-3">{block.title}</h3>
                  <p className="text-[#4B5563] leading-relaxed font-400 text-sm">{block.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#07111E] py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#0D2137] blur-3xl opacity-60"></div>
          <div className="absolute -bottom-24 -left-24 w-[350px] h-[350px] rounded-full bg-[#0D2137] blur-3xl opacity-50"></div>
        </div>

        <div className="max-w-5xl mx-auto px-5 sm:px-6 relative z-10">
          <div className="text-center mb-14 lg:mb-20">
            <div className="inline-flex items-center gap-2 bg-[#0D2137] border border-[#1E3A5A] rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] inline-block"></span>
              <span className="text-xs font-600 text-[#7EB8E0] tracking-wide uppercase">Execution Framework</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-white mb-4 leading-tight">
              The EcomGrow Operating Model
            </h2>
            <p className="text-base sm:text-lg text-[#7EB8E0] font-400 max-w-xl mx-auto leading-relaxed">
              We move at speed with discipline. Systematic execution compounds into significant results.
            </p>
          </div>

          <div className="bg-[#0A1929] border border-[#1E3A5A] rounded-2xl overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              {[
                { phase: 'Audit Phase', items: ['Full unit economics clarity', 'Cost stack mapping by channel', 'Margin leak identification', 'Blended CAC target setting'] },
                { phase: 'Strategy Phase', items: ['Channel architecture design', 'Revenue roadmap creation', 'Creative testing framework', 'KPI dashboard setup'] },
                { phase: 'Execution Phase', items: ['Campaign infrastructure build', 'Weekly creative testing cycles', 'Daily performance optimization', 'Real-time margin monitoring'] },
                { phase: 'Compounding Phase', items: ['Retention system integration', 'Multi-channel expansion', 'AOV and LTV improvement', 'Sustainable scaling growth'] }
              ].map((col, i) => (
                <div key={i} className={`p-8 ${i % 2 === 1 ? 'border-l border-[#1E3A5A]' : ''} ${i >= 2 ? 'border-t border-[#1E3A5A]' : ''}`}>
                  <h3 className="text-lg font-700 text-[#4ADE80] mb-5">{col.phase}</h3>
                  <ul className="space-y-3">
                    {col.items.map((item, j) => (
                      <li key={j} className="flex gap-3 items-start">
                        <span className="text-[#4ADE80] text-sm font-600 mt-0.5">→</span>
                        <span className="text-[#E2EEF8] text-sm font-400">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-[#0B1F33] font-700 text-sm px-7 py-3.5 rounded-xl hover:bg-[#EBF2F8] transition-colors">
                Discuss Your Growth Plan
                <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/portfolio">
              <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-transparent text-[#7EB8E0] border border-[#1E3A5A] font-600 text-sm px-7 py-3.5 rounded-xl hover:border-[#4ADE80] hover:text-[#4ADE80] transition-colors">
                View Case Studies
                <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-[#0B1F33] mb-14 leading-tight">
            Why Serious Brands Choose EcomGrow
          </h2>

          <div className="space-y-6">
            <div className="p-8 bg-[#F7F9FC] border border-[#E6ECF2] rounded-xl">
              <h3 className="text-lg font-700 text-[#0B1F33] mb-2">Profitability Discipline</h3>
              <p className="text-[#4B5563] leading-relaxed font-400">We reject vanity metrics. Every recommendation is grounded in contribution margin analysis, sustainable CAC targets, and unit economics clarity. We report on the metrics that drive profitability, not impressions or clicks.</p>
            </div>

            <div className="p-8 bg-[#F7F9FC] border border-[#E6ECF2] rounded-xl">
              <h3 className="text-lg font-700 text-[#0B1F33] mb-2">Revenue Architecture Expertise</h3>
              <p className="text-[#4B5563] leading-relaxed font-400">We architect integrated revenue systems. Paid channels compound with marketplace strategy. Retention reduces effective CAC. Email and WhatsApp integrate with acquisition. Website optimization captures organic demand. This integration creates defensible, profitable growth.</p>
            </div>

            <div className="p-8 bg-[#F7F9FC] border border-[#E6ECF2] rounded-xl">
              <h3 className="text-lg font-700 text-[#0B1F33] mb-2">Founder-Led Rigor</h3>
              <p className="text-[#4B5563] leading-relaxed font-400">Built by founders who've scaled ecommerce businesses. We understand your constraints, cash flow concerns, and profitability obsession. We're not pushing spend for agency revenue. We're optimizing for your sustainable growth.</p>
            </div>

            <div className="p-8 bg-[#F7F9FC] border border-[#E6ECF2] rounded-xl">
              <h3 className="text-lg font-700 text-[#0B1F33] mb-2">Execution Accountability</h3>
              <p className="text-[#4B5563] leading-relaxed font-400">Weekly growth syncs, daily performance decisions, monthly economic reporting. We're not just observant. We're accountable. Results are tracked against contribution margin improvements and sustainable CAC reduction.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-[#0B1F33] mb-14 leading-tight">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-[#E6ECF2] rounded-xl overflow-hidden">
                <button
                  onClick={() => setExpandedFAQ(expandedFAQ === i ? null : i)}
                  className="w-full px-6 py-5 sm:px-8 sm:py-6 bg-white hover:bg-[#F7F9FC] transition-colors flex items-start justify-between gap-4 text-left"
                >
                  <span className="text-base sm:text-lg font-600 text-[#0B1F33] pr-4">{faq.question}</span>
                  <span className="flex-shrink-0 mt-1">
                    <HelpCircle size={20} className={`text-[#8CA9C0] transition-transform duration-300 ${expandedFAQ === i ? 'rotate-180' : ''}`} />
                  </span>
                </button>

                {expandedFAQ === i && (
                  <div className="px-6 py-5 sm:px-8 sm:py-6 bg-[#F7F9FC] border-t border-[#E6ECF2]">
                    <p className="text-[#4B5563] leading-relaxed font-400">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-[#0B1F33] mb-4">
              Ready to Build Profitable Scale?
            </h2>
            <p className="text-lg text-[#4B5563] font-400 max-w-2xl mx-auto">
              Partner with a performance team built for serious founders. Let's analyze your unit economics and design your growth roadmap.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 justify-center">
            <Link href="/contact">
              <Button className="w-full">
                Book Strategy Call
              </Button>
            </Link>
            <Link href="/portfolio">
              <Button variant="secondary" className="w-full">
                View Case Studies
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
