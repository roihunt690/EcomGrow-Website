import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { Link } from '../../router';
import { FAQ } from '../../components/FAQ';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import { CheckCircle, ChevronRight, TrendingUp, AlertTriangle, Target, BarChart2 } from 'lucide-react';

const metrics = [
  {
    term: 'CAC',
    full: 'Customer Acquisition Cost',
    formula: 'Total Ad Spend ÷ Number of New Customers',
    benchmark: 'Should be less than 30% of LTV',
    color: 'border-blue-200 bg-blue-50',
    textColor: 'text-blue-800',
  },
  {
    term: 'LTV',
    full: 'Lifetime Value',
    formula: 'AOV × Purchase Frequency × Customer Lifespan',
    benchmark: 'LTV:CAC ratio should be 3:1 or higher',
    color: 'border-green-200 bg-green-50',
    textColor: 'text-green-800',
  },
  {
    term: 'AOV',
    full: 'Average Order Value',
    formula: 'Total Revenue ÷ Number of Orders',
    benchmark: 'Higher AOV reduces the CAC burden per sale',
    color: 'border-amber-200 bg-amber-50',
    textColor: 'text-amber-800',
  },
  {
    term: 'CM',
    full: 'Contribution Margin',
    formula: 'Revenue − COGS − Variable Costs (fees, ads, logistics)',
    benchmark: 'CM3 above 15% is the minimum viable target',
    color: 'border-red-200 bg-red-50',
    textColor: 'text-red-800',
  },
];

