import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { FAQ } from '../../components/FAQ';
import { Link } from '../../router';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import { CheckCircle, ArrowRight, TrendingUp, Target, BarChart3, AlertTriangle, ChevronRight } from 'lucide-react';

export function HomeDecorPage() {
  const faqItems = [
    {
      question: 'Are heavy and bulky home products eligible for Amazon FBA in India?',
      answer:
        'Yes, but eligibility depends on dimensions and weight. Amazon India classifies products above 12kg or with longest side >61cm as Heavy and Bulky, attracting significantly higher FBA fees. For very large items (sofas, wardrobes), Seller Fulfilled Prime or standard self-fulfillment is often more cost-effective. Always calculate the FBA fee versus self-fulfillment cost at the SKU level before enrolling in FBA.',
    },
    {
      question: 'How do I reduce transit damage rates for fragile home decor products?',
      answer:
        'Conduct a packaging audit by ordering your own products and assessing the unboxing condition. Identify weak points in the packaging and engineer solutions: double-box fragile items, use custom foam inserts, add corner protectors, and include clear fragile labeling. For FBA, EcomGrow recommends submitting for Amazon\'s packaging certification program which can reduce damage-related claims by up to 60%.',
    },
    {
      question: 'What is the best content strategy for home decor products on Amazon?',
      answer:
        'Lifestyle photography outperforms white-background product shots in home category by a significant margin. Include at minimum: 2 lifestyle images showing the product in a realistic room setting, 1 scale reference image, 1 packaging/detail shot, and a video for assembly-heavy products. A+ content should feature a room mood board with complementary products (cross-sell) and lifestyle storytelling.',
    },
    {
      question: 'How should a home decor brand plan inventory for the Diwali season?',
      answer:
        'Begin inventory planning 16 weeks before Diwali. Calculate your target sell-through volume using a 1.8–2.5x multiplier on last October\'s baseline (or category growth rate for newer brands). Place purchase orders 12 weeks before the event. Inbound to FBA by week 8 to allow time for inventory processing. Set promotional pricing to be live by 2 weeks before Diwali and maintain a clearance pricing plan for the week following.',
    },
    {
      question: 'What Amazon fees apply to home and furniture products in India?',
      answer:
        'Standard home decor carries a 10% referral fee. Large appliances and furniture may vary. FBA fees for heavy/bulky items are substantially higher — a 10kg item might incur Rs 200–400 in fulfillment fees alone. Storage fees for large items are also higher per unit due to cubic volume. Always calculate the full effective fee rate (referral + FBA + storage + returns) as a percentage of selling price.',
    },
    {
      question: 'Should a home decor brand offer assembly services as part of D2C?',
      answer:
        'For products above Rs 5,000 with mandatory assembly, offering a paid assembly service can improve conversion, reduce returns, and generate an additional revenue stream. Partner with a field service provider network (Urban Company, local service aggregators) and integrate the service option into your listing and post-purchase flow. Assembly service customers have measurably higher satisfaction scores and lower return rates.',
    },
  ];

  return (
    <>
      <SEOHead
        title="D2C Home & Decor Marketing India – Marketplace Profitability for Home Brands | EcomGrow"
        description="EcomGrow helps Indian D2C home and decor brands optimize large-item logistics, build premium positioning, and maximize marketplace margins."
        canonical="https://ecomgrow.in/industries/d2c-home-decor-marketing"
        keywords="d2c home decor marketing india, home brand profitability, amazon home category india, furniture d2c india"
      />

      <Breadcrumb
        items={[
          { label: 'Industries', href: '/industries' },
          { label: 'D2C Home & Decor', href: '/industries/d2c-home-decor-marketing' },
        ]}
      />

      {/* Hero */}
      <section className="bg-[#0B1F33] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block bg-white/10 text-white text-sm font-600 px-4 py-1.5 rounded-full mb-6 border border-white/20">
              D2C Home &amp; Decor · Furniture &amp; Lifestyle
            </span>
            <h1 className="text-4xl sm:text-5xl font-800 text-white mb-6 leading-tight">
              D2C Home &amp; Decor Marketing – Profitable Growth for Indian Home Brands
            </h1>
            <p className="text-lg text-[#A8C0D6] mb-10 leading-relaxed">
              Home and decor D2C in India combines high AOV opportunity with complex logistics challenges. Large items, fragile products, assembly requirements, and high damage-in-transit rates create margin pressure that most brands do not quantify until it compounds. EcomGrow's home category specialists build the systems that make large-item D2C profitable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-white text-[#0B1F33] font-700 px-6 py-3 rounded-xl hover:bg-[#F2F4F8] transition-colors"
              >
                Talk to a Home Specialist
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
              { label: 'Indian home decor market', value: 'Rs 6.2L Cr' },
              { label: 'Avg home decor AOV', value: 'Rs 2,400+' },
              { label: 'Large item damage rate', value: '4–8%' },
              { label: 'Post-lockdown growth', value: '35%+' },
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
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">Why Home D2C Margins Are Hard to Protect</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Large-Item Logistics Cost and Damage',
                body: 'Heavy and bulky home products incur FBA fees of Rs 150–500+ per shipment, and transit damage rates of 4–8% are common without engineered packaging. Each damage incident generates a return, a replacement or refund cost, and a negative review that damages conversion rate — a compounding cost that most brands underestimate.',
              },
              {
                title: 'Assembly and Installation Complexity',
                body: 'Products requiring assembly add a post-purchase failure point that drives returns and negative reviews. Customers who cannot assemble a product correctly contact customer service, leave negative reviews, or initiate returns — even when the product itself is defect-free. Assembly experience is a silent margin driver.',
              },
              {
                title: 'Seasonal Demand Volatility',
                body: 'Home decor has pronounced seasonality — Diwali, Navratri, New Year, and Holi each drive demand spikes followed by sharp troughs. Brands that over-stock for festive peaks and fail to sell through carry inventory costs and storage fee spikes that can eliminate the season\'s margin gains.',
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
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">How EcomGrow Helps Home Brands</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Large-Item Logistics Optimization',
                items: [
                  'Dimensional weight analysis and packaging reengineering',
                  'FBA vs. seller-fulfilled decision model for heavy items',
                  'Damage reduction packaging audit',
                  'Carrier performance monitoring',
                ],
              },
              {
                title: 'Premium Home Brand Positioning',
                items: [
                  'Lifestyle photography strategy for home category',
                  'A+ content optimization for furniture and decor',
                  'Bundle design for AOV improvement',
                  'Premium pricing architecture',
                ],
              },
              {
                title: 'Seasonal Demand Planning',
                items: [
                  'Festive season inventory model (Diwali, New Year)',
                  'Pre-season purchase order timing',
                  'Clearance strategy for post-season slow-movers',
                  'Category-specific promotional calendar',
                ],
              },
              {
                title: 'Home Decor Visual Commerce',
                items: [
                  '360-degree product visualization strategy',
                  'Room scene photography brief',
                  'Video content for assembly-heavy products',
                  'AR/virtual placement content strategy',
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
            <h2 className="text-3xl font-800 text-[#0B1F33] mt-2">Home D2C Profitability Targets</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { metric: 'CM1 Target', value: '50–65%' },
              { metric: 'CM2 Target', value: '32–45%' },
              { metric: 'CM3 Target', value: '20–32%' },
              { metric: 'Damage Rate Target', value: '<3%' },
              { metric: 'AOV Growth', value: '>15% YoY' },
              { metric: 'Festive Sell-Through', value: '>85%' },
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
              { label: 'Marketplace Strategy', href: '/services/marketplace-strategy' },
              { label: 'Amazon India Calculator', href: '/calculators/amazon-india-profit-calculator' },
              { label: 'Revenue Control Framework', href: '/revenue-control-framework' },
              { label: 'D2C Electronics', href: '/industries/d2c-electronics-marketing' },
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
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-4">Get Your Home Brand Profit Audit</h2>
            <p className="text-[#5E7F99]">
              Identify logistics cost inefficiencies, packaging failures, and seasonal inventory risks in your home D2C operation.
            </p>
          </div>
          <ProfitAuditForm />
        </div>
      </section>
    </>
  );
}
