import {
  ArrowRight, CheckCircle, AlertTriangle, Info,
  XCircle, TrendingUp, Package, Receipt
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
  { label: 'Beauty & Cosmetics', referralFee: 8 },
  { label: 'Books', referralFee: 15 },
  { label: 'Toys & Games', referralFee: 15 },
  { label: 'Sports & Outdoors', referralFee: 15 },
  { label: 'Grocery & Food', referralFee: 7 },
  { label: 'Garden & DIY', referralFee: 15 },
  { label: 'Luxury & Watches', referralFee: 13 },
];

const FAQ_ITEMS = [
  {
    q: 'What is TVA and how does it affect Amazon France sellers?',
    a: "TVA (Taxe sur la Valeur Ajoutée) is France's VAT at a standard rate of 20%. It is included in the product price, so a €22.99 listing contains roughly €3.83 in TVA. Sellers must remit TVA to French tax authorities — this is not additional profit. Under the EU OSS scheme, cross-border EU sellers can register once and remit VAT for all EU B2C sales through a single filing, rather than registering separately in each country.",
  },
  {
    q: 'What are the French product compliance requirements for Amazon sellers?',
    a: "Products must comply with French consumer labeling laws requiring French-language instructions, warnings, and legal notices. Electronics need CE marking and DEEE registration. Cosmetics and food require notification to French authorities. France also enforces specific regulations for children's products, textile labeling (fiber composition in French), and chemical content under REACH. Non-compliant products can be removed from amazon.fr without notice.",
  },
  {
    q: 'How does Amazon France compare to Amazon Germany?',
    a: "Amazon France is the second-largest EU marketplace after Germany, with approximately €7 to €8 billion in annual third-party sales. Seller competition density is lower than Germany in many categories, making France an attractive second EU market. French consumers prefer French-language listings and local seller communication, which creates a natural barrier that limits competition from non-French-speaking sellers.",
  },
  {
    q: 'Do I need French-language listings to succeed on Amazon France?',
    a: "Yes. French consumer law (the Toubon Law) requires commercial communications in France to be in French. Amazon france requires French titles, bullet points, and descriptions. Listings without proper French translation see significantly lower conversion rates. Customer service inquiries must also be answered in French within Amazon's SLA. Professional translation of key listings is essential for amazon.fr success.",
  },
  {
    q: "What is France's EPR requirement for Amazon sellers?",
    a: "France has mandatory EPR (Extended Producer Responsibility) registration for sellers selling packaged products, electronics, textiles, and furniture. You must register with an approved French eco-organism and pay annual contribution fees. For packaging, this means registering with Citeo (approximately €100 to €500/year for small sellers). For electronics, ECOLOGIC or similar bodies charge €200 to €800/year. Failure to register can result in Amazon suspending your French listings.",
  },
  {
    q: 'What categories perform best on Amazon France?',
    a: "Books, Beauty and Cosmetics, Home and Garden, Electronics, and Automotive are the strongest categories. France's beauty culture allows premium pricing — well-positioned skincare and cosmetics products can command 30 to 50% price premiums versus UK or Germany. French consumers are review-sensitive and quality-driven, rewarding sellers who invest in strong French-language A+ Content and product positioning.",
  },
  {
    q: 'How do French seasonal events affect sales patterns?',
    a: "Key French retail events include la Rentrée (back to school, September), Soldes d'hiver (January winter sales), Soldes d'été (June/July summer sales), and Christmas. Amazon France sees major sales spikes during these periods. Plan inventory 8 to 12 weeks ahead of major events. Fête des Mères (Mother's Day) and Noël are especially strong for gift categories including beauty, books, and home products.",
  },
  {
    q: 'What is a realistic profit margin target for Amazon France?',
    a: "Target 20 to 28% net margin before advertising. French advertising CPCs are lower than Germany and the UK, making France margin-friendly for sellers who invest in SEO and listing quality. After Sponsored Products spend (typically 8 to 12% of revenue for new listings), a 12 to 18% final margin is sustainable. The default example on this calculator shows only 4% margin — that is too low and needs cost or price adjustment before launch.",
  },
];

const SCHEMA_DATA = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ecomgrow.in/' },
      { '@type': 'ListItem', position: 2, name: 'Amazon Profit Calculator', item: 'https://ecomgrow.in/amazon-profit-calculator' },
      { '@type': 'ListItem', position: 3, name: 'France', item: 'https://ecomgrow.in/amazon-profit-calculator/france' },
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

