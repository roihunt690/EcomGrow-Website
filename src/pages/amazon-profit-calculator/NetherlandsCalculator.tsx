import {
  ArrowRight, CheckCircle, AlertTriangle, Info,
  XCircle, TrendingUp, ShieldAlert, Globe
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
  { label: 'Garden & DIY', referralFee: 15 },
  { label: 'Office Products', referralFee: 15 },
];

const FAQ_ITEMS = [
  {
    q: 'What is BTW in the Netherlands?',
    a: "BTW (Belasting over de Toegevoegde Waarde) is Dutch VAT, applied at 21% for most consumer goods. Unlike Mexico where prices are shown excluding tax, Dutch prices are BTW-inclusive — a €24.99 listing already contains €4.33 in BTW (using the 21/121 formula). Sellers must calculate margins on the ex-BTW (pre-tax) price to understand real profit. A 9% reduced BTW rate applies to food, medicines, and books.",
  },
  {
    q: 'Is Amazon Netherlands a good market for EU expansion?',
    a: "Amazon Netherlands (amazon.nl) launched in 2020 and is still in rapid growth phase. Dutch consumers have Europe's highest e-commerce adoption per capita and are highly English-proficient. The market has less Amazon-specific competition than Germany or France, making it easier for new sellers to establish category authority. The main challenge is bol.com's dominant 60 to 65% market share — sellers need strong differentiation to win against the local incumbent.",
  },
  {
    q: 'Does Amazon Netherlands require Dutch-language listings?',
    a: "Dutch listings are strongly recommended. The Netherlands has 95% English proficiency but Dutch listings convert significantly better and are effectively required to win the Buy Box in competitive categories. Dutch A+ Content and Dutch product descriptions signal market commitment. That said, amazon.nl is more accepting of English content than France or Spain — useful for sellers testing the market before investing in full localization.",
  },
  {
    q: 'How does bol.com competition affect Amazon Netherlands strategy?',
    a: "Bol.com holds 60 to 65% of Dutch e-commerce market share versus Amazon Netherlands' 10 to 15%. Many Dutch consumers start product searches on bol.com. However, Amazon Netherlands sellers face far less Amazon-specific competition than in Germany or UK — category leaders can be established with fewer reviews and lower ad spend. The highest ROI approach is listing on both platforms simultaneously: bol.com for volume, Amazon Netherlands for premium positioning and Prime subscribers.",
  },
  {
    q: 'What are the strongest product categories on Amazon Netherlands?',
    a: "Top categories include Electronics and Computers (high tech adoption), Books (strong reading culture including international English titles), Garden and Outdoor (Dutch cycling, outdoor, and gardening culture), Home and Kitchen, and Sports and Fitness. Dutch consumers value sustainability — products with eco-friendly credentials, certifications, and transparent supply chain information consistently outperform in the Dutch market.",
  },
  {
    q: 'What EPR and compliance requirements apply in the Netherlands?',
    a: "The Netherlands follows EU compliance rules (CE marking, REACH) plus Dutch-specific EPR. Electronics require WEEE registration with Wecycle or an approved eco-organization. Packaging must comply with the Dutch Packaging Decree (Besluit verpakkingen). Budget EUR 200 to 600 per year for EPR compliance costs depending on category and volume. Netherlands has some of the EU's most active recycling enforcement, so compliance is not optional.",
  },
  {
    q: 'Can I use Pan-European FBA to serve Amazon Netherlands?',
    a: "Yes. Amazon Netherlands is part of Pan-European FBA. Inventory in German or French FCs can fulfill Dutch orders via EFN with a EUR 1.20 to 2.40 surcharge per item, or through Pan-EU FBA which may place inventory in Dutch FCs at Amazon's discretion. Storing inventory in Netherlands triggers Dutch VAT registration requirements — plan for this upfront cost when modeling Netherlands-specific economics.",
  },
  {
    q: 'What is a good profit margin for Amazon Netherlands sellers?',
    a: "Target 20 to 28% net margin before advertising. Advertising on amazon.nl is among the cheapest in the EU due to lower advertiser competition on the newer marketplace. After PPC (typically 6 to 10% of revenue), achieving 12 to 18% final margin is realistic. The combination of lower ad costs, moderate competition, and strong Dutch consumer purchasing power makes Netherlands an attractive incremental EU expansion for sellers already in Germany or France.",
  },
];

