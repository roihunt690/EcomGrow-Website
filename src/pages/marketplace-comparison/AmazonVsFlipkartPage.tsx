import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { FAQ } from '../../components/FAQ';
import { Link } from '../../router';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import { CheckCircle, ArrowRight, TrendingUp, ChevronRight, BarChart3 } from 'lucide-react';

const comparisonRows = [
  { criteria: 'Monthly Active Users', amazon: '~200M+', flipkart: '~180M+' },
  { criteria: 'Referral Fee (Fashion)', amazon: '17%', flipkart: '16–18%' },
  { criteria: 'Referral Fee (Electronics)', amazon: '8%', flipkart: '3–5%' },
  { criteria: 'Fulfillment Cost (0.5kg)', amazon: 'Rs 51–61 (FBA)', flipkart: 'Rs 44–55 (FF)' },
  { criteria: 'Storage Fee', amazon: 'Rs 46/cubic ft/month', flipkart: 'Rs 32/cubic ft/month' },
  { criteria: 'Buyer Demographics', amazon: 'Urban, higher income, Prime subscribers', flipkart: 'Broader, strong Tier 2/3, festive buyers' },
  { criteria: 'Return Rate', amazon: '8–12% (category-dependent)', flipkart: '12–18% (higher COD share)' },
  { criteria: 'Advertising Platform', amazon: 'Amazon Ads (SP, SB, SD)', flipkart: 'Flipkart Ads (PA, PBA)' },
  { criteria: 'Brand Building', amazon: 'Strong (A+, Brand Store, Brand Registry)', flipkart: 'Moderate (Brand+ content)' },
  { criteria: 'Payout Cycle', amazon: '7–14 days', flipkart: '7–14 days' },
];

