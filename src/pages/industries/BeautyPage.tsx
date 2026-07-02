import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { FAQ } from '../../components/FAQ';
import { Link } from '../../router';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import { CheckCircle, ArrowRight, TrendingUp, Target, BarChart3, AlertTriangle, ChevronRight } from 'lucide-react';

export function BeautyPage() {
  const faqItems = [
    {
      question: 'What CDSCO compliance is required to sell cosmetics on Amazon India?',
      answer:
        'All cosmetics sold in India must comply with the Cosmetics Rules 2020 under the Drugs and Cosmetics Act. This requires proper licensing, ingredient declaration, batch number and manufacturing date, shelf life labeling, and country of origin marking. Amazon India enforces CDSCO compliance and may suspend listings that do not meet requirements.',
    },
    {
      question: 'What is a good LTV:CAC ratio for a beauty brand?',
      answer:
        '3:1 is the minimum sustainable threshold. Beauty brands with strong retention (40%+ repeat rate) can achieve 5:1 or higher. Below 2:1, the business is likely burning cash on acquisition faster than retention can recover it. LTV:CAC should be tracked monthly by acquisition cohort, not as a blended average.',
    },
    {
      question: 'How should a beauty brand measure influencer ROI?',
      answer:
        'Implement UTM tracking on every influencer post, set up a unique discount code per creator, and track attributed revenue against total influencer cost (fee + gifted product + agency commission). Calculate cost-per-acquisition by tier (nano, micro, macro). Best-in-class beauty brands achieve influencer CAC of Rs 180–420 for skincare, significantly below paid social benchmarks.',
    },
    {
      question: 'What beauty product types have the best margins on Amazon India?',
      answer:
        'Skincare (serums, moisturizers, SPF) typically achieves the highest CM2 margins (45–55%) due to premium price acceptance and moderate fulfillment costs. Color cosmetics have higher return rates. Hair care has lower referral fees (11–12%) but faces significant price competition. Supplements and wellness products carry regulatory risk but strong margin potential.',
    },
    {
      question: 'How important is subscription for a beauty brand\'s profitability?',
      answer:
        'Subscription can transform beauty profitability. A subscription customer has near-zero effective CAC on their second and subsequent orders, predictable inventory demand, and 2.5–3.5x higher LTV than single-purchase customers. We recommend launching a replenishment subscription model once a product achieves 200+ repeat purchases, as that provides enough data to model churn accurately.',
    },
    {
      question: 'What are the most common margin leaks in Indian D2C beauty brands?',
      answer:
        'The five most common: (1) over-reliance on blended ROAS masking unprofitable products, (2) ignoring Amazon storage fees on slow-moving SKUs, (3) COD returns on influencer-driven traffic without prepaid incentives, (4) underpricing relative to ingredient cost, and (5) missing the compounding effect of weak retention on total CAC.',
    },
  ];

  return (
    <>
      <SEOHead
        title="D2C Beauty & Skincare Marketing India – Profitability for Cosmetics Brands | EcomGrow"
        description="EcomGrow helps Indian D2C beauty and skincare brands maximize marketplace margins, reduce CAC through retention, and build sustainable profitability systems."
        canonical="https://ecomgrow.in/industries/d2c-beauty-marketing"
        keywords="d2c beauty marketing india, skincare brand profitability, cosmetics amazon india, beauty brand retention"
      />

      <Breadcrumb
        items={[
          { label: 'Industries', href: '/industries' },
          { label: 'D2C Beauty', href: '/industries/d2c-beauty-marketing' },
        ]}
      />

      {/* Hero */}
      <section className="bg-[#0B1F33] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block bg-white/10 text-white text-sm font-600 px-4 py-1.5 rounded-full mb-6 border border-white/20">
              D2C Beauty · Skincare &amp; Cosmetics
            </span>
            <h1 className="text-4xl sm:text-5xl font-800 text-white mb-6 leading-tight">
              D2C Beauty &amp; Skincare Marketing – Profitable Growth for Indian Cosmetics Brands
            </h1>
            <p className="text-lg text-[#A8C0D6] mb-10 leading-relaxed">
              Beauty and skincare is one of India's fastest-growing D2C categories — and one of the most profitable when managed correctly. High repeat purchase rates, strong influencer leverage, and premium price acceptance make beauty uniquely suited to a systematic Revenue Control Framework approach.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-white text-[#0B1F33] font-700 px-6 py-3 rounded-xl hover:bg-[#F2F4F8] transition-colors"
              >
                Talk to a Beauty Specialist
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
              { label: 'Indian beauty market by 2025', value: 'Rs 1.8T' },
              { label: 'Avg beauty repeat purchase rate', value: '42%' },
              { label: 'Top beauty brand margins', value: '40%+' },
              { label: 'Beauty LTV multiple', value: '4.2x' },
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
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">Why Beauty D2C Margins Erode</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'CAC Escalation',
                body: 'Beauty is now one of the most competitive D2C ad categories in India. Meta CPMs for skincare and cosmetics have risen 40%+ in the past two years. Without a structured creative velocity system and diversified acquisition mix, beauty brands see CAC erode their margin quarter over quarter.',
              },
              {
                title: 'Regulatory Compliance Overhead',
                body: 'Cosmetics in India require specific CDSCO licensing, ingredient labeling compliance, and claim substantiation. Non-compliance creates listing rejections, account suspension risk, and the cost of reactive remediation — all of which erode operating margin.',
              },
              {
                title: 'Expiry and Shelf Life Risk',
                body: 'Beauty products carry shelf life constraints that create inventory write-off risk. Brands that over-order to chase MOQ discounts and then fail to sell through within shelf life windows face significant inventory losses that never appear in standard P&L analysis until it\'s too late.',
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
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">How EcomGrow Helps Beauty Brands</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Retention Architecture for Beauty',
                items: [
                  'Post-purchase skincare routine sequences',
                  'Replenishment reminder flows',
                  'Product pairing recommendations',
                  'VIP customer identification and nurturing',
                ],
              },
              {
                title: 'Regulatory Compliance Optimization',
                items: [
                  'CDSCO licensing audit',
                  'Ingredient list review for marketplace compliance',
                  'Claim substantiation guidelines',
                  'Labeling compliance for Amazon/Flipkart requirements',
                ],
              },
              {
                title: 'Influencer ROI Measurement',
                items: [
                  'Attribution framework for influencer-driven conversions',
                  'Cost-per-acquisition by influencer tier',
                  'Performance-based influencer contracting structures',
                ],
              },
              {
                title: 'Beauty CAC Management',
                items: [
                  'Meta and Google creative testing for beauty formats',
                  'UGC and before/after content strategy',
                  'Skincare ingredient education content for organic acquisition',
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
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">Beauty D2C Profitability Targets</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { metric: 'CM1 Target', value: '60–70%' },
              { metric: 'CM2 Target', value: '45–55%' },
              { metric: 'CM3 Target', value: '28–38%' },
              { metric: 'Repeat Purchase Rate', value: '>35%' },
              { metric: 'LTV:CAC Ratio', value: '>3x' },
              { metric: 'Return Rate Target', value: '<5%' },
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
              { label: 'ROI Optimization', href: '/services/roi-optimization' },
              { label: 'Amazon India Calculator', href: '/calculators/amazon-india-profit-calculator' },
              { label: 'Revenue Control Framework', href: '/revenue-control-framework' },
              { label: 'D2C Fashion', href: '/industries/d2c-fashion-marketing' },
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
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-4">Get Your Beauty Brand Profit Audit</h2>
            <p className="text-[#5E7F99]">
              Identify the exact margin leaks in your beauty D2C operation and build a retention-first growth system.
            </p>
          </div>
          <ProfitAuditForm />
        </div>
      </section>
    </>
  );
}