const SCHEMA_DATA = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ecomgrow.in/' },
      { '@type': 'ListItem', position: 2, name: 'Amazon Profit Calculator', item: 'https://ecomgrow.in/amazon-profit-calculator' },
      { '@type': 'ListItem', position: 3, name: 'Netherlands', item: 'https://ecomgrow.in/amazon-profit-calculator/netherlands' },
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

export function NetherlandsCalculator() {
  return (
    <>
      <SEOHead
        title="Amazon Netherlands Profit Calculator | BTW 21%, FBA Fees & Seller Margin 2026"
        description="Use this Amazon Netherlands Profit Calculator to calculate real profit after Amazon fees, BTW (21%), shipping, and advertising. Built for amazon.nl sellers entering the Dutch market."
        canonical="https://ecomgrow.in/amazon-profit-calculator/netherlands"
        keywords="amazon netherlands profit calculator, amazon.nl fba calculator, amazon netherlands BTW, amazon netherlands seller fees 2026, amazon netherlands profit margin, bol.com amazon comparison"
        schema={SCHEMA_DATA}
      />

      {/* Hero */}
      <section className="bg-[#F2F4F8] py-10 border-b border-[#E6ECF2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Breadcrumb items={[
            { label: 'Amazon Profit Calculator', href: '/amazon-profit-calculator' },
            { label: 'Netherlands', href: '/amazon-profit-calculator/netherlands' },
          ]} />
          <div className="mt-4 max-w-3xl">
            <div className="flex flex-wrap gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 bg-[#1D4ED8] text-white text-xs font-600 px-3 py-1.5 rounded-full">
                amazon.nl &middot; EUR
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] text-xs font-600 px-3 py-1.5 rounded-full">
                BTW 21%
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] text-xs font-600 px-3 py-1.5 rounded-full">
                Low ad competition
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-800 text-[#0B1F33] mb-4 leading-tight">
              Amazon Netherlands Profit Calculator
            </h1>
            <p className="text-base sm:text-lg text-[#334E68] leading-relaxed mb-4">
              Use this Amazon Netherlands Profit Calculator to calculate your real profit after Amazon fees, BTW (21%), shipping, and advertising costs. This tool helps you understand if your product is profitable before selling on Amazon Netherlands.
            </p>
            <p className="text-sm text-[#5E7F99] leading-relaxed mb-6 max-w-2xl">
              Amazon Netherlands launched in 2020 and remains in rapid growth phase — early sellers can establish category authority with lower investment than in Germany or France. But 21% BTW, competition from bol.com, and Dutch consumer expectations demand accurate margin modeling before committing inventory.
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
            countryKey="netherlands"
            currencySymbol="€"
            currencyCode="EUR"
            defaultInputs={{
              sellingPrice: 23.99,
              productCost: 6.5,
              shippingCost: 1.9,
              referralFeePercent: 15,
              fbaFulfillmentFee: 2.85,
              storageFee: 0.37,
              vatGstPercent: 21,
              advertisingCost: 1.8,
              returnRatePercent: 5,
            }}
            categories={CATEGORIES}
            vatLabel="BTW (21%)"
          />
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-16">

        {/* Example Breakdown */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Understanding the Default Example</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            The default inputs show a Home and Kitchen product at €23.99. This is a competitive price point for the Dutch mid-market. Here is exactly where that revenue goes.
          </p>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl overflow-hidden mb-5">
            <div className="bg-[#0B1F33] px-5 py-3">
              <p className="text-white font-600 text-sm">Default example: Home & Kitchen product at €23.99 (BTW-inclusive)</p>
            </div>
            <div className="divide-y divide-[#F2F4F8]">
              {[
                { label: 'Listed price (BTW-inclusive)', value: '€23.99', type: 'neutral' },
                { label: 'BTW 21% removed (pre-tax revenue)', value: '€19.83', type: 'neutral', note: 'BTW is embedded in the price — your revenue base is €23.99 ÷ 1.21 = €19.83' },
                { label: 'Amazon referral fee (15%)', value: '− €3.60', type: 'deduct', note: 'Calculated on pre-BTW revenue' },
                { label: 'FBA fulfillment fee', value: '− €2.85', type: 'deduct' },
                { label: 'Product cost', value: '− €6.50', type: 'deduct' },
                { label: 'Inbound shipping', value: '− €1.90', type: 'deduct' },
                { label: 'Advertising cost', value: '− €1.80', type: 'deduct' },
                { label: 'Storage fee', value: '− €0.37', type: 'deduct' },
                { label: 'Estimated net profit', value: '~€2.81', type: 'profit' },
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
              This default example produces a 14% margin — workable but thin. At €23.99, small improvements matter significantly: reducing product cost by €1 adds ~5 percentage points of margin. The Netherlands default price point is competitive for volume but requires tight cost control. Consider testing €27.99 to €29.99 — Dutch consumers accept moderate premiums for quality.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: 'Net Profit', value: '~€2.81', sub: '~14% margin on pre-BTW revenue', color: 'bg-[#ECFDF5] border-[#A7F3D0]', textColor: 'text-[#059669]' },
              { label: 'Target Margin', value: '20–28%', sub: 'Netherlands benchmark before PPC', color: 'bg-[#EFF6FF] border-[#BFDBFE]', textColor: 'text-[#1D4ED8]' },
              { label: 'BTW Removed', value: '€4.16', sub: 'Tax deducted from €23.99 gross', color: 'bg-[#F0F9FF] border-[#BAE6FD]', textColor: 'text-[#0284C7]' },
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
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">How to Use the Amazon Netherlands Profit Calculator</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Follow these steps to get an accurate net profit estimate for your amazon.nl product.
          </p>
          <div className="space-y-3">
            {[
              {
                step: '1',
                title: 'Enter your selling price in EUR (BTW-inclusive)',
                desc: "Enter the price you plan to charge on amazon.nl. Dutch consumer prices include BTW — a €23.99 listing already contains the 21% BTW. The calculator removes BTW automatically to determine your pre-tax revenue base. Research the Dutch competitive range first: amazon.nl pricing tends to be 5 to 10% lower than German equivalents in the same category due to less mature market dynamics. Dutch consumers shop both amazon.nl and bol.com — price parity between the two platforms is important.",
              },
              {
                step: '2',
                title: 'Enter your product cost in EUR',
                desc: "Include your full landed cost to a Netherlands or German FBA center. If sourcing from China, add international freight, EU customs duty (typically 3 to 12% depending on product), and any CE marking or WEEE registration costs amortized per unit. If you already sell in Germany and plan to use EFN for Netherlands, your product cost stays the same but add the EFN surcharge (EUR 1.20 to 2.40) to fulfillment fees instead.",
              },
              {
                step: '3',
                title: 'Enter shipping to FBA in EUR',
                desc: "If shipping directly to a Dutch FBA center, include cross-border freight and customs clearance. If using German FBA and EFN, shipping cost is your German inbound rate — add the EFN surcharge in the FBA fee field. Netherlands is well-connected to European logistics — Rotterdam port and Schiphol airport provide strong inbound options. Typical Netherlands FBA inbound costs from Germany are EUR 1 to 2 per unit for standard products.",
              },
              {
                step: '4',
                title: 'Set BTW — 21% standard or 9% reduced',
                desc: "The default 21% applies to most consumer goods. A 9% reduced BTW rate applies to food, medicines, and books. If your product qualifies for 9% BTW, change this input — it reduces the tax burden deducted from your gross price and increases the pre-tax revenue base slightly. Verify your product's BTW rate with a Dutch tax advisor or the Belastingdienst (Dutch Tax Authority) website if you are unsure.",
              },
              {
                step: '5',
                title: 'Select your category and referral fee',
                desc: "Electronics and Food/Grocery carry a 7% referral fee — the lowest categories. Beauty and Health is 8%. Most other categories including Home, Fashion, Books, Toys, Sports, Garden, and Office are 15%. Fashion's 15% on amazon.nl is lower than the 17% in some other markets, making apparel slightly more viable. Select your category and the fee auto-fills in the calculator.",
              },
              {
                step: '6',
                title: 'Add advertising cost',
                desc: "Amazon Netherlands advertising is currently among the cheapest in the EU — CPCs are significantly lower than Germany or France because the marketplace has fewer advertisers competing for the same keywords. Budget 6 to 8% of selling price for established products, up to 10 to 12% for new launches needing rank acceleration. The lower ad cost is one of Netherlands' strongest structural advantages for EU expansion.",
              },
              {
                step: '7',
                title: 'Review result and compare against thresholds',
                desc: "Check your net margin percentage. Target 20 to 28% before advertising to leave room for PPC. If margin is below 15%, review product cost and price — at €23.99 and below, thin margins leave no buffer for return rates (Netherlands has EU-standard 30-day returns) or EPR compliance costs. Strong Netherlands economics mean 20%+ pre-ad margin with advertising landing between 6 to 10% of revenue.",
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
            Use your net profit result to decide whether your product is ready for Netherlands. Here is how to interpret each outcome.
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FEF2F2] rounded-lg flex items-center justify-center shrink-0">
                  <XCircle size={15} className="text-[#DC2626]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Negative or below 7% — do not launch</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                A margin below 7% is not viable for Netherlands. The 21% BTW already reduces your revenue base significantly, and EU-standard return rates (5 to 8% in Netherlands) plus EPR compliance costs will erase any thin margin. Do not commit to Dutch VAT registration or inventory investment at this margin level. Revise your pricing upward or reduce product cost before attempting Netherlands launch.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <AlertTriangle size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">7–10% margin — risky, improve before launching</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                This range is marginal. You have almost no room for advertising spend, return handling, or EPR costs. Dutch consumers return products at EU-standard rates — this cost is not in the per-unit calculation and must be layered in. Focus on increasing selling price to €27.99 to €32.99 if the category supports it, or reducing product cost. Netherlands consumers accept quality premiums — a Dutch-language listing and eco-friendly credentials can justify 15 to 20% higher prices.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <AlertTriangle size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">10–20% margin — moderate, proceed with caution</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                A 10 to 20% margin is workable but lean. Keep advertising below 8% during launch. Invest in Dutch-language listings before scaling ad spend — better conversion from localized content will improve effective margin without increasing cost. Use the lower competition environment on amazon.nl to build organic rank before Germany or France where the same investment would be much harder.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                  <CheckCircle size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">20% and above — strong position for Netherlands</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Above 20% gives you adequate room for advertising investment (6 to 10%), EPR compliance costs, and EU return handling. At 25%+, you can launch Dutch promotions, invest in Dutch A+ Content, and run parallel listings on bol.com to maximize Dutch market coverage. This is also the margin level where Netherlands can serve as a proof-of-concept before scaling into Germany or France.
              </p>
            </div>
          </div>
        </section>

        {/* Netherlands vs Other EU Markets */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Netherlands vs Other EU Amazon Markets</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Understanding how Netherlands compares to other EU markets helps you prioritize your expansion roadmap and set realistic expectations.
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                  <CheckCircle size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Lower competition than Germany — easier to establish category rank</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Germany (amazon.de) has been active since 1998 — decades of seller competition means established categories have hundreds of sellers, thousands of reviews per top listing, and highly competitive advertising. Amazon Netherlands launched in 2020. Many categories on amazon.nl have 20 to 50 sellers versus 200 to 500 on amazon.de. A seller who would struggle to break into page 1 in Germany can often achieve it in Netherlands with one-quarter the investment.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                  <CheckCircle size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Lower advertising costs than all major EU markets</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Amazon Netherlands CPC rates are currently 40 to 60% lower than equivalent German keywords and 30 to 50% lower than French keywords. Fewer advertisers competing for Dutch search terms means your advertising budget goes further. A €200/month PPC budget on amazon.nl delivers significantly more impressions and clicks than the same budget on amazon.de. This cost advantage reduces the total launch investment required and compresses payback period.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <AlertTriangle size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Smaller market size — lower absolute revenue ceiling</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                The Netherlands has 17 million consumers versus Germany's 84 million. Even at full market penetration, absolute Netherlands revenue will be 3 to 5x lower than equivalent German performance. Netherlands works best as an incremental EU market — adding 15 to 25% revenue on top of an existing Germany or France base — rather than a standalone primary market. Do not size your inventory commitment as if Netherlands equals Germany.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#EFF6FF] rounded-lg flex items-center justify-center shrink-0">
                  <Globe size={15} className="text-[#1D4ED8]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Strong entry point for broader EU expansion</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                The Netherlands is an ideal EU testing ground. Lower competition means you can validate product-market fit and gather reviews with less investment. Dutch BTW and CE compliance infrastructure transfers directly to Germany, France, Spain, and Italy — once set up for Netherlands, the incremental cost of adding other EU markets is lower. Netherlands is also a gateway for logistics: Rotterdam's port infrastructure gives competitive shipping options for inbound stock to all EU FBA centers.
              </p>
            </div>
            <div className="bg-[#EAF4FD] border border-[#B3D6EF] rounded-xl p-4 flex items-start gap-3">
              <Info size={14} className="text-[#0284C7] shrink-0 mt-0.5" />
              <p className="text-sm text-[#0C4A6E] leading-relaxed">
                Recommended expansion order for EU: Germany first (largest market), then Netherlands and France simultaneously (lower competition, EUR already set up), then Spain and Italy. Starting with Netherlands before Germany is a valid strategy if your initial product volume is small — use Netherlands to build reviews and validate listing performance before committing the larger inventory Germany requires.
              </p>
            </div>
          </div>
          <div className="mt-6 bg-white border border-[#E6ECF2] rounded-2xl overflow-hidden">
            <div className="px-5 py-3 bg-[#F2F4F8] border-b border-[#E6ECF2]">
              <p className="text-xs font-700 text-[#0B1F33] uppercase tracking-wide">EU Amazon Market Comparison</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#F2F4F8]">
                    {['Market', 'VAT', 'Competition', 'Ad Cost', 'Market Size'].map(h => (
                      <th key={h} className="text-left px-4 py-2.5 text-xs font-700 text-[#5E7F99] uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2F4F8]">
                  {[
                    { market: 'Netherlands', vat: 'BTW 21%', comp: 'Low', ad: 'Low', size: 'Small' },
                    { market: 'Germany', vat: 'MwSt 19%', comp: 'Very High', ad: 'Very High', size: 'Very Large' },
                    { market: 'France', vat: 'TVA 20%', comp: 'High', ad: 'High', size: 'Large' },
                    { market: 'Spain', vat: 'IVA 21%', comp: 'Medium', ad: 'Medium', size: 'Medium' },
                    { market: 'Italy', vat: 'IVA 22%', comp: 'Medium', ad: 'Medium', size: 'Medium' },
                  ].map((row, i) => (
                    <tr key={i} className={i === 0 ? 'bg-[#F0F9FF]' : ''}>
                      <td className="px-4 py-3 font-600 text-[#0B1F33]">{row.market}</td>
                      <td className="px-4 py-3 text-[#334E68]">{row.vat}</td>
                      <td className={`px-4 py-3 font-500 ${row.comp === 'Low' ? 'text-[#059669]' : row.comp === 'Very High' ? 'text-[#DC2626]' : 'text-[#D97706]'}`}>{row.comp}</td>
                      <td className={`px-4 py-3 font-500 ${row.ad === 'Low' ? 'text-[#059669]' : row.ad === 'Very High' ? 'text-[#DC2626]' : 'text-[#D97706]'}`}>{row.ad}</td>
                      <td className="px-4 py-3 text-[#334E68]">{row.size}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* BTW Explained */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">How BTW Affects Your Netherlands Profit</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            BTW is embedded in Dutch consumer prices — unlike Mexico where prices are shown excluding tax. This changes how you calculate and think about margin in the Netherlands.
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#EFF6FF] rounded-lg flex items-center justify-center shrink-0">
                  <Info size={15} className="text-[#1D4ED8]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">BTW is included in listed price — not added at checkout</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Dutch listings show prices with BTW already included. A €23.99 product has BTW of €4.16 (calculated as €23.99 ÷ 1.21 × 0.21). Your actual revenue base is €19.83. Amazon referral fees are charged on the pre-BTW amount. To calculate real margin, always work from the pre-BTW price — never use the gross BTW-inclusive price as your revenue baseline or your margin calculations will overstate profit.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                  <CheckCircle size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">9% reduced BTW for food, medicines, and books</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                The Netherlands applies a 9% reduced BTW rate to food, medicines, books, and certain other categories. If your product qualifies, the BTW deduction from your gross price is smaller — a €23.99 product at 9% BTW contains only €1.99 in tax, leaving €22.00 as your pre-tax revenue versus €19.83 at 21%. Change the BTW input to 9% in the calculator if your product qualifies. This materially improves margins in eligible categories.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <ShieldAlert size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">BTW registration required for Netherlands-stored inventory</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Storing inventory in Netherlands FBA centers triggers Dutch VAT registration requirements. You must register with the Belastingdienst (Dutch Tax Authority) and file quarterly BTW returns. Using EFN (European Fulfillment Network) from German FBA centers to serve Dutch customers avoids this requirement but adds EUR 1.20 to 2.40 per unit in EFN surcharge. Budget EUR 300 to 600 per year for Dutch VAT compliance if using Netherlands-based FBA, or factor in EFN surcharges for the EFN route.
              </p>
            </div>
          </div>
        </section>

        {/* Fee Reference */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Amazon Netherlands Fee Structure</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Complete reference for Amazon Netherlands referral fees, FBA rates, and BTW by product type.
          </p>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl overflow-hidden mb-6">
            <div className="px-5 py-3 bg-[#F2F4F8] border-b border-[#E6ECF2]">
              <p className="text-xs font-700 text-[#0B1F33] uppercase tracking-wide">Amazon Netherlands Referral Fees by Category</p>
            </div>
            <div className="divide-y divide-[#F2F4F8]">
              {[
                { cat: 'Electronics', fee: '7%', note: 'Lowest rate — CE marking required for all electronics' },
                { cat: 'Food & Grocery', fee: '7%', note: '9% BTW applies — most margin-favorable combination' },
                { cat: 'Beauty & Health', fee: '8%', note: 'WEEE registration may apply for personal care devices' },
                { cat: 'Fashion & Apparel', fee: '15%', note: 'Lower than some EU markets — Dutch fashion market growing' },
                { cat: 'Home & Kitchen, Books, Toys, Sports, Garden, Office', fee: '15%', note: 'Standard EU rate — strongest volume categories on amazon.nl' },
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
              <h3 className="font-600 text-[#0B1F33] text-sm mb-3">European FBA Fees (Netherlands, 2026)</h3>
              <div className="space-y-2">
                {[
                  { size: 'Small standard (up to 400g)', fee: '€2.40–2.85' },
                  { size: 'Medium standard (up to 3kg)', fee: '€2.85–4.00' },
                  { size: 'Large standard (up to 12kg)', fee: '€4.00–5.50' },
                  { size: 'EFN surcharge (from DE)', fee: '€1.20–2.40' },
                ].map((t, i) => (
                  <div key={i} className="flex items-center justify-between py-1.5 border-b border-[#F2F4F8] last:border-0">
                    <span className="text-sm text-[#334E68] font-500">{t.size}</span>
                    <span className="text-sm font-700 text-[#D97706]">{t.fee}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#8CA9C0] mt-3">Dutch FCs in Rozenburg and Almere. Next-day delivery to 97% of Netherlands with Prime.</p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <h3 className="font-600 text-[#0B1F33] text-sm mb-3">BTW Rates by Product Type</h3>
              <div className="space-y-2">
                {[
                  { type: 'Standard consumer goods', rate: '21%' },
                  { type: 'Food and non-alcoholic drinks', rate: '9%' },
                  { type: 'Medicines and pharmaceuticals', rate: '9%' },
                  { type: 'Books and newspapers', rate: '9%' },
                  { type: 'Alcohol and tobacco', rate: '21% + excise' },
                ].map((t, i) => (
                  <div key={i} className="flex items-center justify-between py-1.5 border-b border-[#F2F4F8] last:border-0">
                    <span className="text-sm text-[#334E68] font-500">{t.type}</span>
                    <span className={`text-sm font-700 ${t.rate === '9%' ? 'text-[#059669]' : 'text-[#0B1F33]'}`}>{t.rate}</span>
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
            Common questions from sellers evaluating Amazon Netherlands profitability, BTW, EPR compliance, and EU expansion strategy.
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
              { label: 'Amazon Germany Profit Calculator', href: '/amazon-profit-calculator/germany', desc: '19% MwSt, EUR, largest EU marketplace' },
              { label: 'Amazon Spain Profit Calculator', href: '/amazon-profit-calculator/spain', desc: '21% IVA, EUR, growing southern EU market' },
              { label: 'Amazon Italy Profit Calculator', href: '/amazon-profit-calculator/italy', desc: '22% IVA, EUR, Mediterranean consumer market' },
              { label: 'Amazon UK Profit Calculator', href: '/amazon-profit-calculator/uk', desc: '20% VAT, GBP, post-Brexit largest EU-adjacent market' },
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
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-2">Need Help Improving Your Amazon Netherlands Profit?</h2>
            <p className="text-sm text-[#5E7F99] leading-relaxed max-w-xl mx-auto">
              EcomGrow EU expansion specialists help Amazon sellers plan Netherlands market entry — from Dutch VAT registration and bol.com strategy to EPR compliance and Pan-EU FBA setup. Request a profit audit for your Netherlands expansion.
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