export function D2CBrandProfitabilityArticle() {
  const faqItems = [
    {
      question: 'What is CAC in D2C?',
      answer:
        'CAC (Customer Acquisition Cost) is the total amount spent on marketing and ads to acquire one new paying customer. For example, if you spend Rs 1,00,000 on ads and acquire 200 customers, your CAC is Rs 500. Keeping CAC below 30% of customer lifetime value (LTV) is the standard benchmark for a profitable D2C brand.',
    },
    {
      question: 'What is LTV and why does it matter for D2C brands?',
      answer:
        'LTV (Lifetime Value) is the total revenue a single customer generates over the entire time they buy from your brand. A customer who purchases once at Rs 800 has LTV of Rs 800. A customer who purchases 4 times at Rs 800 has LTV of Rs 3,200. Higher LTV justifies higher CAC and is the primary reason retention improvements are so profitable — every repeat purchase adds to LTV at near-zero acquisition cost.',
    },
    {
      question: 'What is contribution margin in D2C?',
      answer:
        'Contribution margin is the profit remaining after deducting all variable costs from revenue. CM1 = Revenue minus COGS. CM2 = CM1 minus platform fees and logistics. CM3 = CM2 minus advertising spend and returns. CM3 is the closest metric to actual unit-level profitability. A brand with positive CM3 is genuinely profitable per order — a brand with negative CM3 is losing money on every order it ships.',
    },
    {
      question: 'Why do most D2C brands struggle to become profitable in India?',
      answer:
        'The three primary reasons are: (1) Customer acquisition costs on Meta and Google have risen 40–60% in three years as more brands compete for the same audiences; (2) COD return rates in India average 25–40% in some categories, adding reverse logistics costs that are rarely tracked properly; (3) Brands scale revenue before validating unit economics, which means they are growing losses rather than growing profits. The solution is always to achieve positive CM3 before scaling ad spend.',
    },
    {
      question: 'What is a good LTV:CAC ratio for a D2C brand?',
      answer:
        'A ratio of 3:1 (LTV is 3x your CAC) is considered the minimum healthy benchmark. A ratio of 5:1 or higher indicates strong unit economics and sustainable growth potential. If your LTV:CAC is below 2:1, the business is either losing money per customer or generating insufficient return on acquisition spend to cover overheads and build a sustainable business.',
    },
    {
      question: 'How do COD returns hurt D2C profitability in India?',
      answer:
        'When a COD order is returned, you pay the forward shipping cost, the return shipping cost, any packaging cost, and potentially a restocking or damage write-off — all with zero revenue collected. On a Rs 800 product, a COD return can cost Rs 150–250 in total. At a 30% RTO rate, roughly 1 in 3 orders shipped generates pure loss. Reducing RTO by even 10 percentage points through prepaid incentives, address verification, and NDR (Non-Delivery Report) management can add 3–5% directly to CM3.',
    },
    {
      question: 'How can a D2C brand reduce CAC without cutting ad spend?',
      answer:
        'The most effective ways to reduce CAC without cutting spend are: (1) Test more creative variations — new creatives reset audience fatigue and improve CPM efficiency; (2) Build better audience exclusions to avoid wasting spend on existing customers or low-intent segments; (3) Shift budget toward channels and creatives that produce customers with higher LTV, not just higher volume. CAC is fundamentally a creative quality and audience targeting problem, not a budget size problem.',
    },
    {
      question: 'What is break-even ROAS for a D2C brand?',
      answer:
        'Break-even ROAS is the minimum return on ad spend needed to cover all costs and not lose money. It is calculated as: 1 ÷ (Contribution Margin % before advertising). For example, if your CM2 (after COGS, platform fees, and logistics) is 40%, your break-even ROAS is 1 ÷ 0.40 = 2.5x. Achieving below break-even ROAS means every sale generated through ads is making a loss after all costs are counted.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Why Most D2C Brands in India Are Not Profitable (And How to Fix It in 2026) | EcomGrow"
        description="Learn how D2C brands in India become profitable using CAC, LTV, margins, and real examples. Complete profitability framework for founders."
        canonical="https://ecomgrow.in/blog/d2c-brand-profitability-india-guide"
        keywords="d2c brand profitability india, d2c unit economics india, CAC LTV d2c india, contribution margin d2c, d2c profit framework india 2026, break even d2c india"
      />

      <Breadcrumb
        items={[
          { label: 'Blog', href: '/blog' },
          { label: 'D2C Brand Profitability India', href: '/blog/d2c-brand-profitability-india-guide' },
        ]}
      />

      {/* Hero */}
      <section className="bg-[#0B1F33] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-5">
            <span className="inline-block bg-amber-500/20 text-amber-400 text-xs font-700 px-3 py-1 rounded-full uppercase tracking-wide">
              D2C Strategy · 2026
            </span>
            <span className="text-[#5E7F99] text-xs">Last updated: March 2026</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-800 text-white mb-5 leading-tight">
            Why Most D2C Brands in India Are Not Profitable (And How to Fix It in 2026)
          </h1>
          <p className="text-lg text-[#A8C0D6] leading-relaxed max-w-2xl">
            Most D2C brands in India struggle to become profitable due to high ad costs, low margins, and poor retention. This guide explains a clear profitability framework using CAC, LTV, and contribution margins so you can understand what actually works.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        {/* Quick Summary */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Quick Summary</h2>
          <div className="bg-[#F2F4F8] border border-[#E6ECF2] rounded-2xl p-6">
            <ul className="space-y-3">
              {[
                'Profitability depends on CAC vs LTV. If your customer acquisition cost is higher than the lifetime value of that customer, your brand cannot be profitable at any scale.',
                'Margins must be strong before you scale. Brands with CM3 below 15% who scale ad spend are growing losses, not profits.',
                'Retention directly improves profit. A returning customer costs near-zero to acquire — every repeat purchase adds to LTV without increasing CAC.',
                'Ads alone cannot sustain D2C growth. Rising CPMs on Meta and Google make pure acquisition-driven models increasingly expensive and fragile.',
                'India-specific factors — COD returns, logistics costs, payment failures — add 8–15% in hidden variable costs that most brands do not measure accurately.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-[#5E7F99] mt-0.5 shrink-0" />
                  <span className="text-[#374151] text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* D2C Profitability Framework */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-2">D2C Profitability Framework</h2>
          <p className="text-[#374151] leading-relaxed mb-6">
            Profitability in D2C is not about a single metric. It is a layered calculation — each layer revealing whether your business is genuinely creating value or just moving money. Here is how the framework is structured:
          </p>

          {/* CM Layers */}
          <div className="rounded-2xl border border-[#E6ECF2] overflow-hidden mb-7">
            <div className="bg-[#0B1F33] px-5 py-3">
              <p className="text-white font-700 text-sm">Contribution Margin Layers</p>
            </div>
            <div className="divide-y divide-[#E6ECF2]">
              {[
                { label: 'Revenue', desc: 'Total amount collected from customers (selling price × units sold)', value: '100%', positive: true },
                { label: 'minus COGS', desc: 'Product manufacturing or sourcing cost', value: '−35–50%', positive: false },
                { label: '= CM1 (Gross Margin)', desc: 'Revenue after product cost. Most brands track this. Target: 50%+', value: '50–65%', positive: true },
                { label: 'minus Platform / Logistics Fees', desc: 'Amazon referral fee, FBA fee, payment gateway, shipping', value: '−15–22%', positive: false },
                { label: '= CM2 (After Channel Costs)', desc: 'What remains after all operational costs. Target: 35%+', value: '28–45%', positive: true },
                { label: 'minus Advertising (CAC allocation)', desc: 'Ad spend allocated per order based on blended CAC', value: '−15–25%', positive: false },
                { label: 'minus Returns & RTO Provision', desc: 'COD return costs, reverse logistics, damage write-offs', value: '−3–10%', positive: false },
                { label: '= CM3 (True Unit Profit)', desc: 'The only number that tells you if you are actually making money. Target: 15%+', value: '8–20%', positive: true, highlight: true },
              ].map((row) => (
                <div key={row.label} className={`flex items-center justify-between px-5 py-3 ${row.highlight ? 'bg-[#F2F4F8]' : 'bg-white'}`}>
                  <div>
                    <p className={`text-sm font-600 ${row.highlight ? 'font-700 text-[#0B1F33]' : 'text-[#0B1F33]'}`}>{row.label}</p>
                    <p className="text-xs text-[#5E7F99]">{row.desc}</p>
                  </div>
                  <p className={`font-700 text-sm whitespace-nowrap ml-4 ${row.positive ? 'text-green-600' : 'text-red-500'} ${row.highlight ? 'text-lg text-[#0B1F33]' : ''}`}>
                    {row.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Metric Cards */}
          <p className="font-700 text-[#0B1F33] mb-4">Key Metrics Defined</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {metrics.map((m) => (
              <div key={m.term} className={`rounded-2xl border p-5 ${m.color}`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`font-800 text-lg ${m.textColor}`}>{m.term}</span>
                  <span className="text-[#5E7F99] text-sm">— {m.full}</span>
                </div>
                <p className="text-xs text-[#374151] mb-1"><span className="font-700">Formula:</span> {m.formula}</p>
                <p className="text-xs text-[#5E7F99]"><span className="font-700">Benchmark:</span> {m.benchmark}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Example D2C Profit Calculation */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-2">Example D2C Profit Calculation</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            Here is a full unit economics breakdown for a Rs 1,000 D2C product sold through the brand's own website, with a Rs 300 average CAC and 15% COD return rate:
          </p>

          <div className="rounded-2xl border border-[#E6ECF2] overflow-hidden mb-4">
            <div className="bg-[#0B1F33] px-5 py-3">
              <p className="text-white font-700 text-sm">Product: Rs 1,000 — D2C Website Order (COD blend)</p>
            </div>
            <div className="divide-y divide-[#E6ECF2]">
              {[
                { label: 'Selling Price', value: 'Rs 1,000', note: 'Net of any discount offered', deduction: false },
                { label: 'Product Cost (COGS)', value: '− Rs 400', note: '40% of selling price', deduction: true },
                { label: 'CM1 (Gross Margin)', value: 'Rs 600', note: '60% gross margin', deduction: false, sub: true },
                { label: 'Payment Gateway Fee (2%)', value: '− Rs 20', note: 'Razorpay / Cashfree / Stripe India', deduction: true },
                { label: 'Shipping & Fulfillment', value: '− Rs 80', note: 'Last-mile delivery + packaging', deduction: true },
                { label: 'Returns Provision (15% RTO)', value: '− Rs 35', note: 'Reverse logistics + partial write-off', deduction: true },
                { label: 'CM2 (After Ops Costs)', value: 'Rs 465', note: '46.5% — amount available before ads', deduction: false, sub: true },
                { label: 'Advertising (CAC)', value: '− Rs 300', note: 'Blended Meta + Google spend per order', deduction: true },
                { label: 'CM3 (True Unit Profit)', value: 'Rs 165', note: '16.5% real profit per order', deduction: false, highlight: true },
              ].map((row, i) => (
                <div key={i} className={`flex items-center justify-between px-5 py-3 ${row.highlight ? 'bg-[#F2F4F8]' : 'bg-white'} ${row.sub && !row.highlight ? 'bg-[#F9FAFB]' : ''}`}>
                  <div>
                    <p className={`text-sm ${row.highlight || row.sub ? 'font-700 text-[#0B1F33]' : 'font-600 text-[#0B1F33]'}`}>{row.label}</p>
                    {row.note && <p className="text-xs text-[#5E7F99]">{row.note}</p>}
                  </div>
                  <p className={`font-700 text-sm whitespace-nowrap ml-4 ${row.highlight ? 'text-[#0B1F33] text-lg' : row.deduction ? 'text-red-500' : 'text-green-600'}`}>
                    {row.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4">
            <p className="text-sm text-[#374151]">
              <strong>What this means:</strong> From every Rs 1,000 in revenue, Rs 165 is real profit. That is a 16.5% CM3 — healthy, but thin. If CAC rises to Rs 400 (which happens during peak ad season), CM3 drops to Rs 65 or 6.5%. This is why D2C brands that have not built retention and referral channels become structurally unprofitable as ad costs rise.
            </p>
          </div>
        </section>

        {/* Why Most D2C Brands Lose Money */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-2">Why Most D2C Brands Lose Money</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            The same patterns appear across nearly every unprofitable D2C brand. Here are the four primary failure modes:
          </p>
          <div className="space-y-4">
            {[
              {
                num: '1',
                title: 'High and rising ad costs',
                desc: 'Meta and Google CPMs in India have risen 40–60% over three years. More brands are competing for the same audiences, pushing up auction prices. Brands that rely entirely on paid acquisition find that scaling ad spend beyond a certain point produces diminishing — and eventually negative — returns. Creative fatigue accelerates this: a winning ad creative typically stops performing in 2–6 weeks as the audience saturates.',
              },
              {
                num: '2',
                title: 'Low margins from the start',
                desc: 'Many brands launch with COGS that are too high relative to their selling price, under pressure to match competitor prices. A 35% gross margin looks acceptable until platform fees, shipping, and a modest CAC are applied — leaving CM3 at or below zero. The right sequence is to validate that CM3 is positive before scaling, not after. Scaling a negative-CM3 unit economics structure is scaling losses.',
              },
              {
                num: '3',
                title: 'Heavy discounting',
                desc: 'Discounting to generate sales volume is one of the fastest ways to destroy profitability. A 20% discount on a Rs 1,000 product with 40% gross margin eliminates half the gross profit before any other variable cost is applied. Brands that rely on discounting to drive repeat purchases are essentially paying customers to return rather than building genuine loyalty — which also means their repeat purchase data overstates retention quality.',
              },
              {
                num: '4',
                title: 'High return and RTO rates',
                desc: 'India-specific COD return rates average 20–35% in categories like fashion, footwear, and electronics accessories. Each RTO (return-to-origin) order costs forward shipping + reverse shipping + potential product damage — generating Rs 120–250 in cost with zero revenue. Brands that do not track RTO cost separately systematically underestimate their true variable costs and therefore overstate their contribution margins.',
              },
            ].map((card) => (
              <div key={card.num} className="flex gap-4 rounded-2xl border border-[#E6ECF2] bg-white p-5">
                <div className="w-8 h-8 bg-red-50 border border-red-200 text-red-700 rounded-full flex items-center justify-center font-700 text-sm shrink-0 mt-0.5">
                  {card.num}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                    <p className="font-700 text-[#0B1F33]">{card.title}</p>
                  </div>
                  <p className="text-[#5E7F99] text-sm leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Key Metrics Every D2C Brand Must Track */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-2">Key Metrics Every D2C Brand Must Track</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            Tracking these five metrics weekly — not monthly — gives you enough signal to make proactive decisions before problems compound:
          </p>
          <div className="space-y-3">
            {[
              {
                metric: 'CAC',
                label: 'Customer Acquisition Cost',
                why: 'Your single most important variable cost. Track blended CAC from your own data (total ad spend ÷ new customers), not platform-reported ROAS which overcounts conversions. Review weekly; rising CAC is an early warning for creative fatigue or audience saturation.',
                target: 'CAC < 30% of LTV',
              },
              {
                metric: 'LTV',
                label: 'Customer Lifetime Value',
                why: 'Measures the total revenue each customer generates over their lifetime with your brand. Calculated by cohort — not blended average. LTV growth is the best indicator that your retention and product strategy is working.',
                target: 'LTV:CAC ratio ≥ 3:1',
              },
              {
                metric: 'AOV',
                label: 'Average Order Value',
                why: 'Higher AOV spreads fixed logistics and payment costs across more revenue, improving CM2. Bundles, kits, and upsells at checkout are the most effective AOV improvement levers. A 20% increase in AOV on a Rs 700 product can add 4–6% to CM3.',
                target: 'Trend upward month-on-month',
              },
              {
                metric: 'Retention Rate',
                label: '90-Day Repeat Purchase Rate',
                why: 'The percentage of new customers who purchase again within 90 days. This is the most direct indicator of product-market fit and brand loyalty. A rate above 25% is strong for most D2C categories. Below 15% indicates a retention gap that needs systematic post-purchase communication work.',
                target: '> 25% for healthy brands',
              },
              {
                metric: 'CM3',
                label: 'Contribution Margin 3',
                why: 'The only metric that tells you if you are actually making money per order after all variable costs including advertising and returns. Must be tracked per SKU and per channel — blended CM3 hides which products and channels are profitable and which are destroying value.',
                target: '> 15% minimum; 25%+ for scalability',
              },
            ].map((row) => (
              <div key={row.metric} className="rounded-2xl border border-[#E6ECF2] p-5">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex items-center gap-3">
                    <span className="inline-block bg-[#0B1F33] text-white text-xs font-700 px-2.5 py-1 rounded-md">{row.metric}</span>
                    <p className="font-700 text-[#0B1F33] text-sm">{row.label}</p>
                  </div>
                  <span className="text-xs text-green-700 bg-green-50 border border-green-200 px-2.5 py-1 rounded-full font-700 whitespace-nowrap shrink-0">{row.target}</span>
                </div>
                <p className="text-[#5E7F99] text-sm leading-relaxed">{row.why}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How to Improve D2C Profitability */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-2">How to Improve D2C Profitability</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            There are four high-leverage levers. Work on them in this order — each one compounds the impact of the next:
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                step: '1',
                title: 'Increase AOV',
                points: [
                  'Add product bundles or kits at checkout',
                  'Upsell complementary products pre-purchase',
                  'Set free shipping thresholds above current average order value',
                  'Introduce subscription or multi-pack options',
                ],
                impact: 'AOV +20% → CM3 +4–6%',
              },
              {
                step: '2',
                title: 'Reduce CAC',
                points: [
                  'Test 8–12 new creative variations per month',
                  'Build strong audience exclusion lists',
                  'Shift budget to highest LTV-generating channels',
                  'Improve landing page conversion rate — same spend, more customers',
                ],
                impact: 'CAC −20% → CM3 +3–5%',
              },
              {
                step: '3',
                title: 'Improve Retention',
                points: [
                  'Build post-purchase email and WhatsApp sequences',
                  'Trigger reorder reminders based on product consumption cycle',
                  'Create loyalty incentives tied to purchase frequency, not discount depth',
                  'Personalize follow-up based on first product purchased',
                ],
                impact: 'Retention +10% → CM3 +8–15%',
              },
              {
                step: '4',
                title: 'Optimize Operations',
                points: [
                  'Reduce COD share by incentivizing prepaid orders (Rs 30–50 discount works)',
                  'Improve address quality at checkout to cut RTO rate',
                  'Negotiate logistics rates at volume — Rs 10–20/shipment saving compounds',
                  'Audit packaging size and weight to reduce volumetric surcharges',
                ],
                impact: 'Ops efficiency → CM3 +2–4%',
              },
            ].map((card) => (
              <div key={card.step} className="rounded-2xl border border-[#E6ECF2] p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 bg-[#0B1F33] text-white rounded-full flex items-center justify-center font-700 text-xs shrink-0">
                    {card.step}
                  </div>
                  <p className="font-700 text-[#0B1F33]">{card.title}</p>
                </div>
                <ul className="space-y-1.5 mb-3">
                  {card.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-sm text-[#5E7F99]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5E7F99] mt-1.5 shrink-0" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="bg-green-50 border border-green-200 rounded-lg px-3 py-1.5">
                  <p className="text-xs font-700 text-green-700">{card.impact}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How to Know If Your Brand Is Profitable */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-2">How to Know If Your Brand Is Profitable</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            Run this checklist for your brand right now. Every item you cannot check off is a profitability risk:
          </p>
          <div className="rounded-2xl border border-[#E6ECF2] overflow-hidden">
            {[
              { check: 'CAC is below 30% of your customer LTV', detail: 'If CAC exceeds LTV/3, you are destroying value on every customer acquired.' },
              { check: 'CM3 is above 15% on your top-selling SKUs', detail: 'Below 15% leaves no room for fixed cost coverage or investment.' },
              { check: 'You have repeat customers — 90-day repeat rate above 20%', detail: 'Without retention, every order requires paid acquisition at rising costs.' },
              { check: 'You track contribution margin per SKU, not just blended', detail: 'Blended margins hide loss-making products that drain the whole portfolio.' },
              { check: 'Your RTO rate is below 20% (or below 15% if fashion/footwear)', detail: 'High RTO rates silently erode 5–10% of effective revenue.' },
              { check: 'LTV:CAC ratio is 3:1 or higher', detail: 'Below 2:1, the business cannot cover fixed costs and generate sustainable profit.' },
              { check: 'You are not growing revenue by increasing ad spend on negative-CM3 products', detail: 'This is the single most common way D2C brands scale losses.' },
            ].map((item, i) => (
              <div key={i} className={`flex items-start gap-4 px-5 py-4 border-b border-[#E6ECF2] last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]'}`}>
                <Target className="w-4 h-4 text-[#5E7F99] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-700 text-[#0B1F33] mb-0.5">{item.check}</p>
                  <p className="text-xs text-[#5E7F99]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* India-Specific Challenges */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-2">India-Specific Challenges in D2C</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            Building a profitable D2C brand in India has challenges that do not exist in the same form in Western markets. These need explicit frameworks — not just awareness:
          </p>
          <div className="space-y-4">
            {[
              {
                icon: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />,
                title: 'COD returns and RTO rates',
                body: 'India still has approximately 55–65% COD penetration in Tier 2 and Tier 3 cities. Cash-on-delivery orders have return-to-origin (RTO) rates of 25–40% in high-return categories. Each RTO costs Rs 150–300 in combined forward + reverse shipping with zero revenue. Reducing RTO requires: (1) real-time address validation at checkout; (2) IVR confirmation calls for orders above Rs 1,000; (3) aggressive prepaid discount incentives; (4) proactive NDR management through courier APIs.',
              },
              {
                icon: <BarChart2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />,
                title: 'Logistics cost fragmentation',
                body: 'India\'s logistics market is fragmented. Shiprocket, Delhivery, Ecom Express, Blue Dart, and XpressBees all have different rate cards, performance profiles, and zone-based pricing. Most brands use a single courier or a single aggregator without optimizing on zone-based cost. A brand shipping 20% of orders to Zone 6 and 7 (North-East, J&K) on a courier with high remote area surcharges can be paying Rs 120–180/shipment on routes where an alternate courier charges Rs 75–90. Zone-level courier allocation is an underused Rs 15–30/order optimization.',
              },
              {
                icon: <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />,
                title: 'Payment failures and COD fraud',
                body: 'Payment failure rates on prepaid orders in India average 8–15% at checkout due to UPI timeouts, card declines, and net banking errors. Each failure represents a potential lost sale. Recovery through abandoned cart email/WhatsApp sequences can recover 15–25% of payment failures. COD fraud — customers placing orders with no intent to receive — concentrates in certain pin codes and customer segments. Blocklisting high-fraud pincodes and applying order scoring for suspicious profiles reduces RTO rates without impacting genuine customers.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-[#E6ECF2] p-5">
                <div className="flex items-start gap-3 mb-2">
                  {item.icon}
                  <p className="font-700 text-[#0B1F33]">{item.title}</p>
                </div>
                <p className="text-[#5E7F99] text-sm leading-relaxed pl-8">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Internal linking — calculators */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-2">Tools to Calculate Your D2C Profitability</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            Use these calculators to model your actual unit economics — not estimates:
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: '/calculators/profit-margin-calculator', label: 'Profit Margin Calculator', desc: 'Calculate CM1, CM2, and CM3 for any product.' },
              { href: '/calculators/cac-calculator', label: 'CAC Calculator', desc: 'Find your true customer acquisition cost from ad spend data.' },
              { href: '/calculators/amazon-india-profit-calculator', label: 'Amazon India Profit Calculator', desc: 'Full FBA profit breakdown for Amazon sellers.' },
              { href: '/calculators/break-even-roas-calculator', label: 'Break-Even ROAS Calculator', desc: 'Calculate the minimum ROAS needed to be profitable on ads.' },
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

        {/* Final Summary */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Final Summary</h2>
          <div className="bg-[#0B1F33] rounded-2xl p-7">
            <div className="flex items-center gap-2 mb-5">
              <TrendingUp className="w-5 h-5 text-blue-300" />
              <p className="text-white font-800 text-lg">What Makes a D2C Brand Profitable in India</p>
            </div>
            <ul className="space-y-3">
              {[
                'Profitability is not about revenue size — it is about CM3. A Rs 1 crore brand with 20% CM3 is more valuable than a Rs 5 crore brand with 4% CM3.',
                'The CAC-LTV relationship is the core equation. Every decision — ad strategy, retention, pricing, product mix — should be evaluated through its impact on this ratio.',
                'India-specific costs (COD returns, logistics fragmentation, payment failures) add 8–15% in variable costs that most brands undercount. Track them explicitly or they will quietly erode margins.',
                'Retention is the most capital-efficient profitability lever. A 10% improvement in 90-day repeat rate adds more to profit than a 20% increase in new customer acquisition, at a fraction of the cost.',
                'Scale only after CM3 is positive and LTV:CAC is above 3:1. Scaling before that point accelerates losses, not growth.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-blue-300 mt-0.5 shrink-0" />
                  <span className="text-[#A8C0D6] text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Related Guides */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Related Guides and Resources</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: '/blog/amazon-fba-fees-india-complete-guide', label: 'Amazon FBA Fees India 2026', desc: 'Complete breakdown of all Amazon FBA fees and how they affect profit.' },
              { href: '/blog/amazon-asin-number', label: 'What Is Amazon ASIN Number?', desc: 'Understand ASINs and how to use them for marketplace strategy.' },
              { href: '/marketplace-comparison/fba-vs-self-fulfilled', label: 'FBA vs Self Fulfilled (FBM)', desc: 'Which fulfillment model makes more sense for your product and margin?' },
              { href: '/guide/amazon-fba-fees-and-profit-guide', label: 'Amazon FBA Fees & Profit Guide', desc: 'Deep dive into optimizing FBA costs for sellers in India.' },
              { href: '/guide/reduce-acos-guide', label: 'How to Reduce Amazon ACOS', desc: 'Practical techniques for cutting ad spend while maintaining sales.' },
              { href: '/services/profitability-audit', label: 'Get a Profitability Audit', desc: 'EcomGrow builds a full CM1/CM2/CM3 model for your brand.' },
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
            <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Find Out Where Your D2C Margin Is Going</h2>
            <p className="text-[#5E7F99] leading-relaxed max-w-xl mx-auto">
              The EcomGrow profitability audit builds a complete CM1, CM2, and CM3 model for your brand across SKUs and channels — and identifies the highest-impact interventions to improve sustainable margin.
            </p>
          </div>
          <ProfitAuditForm />
        </div>
      </section>
    </div>
  );
}
