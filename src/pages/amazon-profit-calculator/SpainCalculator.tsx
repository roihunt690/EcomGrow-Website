import {
  ArrowRight, CheckCircle, AlertTriangle, Info,
  XCircle, ShieldAlert, Globe, TrendingUp, Smartphone
} from 'lucide-react';
import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { Link } from '../../router';
import { AmazonCountryCalculator } from '../../components/AmazonCountryCalculator';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';

const CATEGORIES = [
  { label: 'Electronics', referralFee: 7 },
  { label: 'Fashion & Apparel', referralFee: 15 },
  { label: 'Home & Kitchen', referralFee: 15 },
  { label: 'Beauty & Health', referralFee: 8 },
  { label: 'Books', referralFee: 15 },
  { label: 'Toys & Games', referralFee: 15 },
  { label: 'Sports & Outdoors', referralFee: 15 },
  { label: 'Food & Grocery', referralFee: 7 },
  { label: 'Garden & Outdoor', referralFee: 15 },
  { label: 'Automotive', referralFee: 12 },
];

const FAQ_ITEMS = [
  {
    q: 'What is IVA on Amazon Spain and how is it calculated?',
    a: "IVA (Impuesto sobre el Valor Añadido) is Spain's value-added tax at 21% for most consumer goods. Like all EU markets, IVA is consumer-inclusive — your listed €19.99 price already contains €3.47 in IVA (21/121 = 17.36% of gross). Your actual revenue base is €16.52. A reduced 10% rate applies to certain food products, medicines, and cultural services. Sellers holding inventory in Spain or exceeding EU OSS thresholds must register with Spain's tax authority (AEAT) and file quarterly IVA returns.",
  },
  {
    q: 'How does Amazon Spain compare to France and Italy in terms of market size?',
    a: "Amazon Spain is the fourth-largest EU marketplace after Germany, UK, and France, with approximately EUR 5 to 6 billion in annual third-party GMV. Spain has lower competition density than France and significantly lower than Germany. Spanish e-commerce adoption has grown 15 to 20% annually, driven by younger demographics and improved logistics across Madrid, Barcelona, Valencia, and Seville. For sellers already in Germany or France, Spain adds meaningful incremental revenue at low marginal investment.",
  },
  {
    q: 'What are the strongest categories on Amazon Spain?',
    a: "Amazon Spain's top categories include Sports and Outdoors (Mediterranean climate drives year-round demand), Home and Garden (strong home improvement culture), Electronics, Fashion, and Beauty. Spain has strong seasonal patterns: summer outdoor products, Three Kings Day gift-giving on January 6 (Spain's primary gift holiday), and back-to-school in September. Products with outdoor, sports, or home lifestyle positioning outperform their equivalent in northern EU markets.",
  },
  {
    q: 'What are Spain product compliance requirements?',
    a: "Spain follows standard EU product compliance (CE marking, REACH, RoHS) plus Spain-specific requirements. Cosmetics need EU Cosmetics Regulation compliance with Spanish-language labeling. Food products require Spanish ingredient labeling. Electronics must comply with RAEE (Spain's WEEE regulation). Toys need safety certification under Spanish law. Spanish authorities actively enforce labeling requirements — non-compliant listings are more likely to be flagged than in some other EU markets.",
  },
  {
    q: 'Do I need Spanish-language listings for amazon.es?',
    a: "Yes, Spanish is required and strongly recommended. Unlike the Netherlands where English is widely accepted, Spanish consumers expect product information, customer service, and documentation in Castilian Spanish. Non-Spanish listings see significantly lower conversion rates and rarely win the Buy Box in competitive categories. Use Castilian Spanish, not Latin American variants. Spanish A+ Content with lifestyle imagery relevant to Spanish culture — outdoor settings, Mediterranean home environments — converts measurably better.",
  },
  {
    q: "How does Spain's Prime program affect FBA seller performance?",
    a: "Amazon Prime Spain has grown rapidly, with membership doubling between 2020 and 2024. FBA-fulfilled listings with Prime eligibility see 25 to 40% higher conversion than non-Prime FBM listings. Prime subscriber density is highest in Madrid, Barcelona, and Valencia — FBA delivery performance in these cities directly drives Buy Box share. Spanish FBA inventory can also fulfill Portuguese orders through EFN, adding incremental revenue from a neighboring market at no extra setup cost.",
  },
  {
    q: 'What are Amazon Spain advertising costs?',
    a: "Amazon Spain has the lowest PPC costs among major EU marketplaces — CPCs typically 30 to 50% below Germany across most categories. This makes Spain highly attractive for sellers with proven products in more competitive markets. Sponsored Products work particularly well where keyword competition is still developing. Campaigns migrated from Germany or France often achieve immediate profitability in Spain at spend levels that would be marginal on amazon.de.",
  },
  {
    q: 'What is a healthy profit margin for Amazon Spain sellers?',
    a: "Target 22 to 28% net margin before advertising. After PPC (typically 7 to 10% of revenue), a 14 to 18% final margin is realistic. Spain's lower competition, lower advertising costs, and growing consumer market make it one of the highest ROI EU expansion options for sellers with existing EU infrastructure and a proven product.",
  },
];

