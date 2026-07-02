import {
  ArrowRight, CheckCircle, AlertTriangle, TrendingUp,
  DollarSign, ShoppingBag, BarChart2, Globe, Package, Info
} from 'lucide-react';
import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { Link } from '../../router';
import { AmazonCountryCalculator } from '../../components/AmazonCountryCalculator';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';

const CATEGORIES = [
  { label: 'Electronics', referralFee: 8 },
  { label: 'Fashion & Apparel', referralFee: 17 },
  { label: 'Home & Kitchen', referralFee: 15 },
  { label: 'Beauty & Personal Care', referralFee: 8 },
  { label: 'Books', referralFee: 15 },
  { label: 'Toys & Games', referralFee: 15 },
  { label: 'Sports & Outdoors', referralFee: 15 },
  { label: 'Grocery & Food', referralFee: 8 },
  { label: 'Garden & Outdoors', referralFee: 15 },
  { label: 'Health & Wellness', referralFee: 8 },
];

const FAQ_ITEMS = [
  {
    q: 'What is GST in Amazon Australia?',
    a: "GST stands for Goods and Services Tax. In Australia, the GST rate is a flat 10% applied to most consumer goods and services. For Amazon Australia sellers, Amazon acts as the GST collection agent for non-resident sellers under Australia's low-value import rules. Australian residents must register for GST once annual turnover exceeds AUD 75,000. When you list at AUD 39.99, approximately AUD 3.63 of that is GST included in the price — this amount never reaches your pocket as a seller.",
  },
  {
    q: 'What are Amazon Australia FBA fees?',
    a: "Amazon Australia FBA fees are denominated in AUD and are higher per unit than US or European equivalents due to Australia's smaller fulfillment network. Small standard items typically cost AUD 5.50 to AUD 7.00 per unit. Medium items range from AUD 7.00 to AUD 10.00. Monthly storage fees run AUD 0.50 to AUD 1.20 per cubic foot. Australia's large geographical area means fulfillment to remote states (Western Australia, Northern Territory) is costly, which is factored into the FBA structure.",
  },
  {
    q: 'Is GST included in the selling price on Amazon Australia?',
    a: "Yes. On Amazon Australia, prices shown to consumers are always GST-inclusive. This is different from Amazon UAE where prices are shown excluding VAT. As a seller, your AUD selling price already includes the 10% GST component. When calculating your actual revenue, you receive the GST-exclusive amount — the GST portion is remitted to the Australian Taxation Office (ATO). Always calculate profit on the GST-exclusive price, not the listed price.",
  },
  {
    q: 'What is a good profit margin for Amazon Australia?',
    a: "A healthy net margin on Amazon Australia before advertising is 25 to 35%. After advertising spend — typically 7 to 12% of revenue on amazon.com.au — a final net margin of 15 to 22% is considered strong. Australia's developing marketplace means advertising costs are still lower than the US or UK, but they are rising. Sellers who establish organic ranking early benefit from lower long-term advertising dependency.",
  },
  {
    q: 'How to calculate Amazon seller profit in Australia?',
    a: "Start with the GST-exclusive selling price (listed price divided by 1.10). Deduct referral fee (8 to 17% of selling price depending on category), FBA fulfillment fee, monthly storage allocation, and your product cost including shipping to Australia. Then subtract advertising spend. The remainder is your net profit. This calculator does all of that automatically in AUD once you enter your figures.",
  },
  {
    q: 'What are hidden costs Amazon Australia sellers often miss?',
    a: "The most commonly missed costs are: the 10% GST being treated as revenue instead of excluded; AUD currency conversion fees when repatriating to USD or GBP; higher-than-expected inbound shipping costs to Australia's FBA centers (Sydney, Melbourne); return processing fees in AUD; long-term storage fees for slow-moving inventory; and the ACCC compliance and labeling costs for Australian consumer law requirements.",
  },
];

const SCHEMA_DATA = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ecomgrow.in/' },
      { '@type': 'ListItem', position: 2, name: 'Amazon Profit Calculator', item: 'https://ecomgrow.in/amazon-profit-calculator' },
      { '@type': 'ListItem', position: 3, name: 'Australia', item: 'https://ecomgrow.in/amazon-profit-calculator/australia' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  },
];