export function FranceCalculator() {
  return (
    <>
      <SEOHead
        title="Amazon France Profit Calculator | FBA Fees, TVA Tax & Seller Margin Tool 2026"
        description="Use this Amazon France Profit Calculator to calculate real profit after Amazon fees, TVA (20%), EPR costs, shipping, and advertising. Built for amazon.fr sellers."
        canonical="https://ecomgrow.in/amazon-profit-calculator/france"
        keywords="amazon france profit calculator, amazon.fr fba calculator, amazon france tva calculator, amazon france seller profit, amazon france fees, amazon france margin calculator"
        schema={SCHEMA_DATA}
      />

      {/* Hero */}
      <section className="bg-[#F2F4F8] py-10 border-b border-[#E6ECF2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Breadcrumb items={[
            { label: 'Amazon Profit Calculator', href: '/amazon-profit-calculator' },
            { label: 'France', href: '/amazon-profit-calculator/france' },
          ]} />
          <div className="mt-4 max-w-3xl">
            <div className="flex flex-wrap gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 bg-[#1D4ED8] text-white text-xs font-600 px-3 py-1.5 rounded-full">
                amazon.fr &middot; EUR
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] text-xs font-600 px-3 py-1.5 rounded-full">
                TVA 20%
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#FFFBEB] text-[#D97706] border border-[#FDE68A] text-xs font-600 px-3 py-1.5 rounded-full">
                EPR mandatory
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-800 text-[#0B1F33] mb-4 leading-tight">
              Amazon France Profit Calculator
            </h1>
            <p className="text-base sm:text-lg text-[#334E68] leading-relaxed mb-4">
              Use this Amazon France Profit Calculator to calculate your real profit after Amazon fees, TVA (20%), shipping, and advertising costs. This helps you understand if your product is profitable before selling on Amazon France.
            </p>
            <p className="text-sm text-[#5E7F99] leading-relaxed mb-6 max-w-2xl">
              France is the second-largest Amazon marketplace in Europe — 67 million consumers with strong purchasing power. But TVA embedded in prices, mandatory EPR compliance, and French-language listing requirements create hidden costs that erode margins for sellers who do not plan ahead.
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
            countryKey="france"
            currencySymbol="€"
            currencyCode="EUR"
            defaultInputs={{
              sellingPrice: 22.99,
              productCost: 6.5,
              shippingCost: 1.8,
              referralFeePercent: 15,
              fbaFulfillmentFee: 2.9,
              storageFee: 0.38,
              vatGstPercent: 20,
              advertisingCost: 2.2,
              returnRatePercent: 5,
            }}
            categories={CATEGORIES}
            vatLabel="TVA (20%)"
          />
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-16">

        {/* Example Explanation */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Understanding the Default Example</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            The default inputs show a Home and Kitchen product at €22.99. Here is a step-by-step breakdown of what happens to that revenue before profit.
          </p>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl overflow-hidden mb-5">
            <div className="bg-[#0B1F33] px-5 py-3">
              <p className="text-white font-600 text-sm">Default example: Home & Kitchen product at €22.99</p>
            </div>
            <div className="divide-y divide-[#F2F4F8]">
              {[
                { label: 'Selling price (TVA-inclusive)', value: '€22.99', type: 'neutral' },
                { label: 'TVA (20% embedded in price)', value: '− €3.83', type: 'deduct', note: 'Remitted to French tax authority — not your revenue' },
                { label: 'Amazon referral fee (15%)', value: '− €3.45', type: 'deduct' },
                { label: 'FBA fulfillment fee', value: '− €2.90', type: 'deduct' },
                { label: 'Product cost', value: '− €6.50', type: 'deduct' },
                { label: 'Inbound shipping', value: '− €1.80', type: 'deduct' },
                { label: 'Advertising cost', value: '− €2.20', type: 'deduct' },
                { label: 'Storage fee', value: '− €0.38', type: 'deduct' },
                { label: 'Estimated net profit', value: '~ €0.92', type: 'profit' },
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
              This example yields approximately 4% profit margin — extremely low. TVA alone removes €3.83 from a €22.99 product. Any increase in advertising spend, returns, or storage will push this negative. Sellers must improve pricing or reduce costs before launching on amazon.fr.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: 'Profit Margin', value: '~4%', sub: 'Very low — high risk', color: 'bg-[#FEF2F2] border-[#FECACA]', textColor: 'text-[#DC2626]' },
              { label: 'Target Margin', value: '20–28%', sub: 'Viable range for France', color: 'bg-[#ECFDF5] border-[#A7F3D0]', textColor: 'text-[#059669]' },
              { label: 'TVA Taken Out', value: '€3.83', sub: 'Out of €22.99 selling price', color: 'bg-[#EFF6FF] border-[#BFDBFE]', textColor: 'text-[#1D4ED8]' },
            ].map((card, i) => (
              <div key={i} className={`border rounded-xl p-4 ${card.color}`}>
                <div className="text-xs font-600 text-[#5E7F99] uppercase tracking-wide mb-1">{card.label}</div>
                <div className={`text-xl font-700 ${card.textColor} mb-0.5`}>{card.value}</div>
                <div className="text-xs text-[#8CA9C0]">{card.sub}</div>
              </div>
            ))}
          </div>
        </section>

        {/* TVA Impact */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Understanding TVA Impact on Profit</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            TVA is one of the most commonly misunderstood parts of Amazon France profit calculations. Here is how it works and why it matters.
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#EFF6FF] rounded-lg flex items-center justify-center shrink-0">
                  <Receipt size={15} className="text-[#1D4ED8]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">TVA is included in the price — it is not additional revenue</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                When a customer pays €22.99 on amazon.fr, that price already includes 20% TVA. The TVA portion is calculated as: price × (20 / 120) = €3.83. This means your actual net revenue is only €19.16. The TVA must be collected and remitted to the French tax authorities. You cannot spend it. Sellers who calculate margins on the gross €22.99 price are systematically overestimating profitability.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <Info size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Gross price vs net-of-TVA price</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                The gross price is what the customer pays. The net-of-TVA price is your actual revenue base for margin calculations. At 20% TVA, every €100 gross revenue is only €83.33 net. Amazon's referral fee and FBA fees are charged on the gross price — meaning fees are effectively calculated on money you will never keep. This double compression is why France requires higher gross pricing than non-TVA markets to achieve the same net margin.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                  <TrendingUp size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">How to price correctly for France</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                To hit a 20% net margin on a product with €7 total cost and €5 in fees, your net-of-TVA revenue needs to be at least €15. To arrive at €15 net, you need a gross price of €15 × 1.20 = €18 minimum. Most sellers add 25 to 35% to their product cost as a starting price and then back-calculate to verify margin covers TVA, referral fees, FBA, and advertising. Use this calculator to verify before committing to a France launch.
              </p>
            </div>
            <div className="bg-[#EAF4FD] border border-[#B3D6EF] rounded-xl p-4 flex items-start gap-3">
              <Info size={14} className="text-[#0284C7] shrink-0 mt-0.5" />
              <p className="text-sm text-[#0C4A6E] leading-relaxed">
                If you are a non-EU seller, you may be able to reclaim input VAT on business costs. However, VAT reclaim processes for non-EU businesses are complex and slow. Most small sellers do not pursue it — the compliance cost exceeds the benefit at low volumes.
              </p>
            </div>
          </div>
        </section>

        {/* How to Use */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">How to Use the Amazon France Profit Calculator</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Follow these steps to get an accurate net profit estimate for your amazon.fr product.
          </p>
          <div className="space-y-3">
            {[
              {
                step: '1',
                title: 'Enter your selling price in EUR',
                desc: 'Use the price you plan to charge on amazon.fr — this is the TVA-inclusive price your customer pays. French consumers are quality-sensitive and often willing to pay more than German or UK shoppers for well-positioned products. Do not automatically mirror your UK or Germany price — model France separately.',
              },
              {
                step: '2',
                title: 'Enter your product cost',
                desc: 'Include the full landed cost of the product — manufacturing or sourcing cost, plus any import duties if shipping from outside the EU. Products manufactured outside the EU are subject to EU customs duties at the border. EU-origin goods move freely within the EU, so no additional duty applies if you already have stock in Germany or Poland.',
              },
              {
                step: '3',
                title: 'Enter inbound shipping cost',
                desc: 'The cost to move inventory to Amazon France FBA centers, primarily in Bretigny-sur-Orge (near Paris). If shipping from Pan-EU inventory already in Germany or Spain, inbound costs are minimal. If shipping from the UK (post-Brexit), factor in both duty and shipping separately.',
              },
              {
                step: '4',
                title: 'Set TVA to 20%',
                desc: 'The default is 20%, which is the standard French TVA rate applying to most consumer goods. Some categories have reduced rates: food products are 5.5%, medicines are 2.1%, and cultural goods like books are 5.5%. If your product qualifies for a reduced rate, lower this input accordingly.',
              },
              {
                step: '5',
                title: 'Select category and referral fee',
                desc: 'Choose your category — the referral fee auto-fills. Electronics and food are 7%, beauty is 8%, luxury goods are 13%, and most other categories are 15%. Fashion is 15% and is one of the highest-volume categories on amazon.fr.',
              },
              {
                step: '6',
                title: 'Add EPR and compliance costs',
                desc: 'EPR compliance (Citeo for packaging, ECOLOGIC for electronics) adds €100 to €800/year depending on category and volume. Divide your annual EPR cost by expected annual units to arrive at a per-unit EPR cost, then add this to your product cost input.',
              },
              {
                step: '7',
                title: 'Add advertising and review result',
                desc: 'French Sponsored Products CPCs are typically lower than Germany or the UK — budget 8 to 10% of selling price for new listings. Review the net profit output. If margin is below 15% before advertising, adjust your selling price upward or reduce product costs before launching.',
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
            Your net profit result tells you whether the product is ready to launch in France. Here is how to interpret each outcome.
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FEF2F2] rounded-lg flex items-center justify-center shrink-0">
                  <XCircle size={15} className="text-[#DC2626]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">If net profit is negative or below 5% — do not launch yet</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                The default France example shows only 4% margin — this is already at the edge of viability. Negative or near-zero margins leave no buffer for higher-than-expected return rates (French return rates can reach 8 to 10% in fashion and electronics), storage cost spikes, or advertising underperformance. Increase the selling price, reduce product cost, or find a lower-cost supplier before investing in French FBA inventory.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <AlertTriangle size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">If margin is 5–15% — low-margin risk zone</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                This range leaves little room for advertising. Without Sponsored Products, new listings in France will take 6 to 12 months to rank organically. A 5 to 15% margin before advertising typically becomes zero or negative once you add realistic PPC spend. Control advertising tightly, focus on organic ranking tactics, and consider raising price before scaling. Do not launch pan-EU at this margin level.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                  <CheckCircle size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">If margin is 20% or above — viable for France</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                A 20%+ pre-advertising margin gives you 8 to 12% to spend on Sponsored Products during the ranking phase and still return 8 to 12% net profit. This is the minimum to sustain a France launch with advertising. Above 25%, you have room to run deals, offer coupons for review generation, and scale into Pan-EU FBA for Germany, Spain, and Italy without restructuring the economics.
              </p>
            </div>
          </div>
        </section>

        {/* Fee Structure */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Amazon France Fee Structure and EPR Compliance</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Understanding all fee components — including mandatory EPR costs most calculators skip — is essential for accurate France margin modeling.
          </p>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl overflow-hidden mb-6">
            <div className="px-5 py-3 bg-[#F2F4F8] border-b border-[#E6ECF2]">
              <p className="text-xs font-700 text-[#0B1F33] uppercase tracking-wide">Amazon France Referral Fees by Category</p>
            </div>
            <div className="divide-y divide-[#F2F4F8]">
              {[
                { cat: 'Electronics', fee: '7%', note: 'Lowest rate — highly competitive category' },
                { cat: 'Grocery & Food', fee: '7%', note: 'Reduced TVA (5.5%) also applies to food' },
                { cat: 'Beauty & Cosmetics', fee: '8%', note: 'Strong France-specific premium pricing opportunity' },
                { cat: 'Luxury & Watches', fee: '13%', note: 'Mid-tier — high ASP compensates for fee' },
                { cat: 'Fashion & Apparel', fee: '15%', note: 'High return rates (up to 15%) — model carefully' },
                { cat: 'Home, Kitchen, Books, Toys, Sports, DIY', fee: '15%', note: 'Standard rate for most categories' },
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
              <h3 className="font-600 text-[#0B1F33] text-sm mb-3">France TVA Rates by Category</h3>
              <div className="space-y-2">
                {[
                  { type: 'Standard goods', rate: '20% TVA' },
                  { type: 'Food & non-alcoholic drinks', rate: '5.5% TVA' },
                  { type: 'Books & cultural goods', rate: '5.5% TVA' },
                  { type: 'Medicines (listed)', rate: '2.1% TVA' },
                  { type: 'Restaurants', rate: '10% TVA' },
                ].map((t, i) => (
                  <div key={i} className="flex items-center justify-between py-1.5 border-b border-[#F2F4F8] last:border-0">
                    <span className="text-sm text-[#334E68] font-500">{t.type}</span>
                    <span className="text-sm font-700 text-[#0B1F33]">{t.rate}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <h3 className="font-600 text-[#0B1F33] text-sm mb-3">EPR Registration Costs (Annual)</h3>
              <div className="space-y-2">
                {[
                  { body: 'Citeo (packaging)', cost: '€100–500/yr' },
                  { body: 'ECOLOGIC (electronics)', cost: '€200–800/yr' },
                  { body: 'Re-fashion (textiles)', cost: '€80–400/yr' },
                  { body: 'Ecomeubles (furniture)', cost: '€150–600/yr' },
                ].map((t, i) => (
                  <div key={i} className="flex items-center justify-between py-1.5 border-b border-[#F2F4F8] last:border-0">
                    <span className="text-sm text-[#334E68] font-500">{t.body}</span>
                    <span className="text-sm font-700 text-[#D97706]">{t.cost}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#8CA9C0] mt-3">Amortize annual EPR cost over expected annual units to get per-unit impact.</p>
            </div>
          </div>
        </section>

        {/* France Strategy */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">France-Specific Selling Strategies</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            France rewards quality positioning. These strategies reflect how French consumer behavior differs from Germany and the UK.
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                  <TrendingUp size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">French consumers prefer quality over aggressive discounting</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Unlike UK and German shoppers where Lightning Deals and heavy couponing drive conversion, French shoppers view constant discounting as a quality signal — and not a positive one. Maintain consistent pricing and invest in strong French-language A+ Content with lifestyle imagery relevant to French culture. Quality positioning allows premium ASPs that protect your margin from TVA and fee compression.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#EFF6FF] rounded-lg flex items-center justify-center shrink-0">
                  <Package size={15} className="text-[#1D4ED8]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">French-language listings are non-negotiable</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                The Toubon Law requires commercial communications in France to be in French. Amazon enforces this — listings without French titles, bullet points, and descriptions see suppression or removal. Customer service messages in French must be answered in French within Amazon's SLA. Budget for professional translation; machine translation converts poorly for nuanced product descriptions and is visible to French shoppers.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <Info size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Pan-EU FBA makes France easy to add after Germany</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                If you are already selling on Amazon Germany with Pan-EU FBA enabled, adding France requires only translating listings and registering for EPR. Amazon routes French orders to the nearest fulfillment center automatically. Compare your Germany and France margins using the{' '}
                <Link href="/amazon-profit-calculator/germany" className="text-[#1D4ED8] underline font-500 hover:text-[#1E3A8A]">Amazon Germany Profit Calculator</Link>
                {' '}and{' '}
                <Link href="/amazon-profit-calculator/spain" className="text-[#1D4ED8] underline font-500 hover:text-[#1E3A8A]">Amazon Spain Profit Calculator</Link>
                {' '}to understand your full EU expansion economics.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Frequently Asked Questions</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Common questions from sellers evaluating Amazon France profitability, TVA, EPR, and market entry.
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
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Related EU Amazon Profit Calculators</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Compare fees and margins across European Amazon marketplaces.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { label: 'Amazon Germany Profit Calculator', href: '/amazon-profit-calculator/germany', desc: '19% MwSt, EUR, largest EU marketplace' },
              { label: 'Amazon Spain Profit Calculator', href: '/amazon-profit-calculator/spain', desc: '21% IVA, EUR, growing southern EU market' },
              { label: 'Amazon Italy Profit Calculator', href: '/amazon-profit-calculator/italy', desc: '22% IVA, EUR, strong home and fashion demand' },
              { label: 'Amazon UK Profit Calculator', href: '/amazon-profit-calculator/uk', desc: '20% VAT, GBP, post-Brexit fee structure' },
              { label: 'Amazon Netherlands Profit Calculator', href: '/amazon-profit-calculator/netherlands', desc: '21% BTW, EUR, gateway to Benelux' },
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
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-2">Need Help Improving Your Amazon France Profit?</h2>
            <p className="text-sm text-[#5E7F99] leading-relaxed max-w-xl mx-auto">
              EcomGrow helps Amazon sellers navigate TVA compliance, EPR registration, and French listing optimization. Request a detailed profit audit for your France expansion.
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
