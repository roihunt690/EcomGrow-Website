import {
  ArrowRight, CheckCircle, AlertTriangle, Info,
  XCircle, TrendingUp, Package, DollarSign
} from 'lucide-react';
import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { Link } from '../../router';
import { AmazonCountryCalculator } from '../../components/AmazonCountryCalculator';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';

const CATEGORIES = [
  { label: 'Electronics', referralFee: 8 },
  { label: 'Fashion & Apparel', referralFee: 15 },
  { label: 'Home & Kitchen', referralFee: 15 },
  { label: 'Beauty & Skincare', referralFee: 8 },
  { label: 'Books & Media', referralFee: 15 },
  { label: 'Toys & Games', referralFee: 15 },
  { label: 'Sports & Outdoors', referralFee: 15 },
  { label: 'Grocery & Food', referralFee: 8 },
  { label: 'Health & Wellness', referralFee: 8 },
  { label: 'Stationery & Office', referralFee: 15 },
];

const FAQ_ITEMS = [
  {
    q: 'What is Consumption Tax in Japan?',
    a: "Consumption Tax (消費税) is Japan's equivalent of VAT, set at 10% for most goods. It is included in the product price shown to customers. Sellers must calculate margins after removing this tax to understand actual net revenue. A reduced rate of 8% applies to food and non-alcoholic beverages. Sellers exceeding ¥10 million in annual Japanese sales must register and file Consumption Tax returns.",
  },
  {
    q: 'What are Amazon Japan FBA fees in 2026?',
    a: "Amazon Japan FBA fees are denominated in JPY. Small standard items cost approximately ¥400 to ¥600, medium items ¥600 to ¥900, and large standard items ¥1,000 to ¥2,500 depending on weight and dimensions. Monthly storage fees run approximately ¥3.4 to ¥7.1 per cubic foot. Japan's FBA network covers the entire country with next-day delivery in Tokyo, Osaka, and major metro areas — higher fees than US FBA but conversion rates are also significantly higher for Prime-eligible listings.",
  },
  {
    q: 'Do I need Japanese language listings to sell on Amazon Japan?',
    a: "Yes. Japanese-language listings are essential for meaningful sales on amazon.co.jp. Japanese consumers have very low conversion on English-only listings. Titles, bullet points, and descriptions must be professionally translated with Japanese keyword optimization. Japanese shoppers expect comprehensive product specifications and detailed Q&A sections. Regulated categories such as health products, cosmetics, and imported food also require category-specific documentation before listings are approved.",
  },
  {
    q: 'What categories perform best on Amazon Japan?',
    a: "Top-performing categories include Consumer Electronics, Beauty and Skincare (premium skincare commands strong margins), Books, Kitchen and Household goods, and Health Supplements. Japanese consumers are highly brand loyal once trust is established. Western and Korean brands often command premium pricing if quality perception is maintained through accurate listings and fast, professional customer service in Japanese.",
  },
  {
    q: 'How does currency risk affect Amazon Japan profitability?',
    a: "JPY volatility is a major risk for non-Japanese sellers. The yen has experienced 20 to 30% swings against USD and EUR in recent years. All Amazon Japan settlements are in JPY, so overseas sellers face exchange rate exposure when converting earnings home. A sharp JPY depreciation can significantly reduce USD or EUR-equivalent profits. Always model Japan profitability across a range of exchange rates before committing to large inventory positions.",
  },
  {
    q: 'What are the import requirements for selling on Amazon Japan?',
    a: "Import duties into Japan vary by product type. Electronics typically face 0% duty under WTO commitments. Textiles can attract 7 to 13% duty. Food products must comply with Japan's Food Sanitation Act. Cosmetics and health items must meet the Pharmaceutical and Medical Device Act (PMDA) requirements. Certain products also require Japanese-language labeling before customs clearance. Working with a Japan-based customs broker for your first shipment is strongly recommended.",
  },
  {
    q: 'How competitive is Amazon Japan?',
    a: "Amazon Japan holds approximately 20 to 25% of Japanese e-commerce and competes with Rakuten (market leader), Yahoo Shopping, and Mercari. Amazon's Japanese marketplace is less saturated in many categories than US Amazon, particularly for foreign brands in beauty, supplements, and specialty home goods. Japanese consumers highly value packaging quality, detailed specifications, and fast delivery — invest in all three to build competitive advantage.",
  },
  {
    q: 'What is a realistic profit margin target for Amazon Japan?',
    a: "Target 25 to 35% net margin before advertising to account for currency risk and the cost of Japanese-language compliance. Advertising on Amazon Japan (Sponsored Products) typically costs 10 to 12% of revenue for new listings. A 25% pre-advertising margin allows 10 to 12% ad spend while maintaining 13 to 15% final net margin — the minimum considered sustainable for scaling in Japan. Below 15% pre-advertising margin, the currency and compliance risks make Japan launch high-risk.",
  },
];

