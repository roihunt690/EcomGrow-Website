import {
  ArrowRight, CheckCircle, AlertTriangle, TrendingUp,
  BarChart2, Package, Info, XCircle, MapPin
} from 'lucide-react';
import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { Link } from '../../router';
import { AmazonCountryCalculator } from '../../components/AmazonCountryCalculator';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';

const CATEGORIES = [
  { label: 'Electronics', referralFee: 8 },
  { label: 'Apparel & Fashion', referralFee: 17 },
  { label: 'Home & Kitchen', referralFee: 15 },
  { label: 'Beauty & Personal Care', referralFee: 8 },
  { label: 'Books', referralFee: 15 },
  { label: 'Toys & Games', referralFee: 15 },
  { label: 'Sports & Outdoors', referralFee: 15 },
  { label: 'Grocery & Gourmet', referralFee: 8 },
  { label: 'Baby Products', referralFee: 8 },
  { label: 'Automotive', referralFee: 12 },
];

const FAQ_ITEMS = [
  {
    q: 'What taxes apply to Amazon Canada sellers?',
    a: "Amazon Canada sellers must consider federal GST (5%) and HST (up to 15% depending on province). Ontario is 13%, Nova Scotia and New Brunswick are 15%, and British Columbia charges 5% GST plus 7% PST separately. Amazon acts as a marketplace facilitator and collects and remits sales taxes on behalf of most sellers, but sellers with over CAD $30,000 annual revenue must register for GST/HST independently.",
  },
  {
    q: 'What are Amazon Canada FBA fees?',
    a: "Amazon Canada FBA fees are denominated in CAD. Small standard items cost approximately CAD $4.50 to $6.00 per unit. Medium items range from CAD $6.00 to $9.00. Monthly storage fees run approximately CAD $0.98 to $2.40 per cubic foot depending on season. Fees are roughly 15 to 20% higher than US fees when converted to USD, reflecting Canada's higher logistics costs and lower fulfillment volume.",
  },
  {
    q: 'Do US sellers need a separate Canadian business entity?',
    a: "No. US-based sellers do not need a Canadian business entity to sell on amazon.ca. You will need a Canadian GST/HST registration number once revenue exceeds CAD $30,000, a CAD bank account or use of Amazon's currency converter, and compliance with Canadian product standards. Electronics require CSA certification and health products must meet Health Canada requirements.",
  },
  {
    q: 'How does CUSMA affect Amazon Canada sellers?',
    a: "CUSMA (formerly NAFTA) allows most US-manufactured or US-sourced goods to enter Canada duty-free, provided they meet rules of origin. Products manufactured in China or other non-CUSMA countries are subject to Canadian import duties. For FBA sellers shipping inventory from US warehouses to Canadian fulfillment centers, Amazon handles customs clearance on your behalf at the time the inventory crosses the border.",
  },
  {
    q: 'What is the Amazon Canada de minimis threshold?',
    a: "Canada's de minimis threshold is CAD $150, meaning goods valued below that shipped from outside Canada are exempt from customs duty. However, GST and HST still apply regardless of value. For FBA sellers, this threshold does not apply — inventory shipped in bulk to Canadian fulfillment centers is imported commercially, with full duty and tax assessment at the time of the shipment.",
  },
  {
    q: 'How competitive is Amazon Canada vs Amazon US?',
    a: "Amazon Canada is significantly less competitive than the US. In most categories, listing competition density is 40 to 60% lower. This allows premium pricing that partially offsets higher per-unit FBA fees. The Canadian addressable market is roughly one tenth the size of the US, so sales volume expectations must be calibrated accordingly — but the lower competition makes it easier to rank and win the Buy Box.",
  },
  {
    q: 'What are the strongest categories on Amazon Canada?',
    a: "Home and Garden, Electronics, Sports and Outdoors (including winter sports), Baby Products, and Health and Beauty are the strongest categories. French-speaking Quebec has 8.5 million consumers and requires French-language listings under Bill 96, which mandates French in commercial communications. Sellers targeting Quebec must ensure product titles and descriptions include French versions.",
  },
  {
    q: 'What is a realistic profit margin target for Amazon Canada?',
    a: "Target 25% or more net margin before advertising on Amazon Canada. The CAD to USD exchange rate (historically 0.70 to 0.80) means US-based sellers face currency conversion losses when withdrawing earnings. Model a scenario where CAD depreciates 20% to understand your worst-case USD return. Net margins of 18 to 22% before advertising are considered viable for most categories.",
  },
];

