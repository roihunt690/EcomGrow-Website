import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { FAQ } from '../../components/FAQ';
import { Link } from '../../router';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import { CheckCircle, ArrowRight, TrendingUp, ChevronRight, BarChart3 } from 'lucide-react';

const comparisonRows = [
  { criteria: 'Effective Fee Rate', marketplace: '25–38% of selling price', website: '3–8% (payment gateway + shipping)' },
  { criteria: 'Traffic Source', marketplace: 'Marketplace search (free)', website: 'Paid and organic acquisition (cost)' },
  { criteria: 'Customer Data Ownership', marketplace: 'None (platform retains)', website: 'Full (email, phone, behavior)' },
  { criteria: 'Brand Experience', marketplace: 'Standardized listing format', website: 'Fully customizable' },
  { criteria: 'CAC Requirement', marketplace: 'Low (organic discovery)', website: 'High (paid traffic investment)' },
  { criteria: 'Retention Capability', marketplace: 'Limited (no direct contact)', website: 'Full (email, WhatsApp, SMS)' },
  { criteria: 'LTV Potential', marketplace: 'Low-Medium (repeat discovery-dependent)', website: 'High (direct relationship)' },
  { criteria: 'Launch Speed', marketplace: 'Days (list and sell)', website: 'Weeks-months (build and drive traffic)' },
  { criteria: 'Returns Handling', marketplace: 'Platform-managed', website: 'Brand-managed (lower cost)' },
  { criteria: 'Profitability Timeline', marketplace: 'Immediate', website: '3–6 months to positive CM3' },
];