const SCHEMA_DATA = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ecomgrow.in/' },
      { '@type': 'ListItem', position: 2, name: 'Amazon Profit Calculator', item: 'https://ecomgrow.in/amazon-profit-calculator' },
      { '@type': 'ListItem', position: 3, name: 'Japan', item: 'https://ecomgrow.in/amazon-profit-calculator/japan' },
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

export function JapanCalculator() {
  return (
    <>
      <SEOHead
        title="Amazon Japan Profit Calculator | FBA Fees, Consumption Tax & Seller Margin 2026"
        description="Use this Amazon Japan Profit Calculator to calculate real profit after Amazon fees, Consumption Tax (10%), FBA fees, shipping, and advertising. Built for amazon.co.jp sellers."
        canonical="https://ecomgrow.in/amazon-profit-calculator/japan"
        keywords="amazon japan profit calculator, amazon.co.jp fba calculator, amazon japan consumption tax, amazon japan seller profit, amazon japan fees 2026, amazon japan margin calculator"
        schema={SCHEMA_DATA}
      />

      {/* Hero */}
      <section className="bg-[#F2F4F8] py-10 border-b border-[#E6ECF2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Breadcrumb items={[
            { label: 'Amazon Profit Calculator', href: '/amazon-profit-calculator' },
            { label: 'Japan', href: '/amazon-profit-calculator/japan' },
          ]} />
          <div className="mt-4 max-w-3xl">
            <div className="flex flex-wrap gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 bg-[#DC2626] text-white text-xs font-600 px-3 py-1.5 rounded-full">
                amazon.co.jp &middot; JPY
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA] text-xs font-600 px-3 py-1.5 rounded-full">
                Consumption Tax 10%
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#FFFBEB] text-[#D97706] border border-[#FDE68A] text-xs font-600 px-3 py-1.5 rounded-full">
                JPY currency risk
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-800 text-[#0B1F33] mb-4 leading-tight">
              Amazon Japan Profit Calculator
            </h1>
            <p className="text-base sm:text-lg text-[#334E68] leading-relaxed mb-4">
              Use this Amazon Japan Profit Calculator to calculate your real profit after Amazon fees, Consumption Tax (10%), shipping, and advertising costs. This tool helps you understand if your product is profitable before selling on Amazon Japan.
            </p>
            <p className="text-sm text-[#5E7F99] leading-relaxed mb-6 max-w-2xl">
              Japan is one of the world's most sophisticated e-commerce markets. But 10% Consumption Tax embedded in prices, JPY currency exposure, and Japanese-language listing requirements create hidden costs that reduce margins for sellers who do not plan carefully.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#audit-form"
                className="inline-flex items-center gap-2 bg-[#0B1F33] text-white font-600 text-sm px-5 py-3 rounded-xl hover:bg-[#152B42] transition-colors"
              >
                Request Profit Audit
                <ArrowRight size={15} />
              </a>
              <span className="inline-flex items-center text-xs text-[#8CA9C0] font-500 py-3">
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
            countryKey="japan"
            currencySymbol="¥"
            currencyCode="JPY"
            defaultInputs={{
              sellingPrice: 3980,
              productCost: 900,
              shippingCost: 300,
              referralFeePercent: 15,
              fbaFulfillmentFee: 520,
              storageFee: 50,
              vatGstPercent: 10,
              advertisingCost: 400,
              returnRatePercent: 4,
            }}
            categories={CATEGORIES}
            vatLabel="Consumption Tax (10%)"
          />
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-16">

        {/* Example Explanation */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Understanding the Default Example</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            The default inputs show a Home and Kitchen product at ¥3,980 — a common Japanese pricing sweet spot. Here is where that revenue goes before profit.
          </p>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl overflow-hidden mb-5">
            <div className="bg-[#0B1F33] px-5 py-3">
              <p className="text-white font-600 text-sm">Default example: Home & Kitchen product at ¥3,980</p>
            </div>
            <div className="divide-y divide-[#F2F4F8]">
              {[
                { label: 'Selling price (tax-inclusive)', value: '¥3,980', type: 'neutral' },
                { label: 'Consumption Tax (10% embedded)', value: '− ¥362', type: 'deduct', note: 'Remitted to Japanese tax authority — not your revenue' },
                { label: 'Amazon referral fee (15%)', value: '− ¥597', type: 'deduct' },
                { label: 'FBA fulfillment fee', value: '− ¥520', type: 'deduct' },
                { label: 'Product cost', value: '− ¥900', type: 'deduct' },
                { label: 'Inbound shipping', value: '− ¥300', type: 'deduct' },
                { label: 'Advertising cost', value: '− ¥400', type: 'deduct' },
                { label: 'Storage fee', value: '− ¥50', type: 'deduct' },
                { label: 'Estimated net profit', value: '~ ¥851', type: 'profit' },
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
          <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl px-4 py-3.5 flex items-start gap-3 mb-5">
            <AlertTriangle size={14} className="text-[#D97706] shrink-0 mt-0.5" />
            <p className="text-sm text-[#78350F]">
              This example shows approximately 21% profit margin before currency conversion losses. After converting JPY earnings to USD or EUR at unfavorable exchange rates, effective margin can drop to 12 to 15%. Always model Japan profitability at multiple JPY exchange rate scenarios before committing to inventory.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: 'Net Profit', value: '~¥851', sub: '~21% margin before FX', color: 'bg-[#ECFDF5] border-[#A7F3D0]', textColor: 'text-[#059669]' },
              { label: 'Target Margin', value: '25–35%', sub: 'Viable with currency buffer', color: 'bg-[#EFF6FF] border-[#BFDBFE]', textColor: 'text-[#1D4ED8]' },
              { label: 'Tax Taken Out', value: '¥362', sub: 'Out of ¥3,980 selling price', color: 'bg-[#FEF2F2] border-[#FECACA]', textColor: 'text-[#DC2626]' },
            ].map((card, i) => (
              <div key={i} className={`border rounded-xl p-4 ${card.color}`}>
                <div className="text-xs font-600 text-[#5E7F99] uppercase tracking-wide mb-1">{card.label}</div>
                <div className={`text-xl font-700 ${card.textColor} mb-0.5`}>{card.value}</div>
                <div className="text-xs text-[#8CA9C0]">{card.sub}</div>
              </div>
            ))}
          </div>
        </section>

        {/* How to Use */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">How to Use the Amazon Japan Profit Calculator</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Follow these steps to get an accurate net profit estimate for your amazon.co.jp product.
          </p>
          <div className="space-y-3">
            {[
              {
                step: '1',
                title: 'Enter your selling price in JPY',
                desc: 'Use the tax-inclusive price you plan to charge on amazon.co.jp. Japanese law requires all advertised prices to include Consumption Tax. Pricing psychology is important in Japan — prices ending in ¥980, ¥1,980, ¥3,980, and ¥9,800 consistently outperform round numbers. Do not copy your USD or EUR price directly; convert and adjust for Japanese pricing conventions.',
              },
              {
                step: '2',
                title: 'Enter your product cost',
                desc: 'Include the full landed cost to Japan — manufacturing cost, international freight, and any Japanese import duty. Electronics typically face 0% duty. Textiles face 7 to 13%. Food, cosmetics, and health products may require compliance testing or registration before customs clearance, adding to effective landed cost. Include these costs in your product cost input.',
              },
              {
                step: '3',
                title: 'Enter shipping to FBA',
                desc: 'The cost to ship inventory to Amazon Japan FBA centers (primarily in Chiba and Osaka). If shipping from China or Southeast Asia, inbound freight to Japan typically costs USD 0.50 to 1.50 per unit for sea freight at scale. If using Amazon Global Logistics, add that cost here. Factor in any customs brokerage fees.',
              },
              {
                step: '4',
                title: 'Set Consumption Tax to 10%',
                desc: 'The default 10% applies to most consumer goods. If you sell food, non-alcoholic beverages, or newspapers, the reduced 8% rate applies — change this input accordingly. Note that even at 8%, the tax is still embedded in the consumer-facing price and must be remitted to the Japanese tax authority.',
              },
              {
                step: '5',
                title: 'Select your category and referral fee',
                desc: 'Electronics, Beauty, Grocery, and Health categories carry 8% referral fees. Most other categories are 15%. Choose your category and the fee auto-fills. Fashion at 15% is particularly challenging in Japan given higher return expectations from quality-conscious Japanese shoppers.',
              },
              {
                step: '6',
                title: 'Add advertising cost',
                desc: 'Amazon Japan Sponsored Products CPC rates are lower than US in JPY terms but increasing rapidly as more sellers invest in advertising. Budget 10 to 12% of selling price for new listings in competitive categories. Organic ranking in Japan requires a strong review base, which usually requires advertising investment during the launch phase.',
              },
              {
                step: '7',
                title: 'Review result and apply currency buffer',
                desc: 'Check the net profit in JPY. Then mentally apply a 10 to 15% currency buffer if you are converting JPY back to USD or EUR — this accounts for exchange rate risk. If your JPY margin is below 20% before that buffer, Japan launch is high-risk. Target 25%+ before advertising to have sustainable economics.',
              },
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

        {/* Decision Layer */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">What This Calculation Means for Sellers</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Use your net profit result to decide whether your product is ready for Japan. Here is how to interpret each outcome.
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FEF2F2] rounded-lg flex items-center justify-center shrink-0">
                  <XCircle size={15} className="text-[#DC2626]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Negative or below 10% — do not launch</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                A negative margin or anything below 10% is not viable for Japan. Currency conversion losses (10 to 20% in bad years), Japanese return rates in fashion and electronics, and compliance costs will eliminate any thin margin quickly. Increase your selling price, reduce product cost, or identify a lower-cost supplier before investing in Japanese FBA inventory and compliance setup.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <AlertTriangle size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">10–15% margin — low risk zone, improve before scaling</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                This range is marginal for Japan given currency risk. You have little room to invest in advertising, which makes it very difficult to rank new listings. Focus on organic ranking tactics, reduce advertising spend to organic-boosting activities only, and avoid large initial inventory orders until the product proves itself. Raise price if the category allows it — Japanese consumers often accept higher prices for quality signals.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <AlertTriangle size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">15–25% margin — viable with controlled advertising</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                This is a workable margin for Japan launch with disciplined advertising. Keep Sponsored Products spend below 10% during launch. Build reviews through the Vine program and early reviewer programs before scaling ad budget. Monitor your actual USD or EUR yield from JPY settlements monthly. If JPY weakens, this margin range becomes borderline — have a plan to raise price or reduce costs to protect the buffer.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                  <CheckCircle size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">25% and above — strong position for Japan</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Above 25% gives you room to invest in advertising, absorb currency fluctuations, and build a review base through promotional pricing. This is the target zone for a sustainable Japan launch. Above 30%, you can invest in Japanese-language A+ Content, Premium A+ Content, and Brand Store build-out — all of which drive long-term organic performance on amazon.co.jp.
              </p>
            </div>
          </div>
        </section>

        {/* Consumption Tax */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Understanding Consumption Tax Impact on Profit</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Japan's Consumption Tax works similarly to European VAT — it is embedded in the price the customer pays, not added on top. Here is what that means for your margin.
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FEF2F2] rounded-lg flex items-center justify-center shrink-0">
                  <DollarSign size={15} className="text-[#DC2626]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Tax is inside the price — not on top</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Japanese law requires advertised prices to include Consumption Tax. A ¥3,980 product listing contains ¥362 in tax (10 / 110 = 9.09% of gross price). That ¥362 must be remitted to Japan's National Tax Agency — it is not your revenue. Sellers who calculate margin on the full ¥3,980 overestimate profit by roughly 9%.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#EFF6FF] rounded-lg flex items-center justify-center shrink-0">
                  <Info size={15} className="text-[#1D4ED8]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Fees are charged on gross price — double compression</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Amazon's referral fee and FBA fees are calculated on the gross ¥3,980 — including the tax portion you will never keep. This means you are effectively paying fees on money that belongs to the tax authority. Every ¥100 gross is only ¥90.91 after removing 10% Consumption Tax, but your 15% referral fee is still charged on the full ¥100. This is why Japan requires a higher gross price than non-taxed markets to achieve the same net margin.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                  <TrendingUp size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Reduced rate categories: food and beverages at 8%</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Food products, non-alcoholic beverages, and newspapers attract only 8% Consumption Tax. This 2% difference meaningfully improves margin in these categories. If you sell in Grocery and Food, update the tax input to 8% in this calculator to see your accurate margin. Combination products (food plus non-food items) may face the standard 10% if the primary purpose is non-food.
              </p>
            </div>
          </div>
        </section>

        {/* Fee and Market Info */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Amazon Japan Fee Structure and Market Context</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Japan's fee structure is broadly similar to the US but all amounts are in JPY. Here is a complete reference for planning your economics.
          </p>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl overflow-hidden mb-6">
            <div className="px-5 py-3 bg-[#F2F4F8] border-b border-[#E6ECF2]">
              <p className="text-xs font-700 text-[#0B1F33] uppercase tracking-wide">Amazon Japan Referral Fees by Category</p>
            </div>
            <div className="divide-y divide-[#F2F4F8]">
              {[
                { cat: 'Electronics', fee: '8%', note: 'Competitive category — high volume but tight margins' },
                { cat: 'Beauty & Skincare', fee: '8%', note: 'Premium pricing opportunity — strong in Japan' },
                { cat: 'Grocery & Food', fee: '8%', note: 'Reduced Consumption Tax (8%) also applies' },
                { cat: 'Health & Wellness', fee: '8%', note: 'Strong Japanese consumer demand for quality supplements' },
                { cat: 'Fashion & Apparel', fee: '15%', note: 'Quality-focused market — high bar for returns' },
                { cat: 'Home, Kitchen, Books, Toys, Sports, Stationery', fee: '15%', note: 'Standard rate for most categories' },
              ].map((row, i) => (
                <div key={i} className="flex items-center justify-between px-5 py-3.5">
                  <div>
                    <span className="text-sm font-600 text-[#0B1F33]">{row.cat}</span>
                    <p className="text-xs text-[#8CA9C0] mt-0.5">{row.note}</p>
                  </div>
                  <span className="text-sm font-700 text-[#0B1F33] ml-4 shrink-0">{row.fee}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <h3 className="font-600 text-[#0B1F33] text-sm mb-3">Japan Consumption Tax Rates</h3>
              <div className="space-y-2">
                {[
                  { type: 'Standard goods', rate: '10%' },
                  { type: 'Food & non-alcoholic drinks', rate: '8%' },
                  { type: 'Newspapers (subscription)', rate: '8%' },
                  { type: 'Alcohol', rate: '10%' },
                  { type: 'Restaurant / dine-in food', rate: '10%' },
                ].map((t, i) => (
                  <div key={i} className="flex items-center justify-between py-1.5 border-b border-[#F2F4F8] last:border-0">
                    <span className="text-sm text-[#334E68] font-500">{t.type}</span>
                    <span className="text-sm font-700 text-[#0B1F33]">{t.rate}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <h3 className="font-600 text-[#0B1F33] text-sm mb-3">FBA Fee Ranges (2026)</h3>
              <div className="space-y-2">
                {[
                  { size: 'Small standard', fee: '¥400–600' },
                  { size: 'Medium standard', fee: '¥600–900' },
                  { size: 'Large standard', fee: '¥1,000–2,500' },
                  { size: 'Storage (per cubic foot/month)', fee: '¥3.4–7.1' },
                ].map((t, i) => (
                  <div key={i} className="flex items-center justify-between py-1.5 border-b border-[#F2F4F8] last:border-0">
                    <span className="text-sm text-[#334E68] font-500">{t.size}</span>
                    <span className="text-sm font-700 text-[#D97706]">{t.fee}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#8CA9C0] mt-3">FBA fee includes last-mile delivery. Japan Prime delivery is same-day or next-day in major metro areas.</p>
            </div>
          </div>
        </section>

        {/* Japan Strategy */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Cross-Border Selling and Japan Market Strategy</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Japan is unique among global Amazon markets. These insights are specific to amazon.co.jp and reflect how Japanese consumers behave differently from Western shoppers.
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                  <TrendingUp size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Japanese pricing psychology: avoid round numbers</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Unlike Western markets where ¥4,000 and ¥3,980 feel similarly priced, Japanese consumers show strong preference for ¥980, ¥1,980, ¥3,980 price points. This is deeply embedded in Japanese retail psychology. Test your price at the nearest ¥x80 or ¥x98 level rather than a round number — conversion data from amazon.co.jp consistently shows 5 to 12% conversion lift at these psychological price points.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#EFF6FF] rounded-lg flex items-center justify-center shrink-0">
                  <Package size={15} className="text-[#1D4ED8]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">FBA is non-negotiable for Japan market success</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Japanese consumers strongly prefer Prime-eligible products. Non-FBA listings rarely win the Buy Box in competitive categories. Japan's Global Selling program allows overseas sellers to list without local FBA inventory, but conversion rates are significantly lower. For meaningful Japan market share, local FBA inventory with proper Japanese listings is the required approach — not optional.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <Info size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Currency risk management for JPY earnings</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                JPY has seen 20 to 30% swings versus USD in recent years. If you are converting JPY earnings to USD or EUR, your effective USD margin will fluctuate significantly. Consider using forward contracts or regular conversion schedules rather than converting all earnings at once. Model your minimum acceptable JPY margin — the threshold below which Japan becomes unprofitable after conversion — and monitor it monthly.
              </p>
            </div>
            <div className="bg-[#EAF4FD] border border-[#B3D6EF] rounded-xl p-4 flex items-start gap-3">
              <Info size={14} className="text-[#0284C7] shrink-0 mt-0.5" />
              <p className="text-sm text-[#0C4A6E] leading-relaxed">
                Japanese consumers spend significantly more time researching before purchase than US or EU shoppers. Comprehensive product pages with detailed Japanese-language specifications, multi-angle images, and an active Q&A section directly increase conversion rate — often more than advertising spend alone. Invest in content quality before increasing ad budget.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Frequently Asked Questions</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Common questions from sellers evaluating Amazon Japan profitability, Consumption Tax, and market entry.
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
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Related Amazon Profit Calculators</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Compare fees and margins across other global Amazon marketplaces.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { label: 'Amazon UK Profit Calculator', href: '/amazon-profit-calculator/uk', desc: '20% VAT, GBP, post-Brexit fee structure' },
              { label: 'Amazon UAE Profit Calculator', href: '/amazon-profit-calculator/uae', desc: '5% VAT, AED, growing Gulf market' },
              { label: 'Amazon Canada Profit Calculator', href: '/amazon-profit-calculator/canada', desc: 'GST/HST, CAD, established North American market' },
              { label: 'Amazon France Profit Calculator', href: '/amazon-profit-calculator/france', desc: '20% TVA, EUR, second-largest EU marketplace' },
              { label: 'Amazon Australia Profit Calculator', href: '/amazon-profit-calculator/australia', desc: '10% GST, AUD, Asia-Pacific market' },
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
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-2">Need Help Improving Your Amazon Japan Profit?</h2>
            <p className="text-sm text-[#5E7F99] leading-relaxed max-w-xl mx-auto">
              EcomGrow helps Amazon sellers plan Japan market entry — from Consumption Tax compliance and FBA setup to Japanese-language listing optimization. Request a profit audit for your Japan expansion.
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
