import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { Link } from '../../router';
import { FAQ } from '../../components/FAQ';
import { CheckCircle, ChevronRight, TrendingUp, AlertTriangle, Calculator } from 'lucide-react';

const feeRows = [
  { tier: 'Small Standard', dims: 'Longest side ≤ 30cm', weight: 'Up to 225g', fee: 'Rs 29–41' },
  { tier: 'Large Standard (up to 1kg)', dims: 'Longest side ≤ 45cm', weight: 'Up to 1kg', fee: 'Rs 44' },
  { tier: 'Large Standard (1–2kg)', dims: 'Longest side ≤ 45cm', weight: '1–2kg', fee: 'Rs 51' },
  { tier: 'Large Standard (2–5kg)', dims: 'Longest side ≤ 45cm', weight: '2–5kg', fee: 'Rs 61' },
  { tier: 'Large Standard (5–8kg)', dims: 'Longest side ≤ 45cm', weight: '5–8kg', fee: 'Rs 100–180' },
  { tier: 'Heavy and Bulky', dims: 'Any side > 45cm or > 8kg', weight: 'Above 8kg', fee: 'Rs 150–400+' },
];

const referralRates = [
  { category: 'Electronics', rate: '8%' },
  { category: 'Clothing & Accessories', rate: '17%' },
  { category: 'Home & Kitchen', rate: '9%' },
  { category: 'Books', rate: '5.1%' },
  { category: 'Toys & Games', rate: '9%' },
  { category: 'Beauty & Personal Care', rate: '11–17%' },
  { category: 'Sports & Fitness', rate: '9%' },
  { category: 'Grocery', rate: '2–6%' },
];