export function AmazonVsFlipkartPage() {
  const faqItems = [
    {
      question: 'Which marketplace has lower fees — Amazon or Flipkart in India?',
      answer:
        'It depends on the category. For electronics, Flipkart\'s 3–5% commission is lower than Amazon\'s 8%. For fashion, fees are similar (16–18% on both). For home and kitchen, Amazon typically has lower effective fees when FBA costs are excluded. Always calculate the full effective fee rate including fulfillment, storage, and returns — not just the headline referral fee.',
    },
    {
      question: 'Which marketplace has higher traffic in India?',
      answer:
        'Both Amazon India and Flipkart have approximately 180–220M monthly active users depending on the season. Flipkart typically sees higher traffic surges during its Big Billion Days event. Amazon India\'s traffic is more consistent year-round. For category-specific traffic analysis, use third-party tools or request marketplace-specific category traffic data through your seller account.',
    },
    {
      question: 'Which marketplace is better for fashion brands in India?',
      answer:
        'Flipkart has historically been stronger in fashion — particularly for mass-market and value fashion targeting Tier 2/3 buyers. However, Amazon Fashion has grown significantly and is often better for premium and branded apparel. Many fashion brands achieve their best results by running both: Flipkart for volume, Amazon for premium positioning and brand-building.',
    },
    {
      question: 'How do Amazon and Flipkart buyer demographics differ?',
      answer:
        'Amazon India\'s buyer base skews toward urban, higher-income, and English-literate demographics, with significant Prime membership. Flipkart has broader reach in Tier 2 and Tier 3 cities, higher COD transaction share, and stronger vernacular language engagement. If your target customer is in a Tier 2+ city, Flipkart reach may be more critical to your growth.',
    },
    {
      question: 'Can I sell on both Amazon and Flipkart simultaneously?',
      answer:
        'Yes, and most successful Indian D2C brands do. The key is to manage pricing parity (Amazon\'s fair pricing policy penalizes listings priced higher than their own website or other marketplaces), inventory allocation by channel margin, and separate ad strategies for each platform\'s unique ad ecosystem. Avoid identical pricing with no differentiation — use bundle variants or exclusive SKUs to create channel distinction.',
    },
    {
      question: 'Which marketplace has better seller support in India?',
      answer:
        'Both have Seller Support, but Amazon\'s seller community and documentation (Seller Central Help, forums) is more comprehensive. Amazon also offers dedicated account management for higher-volume sellers (Vendor Central, Strategic Account Services). Flipkart\'s Growth Specialists program provides category-specific support. Most sellers report similar frustrations with resolution times on both platforms.',
    },
  ];

  return (
    <>
      <SEOHead
        title="Amazon vs Flipkart Seller Comparison India 2026 – Fees, Traffic, Profitability | EcomGrow"
        description="Detailed Amazon vs Flipkart comparison for Indian sellers 2026: referral fees, fulfillment costs, traffic volume, buyer demographics, and which marketplace is more profitable."
        canonical="https://ecomgrow.in/marketplace-comparison/amazon-vs-flipkart"
        keywords="amazon vs flipkart seller india, amazon india vs flipkart fees, best marketplace india seller, flipkart amazon comparison 2026"
      />

      <Breadcrumb
        items={[
          { label: 'Marketplace Comparison', href: '/marketplace-comparison/amazon-vs-flipkart' },
          { label: 'Amazon vs Flipkart', href: '/marketplace-comparison/amazon-vs-flipkart' },
        ]}
      />

      {/* Hero */}
      <section className="bg-[#0B1F33] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-800 text-white mb-6 leading-tight">
              Amazon vs Flipkart: Which Marketplace is More Profitable for Indian Sellers?
            </h1>
            <p className="text-lg text-[#A8C0D6] mb-10 leading-relaxed">
              A data-driven comparison of India's two largest marketplaces across fees, traffic, buyer quality, fulfillment, and net profitability — with EcomGrow's recommendation framework.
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
                href="/services/marketplace-strategy"
                className="inline-flex items-center justify-center border border-white/30 text-white font-600 px-6 py-3 rounded-xl hover:bg-white/10 transition-colors"
              >
                Marketplace Strategy Service
                <ChevronRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* At a Glance */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-sm font-600 text-[#5E7F99] uppercase tracking-wide">Overview</span>
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">At a Glance</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-[#E6ECF2] p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#F2F4F8] rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-[#0B1F33]" />
                </div>
                <h3 className="text-xl font-700 text-[#0B1F33]">Amazon India</h3>
              </div>
              <ul className="space-y-3">
                {[
                  'Global platform with Prime-driven buyer intent',
                  'English-first UX, strong in electronics and books',
                  'Referral fees 5–18%, FBA-centric fulfillment',
                  'Strong brand-building environment (A+, Brand Registry)',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                    <span className="text-[#5E7F99]">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-[#E6ECF2] p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#F2F4F8] rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#0B1F33]" />
                </div>
                <h3 className="text-xl font-700 text-[#0B1F33]">Flipkart</h3>
              </div>
              <ul className="space-y-3">
                {[
                  'Bharat-first platform, strong in Tier 2/3 cities',
                  'Vernacular UX, strong in fashion and mobile',
                  'Commission-based fees 3–18%, Flipkart Fulfillment (FF) available',
                  'High festive season volume during Big Billion Days',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                    <span className="text-[#5E7F99]">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-[#F2F4F8] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-sm font-600 text-[#5E7F99] uppercase tracking-wide">Detailed Comparison</span>
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">Head-to-Head: Amazon vs Flipkart</h2>
          </div>
          <div className="bg-white rounded-2xl border border-[#E6ECF2] overflow-hidden">
            <div className="grid grid-cols-3 bg-[#0B1F33] text-white px-6 py-4">
              <div className="font-700 text-sm">Criteria</div>
              <div className="font-700 text-sm">Amazon India</div>
              <div className="font-700 text-sm">Flipkart</div>
            </div>
            {comparisonRows.map((row, index) => (
              <div
                key={row.criteria}
                className={`grid grid-cols-3 px-6 py-4 border-t border-[#E6ECF2] ${index % 2 === 0 ? 'bg-white' : 'bg-[#F2F4F8]'}`}
              >
                <div className="font-600 text-[#0B1F33] text-sm pr-4">{row.criteria}</div>
                <div className="text-[#5E7F99] text-sm pr-4">{row.amazon}</div>
                <div className="text-[#5E7F99] text-sm">{row.flipkart}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* When to Choose */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-sm font-600 text-[#5E7F99] uppercase tracking-wide">Recommendation</span>
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">When to Prioritize Each Platform</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-[#E6ECF2] p-8">
              <h3 className="text-xl font-700 text-[#0B1F33] mb-6">Choose Amazon When...</h3>
              <ul className="space-y-3">
                {[
                  'Premium brand positioning is a priority',
                  'Selling electronics, books, or household goods',
                  'You have existing Amazon Brand Registry',
                  'Prime eligibility matters to your buyer',
                  'You have systematic FBA operations in place',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                    <span className="text-[#5E7F99]">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-[#E6ECF2] p-8">
              <h3 className="text-xl font-700 text-[#0B1F33] mb-6">Choose Flipkart When...</h3>
              <ul className="space-y-3">
                {[
                  'Fashion-first brand targeting mass-market buyers',
                  'Reaching Tier 2/3 city customers is critical',
                  'Selling mobile accessories or budget-segment products',
                  'You have a strong festive season strategy',
                  'Lower storage costs are a priority',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                    <span className="text-[#5E7F99]">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* EcomGrow's Take */}
      <section className="bg-[#0B1F33] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-600 text-[#A8C0D6] uppercase tracking-wide">Expert Perspective</span>
          <h2 className="text-3xl font-800 text-white mt-3 mb-6">EcomGrow's Take</h2>
          <p className="text-lg text-[#A8C0D6] leading-relaxed">
            For most Indian D2C brands, Amazon and Flipkart are complementary, not competitive. Amazon drives premium buyer intent and brand equity. Flipkart drives volume and Bharat reach. The question is not which to choose, but how to allocate inventory and margin targets across both. Build your unit economics model at the channel level — the marketplace with the better contribution margin for your specific product category should receive inventory priority.
          </p>
        </div>
      </section>

      {/* Internal Links */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-8">Related Resources</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Amazon India Calculator', href: '/calculators/amazon-india-profit-calculator' },
              { label: 'Flipkart Calculator', href: '/calculators/flipkart-seller-fee-calculator' },
              { label: 'FBA vs Self-Fulfilled', href: '/marketplace-comparison/fba-vs-self-fulfilled' },
              { label: 'Marketplace Strategy', href: '/services/marketplace-strategy' },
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
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-4">Get a Channel Profitability Analysis</h2>
            <p className="text-[#5E7F99]">
              Find out which marketplace delivers better contribution margin for your specific products and category.
            </p>
          </div>
          <ProfitAuditForm />
        </div>
      </section>
    </>
  );
}
