import {
  ArrowRight, CheckCircle, AlertTriangle, Info,
  XCircle, TrendingUp, ShieldAlert, DollarSign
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
  { label: 'Health & Wellness', referralFee: 8 },
  { label: 'Automotive', referralFee: 12 },
];

const FAQ_ITEMS = [
  {
    q: 'What is IVA in Mexico?',
    a: "IVA (Impuesto al Valor Agregado) is Mexico's value-added tax, set at 16% on most goods and services. Unlike European VAT, Mexican prices are typically displayed excluding IVA — the tax is added at checkout. Sellers must account for this in their pricing strategy. Amazon Mexico collects and remits IVA on behalf of overseas marketplace sellers. A 0% IVA rate applies to essential food items, medicines, and books.",
  },
  {
    q: 'What is CUSMA and how does it reduce import costs for Mexico?',
    a: "CUSMA (formerly NAFTA) allows duty-free or reduced-duty access for qualifying goods from the US and Canada into Mexico. Products with sufficient North American content (50 to 75% depending on category) can enter duty-free, reducing landed costs for US and Canadian sellers expanding to Mexico. Non-North American goods from China or India face Mexico's MFN tariff rates of 5 to 20% depending on product type. All imports require a pedimento (customs entry document) through a licensed Mexican customs broker.",
  },
  {
    q: 'What are the strongest categories on Amazon Mexico?',
    a: "Top-performing categories include Electronics (smartphones and accessories), Fashion and Apparel, Home and Kitchen, Books, and Sports and Outdoors. Mexico's urban middle class in Mexico City, Guadalajara, and Monterrey drives most e-commerce demand. Price points in the MXN 200 to 800 range (roughly USD 10 to 40) achieve the highest unit velocity. Premium products above MXN 1,000 perform well in Mexico City's affluent consumer segments where brand quality signals justify higher prices.",
  },
  {
    q: 'Is MXN currency volatility a major risk?',
    a: "Yes. The Mexican Peso has historically shown 15 to 25% annual volatility against USD, making it one of the higher currency risk markets for international sellers. MXN can depreciate sharply during global risk events or political uncertainty. Amazon Mexico settles in MXN, so overseas sellers carry full FX exposure when converting earnings home. Always model Mexico profitability at current rates and at rates 20% worse to understand your downside.",
  },
  {
    q: 'What are Amazon Mexico FBA fees in 2026?',
    a: "Amazon Mexico FBA fees are in MXN. Small standard items cost approximately MXN 65 to 90, medium items MXN 90 to 130, and large items MXN 130 to 200 depending on weight. Mexico's FBA network covers major metro areas with reliable next-day delivery. Secondary cities take 2 to 5 days. Storage fees apply monthly. Prime eligibility is a significant competitive advantage in Mexico given the limited reliable courier alternatives for non-FBA listings.",
  },
  {
    q: 'What is NOM compliance and how much does it cost?',
    a: "NOM (Norma Oficial Mexicana) certification is mandatory for many product categories before they can be sold or imported into Mexico. Required categories include electronics, electrical appliances, medical devices, food and beverages, and textiles. NOM testing happens at COFEPRIS (health/food products) or PROFECO-accredited labs. NOM-compliant Spanish-language labels must be on products. Certification costs range from USD 800 to 3,000 per product. Non-compliant products can be seized by Mexican customs.",
  },
  {
    q: 'How does Amazon Mexico compare to MercadoLibre?',
    a: "MercadoLibre is Mexico's dominant e-commerce platform with higher market share than Amazon Mexico. However, Amazon Mexico offers FBA logistics, the Prime program, and stronger brand positioning for quality-focused sellers. Many successful Mexico strategies use both platforms — MercadoLibre for price-sensitive volume shoppers, Amazon Mexico for premium positioning and Prime subscribers. Amazon Mexico is growing faster than MercadoLibre in certain categories and represents a strong long-term position.",
  },
  {
    q: 'What is a healthy profit margin for Amazon Mexico sellers?',
    a: "Target 25 to 35% net margin before advertising to account for MXN currency risk and NOM compliance costs. After advertising (typically 8 to 12% of revenue), maintaining 15 to 22% final margin is the benchmark for sustainable Mexico operations. This higher target versus US or EU reflects the currency volatility and the developing marketplace nature of Amazon Mexico, where operational unpredictability requires an additional buffer.",
  },
];