export function AmazonFBAFeesIndiaArticle() {
  const faqItems = [
    {
      question: 'What are the main Amazon FBA fees in India?',
      answer:
        'The main FBA fees are: referral fee (percentage of selling price, varies by category), fulfillment fee (based on product size tier and weight), monthly storage fee (based on cubic feet of space used), and long-term storage fee (for inventory older than 180 days). There are also smaller fees for returns processing, removal, and labeling.',
    },
    {
      question: 'How much is the Amazon FBA fulfillment fee in India?',
      answer:
        'Fulfillment fees in India range from Rs 29 for the smallest standard-size products up to Rs 400+ for heavy and bulky items. The fee is based on your product\'s size tier — determined by its longest side, total dimensions, and unit weight. Always check the current fee schedule in Seller Central before pricing.',
    },
    {
      question: 'How is the Amazon referral fee calculated in India?',
      answer:
        'The referral fee is a fixed percentage of the total selling price (including any shipping charges). It varies by product category — for example, electronics is 8%, clothing is 17%, and home and kitchen is 9%. The fee is deducted from your settlement before payout.',
    },
    {
      question: 'What is the Amazon storage fee in India?',
      answer:
        'Amazon charges approximately Rs 46 per cubic foot per month from January to September. During the peak season (October to December), rates rise to around Rs 55–70 per cubic foot per month. Storage is calculated based on the daily average volume of your inventory in the fulfillment center.',
    },
    {
      question: 'What is the long-term storage fee and how do I avoid it?',
      answer:
        'Long-term storage fees apply to inventory that has been in Amazon\'s fulfillment centers for more than 180 days. The rate is approximately Rs 500 per cubic meter per month, on top of regular storage. To avoid it, monitor your aged inventory report weekly and run promotions or raise removal orders before hitting the 180-day mark.',
    },
    {
      question: 'Is Amazon FBA profitable in India?',
      answer:
        'FBA can be highly profitable for products with a healthy price-to-size ratio, strong demand, and fast turnover. It becomes unprofitable for low-margin products, bulky or heavy items, or slow-moving inventory that accumulates storage fees. Use the EcomGrow Amazon India Profit Calculator to model your exact unit economics before committing to FBA.',
    },
    {
      question: 'Can I use both FBA and self-fulfilled (FBM) at the same time?',
      answer:
        'Yes. Many sellers run a hybrid model — using FBA for fast-moving products and FBM for slow movers or heavy items where FBA fees are too high. You can maintain both listings for the same product simultaneously. This gives you flexibility and protects your listings if FBA stock runs out.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Amazon FBA Fees India 2026 – Complete Cost Breakdown + Profit Calculation | EcomGrow"
        description="Learn Amazon FBA fees in India including referral, fulfillment, storage, and hidden costs. Calculate your real profit before selling."
        canonical="https://ecomgrow.in/blog/amazon-fba-fees-india-complete-guide"
        keywords="amazon fba fees india 2026, amazon india fulfillment fees, amazon storage fees india, amazon referral fee india, amazon fba cost india, how to calculate amazon profit india"
      />

      <Breadcrumb
        items={[
          { label: 'Blog', href: '/blog' },
          { label: 'Amazon FBA Fees India', href: '/blog/amazon-fba-fees-india-complete-guide' },
        ]}
      />

      {/* Hero */}
      <section className="bg-[#0B1F33] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-sm font-600 text-[#A8C0D6] uppercase tracking-wide mb-4">
            Amazon Seller Guide · 2026
          </span>
          <h1 className="text-4xl sm:text-5xl font-800 text-white mb-5 leading-tight">
            Amazon FBA Fees India 2026 – Complete Cost Breakdown + Profit Calculation
          </h1>
          <p className="text-lg text-[#A8C0D6] leading-relaxed max-w-2xl">
            Amazon FBA fees in India directly impact your profit margin. This guide explains all fees including referral, fulfillment, storage, and hidden costs so you can calculate your real profit before selling.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        {/* Quick Breakdown */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Amazon FBA Fees India (Quick Breakdown)</h2>
          <p className="text-[#374151] leading-relaxed mb-6">
            When you sell using FBA in India, Amazon deducts multiple fees before paying you. Here is a summary of what to expect:
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                icon: '1',
                title: 'Referral Fee',
                desc: 'A percentage of your selling price, deducted on every sale. Ranges from 5% (books) to 17% (clothing) depending on your product category.',
                color: 'bg-blue-50 border-blue-200',
              },
              {
                icon: '2',
                title: 'Fulfillment Fee',
                desc: 'A flat per-unit fee for picking, packing, and shipping. Based on your product\'s size tier and weight. Ranges from Rs 29 to Rs 400+.',
                color: 'bg-green-50 border-green-200',
              },
              {
                icon: '3',
                title: 'Monthly Storage Fee',
                desc: 'Charged on the space your inventory occupies in Amazon\'s warehouse. Approximately Rs 46 per cubic foot per month (higher during Oct–Dec).',
                color: 'bg-amber-50 border-amber-200',
              },
              {
                icon: '4',
                title: 'Return and Other Costs',
                desc: 'Return processing fees, removal/disposal fees (Rs 12–100/unit), and optional prep service fees if Amazon labels or preps your products.',
                color: 'bg-red-50 border-red-200',
              },
            ].map((card) => (
              <div key={card.title} className={`rounded-2xl border p-5 ${card.color}`}>
                <p className="font-700 text-[#0B1F33] mb-1">{card.title}</p>
                <p className="text-sm text-[#374151] leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FBA Fee Structure */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Amazon FBA Fee Structure in India</h2>

          <h3 className="text-lg font-700 text-[#0B1F33] mb-3">1. Referral Fee</h3>
          <p className="text-[#374151] leading-relaxed mb-4">
            The referral fee is Amazon's commission for giving you access to its marketplace. It is charged as a percentage of your total selling price on every sale. The rate depends entirely on your product category.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-[#E6ECF2] mb-6">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-[#0B1F33] text-white">
                  <th className="px-4 py-3 font-700">Product Category</th>
                  <th className="px-4 py-3 font-700">Referral Fee Rate</th>
                </tr>
              </thead>
              <tbody>
                {referralRates.map((row, i) => (
                  <tr key={row.category} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]'}>
                    <td className="px-4 py-3 text-[#0B1F33] font-600">{row.category}</td>
                    <td className="px-4 py-3 text-[#374151] font-700">{row.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-700 text-[#0B1F33] mb-3">2. Fulfillment Fee</h3>
          <p className="text-[#374151] leading-relaxed mb-4">
            The fulfillment fee covers picking, packing, shipping, and customer service. Amazon determines your fee based on the product's size tier — set by its longest side, total volume, and unit weight.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-[#E6ECF2] mb-6">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-[#0B1F33] text-white">
                  <th className="px-4 py-3 font-700">Size Tier</th>
                  <th className="px-4 py-3 font-700">Dimensions</th>
                  <th className="px-4 py-3 font-700">Unit Weight</th>
                  <th className="px-4 py-3 font-700">Fee Range</th>
                </tr>
              </thead>
              <tbody>
                {feeRows.map((row, i) => (
                  <tr key={row.tier} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]'}>
                    <td className="px-4 py-3 font-600 text-[#0B1F33]">{row.tier}</td>
                    <td className="px-4 py-3 text-[#5E7F99]">{row.dims}</td>
                    <td className="px-4 py-3 text-[#5E7F99]">{row.weight}</td>
                    <td className="px-4 py-3 font-700 text-[#0B1F33]">{row.fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#5E7F99] mb-6">Fees are approximate. Always verify current rates in Amazon Seller Central before making pricing decisions.</p>

          <h3 className="text-lg font-700 text-[#0B1F33] mb-3">3. Monthly Storage Fee</h3>
          <p className="text-[#374151] leading-relaxed mb-4">
            Storage fees are charged on the daily average volume (cubic feet) your inventory occupies in Amazon's fulfillment centers. The standard rate is approximately Rs 46 per cubic foot per month from January to September. During the peak season (October to December), rates rise to Rs 55–70 per cubic foot per month.
          </p>
          <div className="bg-[#F2F4F8] border border-[#E6ECF2] rounded-xl px-5 py-4 mb-6 text-sm text-[#374151]">
            <p className="font-700 text-[#0B1F33] mb-1">Storage Cost Formula</p>
            <p>Length (cm) x Width (cm) x Height (cm) ÷ 28,317 = cubic feet</p>
            <p className="mt-1">Cubic feet x Rs 46 = monthly storage cost per unit</p>
          </div>

          <h3 className="text-lg font-700 text-[#0B1F33] mb-3">4. Long-Term Storage Fee</h3>
          <p className="text-[#374151] leading-relaxed mb-4">
            If your inventory stays in Amazon's warehouse for more than 180 days, Amazon charges a long-term storage fee of approximately Rs 500 per cubic meter per month — on top of regular storage. Inventory beyond 365 days attracts even higher charges.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 mb-6">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
              <p className="text-sm text-[#374151]">
                <strong>Avoid this fee:</strong> Monitor your aged inventory report weekly. Initiate removal orders at the 150-day mark — removal fees (Rs 12–60/unit) are almost always less than the accumulated long-term storage charges.
              </p>
            </div>
          </div>

          <h3 className="text-lg font-700 text-[#0B1F33] mb-3">5. Other Fees</h3>
          <div className="space-y-2 mb-2">
            {[
              { label: 'Returns processing fee', desc: 'Charged when a customer returns an FBA product. Amazon handles the return but passes the logistics cost to you as a deduction.' },
              { label: 'Removal fee', desc: 'Rs 12–100 per unit to remove your inventory from Amazon\'s warehouse and ship it back to you. Cheaper than letting long-term fees accumulate.' },
              { label: 'Disposal fee', desc: 'Similar to removal but Amazon destroys the inventory. Slightly cheaper than removal but irreversible.' },
              { label: 'Prep service fee', desc: 'Rs 5–40 per unit if Amazon applies labeling, poly-bagging, or bubble wrapping at the fulfillment center on your behalf.' },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-3 bg-[#F9FAFB] border border-[#E6ECF2] rounded-xl px-4 py-3">
                <CheckCircle className="w-4 h-4 text-[#5E7F99] mt-0.5 shrink-0" />
                <div>
                  <span className="font-700 text-[#0B1F33] text-sm">{item.label}: </span>
                  <span className="text-[#5E7F99] text-sm">{item.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Example Calculation */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Example Calculation</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            Here is a worked example for a Rs 599 home and kitchen product — Large Standard size, 1kg, 30-day average inventory turnover:
          </p>
          <div className="rounded-2xl border border-[#E6ECF2] overflow-hidden mb-4">
            <div className="bg-[#0B1F33] px-5 py-3">
              <p className="text-white font-700 text-sm">Product: Rs 599 Home & Kitchen — Large Standard (1kg)</p>
            </div>
            <div className="divide-y divide-[#E6ECF2]">
              {[
                { label: 'Selling Price', value: 'Rs 599', note: '' },
                { label: 'Referral Fee (9%)', value: '– Rs 53.91', note: 'Home & Kitchen category' },
                { label: 'FBA Fulfillment Fee', value: '– Rs 51', note: 'Large Standard, up to 1kg' },
                { label: 'Monthly Storage Fee', value: '– Rs 1.50', note: '~0.3 cu ft x Rs 46 ÷ 30 days x 30 days' },
                { label: 'Return Provision (est.)', value: '– Rs 10', note: 'Estimated ~5% return rate provisioned' },
              ].map((row, i) => (
                <div key={i} className="flex items-center justify-between px-5 py-3 bg-white">
                  <div>
                    <p className="text-sm font-600 text-[#0B1F33]">{row.label}</p>
                    {row.note && <p className="text-xs text-[#5E7F99]">{row.note}</p>}
                  </div>
                  <p className={`font-700 text-sm ${row.value.startsWith('–') ? 'text-red-600' : 'text-[#0B1F33]'}`}>
                    {row.value}
                  </p>
                </div>
              ))}
              <div className="flex items-center justify-between px-5 py-4 bg-[#F2F4F8]">
                <p className="font-700 text-[#0B1F33]">Amount Available for COGS + Ads + Profit</p>
                <p className="font-800 text-[#0B1F33] text-lg">Rs 482.59</p>
              </div>
            </div>
          </div>
          <p className="text-sm text-[#5E7F99]">
            From Rs 599 in revenue, roughly Rs 116 goes to Amazon fees before your product cost, advertising, and inbound shipping are even considered. That is approximately 19.4% of selling price going to fees alone.
          </p>
        </section>

        {/* How FBA Fees Affect Profit */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">How FBA Fees Affect Profit</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            FBA fees do not just reduce revenue — they change the economics of your entire business. Here is what sellers frequently overlook:
          </p>
          <div className="space-y-4">
            {[
              {
                title: 'Fees multiply with returns',
                desc: 'Every return generates a return processing fee. If your product has a 10% return rate, you are paying fulfillment cost twice on 10% of orders — once to ship it out, once to process the return. High-return categories like clothing can see effective FBA rates above 25%.',
              },
              {
                title: 'Storage fees compound silently',
                desc: 'A product sitting in FBA for 90 days costs 3x more in storage than one with 30-day turnover. Slow movers quickly become loss-making when you account for storage accumulation — even if the product itself sells profitably when it does move.',
              },
              {
                title: 'Small products can be disproportionately expensive',
                desc: 'A Rs 199 product in the Small Standard tier with a Rs 35 fulfillment fee and a 7% referral fee already has 25% of its price consumed by Amazon fees before any other cost. This is why minimum viable price per product is critical to model before sourcing.',
              },
              {
                title: 'Fee changes happen without notice',
                desc: 'Amazon adjusts fee rates periodically. Sellers who set prices and never review them gradually see margins erode. Build fee reviews into your quarterly business process.',
              },
            ].map((card) => (
              <div key={card.title} className="rounded-2xl border border-[#E6ECF2] p-5">
                <div className="flex items-start gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-[#5E7F99] mt-0.5 shrink-0" />
                  <p className="font-700 text-[#0B1F33] text-sm">{card.title}</p>
                </div>
                <p className="text-[#5E7F99] text-sm leading-relaxed pl-6">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Is Amazon FBA Worth It */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Is Amazon FBA Worth It?</h2>
          <p className="text-[#374151] leading-relaxed mb-6">
            FBA is not always the right choice. It depends heavily on your product's price, size, and turnover speed.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
              <p className="font-700 text-green-800 mb-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" /> FBA is a good fit when...
              </p>
              <ul className="space-y-2">
                {[
                  'Your product sells at Rs 400+ with healthy margins',
                  'You have fast turnover — products moving within 30–45 days',
                  'Your product is small and lightweight (Small or Standard tier)',
                  'You want the Prime badge to improve conversion',
                  'You are scaling and need logistics handled centrally',
                  'Your return rate is low (under 5%)',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#374151]">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
              <p className="font-700 text-red-800 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> FBA may not work when...
              </p>
              <ul className="space-y-2">
                {[
                  'Your selling price is below Rs 300',
                  'Product is large, heavy, or bulky',
                  'Inventory moves slowly (60+ days)',
                  'Your gross margin before fees is under 30%',
                  'You operate in a high-return category like fashion',
                  'You are testing a new product with uncertain demand',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#374151]">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-4 bg-[#F2F4F8] border border-[#E6ECF2] rounded-xl px-5 py-4">
            <p className="text-sm text-[#374151]">
              <strong>The hybrid model:</strong> Many successful sellers use FBA for their top 20% fastest-moving SKUs and self-fulfillment (FBM) for everything else. This keeps FBA costs low while maintaining Prime coverage where it matters most.
            </p>
          </div>
        </section>

        {/* Strategies to Reduce FBA Fees */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">5 Ways to Reduce Amazon FBA Fees</h2>
          <div className="space-y-3">
            {[
              {
                step: '1',
                title: 'Optimize packaging dimensions',
                desc: 'Reducing your package size by even 1–2cm on the longest side can shift you to a cheaper size tier. Moving from Large Standard to Small Standard saves Rs 10–25 per unit in fulfillment fees. This is typically the highest-ROI cost reduction for most sellers.',
              },
              {
                step: '2',
                title: 'Manage inventory velocity',
                desc: 'Keep only 30–45 days of stock in FBA at a time. Avoid overstocking — excess inventory that sits beyond 90 days starts generating disproportionate storage costs relative to the revenue it produces.',
              },
              {
                step: '3',
                title: 'Bundle slow movers into multi-packs',
                desc: 'Bundling two or three units into a single listing reduces the per-unit storage footprint and often improves conversion. A 2-pack priced at Rs 349 may cost less in storage and generate more profit than two separate units at Rs 199 each.',
              },
              {
                step: '4',
                title: 'Remove inventory before 150 days',
                desc: 'Always initiate removal orders before hitting the 180-day long-term storage threshold. At Rs 12–60 per unit, removal is almost always cheaper than long-term storage fees plus eventual write-off. Do not wait for Amazon\'s automatic removal notices.',
              },
              {
                step: '5',
                title: 'Run FBA and FBM together',
                desc: 'For heavy or slow-moving SKUs, maintain a self-fulfilled listing alongside FBA. When FBA stock runs low, activate FBM instead of restocking slowly. This avoids unnecessary storage costs while keeping sales continuity.',
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-4 rounded-2xl border border-[#E6ECF2] bg-white p-5">
                <div className="w-8 h-8 bg-[#0B1F33] text-white rounded-full flex items-center justify-center font-700 text-sm shrink-0 mt-0.5">
                  {item.step}
                </div>
                <div>
                  <p className="font-700 text-[#0B1F33] mb-1">{item.title}</p>
                  <p className="text-[#5E7F99] text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Calculate Your Profit CTA */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Calculate Your Amazon Profit</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            Reading about fees is useful — but knowing your exact numbers is what drives decisions. Use our free calculators to model your real profit for any product before you source or reprice.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              {
                href: '/calculators/amazon-india-profit-calculator',
                label: 'Amazon India Profit Calculator',
                desc: 'Enter your selling price, COGS, and product details — get your exact profit per unit after all fees.',
                highlight: true,
              },
              {
                href: '/calculators/amazon-fba-calculator',
                label: 'Amazon FBA Calculator',
                desc: 'Calculate your FBA fulfillment fee by entering product size and weight.',
                highlight: false,
              },
              {
                href: '/calculators/amazon-storage-fee-calculator-india',
                label: 'Amazon Storage Fee Calculator',
                desc: 'Find your monthly storage cost per unit based on product dimensions.',
                highlight: false,
              },
              {
                href: '/calculators/amazon-break-even-acos-calculator',
                label: 'Break-Even ACOS Calculator',
                desc: 'Find the maximum ACOS you can afford on any product and still break even.',
                highlight: false,
              },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center justify-between rounded-2xl border px-5 py-4 transition-colors group ${
                  link.highlight
                    ? 'border-[#0B1F33] bg-[#0B1F33] hover:bg-[#0D2A47]'
                    : 'border-[#E6ECF2] bg-white hover:border-[#0B1F33] hover:bg-[#F2F4F8]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <Calculator className={`w-4 h-4 mt-0.5 shrink-0 ${link.highlight ? 'text-white' : 'text-[#5E7F99]'}`} />
                  <div>
                    <p className={`font-700 text-sm ${link.highlight ? 'text-white' : 'text-[#0B1F33]'}`}>{link.label}</p>
                    <p className={`text-xs mt-0.5 ${link.highlight ? 'text-[#A8C0D6]' : 'text-[#5E7F99]'}`}>{link.desc}</p>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 shrink-0 ml-3 ${link.highlight ? 'text-white' : 'text-[#5E7F99] group-hover:text-[#0B1F33]'} transition-colors`} />
              </Link>
            ))}
          </div>
        </section>

        {/* Key Takeaways */}
        <section className="mb-12">
          <div className="bg-[#0B1F33] rounded-2xl p-7">
            <div className="flex items-center gap-2 mb-5">
              <TrendingUp className="w-5 h-5 text-blue-300" />
              <p className="text-white font-800 text-lg">Key Takeaways</p>
            </div>
            <ul className="space-y-3">
              {[
                'Amazon FBA fees include four layers: referral fee, fulfillment fee, storage fee, and long-term storage fee. Model all four before pricing.',
                'For a standard-size product, total Amazon fees typically consume 18–22% of the selling price before COGS or advertising.',
                'Storage fees compound silently — review your aged inventory report weekly, not monthly.',
                'Packaging optimization (reducing size tier) is the highest-ROI FBA cost reduction available for most sellers.',
                'FBA is worth it for fast-moving, higher-priced, small-to-medium sized products. Use FBM for everything else.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-blue-300 mt-0.5 shrink-0" />
                  <span className="text-[#A8C0D6] text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Related Resources */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Related Guides and Tools</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: '/marketplace-comparison/fba-vs-self-fulfilled', label: 'FBA vs Self Fulfilled (FBM)', desc: 'Full side-by-side comparison of FBA and FBM economics.' },
              { href: '/guide/amazon-fba-fees-and-profit-guide', label: 'Amazon FBA Fees & Profit Guide', desc: 'Deep dive into every fee type and how to optimize them.' },
              { href: '/guide/amazon-listing-optimization-guide', label: 'Amazon Listing Optimization Guide', desc: 'Improve your ASIN ranking to sell faster and reduce storage costs.' },
              { href: '/guide/reduce-acos-guide', label: 'How to Reduce Amazon ACOS', desc: 'Cut your advertising spend without sacrificing sales volume.' },
              { href: '/blog/amazon-asin-number', label: 'What Is Amazon ASIN Number?', desc: 'Understand the product identifier behind every Amazon listing.' },
              { href: '/blog/how-to-calculate-amazon-profit-margin', label: 'How to Calculate Amazon Profit Margin', desc: 'Step-by-step guide to building a complete per-SKU P&L.' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between rounded-2xl border border-[#E6ECF2] bg-white px-5 py-4 hover:border-[#0B1F33] hover:bg-[#F2F4F8] transition-colors group"
              >
                <div>
                  <p className="font-700 text-[#0B1F33] text-sm">{link.label}</p>
                  <p className="text-xs text-[#5E7F99] mt-0.5">{link.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#5E7F99] group-hover:text-[#0B1F33] transition-colors shrink-0 ml-3" />
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-6">Frequently Asked Questions</h2>
          <FAQ items={faqItems} />
        </section>

        {/* Bottom CTA */}
        <div className="bg-[#0B1F33] rounded-2xl px-6 py-10 text-center">
          <p className="text-white font-800 text-2xl mb-3">Know Your Real Profit Before You Sell</p>
          <p className="text-[#A8C0D6] text-sm mb-6 max-w-md mx-auto">
            Use our free Amazon India Profit Calculator to model all FBA fees, COGS, and advertising costs for any product in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/calculators/amazon-india-profit-calculator"
              className="inline-block bg-white text-[#0B1F33] font-700 text-sm px-6 py-3 rounded-xl hover:bg-[#F2F4F8] transition-colors"
            >
              Amazon India Profit Calculator
            </Link>
            <Link
              href="/marketplace-comparison/fba-vs-self-fulfilled"
              className="inline-block border border-white/30 text-white font-600 text-sm px-6 py-3 rounded-xl hover:bg-white/10 transition-colors"
            >
              FBA vs FBM Comparison
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