const SCHEMA_DATA = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ecomgrow.in/' },
      { '@type': 'ListItem', position: 2, name: 'Amazon Profit Calculator', item: 'https://ecomgrow.in/amazon-profit-calculator' },
      { '@type': 'ListItem', position: 3, name: 'Canada', item: 'https://ecomgrow.in/amazon-profit-calculator/canada' },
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

export function CanadaCalculator() {
  return (
    <>
      <SEOHead
        title="Amazon Canada Profit Calculator | FBA Fees, GST/HST Tax & Seller Margin Tool 2026"
        description="Use this Amazon Canada Profit Calculator to calculate real profit after Amazon fees, GST/HST taxes, shipping, and advertising in CAD. Built for Amazon Canada sellers."
        canonical="https://ecomgrow.in/amazon-profit-calculator/canada"
        keywords="amazon canada profit calculator, amazon.ca fba calculator, amazon canada gst hst calculator, amazon canada seller profit, amazon canada fees, amazon canada margin calculator"
        schema={SCHEMA_DATA}
      />

      {/* Hero */}
      <section className="bg-[#F2F4F8] py-10 border-b border-[#E6ECF2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Breadcrumb items={[
            { label: 'Amazon Profit Calculator', href: '/amazon-profit-calculator' },
            { label: 'Canada', href: '/amazon-profit-calculator/canada' },
          ]} />
          <div className="mt-4 max-w-3xl">
            <div className="flex flex-wrap gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 bg-[#DC2626] text-white text-xs font-600 px-3 py-1.5 rounded-full">
                amazon.ca &middot; CAD
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] text-xs font-600 px-3 py-1.5 rounded-full">
                GST / HST taxes
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] text-xs font-600 px-3 py-1.5 rounded-full">
                CUSMA trade advantage
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-800 text-[#0B1F33] mb-4 leading-tight">
              Amazon Canada Profit Calculator
            </h1>
            <p className="text-base sm:text-lg text-[#334E68] leading-relaxed mb-4">
              Use this Amazon Canada Profit Calculator to calculate your real profit after Amazon fees, GST/HST taxes, shipping, and advertising costs. This tool helps you understand if your product is profitable before selling on Amazon Canada.
            </p>
            <p className="text-sm text-[#5E7F99] leading-relaxed mb-6 max-w-2xl">
              Canada is the easiest international expansion for US sellers — shared language, adjacent geography, and CUSMA trade benefits. But Canada's multi-province tax structure, CAD currency dynamics, and product compliance rules demand separate profit modeling before launch.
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
            countryKey="canada"
            currencySymbol="CA$"
            currencyCode="CAD"
            defaultInputs={{
              sellingPrice: 34.99,
              productCost: 9,
              shippingCost: 3,
              referralFeePercent: 15,
              fbaFulfillmentFee: 5.5,
              storageFee: 0.6,
              vatGstPercent: 13,
              advertisingCost: 3.5,
              returnRatePercent: 4,
            }}
            categories={CATEGORIES}
            vatLabel="HST/GST (avg)"
          />
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-16">

        {/* Example Explanation */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Understanding the Default Example</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            The default inputs show a product listed at CA$34.99 with realistic Canada-specific costs. Here is what the numbers mean for your decision.
          </p>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl overflow-hidden mb-5">
            <div className="bg-[#0B1F33] px-5 py-3">
              <p className="text-white font-600 text-sm">Default example: Home & Kitchen product at CA$34.99</p>
            </div>
            <div className="divide-y divide-[#F2F4F8]">
              {[
                { label: 'Selling price', value: 'CA$34.99', type: 'neutral' },
                { label: 'HST/GST (13% — Ontario rate)', value: '− CA$4.55', type: 'deduct', note: 'Amazon collects and remits, reduces net revenue' },
                { label: 'Amazon referral fee (15%)', value: '− CA$5.25', type: 'deduct' },
                { label: 'FBA fulfillment fee', value: '− CA$5.50', type: 'deduct' },
                { label: 'Product cost', value: '− CA$9.00', type: 'deduct' },
                { label: 'Inbound shipping', value: '− CA$3.00', type: 'deduct' },
                { label: 'Advertising cost', value: '− CA$3.50', type: 'deduct' },
                { label: 'Storage fee', value: '− CA$0.60', type: 'deduct' },
                { label: 'Estimated net profit', value: '~ CA$3.25', type: 'profit' },
              ].map((row, i) => (
                <div key={i} className={`flex items-center justify-between px-5 py-3 ${row.type === 'profit' ? 'bg-[#ECFDF5]' : row.type === 'loss' ? 'bg-[#FEF2F2]' : ''}`}>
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
              This example yields approximately 9.3% profit margin — a low-margin business. Any increase in FBA fees, advertising, or currency fluctuation can push this into a loss. Sellers should aim for 20%+ margin before advertising to have a viable Canada product.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: 'Profit Margin', value: '~9.3%', sub: 'Low — needs improvement', color: 'bg-[#FFFBEB] border-[#FDE68A]', textColor: 'text-[#D97706]' },
              { label: 'Target Margin', value: '20–25%', sub: 'Minimum viable for Canada', color: 'bg-[#ECFDF5] border-[#A7F3D0]', textColor: 'text-[#059669]' },
              { label: 'Total Cost/Fees', value: 'CA$31.40', sub: 'Out of CA$34.99 revenue', color: 'bg-[#EFF6FF] border-[#BFDBFE]', textColor: 'text-[#1D4ED8]' },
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
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">How to Use the Amazon Canada Profit Calculator</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Follow these steps to get an accurate net profit estimate for your amazon.ca product. Each input reflects a real cost that affects your margin.
          </p>
          <div className="space-y-3">
            {[
              {
                step: '1',
                title: 'Enter your selling price in CAD',
                desc: 'This is the full price a customer pays on amazon.ca. Many US sellers price Canada listings 15 to 25% above their US price to account for higher FBA fees and currency conversion. Do not simply convert your USD price — model the CAD price you plan to actually charge.',
              },
              {
                step: '2',
                title: 'Enter your product cost',
                desc: 'Include your full cost to acquire or manufacture the product. If you are importing from the US, factor in any applicable duties under CUSMA rules of origin. Products manufactured outside North America may face Canadian import duties of 5 to 20%.',
              },
              {
                step: '3',
                title: 'Enter inbound shipping cost',
                desc: 'The cost to ship inventory to Amazon Canada FBA centers, primarily located in Ontario (Mississauga, Brampton) and British Columbia (Surrey). Shipping from US to Canadian FBA is efficient but includes cross-border documentation. Budget approximately CA$1 to $4 per unit for small to medium items.',
              },
              {
                step: '4',
                title: 'Set the HST/GST rate',
                desc: 'The default is 13%, reflecting Ontario HST. If most of your sales are in provinces with lower rates (e.g., 5% GST in Alberta), adjust this input down. If you sell heavily into Nova Scotia or Newfoundland (15% HST), adjust up. Amazon collects and remits this on your behalf but it reduces your effective net revenue.',
              },
              {
                step: '5',
                title: 'Select your category and referral fee',
                desc: 'Choose your product category — the referral fee auto-fills. Electronics, beauty, grocery, and baby are 8%. Apparel is 17%. Most other categories are 15%. The referral fee is applied to the full CAD selling price including any shipping charges.',
              },
              {
                step: '6',
                title: 'Enter FBA fulfillment fee',
                desc: 'Amazon Canada FBA fees are higher than US fees per unit. Small standard items are approximately CA$4.50 to $6.00. Medium items run CA$6.00 to $9.00. Check your specific product dimensions against Amazon Canada\'s current fee schedule and enter the accurate amount.',
              },
              {
                step: '7',
                title: 'Add advertising spend and review result',
                desc: 'Enter your estimated advertising cost per unit. Canada CPCs are lower than the US — typically 30 to 50% lower — making Canada advertising more efficient. Once all inputs are set, check your net profit and margin. If margin is below 15%, reconsider pricing before launching.',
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
            Your net profit output tells you more than just a number. Here is how to read the result and decide what to do next.
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FEF2F2] rounded-lg flex items-center justify-center shrink-0">
                  <XCircle size={15} className="text-[#DC2626]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">If net profit is negative — do not launch yet</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                A negative result means your costs exceed revenue after fees and taxes. This often happens when sellers transfer their US price to Canada without accounting for higher FBA fees or the 13 to 15% HST. Increase the CAD selling price, reduce product cost, or find a lower-cost inbound shipping option before proceeding.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <AlertTriangle size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">If margin is below 15% — low-margin risk</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Low margins disappear quickly when advertising, return rates, or currency fluctuations hit. On Amazon Canada, even small CAD depreciation against the USD will reduce your real USD profit. A margin below 15% before advertising leaves no room for Sponsored Products campaigns, which are essential for ranking in Canada. Adjust pricing or costs before investing in advertising.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                  <CheckCircle size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">If margin is 20% or above — a viable Canada product</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                A 20%+ pre-advertising margin provides room for Sponsored Product campaigns (typically 8 to 12% of revenue for Canada launches) while still returning profit. At this margin level, model your USD return at a conservative CAD/USD rate of 0.70 to confirm the product is worth adding Canadian FBA inventory. If it still looks good, Canada is a low-risk expansion.
              </p>
            </div>
            <div className="bg-[#EAF4FD] border border-[#B3D6EF] rounded-xl p-5">
              <div className="flex items-start gap-3">
                <Info size={14} className="text-[#0284C7] shrink-0 mt-0.5" />
                <p className="text-sm text-[#0C4A6E] leading-relaxed">
                  Always model your Canada margin in both CAD and USD. The CAD/USD rate has ranged from 0.68 to 0.90 in recent years. A product with 20% CAD margin converts to approximately 14 to 17% USD margin after currency conversion — plan accordingly before committing to Canadian FBA inventory.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Fee Structure */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Amazon Canada Fee Structure</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Understanding the fee components helps you identify where margin is being lost and which costs can be optimized.
          </p>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl overflow-hidden mb-6">
            <div className="px-5 py-3 bg-[#F2F4F8] border-b border-[#E6ECF2]">
              <p className="text-xs font-700 text-[#0B1F33] uppercase tracking-wide">Amazon Canada Referral Fees by Category</p>
            </div>
            <div className="divide-y divide-[#F2F4F8]">
              {[
                { cat: 'Electronics', fee: '8%', note: 'Lower fee to stay competitive with Best Buy Canada' },
                { cat: 'Beauty & Personal Care', fee: '8%', note: 'Same as US rate' },
                { cat: 'Grocery & Gourmet', fee: '8%', note: 'Lower to support grocery expansion' },
                { cat: 'Baby Products', fee: '8%', note: 'Reduced fee category' },
                { cat: 'Apparel & Fashion', fee: '17%', note: 'Highest rate — factor this into fashion pricing' },
                { cat: 'Home, Kitchen, Sports, Books, Toys', fee: '15%', note: 'Standard rate for most categories' },
                { cat: 'Automotive', fee: '12%', note: 'Mid-tier rate' },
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
              <h3 className="font-600 text-[#0B1F33] text-sm mb-3">Canada Tax by Province</h3>
              <div className="space-y-2">
                {[
                  { province: 'Ontario', rate: '13% HST' },
                  { province: 'BC', rate: '5% GST + 7% PST' },
                  { province: 'Quebec', rate: '5% GST + 9.975% QST' },
                  { province: 'Nova Scotia / NB / PEI / NL', rate: '15% HST' },
                  { province: 'Alberta', rate: '5% GST only' },
                ].map((t, i) => (
                  <div key={i} className="flex items-center justify-between py-1.5 border-b border-[#F2F4F8] last:border-0">
                    <span className="text-sm text-[#334E68] font-500">{t.province}</span>
                    <span className="text-sm font-700 text-[#0B1F33]">{t.rate}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <h3 className="font-600 text-[#0B1F33] text-sm mb-3">GST/HST Registration Rules</h3>
              <p className="text-sm text-[#5E7F99] leading-relaxed mb-3">
                Registration is mandatory once revenue exceeds CAD $30,000. Amazon remits taxes for marketplace sales, but you still need a GST/HST number for business-to-business invoicing and any direct sales.
              </p>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Quebec's QST has separate registration requirements. French-language listing compliance under Bill 96 applies to any commercial communication targeting Quebec consumers, including product titles and descriptions.
              </p>
            </div>
          </div>
        </section>

        {/* Cross-Border Opportunities */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Canada as a Cross-Border Expansion Opportunity</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Canada is consistently the first international marketplace recommended for US-based Amazon sellers. Here is why — and what to watch for.
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                  <TrendingUp size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Lower competition, easier Buy Box wins</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Competition on amazon.ca is 40 to 60% lower than the equivalent US category. Many US sellers ignore Canada, leaving profitable niches underserved. With Amazon's North America Unified Account, you can list on amazon.ca by extending existing US listings — the incremental effort is minimal once you have US FBA operations running.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#EFF6FF] rounded-lg flex items-center justify-center shrink-0">
                  <Package size={15} className="text-[#0284C7]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">CUSMA and cross-border logistics</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Products manufactured in the US or meeting CUSMA rules of origin enter Canada duty-free. Amazon handles customs clearance when you ship FBA inventory to Canadian fulfillment centers. The main FBA warehouses are in Mississauga (Ontario) and Surrey (British Columbia), covering east and west Canada respectively.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <MapPin size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Quebec compliance — French language requirements</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Quebec (8.5 million consumers) is a significant market but requires French-language product listings under Bill 96. Product titles, descriptions, and key attributes must be available in French. Many sellers create bilingual listings to capture Quebec demand without creating separate ASINs. Neglecting this leaves a meaningful portion of Canada sales untapped.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Frequently Asked Questions</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Common questions from sellers evaluating Amazon Canada profitability, taxes, and market entry.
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
            Compare fees and margins across Amazon marketplaces worldwide.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { label: 'Amazon US Profit Calculator', href: '/amazon-profit-calculator/us', desc: 'No federal sales tax, largest marketplace' },
              { label: 'Amazon UK Profit Calculator', href: '/amazon-profit-calculator/uk', desc: '20% VAT, GBP, post-Brexit fee structure' },
              { label: 'Amazon UAE Profit Calculator', href: '/amazon-profit-calculator/uae', desc: '5% VAT, AED, growing Gulf market' },
              { label: 'Amazon Brazil Profit Calculator', href: '/amazon-profit-calculator/brazil', desc: 'ICMS 30%+ tax burden, BRL currency' },
              { label: 'Amazon Australia Profit Calculator', href: '/amazon-profit-calculator/australia', desc: 'GST 10%, AUD, English-speaking market' },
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
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-2">Need Help Improving Your Amazon Canada Profit?</h2>
            <p className="text-sm text-[#5E7F99] leading-relaxed max-w-xl mx-auto">
              EcomGrow helps Amazon sellers optimize pricing for CAD markets, navigate GST/HST compliance, and build sustainable profit models for Canada expansion. Request a detailed profit audit.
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