const SCHEMA_DATA = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ecomgrow.in/' },
      { '@type': 'ListItem', position: 2, name: 'Amazon Profit Calculator', item: 'https://ecomgrow.in/amazon-profit-calculator' },
      { '@type': 'ListItem', position: 3, name: 'Spain', item: 'https://ecomgrow.in/amazon-profit-calculator/spain' },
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

export function SpainCalculator() {
  return (
    <>
      <SEOHead
        title="Amazon Spain Profit Calculator | IVA 21%, FBA Fees & Seller Margin 2026"
        description="Use this Amazon Spain Profit Calculator to calculate real profit after Amazon fees, IVA (21%), shipping, and advertising. Built for amazon.es sellers entering the Spanish market."
        canonical="https://ecomgrow.in/amazon-profit-calculator/spain"
        keywords="amazon spain profit calculator, amazon.es fba calculator, amazon spain IVA, amazon spain seller fees 2026, amazon spain profit margin, amazon es calculator"
        schema={SCHEMA_DATA}
      />

      {/* Hero */}
      <section className="bg-[#F2F4F8] py-10 border-b border-[#E6ECF2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Breadcrumb items={[
            { label: 'Amazon Profit Calculator', href: '/amazon-profit-calculator' },
            { label: 'Spain', href: '/amazon-profit-calculator/spain' },
          ]} />
          <div className="mt-4 max-w-3xl">
            <div className="flex flex-wrap gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 bg-[#DC2626] text-white text-xs font-600 px-3 py-1.5 rounded-full">
                amazon.es &middot; EUR
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA] text-xs font-600 px-3 py-1.5 rounded-full">
                IVA 21%
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] text-xs font-600 px-3 py-1.5 rounded-full">
                Lowest EU ad costs
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-800 text-[#0B1F33] mb-4 leading-tight">
              Amazon Spain Profit Calculator
            </h1>
            <p className="text-base sm:text-lg text-[#334E68] leading-relaxed mb-4">
              Use this Amazon Spain Profit Calculator to calculate your real profit after Amazon fees, IVA (21%), shipping, and advertising costs. This tool helps you understand if your product is profitable before selling on Amazon Spain.
            </p>
            <p className="text-sm text-[#5E7F99] leading-relaxed mb-6 max-w-2xl">
              Spain is Amazon's fastest-growing major EU marketplace — 47 million consumers, lower seller competition than Germany or France, and the EU's lowest advertising costs. The 21% IVA and Spanish-language requirements keep the barrier high enough to limit competition, making it one of the highest ROI EU expansion markets for sellers with a proven product.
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
            countryKey="spain"
            currencySymbol="€"
            currencyCode="EUR"
            defaultInputs={{
              sellingPrice: 19.99,
              productCost: 5.5,
              shippingCost: 1.6,
              referralFeePercent: 15,
              fbaFulfillmentFee: 2.8,
              storageFee: 0.35,
              vatGstPercent: 21,
              advertisingCost: 1.6,
              returnRatePercent: 4,
            }}
            categories={CATEGORIES}
            vatLabel="IVA (21%)"
          />
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-16">

        {/* Example Breakdown */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Understanding the Default Example</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            The default inputs show a Home and Kitchen product at €19.99 — a common price point for the Spanish mid-market. Here is exactly where that revenue goes.
          </p>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl overflow-hidden mb-5">
            <div className="bg-[#0B1F33] px-5 py-3">
              <p className="text-white font-600 text-sm">Default example: Home & Kitchen product at €19.99 (IVA-inclusive)</p>
            </div>
            <div className="divide-y divide-[#F2F4F8]">
              {[
                { label: 'Listed price (IVA-inclusive)', value: '€19.99', type: 'neutral' },
                { label: 'IVA 21% removed (pre-tax revenue)', value: '€16.52', type: 'neutral', note: 'IVA is embedded — your revenue base is €19.99 ÷ 1.21 = €16.52' },
                { label: 'Amazon referral fee (15%)', value: '− €2.98', type: 'deduct', note: 'Calculated on pre-IVA revenue' },
                { label: 'FBA fulfillment fee', value: '− €2.80', type: 'deduct' },
                { label: 'Product cost', value: '− €5.50', type: 'deduct' },
                { label: 'Inbound shipping', value: '− €1.60', type: 'deduct' },
                { label: 'Advertising cost', value: '− €1.60', type: 'deduct' },
                { label: 'Storage fee', value: '− €0.35', type: 'deduct' },
                { label: 'Estimated net profit', value: '~€1.69', type: 'profit' },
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
          <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-4 py-3.5 flex items-start gap-3 mb-5">
            <AlertTriangle size={14} className="text-[#DC2626] shrink-0 mt-0.5" />
            <p className="text-sm text-[#7F1D1D]">
              This default example produces a ~10% margin — very low and risky for Spain. At €19.99, there is almost no buffer for returns, IVA compliance costs, or ad spend variance. Consider testing €24.99 to €29.99: Spanish consumers accept moderate premiums when listings are in good Spanish with strong imagery. A €5 price increase at this cost structure adds roughly 20 to 25 percentage points of margin.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: 'Net Profit', value: '~€1.69', sub: '~10% margin on pre-IVA revenue', color: 'bg-[#FFF7ED] border-[#FED7AA]', textColor: 'text-[#EA580C]' },
              { label: 'Target Margin', value: '22–28%', sub: 'Spain benchmark before PPC', color: 'bg-[#ECFDF5] border-[#A7F3D0]', textColor: 'text-[#059669]' },
              { label: 'IVA Removed', value: '€3.47', sub: 'Tax deducted from €19.99 gross', color: 'bg-[#F0F9FF] border-[#BAE6FD]', textColor: 'text-[#0284C7]' },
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
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">How to Use the Amazon Spain Profit Calculator</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Follow these steps to get an accurate net profit estimate for your amazon.es product.
          </p>
          <div className="space-y-3">
            {[
              {
                step: '1',
                title: 'Enter your selling price in EUR (IVA-inclusive)',
                desc: "Enter the price you plan to charge on amazon.es. Spanish consumer prices include IVA — a €19.99 listing already contains 21% IVA. The calculator removes IVA automatically to determine your pre-tax revenue base. Research Spanish pricing first: amazon.es tends to run 5 to 15% lower than German equivalents due to Spanish consumer price sensitivity. Mobile shoppers dominate in Spain — prices that end in .99 and look competitive on a small screen convert better.",
              },
              {
                step: '2',
                title: 'Enter your product cost in EUR',
                desc: "Include full landed cost to a Spanish FBA center. If sourcing from China, include international freight, EU customs duty (typically 3 to 12%), CE marking costs, and any RAEE registration fees amortized per unit. If already selling in Germany and plan to use EFN, product cost stays the same — add the EFN surcharge (EUR 1.50 to 2.80 for Spain via EFN from Germany) to fulfillment fees instead.",
              },
              {
                step: '3',
                title: 'Enter shipping to FBA in EUR',
                desc: "If shipping to Spanish FBA centers directly, include international freight and customs clearance to Spain (Madrid, Barcelona, Seville, or Zaragoza FCs). If using German FBA with EFN to Spain, enter German inbound rates and add EFN surcharge to the FBA fee field. EFN from Germany to Spain typically costs EUR 1.50 to 2.80 more per unit, which can be significant at lower price points.",
              },
              {
                step: '4',
                title: 'Set IVA — 21% standard or 10% reduced',
                desc: "The default 21% applies to most consumer goods. A 10% reduced IVA rate applies to some food products, medicines, cultural services, and transportation. If your product qualifies, change the IVA input — the reduced rate leaves more pre-tax revenue and improves margin. Verify your product's IVA rate with a Spanish tax advisor or consult the AEAT (Agencia Tributaria) website if you are unsure.",
              },
              {
                step: '5',
                title: 'Select your category and referral fee',
                desc: "Electronics and Food/Grocery carry a 7% referral fee. Beauty and Health is 8%. Automotive is 12%. Fashion, Home, Books, Toys, Sports, and Garden are all 15%. Spain does not have unique referral fee rates versus other EU markets — the advantage is in lower competition and lower advertising costs, not lower fees.",
              },
              {
                step: '6',
                title: 'Add advertising cost',
                desc: "Amazon Spain has the lowest CPCs in the EU — typically 30 to 50% cheaper than Germany across most categories. Budget 7 to 9% for established products. New launch campaigns can run 10 to 12% without the extreme cost pressure you face in Germany. The lower ad cost is Spain's single biggest structural advantage — it gives sellers breathing room to scale profitably while building organic rank.",
              },
              {
                step: '7',
                title: 'Review result and compare against thresholds',
                desc: "Check your net margin percentage. Target 22 to 28% before advertising. If below 15%, improve pricing or reduce cost before launch — Spain's price-sensitive buyers respond to promotions that further squeeze margins. Strong Spanish economics: 22%+ pre-ad margin, PPC landing at 7 to 10%, final net margin of 14 to 18% after advertising.",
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
            Use your net profit result to decide whether your product is ready for Spain. Here is how to interpret each outcome.
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FEF2F2] rounded-lg flex items-center justify-center shrink-0">
                  <XCircle size={15} className="text-[#DC2626]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Negative or below 5% — do not launch</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                A margin below 5% is not viable for Spain. IVA at 21% removes a significant portion of your gross revenue before any costs are applied, and Spain's price-sensitive buyers make it difficult to raise prices reactively after launch. Do not register for Spanish IVA or commit to inventory at this margin. Increase selling price (test €24.99 to €29.99) or reduce product cost before attempting launch.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FEF2F2] rounded-lg flex items-center justify-center shrink-0">
                  <AlertTriangle size={15} className="text-[#DC2626]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">5–10% margin — very risky, high chance of loss</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                This margin range is very risky for Spain. Spanish return rates (4 to 6%) and seasonal demand volatility — Three Kings Day in January, summer peaks — create cost spikes that easily absorb thin margins. Any advertising spend brings you to breakeven or loss. The default example at €19.99 falls in this range — do not launch without improving either the price or the cost structure. A 3.8% margin (the default result) is a strong signal the price needs to go up.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <AlertTriangle size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">10–20% margin — moderate, proceed cautiously</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Workable but lean. In Spain, keep advertising below 8% during launch phase. Prioritize Spanish-language listings and category-specific images — outdoor, Mediterranean home settings — before scaling ad spend. Higher conversion from localized content improves effective margin without increasing cost. Use Spain's lower competition to build organic rank before pushing heavy PPC.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                  <CheckCircle size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">20% and above — strong position for Spain</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Above 20% pre-ad gives you room for 7 to 10% PPC spend, return handling, and IVA compliance costs. At 25%+, run Spanish promotions around key dates (Three Kings Day in January, summer peak, Black Friday), invest in Spanish A+ Content, and consider listing on Amazon Portugal via EFN to compound Spanish investment. This margin level also supports seasonal inventory builds without significant working capital risk.
              </p>
            </div>
          </div>
        </section>

        {/* Spain Consumer Behavior */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Spain Consumer Behavior and Pricing</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Understanding how Spanish consumers shop helps you price correctly and avoid the most common Spain launch mistakes.
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FEF2F2] rounded-lg flex items-center justify-center shrink-0">
                  <TrendingUp size={15} className="text-[#DC2626]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Price-sensitive buyers — competitive pricing is non-negotiable</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Spanish consumers are among Europe's most price-conscious online shoppers. They actively compare prices across amazon.es, El Corte Inglés online, and local Spanish retailers before buying. Products priced more than 10 to 15% above the Spanish market average see measurably lower conversion. This does not mean you must be the cheapest — quality and presentation matter — but you cannot ignore Spanish price norms. Research the competitive range on amazon.es specifically before setting your price.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#EFF6FF] rounded-lg flex items-center justify-center shrink-0">
                  <Smartphone size={15} className="text-[#1D4ED8]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">High mobile shopping usage — optimize for small screens</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Spain has one of Europe's highest mobile shopping rates — over 65% of amazon.es sessions originate from mobile devices. This means your main product image must read clearly at thumbnail size, your title must communicate value in the first 80 characters (what mobile shows), and your price must look competitive at a glance. Long desktop-optimized bullets do not convert well on mobile. Prioritize the first three bullet points — these display above the fold on most Spanish mobile views.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                  <CheckCircle size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Promotions and discounts improve conversion significantly</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Spanish consumers respond strongly to discounts and promotional pricing — more so than German or Dutch consumers. Lightning Deals, coupons, and crossed-out original prices drive click-through and conversion rates above EU averages in Spain. Running launch promotions at 15 to 20% discount for the first 30 days is a standard and effective Spain launch tactic. The improved conversion also accelerates BSR (Best Seller Rank) improvement, which compounds into organic visibility.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <Info size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Spanish-language listings are a hard requirement for conversion</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Unlike the Netherlands where English is widely accepted, Spanish consumers expect Spanish throughout the listing. English listings on amazon.es see dramatically lower conversion — many buyers will not purchase if product details are in English, even if they can read English. Castilian Spanish is required (not Latin American Spanish). Spanish A+ Content with lifestyle imagery specific to Spain — Mediterranean homes, outdoor Spanish settings, food culture — converts significantly better than generic European imagery.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#EFF6FF] rounded-lg flex items-center justify-center shrink-0">
                  <Globe size={15} className="text-[#1D4ED8]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Key Spanish shopping dates differ from northern EU</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Spain's calendar creates unique demand peaks sellers must plan inventory for. Three Kings Day (January 6) is Spain's primary gift-giving holiday — more important for toys and gifts than Christmas in most product categories. Summer (June to August) drives strong demand for outdoor, sports, and travel products. Black Friday is growing but less dominant than in Germany or UK. Back-to-school peaks in September rather than August. Seasonal inventory planning for Spain should not mirror your German or French calendar.
              </p>
            </div>
          </div>
        </section>

        {/* IVA Explained */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">How IVA Affects Your Spain Profit</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            IVA is embedded in Spanish consumer prices — not added at checkout. Understanding this is critical to avoid overstating your margin.
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#EFF6FF] rounded-lg flex items-center justify-center shrink-0">
                  <Info size={15} className="text-[#1D4ED8]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">IVA is included in listed price — not added at checkout</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Spanish listings show prices with IVA already included. A €19.99 product contains €3.47 in IVA (calculated as €19.99 ÷ 1.21 × 0.21). Your revenue base is €16.52. Amazon referral fees are applied to the pre-IVA amount. Never use the gross IVA-inclusive price as your revenue baseline — doing so overstates profit by 21% and will produce seriously misleading margin calculations.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                  <CheckCircle size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">10% reduced IVA for food, medicines, and select products</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Spain applies a 10% reduced IVA rate to certain food products, medicines, cultural services, and transportation. A €19.99 product at 10% IVA contains only €1.82 in tax, leaving €18.17 as pre-tax revenue versus €16.52 at 21%. That €1.65 difference materially improves margins in eligible categories. Change the IVA input to 10% in the calculator if your product qualifies.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <ShieldAlert size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">IVA registration required — AEAT quarterly filings</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Storing inventory in Spanish FBA centers triggers Spanish IVA registration. You must register with the AEAT (Agencia Tributaria) and file quarterly Modelo 303 IVA returns. Using EFN from German FBA to serve Spanish orders avoids this requirement but adds EUR 1.50 to 2.80 per unit in EFN surcharges. Budget EUR 400 to 800 per year for Spanish IVA compliance, or factor the EFN surcharge into your per-unit cost model.
              </p>
            </div>
          </div>
        </section>

        {/* Fee Reference */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Amazon Spain Fee Structure</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Complete reference for Amazon Spain referral fees, FBA rates, and IVA by product category.
          </p>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl overflow-hidden mb-6">
            <div className="px-5 py-3 bg-[#F2F4F8] border-b border-[#E6ECF2]">
              <p className="text-xs font-700 text-[#0B1F33] uppercase tracking-wide">Amazon Spain Referral Fees by Category</p>
            </div>
            <div className="divide-y divide-[#F2F4F8]">
              {[
                { cat: 'Electronics', fee: '7%', note: 'Lowest rate — CE marking and RAEE registration required' },
                { cat: 'Food & Grocery', fee: '7%', note: '10% reduced IVA may apply — most margin-favorable combination' },
                { cat: 'Beauty & Health', fee: '8%', note: 'Spanish cosmetics require EU compliance with Spanish-language labeling' },
                { cat: 'Automotive', fee: '12%', note: 'Mid-tier rate — strong category due to Spain car culture' },
                { cat: 'Fashion, Home, Books, Toys, Sports, Garden', fee: '15%', note: 'Standard EU rate — Sports & Outdoors is Spain\'s strongest category' },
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
              <h3 className="font-600 text-[#0B1F33] text-sm mb-3">European FBA Fees (Spain, 2026)</h3>
              <div className="space-y-2">
                {[
                  { size: 'Small standard (up to 400g)', fee: '€2.40–2.80' },
                  { size: 'Medium standard (up to 3kg)', fee: '€2.80–3.90' },
                  { size: 'Large standard (up to 12kg)', fee: '€3.90–5.50' },
                  { size: 'EFN surcharge (from DE to ES)', fee: '€1.50–2.80' },
                ].map((t, i) => (
                  <div key={i} className="flex items-center justify-between py-1.5 border-b border-[#F2F4F8] last:border-0">
                    <span className="text-sm text-[#334E68] font-500">{t.size}</span>
                    <span className="text-sm font-700 text-[#D97706]">{t.fee}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#8CA9C0] mt-3">Spanish FCs in Madrid, Barcelona, Seville, Zaragoza. Next-day Prime to major cities.</p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <h3 className="font-600 text-[#0B1F33] text-sm mb-3">IVA Rates by Product Type</h3>
              <div className="space-y-2">
                {[
                  { type: 'Standard consumer goods', rate: '21%' },
                  { type: 'Food and non-alcoholic beverages', rate: '10%' },
                  { type: 'Medicines and pharmaceuticals', rate: '10%' },
                  { type: 'Cultural services and events', rate: '10%' },
                  { type: 'Alcohol and tobacco', rate: '21% + excise' },
                ].map((t, i) => (
                  <div key={i} className="flex items-center justify-between py-1.5 border-b border-[#F2F4F8] last:border-0">
                    <span className="text-sm text-[#334E68] font-500">{t.type}</span>
                    <span className={`text-sm font-700 ${t.rate === '10%' ? 'text-[#059669]' : 'text-[#0B1F33]'}`}>{t.rate}</span>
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
            Common questions from sellers evaluating Amazon Spain profitability, IVA, compliance, and EU expansion strategy.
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

        {/* Internal Links */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Related EU Amazon Profit Calculators</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Compare fees and margins across other European Amazon marketplaces.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { label: 'Amazon France Profit Calculator', href: '/amazon-profit-calculator/france', desc: '20% TVA, EUR, second-largest EU marketplace' },
              { label: 'Amazon Netherlands Profit Calculator', href: '/amazon-profit-calculator/netherlands', desc: 'BTW 21%, EUR, lowest competition EU market' },
              { label: 'Amazon Italy Profit Calculator', href: '/amazon-profit-calculator/italy', desc: '22% IVA, EUR, Mediterranean consumer market' },
              { label: 'Amazon Germany Profit Calculator', href: '/amazon-profit-calculator/germany', desc: '19% MwSt, EUR, largest EU marketplace' },
              { label: 'Amazon UK Profit Calculator', href: '/amazon-profit-calculator/uk', desc: '20% VAT, GBP, post-Brexit market' },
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
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-2">Need Help Improving Your Amazon Spain Profit?</h2>
            <p className="text-sm text-[#5E7F99] leading-relaxed max-w-xl mx-auto">
              EcomGrow EU expansion specialists help Amazon sellers plan Spain market entry — from Spanish IVA registration and AEAT compliance to Pan-EU FBA setup and spanish listing optimization. Request a profit audit for your Spain expansion.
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