export function MarketplaceVsWebsitePage() {
  const faqItems = [
    {
      question: 'What is the actual net margin difference between selling on Amazon vs own website?',
      answer:
        'A product with 40% gross margin typically achieves 8–14% net margin on Amazon after referral fees, FBA costs, and advertising. The same product sold through a D2C website with similar advertising spend typically achieves 18–26% net margin — an 8–12 percentage point advantage. The catch: the website requires paid traffic that Amazon provides organically through marketplace search.',
    },
    {
      question: 'How do I convert marketplace customers to direct buyers?',
      answer:
        'Three approaches work within marketplace policies: (1) include a product insert in every shipment with a reason to visit your website (warranty registration, exclusive content, loyalty reward), (2) build brand search volume through advertising and influencer content so customers search directly, (3) use packaging as a brand experience touchpoint that drives recall. Directly soliciting marketplace customers to purchase off-platform violates Amazon\'s terms — insert cards should offer value, not discounts for direct purchases.',
    },
    {
      question: 'When is the right time for a D2C brand to launch its own website?',
      answer:
        'When you have: 100+ verified reviews across your top SKUs, a proven product with <5% return rate, at least 500 email/phone contacts from marketplace buyers (via registration flows), and Rs 10L+/month revenue to support paid traffic investment. Launching a website before these thresholds means spending on traffic before you have the social proof to convert it.',
    },
    {
      question: 'What platform should I use to build a D2C website in India?',
      answer:
        'Shopify is the most common choice for Indian D2C brands — strong app ecosystem, good payment gateway integrations (Razorpay, Cashfree), and relatively low technical overhead. WooCommerce offers more customization at higher technical cost. For brands above Rs 5Cr/month, headless commerce architectures with custom storefronts provide performance advantages. Avoid custom-built platforms unless you have significant internal engineering resources.',
    },
    {
      question: 'How does advertising economics differ between marketplace and D2C website?',
      answer:
        'On Amazon, advertising spend (Sponsored Products, Sponsored Brands) generates immediate sales on a high-intent platform. On your own website, Meta and Google ads drive traffic that must convert through your funnel. Amazon ROAS is typically 3–6x for established products. Website ROAS on Meta is typically 1.5–3.5x for cold traffic, improving significantly as you build retargeting audiences. Neither is inherently better — evaluate at the contribution margin level.',
    },
    {
      question: 'Can I run a D2C brand profitably on marketplace alone without building a website?',
      answer:
        'Yes, many brands generate Rs 5–50Cr/month profitably with a marketplace-only model. The trade-off: you own no customer relationships, you are vulnerable to marketplace policy changes, and your LTV:CAC is permanently limited by the inability to retain customers at zero cost. Marketplace-only works as a business model but creates long-term strategic fragility. Treat it as a growth phase, not a permanent state.',
    },
  ];

  return (
    <>
      <SEOHead
        title="Marketplace vs Own Website for D2C India 2026 – Profitability Comparison | EcomGrow"
        description="Should your D2C brand sell on Amazon/Flipkart or build its own website? Complete comparison of marketplace vs D2C website profitability, customer ownership, and growth strategy."
        canonical="https://ecomgrow.in/marketplace-comparison/marketplace-vs-website"
        keywords="marketplace vs d2c website india, amazon vs own website profitability, d2c website vs marketplace india, should i build d2c website"
      />

      <Breadcrumb
        items={[
          { label: 'Marketplace Comparison', href: '/marketplace-comparison/amazon-vs-flipkart' },
          { label: 'Marketplace vs Own Website', href: '/marketplace-comparison/marketplace-vs-website' },
        ]}
      />

      {/* Hero */}
      <section className="bg-[#0B1F33] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-800 text-white mb-6 leading-tight">
              Marketplace vs Own D2C Website: Which Channel is More Profitable in India?
            </h1>
            <p className="text-lg text-[#A8C0D6] mb-10 leading-relaxed">
              A comprehensive comparison of marketplace selling (Amazon, Flipkart) versus building your own D2C website — covering margin structure, customer ownership, CAC economics, and the growth strategy that maximizes both.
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
                href="/revenue-control-framework"
                className="inline-flex items-center justify-center border border-white/30 text-white font-600 px-6 py-3 rounded-xl hover:bg-white/10 transition-colors"
              >
                Revenue Control Framework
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
                <h3 className="text-xl font-700 text-[#0B1F33]">Marketplace (Amazon / Flipkart)</h3>
              </div>
              <ul className="space-y-3">
                {[
                  'Immediate access to 200M+ buyers',
                  'No traffic acquisition cost for organic discovery',
                  '25–38% effective fee rate on selling price',
                  'No customer data ownership — platform retains all',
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
                <h3 className="text-xl font-700 text-[#0B1F33]">Own D2C Website</h3>
              </div>
              <ul className="space-y-3">
                {[
                  '8–15% higher net margin per order vs marketplace',
                  'Full customer data ownership (email, phone, behavior)',
                  'Full brand experience control',
                  'Requires traffic acquisition investment and conversion infrastructure',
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
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">Marketplace vs D2C Website: Complete Breakdown</h2>
          </div>
          <div className="bg-white rounded-2xl border border-[#E6ECF2] overflow-hidden">
            <div className="grid grid-cols-3 bg-[#0B1F33] text-white px-6 py-4">
              <div className="font-700 text-sm">Criteria</div>
              <div className="font-700 text-sm">Marketplace</div>
              <div className="font-700 text-sm">Own D2C Website</div>
            </div>
            {comparisonRows.map((row, index) => (
              <div
                key={row.criteria}
                className={`grid grid-cols-3 px-6 py-4 border-t border-[#E6ECF2] ${index % 2 === 0 ? 'bg-white' : 'bg-[#F2F4F8]'}`}
              >
                <div className="font-600 text-[#0B1F33] text-sm pr-4">{row.criteria}</div>
                <div className="text-[#5E7F99] text-sm pr-4">{row.marketplace}</div>
                <div className="text-[#5E7F99] text-sm">{row.website}</div>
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
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">Which Channel to Prioritize</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-[#E6ECF2] p-8">
              <h3 className="text-xl font-700 text-[#0B1F33] mb-6">Start with Marketplace When...</h3>
              <ul className="space-y-3">
                {[
                  'New brand validating product-market fit',
                  'No existing traffic assets or email audience',
                  'Category has strong marketplace search intent (electronics, books)',
                  'Targeting quick revenue validation before investing in DTC infrastructure',
                  'Limited digital marketing capability currently',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                    <span className="text-[#5E7F99]">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-[#E6ECF2] p-8">
              <h3 className="text-xl font-700 text-[#0B1F33] mb-6">Prioritize Own Website When...</h3>
              <ul className="space-y-3">
                {[
                  'Established marketplace presence with 100+ reviews',
                  'High-repurchase product where retention compounds LTV',
                  'Premium brand needing full brand experience control',
                  'Existing email or WhatsApp audience to retarget',
                  'Revenue above Rs 50L/month where margin advantage is material',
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
            The question is not marketplace OR website — it is how to sequence them and how to use each for its structural advantage. Marketplaces give you customers. Your own website lets you keep them. The most profitable D2C brands use Amazon and Flipkart for customer acquisition and product validation, then convert marketplace buyers to direct customers through post-purchase flows, insert cards, and brand community building. At Rs 1Cr+/month, not building direct acquisition is leaving 8–15% margin on the table every month.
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
              { label: 'Amazon vs Flipkart', href: '/marketplace-comparison/amazon-vs-flipkart' },
              { label: 'Revenue Control Framework', href: '/revenue-control-framework' },
              { label: 'D2C Growth Guide', href: '/guides/profitable-d2c-growth-india' },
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
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-4">Get a Channel Strategy Analysis</h2>
            <p className="text-[#5E7F99]">
              Find out the optimal channel mix for your brand's current stage and the margin improvement available from building direct acquisition.
            </p>
          </div>
          <ProfitAuditForm />
        </div>
      </section>
    </>
  );
}