const REFERRAL_FEE_TABLE = [
  { category: 'Electronics', rate: '8%', note: 'Competitive with strong demand' },
  { category: 'Fashion & Apparel', rate: '17%', note: 'Highest rate, high return risk' },
  { category: 'Home & Kitchen', rate: '15%', note: 'Strong year-round category' },
  { category: 'Beauty & Personal Care', rate: '8%', note: 'Premium pricing possible' },
  { category: 'Garden & Outdoors', rate: '15%', note: 'Outdoor culture drives demand' },
  { category: 'Health & Wellness', rate: '8%', note: 'High health consciousness' },
  { category: 'Sports & Outdoors', rate: '15%', note: 'Active lifestyle market' },
  { category: 'Grocery & Food', rate: '8%', note: 'Growing category on .com.au' },
];

export function AustraliaCalculator() {
  return (
    <>
      <SEOHead
        title="Amazon Australia Profit Calculator | FBA Fees, GST (10%) and Seller Margin Tool 2026"
        description="Use this Amazon Australia Profit Calculator to calculate FBA fees, GST (10%), referral fees, and net seller margin in AUD. Built for Amazon Australia sellers."
        canonical="https://ecomgrow.in/amazon-profit-calculator/australia"
        keywords="amazon australia profit calculator, amazon fba calculator australia, amazon australia gst calculator, amazon australia seller profit, amazon australia fees, amazon australia margin calculator"
        schema={SCHEMA_DATA}
      />

      {/* Hero */}
      <section className="bg-[#F2F4F8] py-10 border-b border-[#E6ECF2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Breadcrumb items={[
            { label: 'Amazon Profit Calculator', href: '/amazon-profit-calculator' },
            { label: 'Australia', href: '/amazon-profit-calculator/australia' },
          ]} />
          <div className="mt-4 max-w-3xl">
            <div className="flex flex-wrap gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 bg-[#0B1F33] text-white text-xs font-600 px-3 py-1.5 rounded-full">
                amazon.com.au &middot; AUD
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] text-xs font-600 px-3 py-1.5 rounded-full">
                GST 10% included
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-800 text-[#0B1F33] mb-4 leading-tight">
              Amazon Australia Profit Calculator
            </h1>
            <p className="text-base sm:text-lg text-[#334E68] leading-relaxed mb-4">
              Calculate Amazon Australia FBA fees, GST (10%), and real seller profit in AUD instantly.
            </p>
            <p className="text-sm text-[#5E7F99] leading-relaxed mb-6 max-w-2xl">
              Use this Amazon Australia Profit Calculator to estimate your real net profit after GST, referral fees, fulfillment fees, storage, shipping, and advertising costs. This tool is built for sellers who want accurate margin clarity before selling on Amazon Australia.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#audit-form"
                className="inline-flex items-center gap-2 bg-[#0B1F33] text-white font-600 text-sm px-5 py-3 rounded-xl hover:bg-[#152B42] transition-colors"
              >
                Request Profit Audit
                <ArrowRight size={15} />
              </a>
              <span className="inline-flex items-center gap-2 text-xs text-[#8CA9C0] font-500 py-3">
                Built by EcomGrow Marketplace Intelligence
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-12 bg-white border-b border-[#E6ECF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AmazonCountryCalculator
            countryKey="australia"
            currencySymbol="A$"
            currencyCode="AUD"
            defaultInputs={{
              sellingPrice: 40,
              productCost: 12,
              shippingCost: 4,
              referralFeePercent: 15,
              fbaFulfillmentFee: 7,
              storageFee: 0.8,
              vatGstPercent: 10,
              advertisingCost: 5,
              returnRatePercent: 4,
            }}
            categories={CATEGORIES}
            vatLabel="GST (10%)"
          />
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-16">

        {/* How to Use */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">How to Use the Amazon Australia Profit Calculator</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Follow these steps to get an accurate profit estimate for your product on amazon.com.au. The calculator handles all fee calculations automatically once you enter your inputs.
          </p>
          <div className="space-y-3">
            {[
              { step: '1', title: 'Enter your selling price in AUD', desc: 'Enter the price you plan to list on Amazon Australia. This should be the GST-inclusive price customers will see. The calculator automatically removes the 10% GST component from your revenue.' },
              { step: '2', title: 'Enter your product cost', desc: 'Include all costs to source or manufacture the product. If sourcing from China, include the China factory price, export packaging, and any customs duty paid before the goods enter Australia.' },
              { step: '3', title: 'Enter inbound shipping cost', desc: 'The cost to ship your goods to an Amazon Australia FBA center (Sydney or Melbourne). International shipping to Australia costs more per unit than to US or UK due to the longer distance and smaller market volumes.' },
              { step: '4', title: 'Select category and confirm referral fee', desc: 'Choose the product category. The referral fee auto-fills based on the Australian rate for that category. Fashion is 17%, most categories are 15%, and electronics/beauty/health are 8%.' },
              { step: '5', title: 'Enter FBA fulfillment fee', desc: 'Enter the FBA fee per unit in AUD. Small items cost approximately AUD 5.50 to AUD 7.00. Medium items AUD 7.00 to AUD 10.00. Check the Amazon Australia FBA fee schedule for your exact product dimensions.' },
              { step: '6', title: 'Enter advertising and storage costs', desc: 'Add your estimated monthly ad spend per unit and your monthly storage fee allocation. Even at amazon.com.au\'s lower CPCs, advertising is a significant margin driver that must be included.' },
              { step: '7', title: 'Read your net profit and margin', desc: 'The calculator shows your AUD net profit, profit margin percentage, and a full fee breakdown. If your margin is below 15%, revisit your pricing or cost structure before launching.' },
            ].map((item) => (
              <div key={item.step} className="flex items-start gap-4 bg-white border border-[#E6ECF2] rounded-xl p-4">
                <div className="w-7 h-7 bg-[#0B1F33] text-white rounded-full flex items-center justify-center text-xs font-700 shrink-0">{item.step}</div>
                <div>
                  <div className="font-600 text-[#0B1F33] text-sm mb-1">{item.title}</div>
                  <p className="text-sm text-[#5E7F99] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Example Calculation */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Example Calculation for Amazon Australia Seller</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Here is a worked example based on a typical Home and Kitchen product listed on amazon.com.au at AUD 40. This shows exactly how margin is calculated after all costs.
          </p>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl overflow-hidden mb-5">
            <div className="bg-[#0B1F33] px-5 py-3">
              <p className="text-white font-600 text-sm">Example: Home & Kitchen product at AUD 40.00</p>
            </div>
            <div className="divide-y divide-[#F2F4F8]">
              {[
                { label: 'Listed selling price', value: 'AUD 40.00', type: 'neutral' },
                { label: 'GST component (10% included in price)', value: '− AUD 3.64', type: 'deduct', note: 'GST is remitted to the ATO, not kept by seller' },
                { label: 'GST-exclusive revenue', value: 'AUD 36.36', type: 'neutral' },
                { label: 'Amazon referral fee (15% of listed price)', value: '− AUD 6.00', type: 'deduct' },
                { label: 'FBA fulfillment fee', value: '− AUD 7.00', type: 'deduct' },
                { label: 'Product cost (sourced and shipped to AU)', value: '− AUD 12.00', type: 'deduct' },
                { label: 'Advertising cost', value: '− AUD 5.00', type: 'deduct' },
                { label: 'Storage fee (monthly allocation)', value: '− AUD 0.80', type: 'deduct' },
                { label: 'Net profit', value: 'AUD 5.56', type: 'profit' },
              ].map((row, i) => (
                <div key={i} className={`flex items-center justify-between px-5 py-3 ${row.type === 'profit' ? 'bg-[#ECFDF5]' : ''}`}>
                  <div>
                    <span className="text-sm text-[#334E68] font-500">{row.label}</span>
                    {row.note && <p className="text-xs text-[#8CA9C0] mt-0.5">{row.note}</p>}
                  </div>
                  <span className={`text-sm font-700 ${row.type === 'deduct' ? 'text-[#DC2626]' : row.type === 'profit' ? 'text-[#059669]' : 'text-[#0B1F33]'}`}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: 'Net Profit', value: 'AUD 5.56', icon: <DollarSign size={16} className="text-[#059669]" />, bg: 'bg-[#ECFDF5] border-[#A7F3D0]' },
              { label: 'Profit Margin', value: '13.9%', icon: <TrendingUp size={16} className="text-[#0284C7]" />, bg: 'bg-[#EFF6FF] border-[#BFDBFE]' },
              { label: 'Total Fees Paid', value: 'AUD 13.00', icon: <BarChart2 size={16} className="text-[#D97706]" />, bg: 'bg-[#FFFBEB] border-[#FDE68A]' },
            ].map((card, i) => (
              <div key={i} className={`border rounded-xl p-4 ${card.bg}`}>
                <div className="flex items-center gap-2 mb-1">{card.icon}<span className="text-xs font-600 text-[#5E7F99] uppercase tracking-wide">{card.label}</span></div>
                <div className="text-xl font-700 text-[#0B1F33]">{card.value}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 bg-[#FFFBEB] border border-[#FDE68A] rounded-xl px-4 py-3.5 flex items-start gap-3">
            <Info size={14} className="text-[#D97706] shrink-0 mt-0.5" />
            <p className="text-sm text-[#78350F]">
              In this example the margin is 13.9% — below the 15% target. To improve: either increase the selling price to AUD 45 or reduce product cost. Use the calculator above to test different scenarios.
            </p>
          </div>
        </section>

        {/* GST Section */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Amazon Australia GST and Pricing Impact</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            GST is one of the most misunderstood aspects of Amazon Australia pricing. Getting it wrong leads to consistent margin underperformance. Here is everything you need to know.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 bg-[#ECFDF5] rounded-lg flex items-center justify-center">
                  <CheckCircle size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-700 text-[#0B1F33] text-sm">Key GST Facts for Sellers</h3>
              </div>
              <ul className="space-y-2">
                {[
                  'GST rate is 10% — the lowest among all Amazon marketplace tax rates',
                  'GST is always included in the listed price on Amazon Australia',
                  'The GST-exclusive price is your actual gross revenue as a seller',
                  'AUD 75,000 threshold for mandatory GST registration for Australian residents',
                  'Non-resident sellers: Amazon collects and remits GST on your behalf',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#334E68]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#059669] shrink-0 mt-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 bg-[#FFFBEB] rounded-lg flex items-center justify-center">
                  <AlertTriangle size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-700 text-[#0B1F33] text-sm">GST Registered vs Not Registered</h3>
              </div>
              <div className="space-y-3">
                <div className="bg-[#ECFDF5] rounded-lg p-3">
                  <p className="text-xs font-700 text-[#059669] uppercase tracking-wide mb-1">GST Registered (AUD 75K+ turnover)</p>
                  <p className="text-xs text-[#334E68] leading-relaxed">You charge and collect GST, then remit it to the ATO quarterly. You can also claim GST credits on your business expenses, reducing your effective input costs.</p>
                </div>
                <div className="bg-[#FFFBEB] rounded-lg p-3">
                  <p className="text-xs font-700 text-[#D97706] uppercase tracking-wide mb-1">Not GST Registered (Below threshold)</p>
                  <p className="text-xs text-[#334E68] leading-relaxed">You cannot charge GST or claim GST credits. Amazon handles GST remittance for overseas sellers automatically. Your revenue is already the GST-exclusive amount.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#EAF4FD] border border-[#B3D6EF] rounded-xl p-5">
            <h3 className="font-600 text-[#0B1F33] text-sm mb-2">Why GST Directly Reduces Your Margin</h3>
            <p className="text-sm text-[#334E68] leading-relaxed">
              If you list a product at AUD 55.00 and think your full revenue is AUD 55.00, you are overestimating by AUD 5.00. The actual GST-exclusive revenue is AUD 50.00 (AUD 55 divided by 1.10). Amazon's referral fee is also calculated on the GST-inclusive price (AUD 55), making the effective referral fee slightly higher as a percentage of your real revenue. Always calculate profit on AUD 50 in this example, not AUD 55.
            </p>
          </div>
        </section>

        {/* Market Overview */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Amazon Australia Market Overview</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Amazon Australia is not a smaller version of Amazon US or UK. It has its own unique dynamics that make it attractive for specific types of sellers — and challenging for others who do not understand the local market.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            {[
              {
                icon: <Globe size={16} className="text-[#0284C7]" />,
                bg: 'bg-[#EFF6FF] border-[#BFDBFE]',
                title: 'Smaller market, lower competition',
                desc: "Amazon Australia's total addressable market is significantly smaller than the US or UK. Population is 26 million versus 67 million in the UK. This means lower order volumes but far fewer competing sellers. Many profitable niches that are overcrowded on Amazon US are barely contested on amazon.com.au.",
              },
              {
                icon: <Package size={16} className="text-[#D97706]" />,
                bg: 'bg-[#FFFBEB] border-[#FDE68A]',
                title: 'Higher shipping costs to Australia',
                desc: "Shipping goods from China or the US to Australian FBA centers costs significantly more per unit than equivalent routes to US or UK warehouses. A product that costs USD 1.00 per unit to ship to a US FBA center may cost AUD 3.50 to AUD 5.00 to ship to Sydney or Melbourne. This higher logistics cost must be built into your landed cost before pricing.",
              },
              {
                icon: <TrendingUp size={16} className="text-[#059669]" />,
                bg: 'bg-[#ECFDF5] border-[#A7F3D0]',
                title: 'Premium pricing possible',
                desc: "Australian consumers are among the highest per-capita spenders online globally. Quality-conscious buyers in categories like health, outdoors, home, and premium kitchen are willing to pay more for products with strong review profiles. Products priced at a premium in Australia often match or exceed US margins despite higher costs, because Australian prices can be set 30 to 40% higher than US prices for equivalent items.",
              },
              {
                icon: <ShoppingBag size={16} className="text-[#7C3AED]" />,
                bg: 'bg-[#F5F3FF] border-[#DDD6FE]',
                title: 'Different seasonal calendar',
                desc: "Australia's seasons are reversed from the Northern Hemisphere. Summer runs December through February, winter runs June through August. Christmas demand peaks at the same time as summer. If you are planning inventory from the US or UK, your entire seasonal strategy must be rebuilt for the Australian calendar — peak Q4 is also peak summer outdoor season in Australia.",
              },
            ].map((card, i) => (
              <div key={i} className={`border rounded-xl p-5 ${card.bg}`}>
                <div className="flex items-center gap-2.5 mb-2.5">
                  <div className="w-7 h-7 bg-white rounded-lg flex items-center justify-center border border-white/80 shrink-0">{card.icon}</div>
                  <h3 className="font-600 text-[#0B1F33] text-sm">{card.title}</h3>
                </div>
                <p className="text-sm text-[#5E7F99] leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
            <p className="text-sm font-600 text-[#0B1F33] mb-2">Who should prioritize Amazon Australia?</p>
            <p className="text-sm text-[#5E7F99] leading-relaxed">
              Sellers in outdoor and lifestyle categories, health and wellness, premium home and kitchen, and sports and fitness are best positioned for Amazon Australia. If you sell low-margin commodity products, the higher logistics costs may make Australia unviable unless pricing can be set at a meaningful premium. The best time to enter Australia is before your category becomes as competitive as it is on Amazon US.
            </p>
          </div>
        </section>

        {/* Fee Structure */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Amazon Australia Fee Structure Explained</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Understanding each fee type helps you build an accurate cost model. Here is what every Amazon Australia seller needs to account for.
          </p>
          <div className="space-y-4 mb-6">
            {[
              {
                icon: <DollarSign size={15} className="text-[#0284C7]" />,
                title: 'Referral fee',
                desc: "Amazon charges a referral fee as a percentage of the total selling price including GST. Rates vary by category: 8% for electronics, beauty, health, and grocery; 17% for fashion and apparel; 15% for most other categories including home, garden, sports, and toys. The referral fee is your largest single Amazon cost in most categories.",
              },
              {
                icon: <Package size={15} className="text-[#059669]" />,
                title: 'FBA fulfillment fee',
                desc: "The per-unit fee Amazon charges to pick, pack, and ship your product from their Australian fulfillment centers. Fees are based on product weight and dimensions. Small standard items (under 400g, small footprint) start at approximately AUD 5.50. Medium items (400g to 1kg) range from AUD 7.00 to AUD 10.00. Oversized items start at AUD 14.00. These are higher in AUD per unit than equivalent US fees.",
              },
              {
                icon: <BarChart2 size={15} className="text-[#D97706]" />,
                title: 'Storage fees',
                desc: "Monthly inventory storage fees are charged per cubic foot of space used in Australian fulfillment centers. Standard rates are approximately AUD 0.50 to AUD 0.80 per cubic foot for most of the year. October through December peak storage rates may increase. Long-term storage fees apply to inventory stored beyond 365 days. Managing stock rotation is particularly important in Australia where inventory shipments take longer to replenish than US markets.",
              },
              {
                icon: <AlertTriangle size={15} className="text-[#DC2626]" />,
                title: 'Returns impact on profit',
                desc: "Amazon Australia return rates are generally lower than UK fashion (which can reach 30 to 40%), but returns still carry significant costs. Each return triggers a return processing fee, potential re-packing costs, and inventory condition downgrade. For a product with a 5% return rate, you need to account for approximately 5% of revenue being recycled with net cost impact. High return rates in fashion and electronics can materially alter your margin model.",
              },
            ].map((item, i) => (
              <div key={i} className="bg-white border border-[#E6ECF2] rounded-xl p-5">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-7 h-7 bg-[#F2F4F8] rounded-lg flex items-center justify-center shrink-0">{item.icon}</div>
                  <h3 className="font-600 text-[#0B1F33] text-sm">{item.title}</h3>
                </div>
                <p className="text-sm text-[#5E7F99] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl overflow-hidden">
            <div className="px-5 py-3 bg-[#F2F4F8] border-b border-[#E6ECF2]">
              <p className="text-xs font-700 text-[#0B1F33] uppercase tracking-wide">Amazon Australia Referral Fee by Category</p>
            </div>
            <div className="divide-y divide-[#F2F4F8]">
              {REFERRAL_FEE_TABLE.map((row, i) => (
                <div key={i} className="flex items-center justify-between px-5 py-3">
                  <div>
                    <span className="text-sm font-500 text-[#334E68]">{row.category}</span>
                    <span className="ml-2 text-xs text-[#8CA9C0]">{row.note}</span>
                  </div>
                  <span className="text-sm font-700 text-[#0B1F33]">{row.rate}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Common Mistakes */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Common Mistakes Amazon Australia Sellers Make</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            These are the most frequent margin mistakes made by sellers entering Amazon Australia for the first time, including experienced sellers from other marketplaces.
          </p>
          <div className="space-y-3">
            {[
              {
                title: 'Treating the full listed price as revenue',
                desc: "Many new sellers calculate profit on the GST-inclusive price (the price the customer pays) instead of the GST-exclusive amount. On a AUD 40 item, this means overestimating revenue by AUD 3.64 on every unit sold. Over hundreds of units this becomes a significant unplanned loss.",
                tag: 'GST error',
                tagColor: 'bg-[#FEF2F2] text-[#DC2626]',
              },
              {
                title: 'Ignoring advertising cost in profit models',
                desc: "Amazon Australia advertising is growing. While CPCs are still lower than the US, successful sellers on amazon.com.au increasingly need sponsored product ads to drive discovery. Building a profit model with zero advertising spend will lead to a margin shortfall when the first ad campaigns launch.",
                tag: 'Ad spend',
                tagColor: 'bg-[#FFFBEB] text-[#D97706]',
              },
              {
                title: 'Using US or UK fee assumptions',
                desc: "Sellers who copy their US or UK fee model directly to Australia frequently underestimate costs. FBA fees in Australia are 40 to 60% higher per unit in local currency than equivalent US fees. Inbound shipping to Australian FBA centers from Asia also costs significantly more per unit than equivalent US routes.",
                tag: 'Wrong fee data',
                tagColor: 'bg-[#EFF6FF] text-[#0284C7]',
              },
              {
                title: 'Not accounting for returns in the cost model',
                desc: "Returns carry real costs: return processing fees, re-packing where possible, and inventory condition downgrades. A 5% return rate that is not built into the margin model creates a consistent gap between projected and actual profit every month.",
                tag: 'Returns',
                tagColor: 'bg-[#F5F3FF] text-[#7C3AED]',
              },
              {
                title: 'Pricing without a margin check at target price',
                desc: "Launching at a price that feels competitive without first running it through a profit calculator is the most avoidable mistake. Before listing any product on amazon.com.au, validate the margin at your intended selling price. If the margin is below 15% net after ads, the launch economics do not support a sustainable business.",
                tag: 'Pricing error',
                tagColor: 'bg-[#ECFDF5] text-[#059669]',
              },
            ].map((item, i) => (
              <div key={i} className="bg-white border border-[#E6ECF2] rounded-xl p-5">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-600 text-[#0B1F33] text-sm">{item.title}</h3>
                  <span className={`text-[10px] font-700 px-2 py-0.5 rounded-full shrink-0 ${item.tagColor}`}>{item.tag}</span>
                </div>
                <p className="text-sm text-[#5E7F99] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Frequently Asked Questions</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            The most common questions from sellers researching Amazon Australia profitability and fees.
          </p>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item, i) => (
              <div key={i} className="bg-white border border-[#E6ECF2] rounded-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-[#F2F4F8]">
                  <h3 className="font-600 text-[#0B1F33] text-sm">{item.q}</h3>
                </div>
                <div className="px-5 py-4">
                  <p className="text-sm text-[#5E7F99] leading-relaxed">{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related Tools */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Related Tools</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Explore profit calculators for other Amazon marketplaces or compare fees across regions.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { label: 'Amazon UK Profit Calculator', href: '/amazon-profit-calculator/uk', desc: '20% VAT, GBP currency, post-Brexit fees' },
              { label: 'Amazon UAE Profit Calculator', href: '/amazon-profit-calculator/uae', desc: '5% VAT, AED pegged to USD' },
              { label: 'Amazon US Profit Calculator', href: '/amazon-profit-calculator/us', desc: 'No sales tax, largest marketplace' },
              { label: 'Amazon Japan Profit Calculator', href: '/amazon-profit-calculator/japan', desc: '10% consumption tax, JPY currency' },
              { label: 'Amazon India Profit Calculator', href: '/amazon-profit-calculator/india', desc: 'GST 18–28%, INR currency' },
              { label: 'Amazon Global Calculator Hub', href: '/amazon-profit-calculator', desc: 'All 16 Amazon marketplaces' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-center justify-between gap-3 bg-white border border-[#E6ECF2] rounded-xl px-4 py-4 hover:border-[#0B1F33] hover:shadow-sm transition-all"
              >
                <div>
                  <div className="text-sm font-600 text-[#0B1F33] group-hover:underline mb-0.5">{link.label}</div>
                  <div className="text-xs text-[#8CA9C0]">{link.desc}</div>
                </div>
                <ArrowRight size={14} className="text-[#C4D4E2] group-hover:text-[#0B1F33] shrink-0 transition-colors" />
              </Link>
            ))}
          </div>
        </section>

      </div>

      {/* Audit CTA */}
      <section id="audit-form" className="py-16 bg-[#F2F4F8] border-t border-[#E6ECF2]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-2">Need Help Improving Your Amazon Australia Profit?</h2>
            <p className="text-sm text-[#5E7F99] leading-relaxed max-w-xl mx-auto">
              EcomGrow helps Amazon sellers with marketplace fee analysis, profit optimization, listing quality, and Australia-specific growth strategy. Request a detailed profit audit for your products.
            </p>
          </div>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl p-8 shadow-sm">
            <ProfitAuditForm />
          </div>
        </div>
      </section>
    </>
  );
}
