import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { Link } from '../../router';
import { FAQ } from '../../components/FAQ';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import { CheckCircle, ChevronRight, TrendingUp, AlertTriangle, Calculator } from 'lucide-react';

export function HowToCalculateAmazonProfitMarginArticle() {
  const faqItems = [
    {
      question: 'What is the formula to calculate Amazon profit margin in India?',
      answer:
        'Profit = Selling Price − (Product Cost + Amazon Referral Fee + FBA Fulfillment Fee + FBA Storage Fee + Advertising Spend + Return Provision). To get the margin percentage, divide that profit by your net settlement revenue (selling price minus GST) and multiply by 100. Always use the GST-exclusive price as your revenue base — not the displayed price.',
    },
    {
      question: 'What are Amazon FBA fees in India?',
      answer:
        'Amazon FBA fees in India include a referral fee (5–18% of selling price depending on category), a fulfillment fee per unit shipped (Rs 29–400+ depending on size and weight), monthly storage fees (approx Rs 46/cubic foot), and returns processing fees when applicable. For a full breakdown, use the Amazon India Profit Calculator or check the Amazon Seller Central fee schedule.',
    },
    {
      question: 'What is a good profit margin on Amazon India?',
      answer:
        'Below 10% CM3 is considered thin and leaves no room for error. A 20–30% CM3 is healthy and allows investment in growth. Above 30% is strong and indicates well-optimized unit economics. Most profitable Amazon sellers in India operate at 18–28% true CM3 after all costs including advertising.',
    },
    {
      question: 'What is CM3 and why does it matter?',
      answer:
        'CM3 (Contribution Margin 3) is the profit remaining after all variable costs — product cost, Amazon fees, shipping, advertising, and returns. It is the only margin number that reflects actual business profitability per order. CM1 (after COGS) and CM2 (after platform fees) are intermediate steps. If your CM3 is negative, you are losing money on every sale regardless of how good your gross margin looks.',
    },
    {
      question: 'Should I calculate margin on the GST-inclusive or GST-exclusive price?',
      answer:
        'Always use the GST-exclusive net settlement revenue. The GST portion belongs to the government — it is not your revenue. On an Rs 1,000 product with 18% GST, your actual revenue base is approximately Rs 847. Calculating margin on Rs 1,000 overstates it by roughly 18%. This is one of the most common reasons sellers overestimate their actual profitability.',
    },
    {
      question: 'How does advertising cost affect Amazon profit margin?',
      answer:
        'Advertising (Sponsored Products, Sponsored Brands) is a direct variable cost that reduces your CM3. For most Amazon sellers in India, blended ad spend runs 10–20% of net revenue. If your CM2 (after fees and shipping) is 35% and you spend 18% on ads, your CM3 is only 17%. Tracking advertising cost per SKU — not blended across the account — is essential for accurate margin calculation.',
    },
    {
      question: 'What are the most common Amazon margin calculation mistakes?',
      answer:
        'The four most common mistakes are: (1) calculating margin on the GST-inclusive price; (2) ignoring FBA storage fees, especially for slow-moving inventory; (3) using blended ACOS across all products instead of per-SKU ad cost; and (4) not provisioning for returns. Each of these mistakes individually can make a product appear profitable when it is actually generating a loss.',
    },
    {
      question: 'How do I calculate break-even ROAS on Amazon?',
      answer:
        'Break-even ROAS = 1 ÷ CM2 percentage (expressed as a decimal). For example, if your CM2 (margin after COGS and all Amazon fees but before advertising) is 40%, your break-even ROAS is 1 ÷ 0.40 = 2.5x. Spending below this ROAS means your ads are generating sales at a loss. Use the Break-Even ROAS Calculator to find your exact number.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="How to Calculate Amazon Profit Margin in India (Formula + Example + Step-by-Step) | EcomGrow"
        description="Learn how to calculate Amazon profit margin in India using formula, example, and step-by-step method. Understand your real profit before selling."
        canonical="https://ecomgrow.in/blog/how-to-calculate-amazon-profit-margin-india"
        keywords="how to calculate amazon profit margin india, amazon profit margin formula india, amazon seller profit calculation, amazon india profit margin, amazon FBA profit india 2026"
      />

      <Breadcrumb
        items={[
          { label: 'Blog', href: '/blog' },
          { label: 'Amazon Profit Margin India', href: '/blog/how-to-calculate-amazon-profit-margin-india' },
        ]}
      />

      {/* Hero */}
      <section className="bg-[#0B1F33] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-5">
            <span className="inline-block bg-blue-500/20 text-blue-300 text-xs font-700 px-3 py-1 rounded-full uppercase tracking-wide">
              Amazon Seller Guide · 2026
            </span>
            <span className="text-[#5E7F99] text-xs">Last updated: March 2026</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-800 text-white mb-5 leading-tight">
            How to Calculate Amazon Profit Margin in India (Formula + Example + Step-by-Step)
          </h1>
          <p className="text-lg text-[#A8C0D6] leading-relaxed max-w-2xl">
            Calculating Amazon profit margin is essential before selling any product. This guide shows the exact formula, step-by-step process, and real example so you can understand your true profit.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        {/* Amazon Profit Margin Formula — short answer first */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">Amazon Profit Margin Formula</h2>

          <div className="bg-[#0B1F33] rounded-2xl px-6 py-5 mb-5">
            <p className="text-xs text-[#5E7F99] uppercase tracking-wide mb-2 font-700">The Formula</p>
            <p className="text-white font-700 text-lg leading-relaxed">
              Profit = Selling Price &minus; (Product Cost + Amazon Fees + Shipping + Ads + Returns)
            </p>
            <p className="text-[#A8C0D6] text-sm mt-2">
              Profit Margin % = (Profit &divide; Net Settlement Revenue) &times; 100
            </p>
          </div>

          <p className="text-[#374151] leading-relaxed mb-4">
            There are two important things to understand about this formula:
          </p>
          <ul className="space-y-2 mb-4">
            <li className="flex items-start gap-3">
              <CheckCircle className="w-4 h-4 text-[#5E7F99] mt-0.5 shrink-0" />
              <span className="text-[#374151] text-sm leading-relaxed">
                <strong>Use net settlement revenue</strong> — not the listed selling price. Your actual revenue is the selling price minus GST. On a Rs 1,000 product with 18% GST, your revenue base is Rs 847.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-4 h-4 text-[#5E7F99] mt-0.5 shrink-0" />
              <span className="text-[#374151] text-sm leading-relaxed">
                <strong>"Amazon Fees"</strong> includes multiple charges — referral fee, FBA fulfillment fee, and FBA storage fee. Each must be calculated separately for accuracy.
              </span>
            </li>
          </ul>
        </section>

        {/* Step-by-Step */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">How to Calculate Amazon Profit Margin — Step by Step</h2>
          <p className="text-[#374151] leading-relaxed mb-6">
            Follow these 6 steps for any product you are selling or planning to sell on Amazon India:
          </p>

          <div className="space-y-3">
            {[
              {
                step: 1,
                title: 'Start with the selling price (GST-exclusive)',
                detail: 'Take your listed MRP or selling price and subtract GST. If your product is Rs 999 with 18% GST, your net revenue is Rs 999 ÷ 1.18 = Rs 847. All margin calculations must start from this number — not Rs 999.',
                example: 'Selling Price: Rs 999 → Net Revenue after GST: Rs 847',
              },
              {
                step: 2,
                title: 'Subtract product cost (COGS)',
                detail: 'Include manufacturing or sourcing cost, packaging, labeling, and inbound freight to the Amazon FBA warehouse. Inbound freight is often forgotten but is a real cost — typically Rs 8–25 per unit depending on product size and origin.',
                example: 'Product Cost: Rs 300 → CM1 (Gross Margin): Rs 547',
              },
              {
                step: 3,
                title: 'Subtract Amazon referral fee',
                detail: 'Amazon charges a referral fee based on your product category — typically 5–18% of the selling price including GST. Electronics accessories: 8–10%. Fashion: 15–18%. Books: 5–8%. Check Amazon Seller Central for your exact category rate.',
                example: 'Referral Fee (8% of Rs 999): Rs 80 → Remaining: Rs 467',
              },
              {
                step: 4,
                title: 'Subtract FBA fulfillment fee',
                detail: 'The FBA fee depends on your product\'s size tier and weight. Small standard (under 30cm, under 225g): Rs 29–41. Medium standard: Rs 44–120. Large or heavy products can be Rs 150–400+. If you use Easy Ship or self-fulfill, substitute the actual shipping cost.',
                example: 'FBA Fee (500g product): Rs 55 → Remaining: Rs 412',
              },
              {
                step: 5,
                title: 'Subtract advertising spend',
                detail: 'Divide your total ad spend for this product by the number of units sold in the same period. This gives you the per-unit advertising cost. Never use blended ACOS across all products — it hides which products are profitable and which are not.',
                example: 'Ads per unit (12% of net revenue): Rs 102 → Remaining: Rs 310',
              },
              {
                step: 6,
                title: 'Subtract returns provision and storage fees',
                detail: 'Estimate your return rate for this product (category average: 3–8%). Multiply by your COGS to get the per-unit return cost provision. Add a monthly storage fee allocation (typically Rs 5–20/unit depending on product volume and turnover). This gives your final CM3.',
                example: 'Returns + Storage: Rs 18 → Final Profit (CM3): Rs 292 (34.5%)',
              },
            ].map((item) => (
              <div key={item.step} className="rounded-2xl border border-[#E6ECF2] overflow-hidden">
                <div className="flex items-start gap-4 px-5 py-4 bg-white">
                  <div className="w-8 h-8 bg-[#0B1F33] text-white rounded-full flex items-center justify-center font-800 text-sm shrink-0 mt-0.5">
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <p className="font-700 text-[#0B1F33] mb-1">{item.title}</p>
                    <p className="text-sm text-[#5E7F99] leading-relaxed mb-2">{item.detail}</p>
                    <div className="bg-[#F2F4F8] rounded-lg px-3 py-2">
                      <p className="text-xs font-700 text-[#374151]">{item.example}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Example Calculation */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">Example Calculation — Rs 999 Electronics Product</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            Here is a complete worked example for an electronics accessory listed at Rs 999 (18% GST), sold via Amazon FBA India:
          </p>

          <div className="rounded-2xl border border-[#E6ECF2] overflow-hidden mb-4">
            <div className="bg-[#0B1F33] px-5 py-3">
              <p className="text-white font-700 text-sm">Full P&L — Rs 999 Electronics Accessory (FBA India)</p>
            </div>
            <div className="divide-y divide-[#E6ECF2]">
              {[
                { label: 'Listed Selling Price (incl. GST)', value: 'Rs 999', type: 'neutral', note: 'What customer pays' },
                { label: 'Less: GST (18%)', value: '− Rs 152', type: 'deduct', note: 'Not your revenue' },
                { label: 'Net Settlement Revenue', value: 'Rs 847', type: 'sub', note: 'Your actual revenue base' },
                { label: 'Less: Product Cost (COGS + inbound freight)', value: '− Rs 300', type: 'deduct', note: 'Manufacturing + Rs 20 inbound FBA freight' },
                { label: 'CM1 — Gross Margin', value: 'Rs 547 (64.6%)', type: 'margin', note: 'Revenue after product cost' },
                { label: 'Less: Referral Fee (8% of Rs 999)', value: '− Rs 80', type: 'deduct', note: 'Electronics category rate' },
                { label: 'Less: FBA Fulfillment Fee (500g)', value: '− Rs 55', type: 'deduct', note: 'Size + weight based fee' },
                { label: 'Less: FBA Storage Fee (monthly, per unit)', value: '− Rs 8', type: 'deduct', note: 'Pro-rated monthly allocation' },
                { label: 'CM2 — After Marketplace Costs', value: 'Rs 404 (47.7%)', type: 'margin', note: 'Before advertising' },
                { label: 'Less: Advertising Spend (12% of net revenue)', value: '− Rs 102', type: 'deduct', note: 'Blended Sponsored Products ACOS' },
                { label: 'Less: Return Provision (4% rate × Rs 300 COGS)', value: '− Rs 12', type: 'deduct', note: 'Estimated return cost per unit sold' },
                { label: 'CM3 — True Unit Profit', value: 'Rs 290 (34.2%)', type: 'final', note: 'Real profit per order' },
              ].map((row, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between px-5 py-3 ${
                    row.type === 'final'
                      ? 'bg-[#F2F4F8]'
                      : row.type === 'margin'
                      ? 'bg-[#F9FAFB]'
                      : 'bg-white'
                  }`}
                >
                  <div>
                    <p className={`text-sm ${row.type === 'final' || row.type === 'margin' ? 'font-700 text-[#0B1F33]' : 'text-[#374151]'}`}>
                      {row.label}
                    </p>
                    {row.note && <p className="text-xs text-[#5E7F99]">{row.note}</p>}
                  </div>
                  <p
                    className={`font-700 text-sm whitespace-nowrap ml-4 ${
                      row.type === 'final'
                        ? 'text-[#0B1F33] text-base'
                        : row.type === 'margin'
                        ? 'text-green-600'
                        : row.type === 'deduct'
                        ? 'text-red-500'
                        : 'text-[#5E7F99]'
                    }`}
                  >
                    {row.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4">
            <p className="text-sm text-[#374151] leading-relaxed">
              <strong>What this tells you:</strong> On every Rs 999 sale, Rs 290 is real profit — a 34.2% CM3. This is healthy. However, if ad costs rise to 18% ACOS (common during peak season), CM3 drops to Rs 239 (28.2%). And if the product slows down and FBA storage fees increase, or return rate rises above 4%, margin compresses further. This is why tracking each cost layer individually is essential.
            </p>
          </div>
        </section>

        {/* What Is a Good Profit Margin */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">What Is a Good Profit Margin on Amazon India?</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            Use these benchmarks to evaluate your CM3 (the only margin that matters after all costs):
          </p>
          <div className="grid sm:grid-cols-3 gap-4 mb-5">
            {[
              {
                range: 'Below 10%',
                label: 'Low / Risky',
                desc: 'Leaves no room for error. Any cost increase, return spike, or ad CPM rise will push you into losses. Not scalable.',
                border: 'border-red-200',
                bg: 'bg-red-50',
                badge: 'bg-red-100 text-red-700',
              },
              {
                range: '10–25%',
                label: 'Acceptable',
                desc: 'Workable but needs active management. Optimize CAC, reduce returns, and push AOV higher to protect margin.',
                border: 'border-amber-200',
                bg: 'bg-amber-50',
                badge: 'bg-amber-100 text-amber-700',
              },
              {
                range: '25%+',
                label: 'Strong',
                desc: 'Healthy unit economics. Sufficient to cover fixed costs, invest in growth, and withstand seasonal cost pressure.',
                border: 'border-green-200',
                bg: 'bg-green-50',
                badge: 'bg-green-100 text-green-700',
              },
            ].map((tier) => (
              <div key={tier.range} className={`rounded-2xl border ${tier.border} ${tier.bg} p-5`}>
                <p className={`inline-block text-xs font-700 px-2.5 py-1 rounded-full mb-3 ${tier.badge}`}>{tier.label}</p>
                <p className="text-2xl font-800 text-[#0B1F33] mb-2">{tier.range}</p>
                <p className="text-sm text-[#5E7F99] leading-relaxed">{tier.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-[#F2F4F8] border border-[#E6ECF2] rounded-xl px-5 py-4">
            <p className="text-sm text-[#374151]">
              <strong>Reality check:</strong> Most Amazon sellers in India overestimate their margin by 10–20 percentage points because they do not account for all six cost layers. If you believe you are at 35%, running the complete calculation often reveals 15–22%. Always calculate CM3 — not gross margin — before making scaling decisions.
            </p>
          </div>
        </section>

        {/* Common Mistakes */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">5 Common Amazon Profit Margin Mistakes</h2>
          <div className="space-y-3">
            {[
              {
                num: '1',
                title: 'Calculating on the GST-inclusive price',
                desc: 'Your real revenue is selling price ÷ (1 + GST rate). On 18% GST products, this means your revenue base is 84.7% of the listed price. Every margin percentage you calculate on the full price is inflated by roughly the GST rate.',
              },
              {
                num: '2',
                title: 'Ignoring FBA storage fees',
                desc: 'Storage fees are billed monthly and are invisible at the per-unit level unless you allocate them. Slow-moving products with 60+ days of inventory can accumulate Rs 20–80 in storage cost per unit — easily wiping out what looks like a healthy margin.',
              },
              {
                num: '3',
                title: 'Using blended ACOS instead of SKU-level ad cost',
                desc: 'Blended ACOS hides profitable products subsidizing loss-makers. A product running 35% ACOS in a category where CM2 is 30% is generating losses on every ad-driven sale — but blended reports will not show it.',
              },
              {
                num: '4',
                title: 'Not provisioning for returns',
                desc: 'Returns are not free. When a product comes back, you often lose the product value, pay reverse FBA fees, and incur reconditioning costs. A 6% return rate on a Rs 350 COGS product costs Rs 21 per unit sold — a cost most sellers never formally track.',
              },
              {
                num: '5',
                title: 'Forgetting inbound freight to FBA',
                desc: 'The cost to ship your inventory from your factory or warehouse to an Amazon fulfillment center is a legitimate product cost. At Rs 10–25 per unit, it meaningfully impacts margin on lower-priced products. Always include it in COGS.',
              },
            ].map((item) => (
              <div key={item.num} className="flex gap-4 rounded-2xl border border-[#E6ECF2] p-5 bg-white">
                <div className="w-7 h-7 bg-red-50 border border-red-200 text-red-700 rounded-full flex items-center justify-center font-700 text-xs shrink-0 mt-0.5">
                  {item.num}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <p className="font-700 text-[#0B1F33] text-sm">{item.title}</p>
                  </div>
                  <p className="text-[#5E7F99] text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Calculate Your Amazon Profit — CTA link to calculator */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">Calculate Your Amazon Profit</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            Use these free calculators to model your exact margin — no spreadsheet needed:
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              {
                href: '/calculators/amazon-india-profit-calculator',
                label: 'Amazon India Profit Calculator',
                desc: 'Full CM1 → CM2 → CM3 breakdown for any product. Includes all fee layers.',
                highlight: true,
              },
              {
                href: '/calculators/break-even-roas-calculator',
                label: 'Break-Even ROAS Calculator',
                desc: 'Find the minimum ROAS where your ads stop losing money.',
                highlight: false,
              },
              {
                href: '/calculators/amazon-fba-calculator',
                label: 'Amazon FBA Fee Calculator',
                desc: 'Calculate the exact referral fee + FBA fee for your product.',
                highlight: false,
              },
              {
                href: '/calculators/profit-margin-calculator',
                label: 'Profit Margin Calculator',
                desc: 'General D2C/Amazon profit margin calculator with all cost inputs.',
                highlight: false,
              },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center justify-between rounded-2xl border px-5 py-4 transition-colors group ${
                  link.highlight
                    ? 'border-[#0B1F33] bg-[#0B1F33] hover:bg-[#162C44]'
                    : 'border-[#E6ECF2] bg-white hover:border-[#0B1F33] hover:bg-[#F2F4F8]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <Calculator className={`w-4 h-4 mt-0.5 shrink-0 ${link.highlight ? 'text-blue-300' : 'text-[#5E7F99]'}`} />
                  <div>
                    <p className={`font-700 text-sm ${link.highlight ? 'text-white' : 'text-[#0B1F33]'}`}>{link.label}</p>
                    <p className={`text-xs mt-0.5 ${link.highlight ? 'text-[#A8C0D6]' : 'text-[#5E7F99]'}`}>{link.desc}</p>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 shrink-0 ml-3 ${link.highlight ? 'text-blue-300' : 'text-[#5E7F99] group-hover:text-[#0B1F33]'}`} />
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
                'Use the formula: Profit = Selling Price − COGS − Amazon Fees − Shipping − Ads − Returns. Then divide by net settlement revenue for the margin percentage.',
                'Always calculate on the GST-exclusive price. Calculating on the full listed price overstates your margin by the GST rate (12–18% for most products).',
                'CM3 (after all variable costs including ads and returns) is the only number that tells you if you are actually profitable. CM1 and CM2 are useful checkpoints, not final answers.',
                'Below 10% CM3 is unsustainable. 20–30% is healthy. Above 30% gives you real room to scale.',
                'Track margin per SKU — not blended. One strong product can hide several loss-making ones if you only look at account-level averages.',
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
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Related Resources</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: '/blog/amazon-fba-fees-india-complete-guide', label: 'Amazon FBA Fees India 2026', desc: 'Complete breakdown of every fee Amazon charges Indian sellers.' },
              { href: '/blog/amazon-asin-number', label: 'What Is Amazon ASIN Number?', desc: 'How ASINs work and what they mean for your listing strategy.' },
              { href: '/marketplace-comparison/fba-vs-self-fulfilled', label: 'FBA vs Self Fulfilled — Which Is More Profitable?', desc: 'Side-by-side comparison of fulfillment cost and margin impact.' },
              { href: '/guide/amazon-fba-fees-and-profit-guide', label: 'Amazon FBA Fees & Profit Guide', desc: 'In-depth guide on optimizing every Amazon cost layer.' },
              { href: '/guide/reduce-acos-guide', label: 'How to Reduce Amazon ACOS', desc: 'Tactics for cutting ad spend while maintaining or growing sales.' },
              { href: '/blog/d2c-brand-profitability-india-guide', label: 'D2C Brand Profitability India Guide', desc: 'Full CAC, LTV, and contribution margin framework for D2C brands.' },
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

      </div>

      {/* Audit CTA */}
      <section className="bg-[#F2F4F8] py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Get a Full Margin Audit for Your Amazon Account</h2>
            <p className="text-[#5E7F99] leading-relaxed max-w-xl mx-auto">
              Find out exactly where your margin is going. The EcomGrow profit audit maps every cost layer across your catalog and identifies where recovery is possible.
            </p>
          </div>
          <ProfitAuditForm />
        </div>
      </section>
    </div>
  );
}
