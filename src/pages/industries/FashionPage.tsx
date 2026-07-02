import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { FAQ } from '../../components/FAQ';
import { Link } from '../../router';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import { CheckCircle, ArrowRight, TrendingUp, Target, BarChart3, AlertTriangle, ChevronRight } from 'lucide-react';

export function FashionPage() {
  const faqItems = [
    {
      question: 'What is the main reason for high return rates in Indian D2C fashion?',
      answer:
        'Three factors drive the majority of returns: inaccurate size information on listings, misleading product photography (especially fabric texture and colour), and COD orders placed without purchase intent. Brands that fix listing quality and migrate to prepaid-dominant acquisition typically reduce return rates by 8–15 percentage points.',
    },
    {
      question: 'What is Amazon\'s referral fee for fashion products in India?',
      answer:
        'Amazon India charges 17% referral fee on most fashion categories including apparel, footwear, and accessories. Some sub-categories like luxury watches may vary. The effective total cost including FBA fulfillment typically ranges from 26–35% of the selling price.',
    },
    {
      question: 'How do I plan seasonal inventory for a fashion D2C brand?',
      answer:
        'Build a sell-through model using 2–3 years of channel data (or competitor proxy data for newer brands). Identify peak windows (Oct–Nov festive, Jan–Feb Republic Day, Jul–Aug end-of-season), calculate days-of-cover targets per SKU, and place purchase orders with 8–12 week lead time buffers. Never over-index on one season without confirmed sell-through data.',
    },
    {
      question: 'What is an acceptable ACOS for fashion advertising on Amazon?',
      answer:
        'Target ACOS should not exceed your CM2 margin as a percentage. For a product with 42% CM2, a 42% ACOS is break-even on the incremental sale. Most fashion brands should target 18–28% ACOS on mature keywords, with higher tolerance (35–45%) on discovery and new launch campaigns.',
    },
    {
      question: 'Should a D2C fashion brand focus on Amazon or build its own website?',
      answer:
        'Start with Amazon and Flipkart for volume and product-market fit validation. Build the own website once you have 100+ reviews, established size profiles, and repeat customers to retarget. The website offers 8–15% higher net margin per order but requires significant traffic investment.',
    },
    {
      question: 'How does EcomGrow help reduce fashion return rates specifically?',
      answer:
        'We conduct a return reason code audit, identify the top 3 return drivers by SKU, fix listing quality issues (size charts, fit notes, fabric details), review packaging for garment integrity in transit, and implement COD-to-prepaid conversion strategies. Most fashion brands see measurable return rate reduction within 60 days.',
    },
  ];

  return (
    <>
      <SEOHead
        title="D2C Fashion Marketing Agency India – Marketplace Profitability for Apparel Brands | EcomGrow"
        description="EcomGrow helps Indian D2C fashion brands reduce return rates, optimize Amazon/Flipkart fees, and build profitable growth systems for apparel, accessories, and footwear brands."
        canonical="https://ecomgrow.in/industries/d2c-fashion-marketing"
        keywords="d2c fashion marketing india, apparel brand profitability, amazon fashion fees, flipkart fashion seller"
      />

      <Breadcrumb
        items={[
          { label: 'Industries', href: '/industries' },
          { label: 'D2C Fashion', href: '/industries/d2c-fashion-marketing' },
        ]}
      />

      {/* Hero */}
      <section className="bg-[#0B1F33] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block bg-white/10 text-white text-sm font-600 px-4 py-1.5 rounded-full mb-6 border border-white/20">
              D2C Fashion · Apparel &amp; Accessories
            </span>
            <h1 className="text-4xl sm:text-5xl font-800 text-white mb-6 leading-tight">
              D2C Fashion Marketing – Profitable Growth for Indian Apparel Brands
            </h1>
            <p className="text-lg text-[#A8C0D6] mb-10 leading-relaxed">
              Fashion D2C in India is among the highest-volume but most margin-compressed categories. Returns run 20–40%, platform fees hit 17% on apparel, and creative fatigue is faster than any other vertical. EcomGrow builds the systems that turn fashion brands from revenue-chasing to margin-compounding operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-white text-[#0B1F33] font-700 px-6 py-3 rounded-xl hover:bg-[#F2F4F8] transition-colors"
              >
                Talk to a Fashion Specialist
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
              { label: 'Avg apparel return rate', value: '28%' },
              { label: 'Amazon Fashion referral fee', value: '17%' },
              { label: 'Top fashion brand margins', value: '35%+' },
              { label: 'EcomGrow fashion clients', value: '60+' },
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
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">Why Fashion D2C Margins Collapse</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'High Return Rates',
                body: 'Returns of 20–40% in fashion are not just a logistics cost — they destroy unit economics at scale. Each return generates a reverse fulfillment cost, a quality check cost, and often a restocking loss. Without systematic return forensics, brands cannot distinguish between product, listing, and acquisition-source-driven returns.',
              },
              {
                title: 'Creative Fatigue Acceleration',
                body: 'Fashion audiences scroll faster and respond to novelty more strongly than any other category. Creative that performs well for 10 days in fashion may already be fatigued by day 14. Without a structured creative velocity system, ad spend efficiency erodes weekly.',
              },
              {
                title: 'Size and Fit Complexity',
                body: 'Size variance between brands, inaccurate listings, and the inability to try before buying drive India\'s high apparel return rates. Brands that invest in size intelligence — detailed size guides, fit mapping, and size-specific photography — see measurable return rate reduction within 60 days.',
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
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">How EcomGrow Helps Fashion Brands</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Return Rate Reduction System',
                items: [
                  'Return forensics by SKU',
                  'Return reason code analysis',
                  'Listing quality audit for size/fit accuracy',
                  'Packaging improvement for garment integrity',
                ],
              },
              {
                title: 'Fashion-Specific Fee Optimization',
                items: [
                  'Referral fee bracket optimization',
                  'Category reclassification review',
                  'FBA packaging dimension reduction for apparel',
                  'Flipkart Fashion commission review',
                ],
              },
              {
                title: 'Creative Velocity for Apparel',
                items: [
                  'Weekly creative sprint framework',
                  'Lifestyle vs. product photography testing',
                  'UGC integration strategy',
                  'Seasonal creative calendar',
                ],
              },
              {
                title: 'Inventory and Size Intelligence',
                items: [
                  'Size curve analysis by channel',
                  'Slow-mover liquidation strategy',
                  'Size-specific ad targeting',
                  'Pre-season demand forecasting',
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
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">Fashion D2C Profitability Targets</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { metric: 'CM1 Target', value: '55–65%' },
              { metric: 'CM2 Target', value: '38–48%' },
              { metric: 'CM3 Target', value: '22–32%' },
              { metric: 'Return Rate Target', value: '<18%' },
              { metric: 'ROAS Target', value: '>3.5x' },
              { metric: 'Repeat Purchase Rate', value: '>28%' },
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
              { label: 'Profitability Audit', href: '/services/profitability-audit' },
              { label: 'Amazon India Calculator', href: '/calculators/amazon-india-profit-calculator' },
              { label: 'Revenue Control Framework', href: '/revenue-control-framework' },
              { label: 'D2C Beauty', href: '/industries/d2c-beauty-marketing' },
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
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-4">Get Your Fashion Brand Profit Audit</h2>
            <p className="text-[#5E7F99]">
              Find out exactly where margin is leaking in your fashion D2C operation — and what to fix first.
            </p>
          </div>
          <ProfitAuditForm />
        </div>
      </section>
    </>
  );
}