const SCHEMA_DATA = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ecomgrow.in/' },
      { '@type': 'ListItem', position: 2, name: 'Amazon Profit Calculator', item: 'https://ecomgrow.in/amazon-profit-calculator' },
      { '@type': 'ListItem', position: 3, name: 'Mexico', item: 'https://ecomgrow.in/amazon-profit-calculator/mexico' },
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

export function MexicoCalculator() {
  return (
    <>
      <SEOHead
        title="Amazon Mexico Profit Calculator | IVA 16%, FBA Fees & Seller Margin 2026"
        description="Use this Amazon Mexico Profit Calculator to calculate real profit after Amazon fees, IVA (16%), shipping, and advertising. Built for amazon.com.mx sellers entering the Mexican market."
        canonical="https://ecomgrow.in/amazon-profit-calculator/mexico"
        keywords="amazon mexico profit calculator, amazon.com.mx fba calculator, amazon mexico IVA, amazon mexico seller fees 2026, amazon mexico profit margin, NOM compliance mexico"
        schema={SCHEMA_DATA}
      />

      {/* Hero */}
      <section className="bg-[#F2F4F8] py-10 border-b border-[#E6ECF2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Breadcrumb items={[
            { label: 'Amazon Profit Calculator', href: '/amazon-profit-calculator' },
            { label: 'Mexico', href: '/amazon-profit-calculator/mexico' },
          ]} />
          <div className="mt-4 max-w-3xl">
            <div className="flex flex-wrap gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 bg-[#059669] text-white text-xs font-600 px-3 py-1.5 rounded-full">
                amazon.com.mx &middot; MXN
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] text-xs font-600 px-3 py-1.5 rounded-full">
                IVA 16%
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#FFFBEB] text-[#D97706] border border-[#FDE68A] text-xs font-600 px-3 py-1.5 rounded-full">
                MXN currency risk
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-800 text-[#0B1F33] mb-4 leading-tight">
              Amazon Mexico Profit Calculator
            </h1>
            <p className="text-base sm:text-lg text-[#334E68] leading-relaxed mb-4">
              Use this Amazon Mexico Profit Calculator to calculate your real profit after Amazon fees, IVA (16%), shipping, and advertising costs. This tool helps you understand if your product is profitable before selling on Amazon Mexico.
            </p>
            <p className="text-sm text-[#5E7F99] leading-relaxed mb-6 max-w-2xl">
              Mexico is Latin America's second-largest economy with 130 million consumers and a fast-growing digital middle class. But 16% IVA, MXN peso volatility, NOM compliance requirements, and strong competition from MercadoLibre create hidden costs that erode margins for unprepared sellers.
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
            countryKey="mexico"
            currencySymbol="MX$"
            currencyCode="MXN"
            defaultInputs={{
              sellingPrice: 499,
              productCost: 120,
              shippingCost: 35,
              referralFeePercent: 15,
              fbaFulfillmentFee: 75,
              storageFee: 8,
              vatGstPercent: 16,
              advertisingCost: 40,
              returnRatePercent: 4,
            }}
            categories={CATEGORIES}
            vatLabel="IVA (16%)"
          />
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-16">

        {/* Example Explanation */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Understanding the Default Example</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            The default inputs show a Home and Kitchen product at MX$499 — a strong price point in Mexico's mid-market segment. Here is exactly where that revenue goes.
          </p>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl overflow-hidden mb-5">
            <div className="bg-[#0B1F33] px-5 py-3">
              <p className="text-white font-600 text-sm">Default example: Home & Kitchen product at MX$499</p>
            </div>
            <div className="divide-y divide-[#F2F4F8]">
              {[
                { label: 'Selling price (pre-IVA)', value: 'MX$499', type: 'neutral' },
                { label: 'IVA 16% collected at checkout', value: '+ MX$79.84', type: 'neutral', note: 'Amazon collects from buyer and remits to SAT — increases buyer price but is not your revenue' },
                { label: 'Amazon referral fee (15%)', value: '− MX$74.85', type: 'deduct' },
                { label: 'FBA fulfillment fee', value: '− MX$75', type: 'deduct' },
                { label: 'Product cost', value: '− MX$120', type: 'deduct' },
                { label: 'Inbound shipping', value: '− MX$35', type: 'deduct' },
                { label: 'Advertising cost', value: '− MX$40', type: 'deduct' },
                { label: 'Storage fee', value: '− MX$8', type: 'deduct' },
                { label: 'Estimated net profit', value: '~MX$146', type: 'profit' },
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
              This shows approximately 29% margin in MXN terms. After converting to USD at unfavorable exchange rates (MXN has swung 20% against USD in a single year), effective USD margin can drop to 12 to 15%. NOM compliance costs (USD 800 to 3,000 per product) are not in this per-unit example — amortize those upfront costs across your expected Mexico sales volume.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: 'Net Profit', value: '~MX$146', sub: '~29% margin before FX', color: 'bg-[#ECFDF5] border-[#A7F3D0]', textColor: 'text-[#059669]' },
              { label: 'Target Margin', value: '25–35%', sub: 'Required for MXN buffer', color: 'bg-[#EFF6FF] border-[#BFDBFE]', textColor: 'text-[#1D4ED8]' },
              { label: 'IVA Impact', value: 'MX$79.84', sub: 'Added to buyer price at checkout', color: 'bg-[#ECFDF5] border-[#A7F3D0]', textColor: 'text-[#059669]' },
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
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">How to Use the Amazon Mexico Profit Calculator</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Follow these steps to get an accurate net profit estimate for your amazon.com.mx product.
          </p>
          <div className="space-y-3">
            {[
              {
                step: '1',
                title: 'Enter your selling price in MXN',
                desc: "Use the price you plan to charge on amazon.com.mx, before IVA. Mexico displays prices excluding tax — the 16% IVA is added at checkout and is collected by Amazon on your behalf. A MX$499 listing will show as MX$578.84 with IVA to the buyer. When setting price, research the competitive range in MXN first — the MX$200 to MX$800 band ($10 to $40 USD) has the highest unit velocity in Mexico.",
              },
              {
                step: '2',
                title: 'Enter your product cost in MXN',
                desc: "Include the full landed cost to Mexico in MXN. Convert your USD or CNY sourcing cost at current exchange rates. Add international freight, Mexican customs duty (0% for CUSMA-qualifying goods from US and Canada; 5 to 20% MFN for Chinese-origin goods), and any NOM compliance testing cost amortized per unit. If NOM certification cost USD 1,500 and you expect to sell 500 units, add MXN equivalent of USD 3 per unit here.",
              },
              {
                step: '3',
                title: 'Enter shipping to FBA in MXN',
                desc: "The cost to get inventory into Amazon Mexico FBA centers. If shipping from the US by ground, Mexico cross-border freight typically costs USD 1 to 2 per unit for standard shipments. Add customs brokerage costs (typically MXN 500 to 2,000 for a full shipment, not per unit). Amazon Mexico's FBA centers are primarily near Mexico City — all regions are covered but secondary markets take longer.",
              },
              {
                step: '4',
                title: 'Set IVA to 16%',
                desc: "The default 16% applies to most consumer goods. Essential foods, medicines, and books have 0% IVA — if your product falls in these categories, change this input to 0. The 16% IVA is added to your selling price and paid by the buyer at checkout. Amazon collects and remits this to Mexico's SAT (tax authority) — it does not come out of your revenue, but it affects your competitive pricing since buyers see the total price including IVA.",
              },
              {
                step: '5',
                title: 'Select your category and referral fee',
                desc: "Fashion and Apparel carries a 17% referral fee — the highest category. Electronics, Beauty, Grocery, and Health are 8%. Most other categories are 15%. Automotive is 12%. Select your category and the fee auto-fills. Fashion's 17% combined with MXN currency risk makes apparel one of the harder categories to build sustainable Mexico economics in.",
              },
              {
                step: '6',
                title: 'Add advertising cost',
                desc: "Amazon Mexico advertising (Sponsored Products) is less competitive than US in absolute MXN CPC terms, but as Amazon Mexico's seller base grows this is changing. Budget 8 to 10% of selling price for established products, 12% for new listings in competitive categories. MercadoLibre's dominance means organic Amazon Mexico traffic is more concentrated in fewer search terms — advertising is critical for new product discovery.",
              },
              {
                step: '7',
                title: 'Review result and apply FX buffer',
                desc: "Check net profit in MXN. Then apply a 15 to 20% currency buffer if converting MXN earnings to USD. If your MXN margin is below 20% before that buffer, Mexico launch is high-risk. Also separately calculate your NOM compliance cost amortized per unit — this is outside the per-unit calculator but is a real first-year cost that determines whether Mexico launch makes financial sense at your expected volume.",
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
            Use your net profit result to decide whether your product is ready for Mexico. Here is how to interpret each outcome.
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
                A margin below 10% is not viable for Mexico. MXN currency conversion losses (up to 20% in a bad year), NOM compliance upfront costs, and the Mexico-specific return handling process will eliminate any thin margin. Increase your selling price, reduce product cost, or reconsider the Mexico category. Avoid committing to NOM testing costs until per-unit economics work at scale.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <AlertTriangle size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">10–12% margin — risky, improve before launching</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                This range is marginal for Mexico. You have almost no room for currency swings or advertising investment to build organic rank. Focus on reducing product cost, testing a higher MXN price point (Mexican consumers in metro areas accept premiums for quality), and delaying launch until margin improves to at least 20%. Do not invest in NOM compliance until economics are stronger.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <AlertTriangle size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">12–25% margin — moderate, proceed with caution</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                A 12% margin is moderate — workable if MXN stays stable, but exposed if the peso depreciates. Limit your initial inventory order size and set a clear price-increase trigger if MXN weakens beyond a defined threshold. Keep advertising below 8% of revenue during launch. Build reviews through Amazon Mexico's Vine program before scaling ad spend.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                  <CheckCircle size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">25% and above — strong position for Mexico</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Above 25% gives you adequate MXN currency buffer, room to invest 8 to 12% in advertising, and ability to absorb NOM compliance costs without making Mexico launch economically negative. At 30%+, you can run launch promotions through Amazon Mexico deals, invest in Spanish-language A+ Content, and test dual-platform expansion onto MercadoLibre simultaneously.
              </p>
            </div>
          </div>
        </section>

        {/* Key Risks */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Key Risks for Amazon Mexico Sellers</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Mexico offers strong market opportunity but carries specific risks that are not present in US or European Amazon markets. Understand these before committing.
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <DollarSign size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">MXN currency fluctuation</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                The Mexican Peso has shown 15 to 25% annual swings against USD. In 2015 (oil price crash), 2016 (US election uncertainty), and 2020 (COVID-19), MXN depreciated 10 to 20% within single quarters. Amazon Mexico settles all payments in MXN, so overseas sellers carry full exchange rate risk. Establish a clear minimum USD margin floor — the threshold below which you will raise MXN prices to protect economics — and review it quarterly.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FEF2F2] rounded-lg flex items-center justify-center shrink-0">
                  <ShieldAlert size={15} className="text-[#DC2626]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">NOM compliance cost and complexity</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                NOM certification is required for electronics, appliances, medical devices, food, beverages, and textiles before they can legally be sold or imported into Mexico. Testing must occur at accredited labs (COFEPRIS for health and food, PROFECO for consumer products). Spanish-language NOM labels are mandatory on physical products. Costs range from USD 800 to 3,000 per product. Without NOM compliance, products can be seized by Mexican customs — a complete loss of inventory investment. Budget this cost before committing to Mexico launch.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#EFF6FF] rounded-lg flex items-center justify-center shrink-0">
                  <TrendingUp size={15} className="text-[#1D4ED8]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Competition from MercadoLibre</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                MercadoLibre holds the dominant position in Mexican e-commerce with significantly more monthly active shoppers than Amazon Mexico. Many Mexican consumers default to MercadoLibre for price comparison and discovery before purchasing anywhere else. Amazon Mexico's Prime program and FBA delivery quality attract the upper-income urban consumer segment, but price-sensitive shoppers largely stay on MercadoLibre. A Mexico strategy that ignores MercadoLibre is missing the majority of the addressable market.
              </p>
            </div>
            <div className="bg-[#EAF4FD] border border-[#B3D6EF] rounded-xl p-4 flex items-start gap-3">
              <Info size={14} className="text-[#0284C7] shrink-0 mt-0.5" />
              <p className="text-sm text-[#0C4A6E] leading-relaxed">
                US sellers with CUSMA-qualifying products can eliminate import duty on Mexico-bound shipments — a meaningful cost advantage over Chinese-origin competitors. If your product is manufactured in the US or Canada and meets North American content requirements (50 to 75% depending on category), document this for your customs broker. Duty savings of 5 to 20% on imported goods directly improves per-unit economics.
              </p>
            </div>
          </div>
        </section>

        {/* IVA Explained */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">How IVA Affects Your Mexico Profit</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            IVA (Impuesto al Valor Agregado) is Mexico's 16% VAT. It works differently from European VAT and understanding the difference is important for pricing correctly.
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                  <DollarSign size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">IVA is added at checkout — not embedded in the listed price</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Mexico displays product prices excluding IVA — the tax is added at checkout. A MX$499 listing shows MX$578.84 to the buyer (499 × 1.16). This is the opposite of Japan and European markets where tax is included in the displayed price. Amazon Mexico collects this IVA from the buyer and remits it to Mexico's SAT tax authority — it does not come out of your revenue. However, the total buyer price affects conversion rate.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#EFF6FF] rounded-lg flex items-center justify-center shrink-0">
                  <Info size={15} className="text-[#1D4ED8]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Amazon referral fee is on pre-IVA price</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Amazon Mexico charges its referral fee on the selling price excluding IVA. So a 15% referral fee on a MX$499 listing is MX$74.85 — not 15% of the MX$578.84 total buyer price. This is actually more favorable than markets where fees are calculated on the tax-inclusive price. When comparing Mexico economics to Japan (where tax is embedded and fees are on the gross), Mexico's IVA structure is less margin-compressing on Amazon fees.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <CheckCircle size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Zero-rated categories: food, medicine, and books</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Essential food items, medicines, and books have 0% IVA in Mexico. If you sell in these categories, the buyer pays no IVA at checkout, which can improve conversion rate. Change the IVA input to 0% in this calculator if your product qualifies. Note that processed or packaged food items may still attract 16% IVA if deemed non-essential — verify your specific product's IVA classification with a Mexican tax advisor.
              </p>
            </div>
          </div>
        </section>

        {/* Fee Reference */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Amazon Mexico Fee Structure</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Complete reference for Amazon Mexico fees, CUSMA trade benefits, and NOM compliance cost planning.
          </p>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl overflow-hidden mb-6">
            <div className="px-5 py-3 bg-[#F2F4F8] border-b border-[#E6ECF2]">
              <p className="text-xs font-700 text-[#0B1F33] uppercase tracking-wide">Amazon Mexico Referral Fees by Category</p>
            </div>
            <div className="divide-y divide-[#F2F4F8]">
              {[
                { cat: 'Electronics', fee: '8%', note: 'High volume — NOM-001/019 compliance often required' },
                { cat: 'Beauty & Personal Care', fee: '8%', note: 'Growing category — COFEPRIS registration may apply' },
                { cat: 'Grocery & Food', fee: '8%', note: '0% IVA on essential foods — margin-friendly category' },
                { cat: 'Health & Wellness', fee: '8%', note: 'COFEPRIS health registration required for supplements' },
                { cat: 'Automotive', fee: '12%', note: 'Mid-rate — growing category in Mexico' },
                { cat: 'Home, Kitchen, Books, Toys, Sports', fee: '15%', note: 'Standard rate — strongest volume categories in Mexico' },
                { cat: 'Fashion & Apparel', fee: '17%', note: 'Highest rate — NOM textile labeling also required' },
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
              <h3 className="font-600 text-[#0B1F33] text-sm mb-3">FBA Fee Ranges (2026 MXN)</h3>
              <div className="space-y-2">
                {[
                  { size: 'Small standard', fee: 'MXN 65–90' },
                  { size: 'Medium standard', fee: 'MXN 90–130' },
                  { size: 'Large standard', fee: 'MXN 130–200' },
                  { size: 'Storage (monthly)', fee: 'MXN rate applies' },
                ].map((t, i) => (
                  <div key={i} className="flex items-center justify-between py-1.5 border-b border-[#F2F4F8] last:border-0">
                    <span className="text-sm text-[#334E68] font-500">{t.size}</span>
                    <span className="text-sm font-700 text-[#D97706]">{t.fee}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#8CA9C0] mt-3">FBA covers all Mexico with Prime delivery. Secondary cities (Merida, Tijuana) take 2 to 4 days vs next-day in CDMX, GDL, MTY.</p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <h3 className="font-600 text-[#0B1F33] text-sm mb-3">IVA Rates by Product Type</h3>
              <div className="space-y-2">
                {[
                  { type: 'Standard consumer goods', rate: '16%' },
                  { type: 'Essential food items', rate: '0%' },
                  { type: 'Medicines and pharmaceuticals', rate: '0%' },
                  { type: 'Books', rate: '0%' },
                  { type: 'Alcohol and tobacco', rate: '16% + special taxes' },
                ].map((t, i) => (
                  <div key={i} className="flex items-center justify-between py-1.5 border-b border-[#F2F4F8] last:border-0">
                    <span className="text-sm text-[#334E68] font-500">{t.type}</span>
                    <span className="text-sm font-700 text-[#059669]">{t.rate}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Frequently Asked Questions</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Common questions from sellers evaluating Amazon Mexico profitability, IVA, NOM compliance, and market entry.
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
              { label: 'Amazon Brazil Profit Calculator', href: '/amazon-profit-calculator/brazil', desc: 'High import taxes, BRL, Latin America largest market' },
              { label: 'Amazon Canada Profit Calculator', href: '/amazon-profit-calculator/canada', desc: 'GST/HST, CAD, CUSMA partner market' },
              { label: 'Amazon France Profit Calculator', href: '/amazon-profit-calculator/france', desc: '20% TVA, EUR, second-largest EU marketplace' },
              { label: 'Amazon Japan Profit Calculator', href: '/amazon-profit-calculator/japan', desc: 'Consumption Tax 10%, JPY, high-quality market' },
              { label: 'Amazon US Profit Calculator', href: '/amazon-profit-calculator/us', desc: 'No federal VAT, USD, world largest marketplace' },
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
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-2">Need Help Improving Your Amazon Mexico Profit?</h2>
            <p className="text-sm text-[#5E7F99] leading-relaxed max-w-xl mx-auto">
              EcomGrow Latin America specialists help Amazon sellers plan Mexico market entry — from NOM compliance roadmaps and IVA registration to MXN pricing strategy and FBA setup. Request a profit audit for your Mexico expansion.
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
