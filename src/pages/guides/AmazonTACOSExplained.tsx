import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { Link } from '../../router';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import {
  CheckCircle,
  AlertCircle,
  Info,
  TrendingUp,
  TrendingDown,
  ArrowDown,
  ChevronRight,
  BarChart2,
} from 'lucide-react';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is TACOS on Amazon?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Amazon TACOS stands for Total Advertising Cost of Sales. It measures your advertising spend as a percentage of your total revenue — including both ad-attributed sales and organic sales. Formula: TACOS = (Ad Spend ÷ Total Revenue) × 100.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is TACOS better than ACOS on Amazon?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Both metrics serve different purposes. ACOS measures the efficiency of your ad campaigns in isolation. TACOS measures the true impact of advertising on your entire business — including organic growth. Successful Amazon brands track both: ACOS to optimize campaigns, TACOS to measure business health.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do Amazon sellers reduce TACOS?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Reduce TACOS by: improving your listing conversion rate (images, title, bullets), adding negative keywords to stop wasting ad spend, pausing underperforming keywords, building organic rank through ad-driven sales velocity, and generating more reviews to improve organic conversion.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is a good TACOS on Amazon?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A good TACOS depends on your stage: 20–40% is normal during product launch, 10–20% for a growing brand building organic rank, and below 10% for an established brand with strong organic sales. The goal is a declining TACOS trend over time — which signals that organic sales are growing faster than ad spend.',
      },
    },
  ],
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Amazon TACOS Explained',
  description:
    'Learn what Amazon TACOS means, how to calculate TACOS, the difference between TACOS and ACOS, and how successful sellers use TACOS to scale profitably on Amazon.',
  author: { '@type': 'Organization', name: 'EcomGrow' },
  publisher: { '@type': 'Organization', name: 'EcomGrow' },
  datePublished: '2026-03-05',
  dateModified: '2026-03-05',
};

export function AmazonTACOSExplained() {
  const breadcrumbItems = [
    { label: 'Guides', href: '/guides' },
    { label: 'Amazon TACOS Explained', href: '/guide/amazon-tacos-explained' },
  ];

  const internalLinks = [
    {
      href: '/blog/amazon-ppc-strategy-india-2026',
      title: 'Amazon PPC Strategy Guide',
      description: 'Build a full Amazon advertising strategy and reduce your ACOS.',
    },
    {
      href: '/guide/amazon-listing-optimization-guide',
      title: 'Amazon Listing Optimization Guide',
      description: 'Improve conversion rates to lower TACOS without cutting ad spend.',
    },
    {
      href: '/calculators/amazon-india-profit-calculator',
      title: 'Amazon Profit Calculator',
      description: 'Model your true per-SKU margin before scaling advertising.',
    },
    {
      href: '/guide/amazon-fba-fees-and-profit-guide',
      title: 'Amazon FBA Fees and Profit Guide',
      description: 'Understand all cost layers before setting your advertising budget.',
    },
  ];

  return (
    <>
      <SEOHead
        title="Amazon TACOS Explained (Complete Guide) | EcomGrow"
        description="Learn what Amazon TACOS means, how to calculate TACOS, and how successful sellers use TACOS to scale profitably on Amazon. Includes TACOS vs ACOS comparison and benchmarks."
        canonical="https://ecomgrow.in/guide/amazon-tacos-explained"
        keywords="amazon tacos explained, what is tacos amazon, amazon tacos formula, tacos vs acos amazon, amazon tacos calculation, amazon advertising tacos, amazon tacos strategy, reduce tacos amazon, what is a good tacos on amazon, how to calculate tacos amazon"
        schema={[articleSchema, faqSchema]}
      />

      {/* Hero */}
      <section className="bg-[#F2F4F8] py-12 px-6 border-b border-[#E6ECF2]">
        <div className="max-w-3xl mx-auto">
          <Breadcrumb items={breadcrumbItems} />
          <div className="mt-5 mb-6 flex flex-wrap gap-2">
            <span className="inline-block bg-blue-100 text-blue-700 text-xs font-700 px-3 py-1 rounded-full uppercase tracking-wide">
              Paid Media
            </span>
            <span className="inline-block bg-[#EFF6FF] text-[#1E40AF] text-xs font-700 px-3 py-1 rounded-full uppercase tracking-wide">
              Intermediate
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-800 text-[#0B1F33] leading-tight mb-4">
            Amazon TACOS Explained
          </h1>
          <p className="text-xl text-[#4B5563] leading-relaxed mb-5 font-400">
            Understand how Total Advertising Cost of Sales helps Amazon sellers measure real advertising profitability.
          </p>
          <p className="text-sm text-[#5E7F99] mb-6">
            EcomGrow Editorial Team &middot; March 2026 &middot; 15 min read
          </p>
          <p className="text-[#4B5563] leading-relaxed mb-6">
            Many Amazon sellers focus only on ACOS. However, experienced brands track TACOS to understand how advertising affects total revenue and organic sales growth — not just ad-attributed sales in isolation.
          </p>
          <Link href="/contact">
            <button className="inline-flex items-center gap-2 bg-[#0B1F33] text-white font-700 text-sm px-6 py-3 rounded-xl hover:bg-[#113A63] transition-colors">
              Get Free Amazon Account Audit
              <ChevronRight size={15} />
            </button>
          </Link>
        </div>
      </section>

      {/* Article Body */}
      <section className="bg-white">
        <div className="max-w-3xl mx-auto px-6 py-12">

          {/* Featured Snippet */}
          <div className="bg-[#0B1F33] rounded-2xl p-6 mb-10 text-white">
            <div className="flex items-center gap-2 mb-4">
              <Info size={18} className="text-blue-300 shrink-0" />
              <h2 className="text-lg font-700 text-white">What is TACOS on Amazon?</h2>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Amazon TACOS stands for <span className="text-white font-700">Total Advertising Cost of Sales</span>. It measures advertising spend compared to <span className="text-white font-700">total revenue</span> — including both ad-driven and organic sales.
            </p>
            <div className="bg-[#0D2137] rounded-xl p-4 mb-4 font-mono text-sm">
              <p className="text-blue-300 font-700 mb-1">TACOS Formula</p>
              <p className="text-white">TACOS = (Ad Spend ÷ Total Revenue) × 100</p>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              A declining TACOS over time means organic sales are growing — a sign of a healthy, scaling Amazon business.
            </p>
          </div>

          {/* Quick Summary */}
          <div className="bg-[#EFF6FF] border border-blue-200 rounded-2xl p-6 mb-10">
            <div className="flex items-center gap-2 mb-4">
              <BarChart2 size={18} className="text-blue-600 shrink-0" />
              <p className="font-700 text-[#0B1F33]">Quick Summary</p>
            </div>
            <ul className="space-y-2">
              {[
                'TACOS measures advertising cost as a % of total sales — not just ad-attributed sales.',
                'Lower TACOS over time signals stronger organic growth.',
                'Growing brands aim to reduce TACOS as they scale organic rank.',
                'TACOS is a better business health metric than ACOS alone.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle size={15} className="text-blue-500 mt-0.5 shrink-0" />
                  <span className="text-sm text-[#4B5563]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* How to Calculate TACOS */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">How to Calculate TACOS on Amazon</h2>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            The Amazon TACOS calculation is simple once you have your numbers from Seller Central:
          </p>
          <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-6 mb-6">
            <p className="text-sm font-700 text-[#5E7F99] uppercase tracking-wide mb-4">TACOS Calculation Example</p>
            <div className="space-y-0">
              {[
                ['Advertising Spend', '₹20,000', false],
                ['Ad-Attributed Sales', '₹1,00,000', false],
                ['Organic Sales', '₹2,00,000', false],
                ['Total Revenue', '₹3,00,000', false],
                ['TACOS = ₹20,000 ÷ ₹3,00,000 × 100', '6.6%', true],
              ].map(([label, value, highlight], i) => (
                <div
                  key={i}
                  className={`flex justify-between items-center py-3 ${i < 4 ? 'border-b border-[#E6ECF2]' : ''} ${highlight ? 'bg-[#ECFDF5] rounded-xl px-3 mt-2' : ''}`}
                >
                  <span className={highlight ? 'text-[#065F46] font-700 text-sm' : 'text-[#4B5563] text-sm'}>{label}</span>
                  <span className={`font-700 ${highlight ? 'text-[#065F46] text-xl' : 'text-[#0B1F33]'}`}>{value}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#5E7F99] mt-4">
              Only 6.6% of total revenue is being spent on advertising — a strong sign that organic sales are carrying most of the business.
            </p>
          </div>

          {/* ACOS vs TACOS vs ROAS */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">ACOS vs TACOS vs ROAS</h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Understanding the difference between TACOS and ACOS is critical. They are not interchangeable:
          </p>
          <div className="overflow-x-auto my-6">
            <table className="border-collapse w-full text-sm">
              <thead>
                <tr className="bg-[#0B1F33]">
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">Metric</th>
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">Formula</th>
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">What It Measures</th>
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">Best Used For</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['ACOS', 'Ad Spend ÷ Ad Sales × 100', 'Ad spend vs ad-attributed sales only', 'Optimizing individual campaigns'],
                  ['TACOS', 'Ad Spend ÷ Total Revenue × 100', 'Ad spend vs total business revenue', 'Measuring overall business health'],
                  ['ROAS', 'Ad Sales ÷ Ad Spend', 'Revenue earned per ₹1 of ad spend', 'Measuring advertising efficiency'],
                ].map(([metric, formula, measures, use], i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#0B1F33] font-700">{metric}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#4B5563] font-mono text-xs">{formula}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#4B5563]">{measures}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#5E7F99] text-xs">{use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 mb-6">
            <AlertCircle size={16} className="text-amber-600 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800 leading-relaxed">
              <span className="font-700">Common mistake:</span> Sellers with high organic sales often see a "low ACOS" and assume all is well — but their TACOS is actually high because total revenue is much larger than ad sales. Always compare both.
            </p>
          </div>

          {/* Why TACOS Matters */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Why TACOS Is Important for Amazon Sellers</h2>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            TACOS is the metric that connects your advertising investment to your total business performance. Here is what it reveals:
          </p>
          <ul className="space-y-3 mb-6">
            {[
              ['Advertising impact on organic sales', 'If TACOS drops while ad spend stays flat, your ads are building organic rank — meaning more sales without additional spend.'],
              ['Overall advertising profitability', 'A low TACOS means a smaller proportion of total revenue goes to ads, leaving more for product cost, fulfillment, and profit.'],
              ['Long-term growth performance', 'Tracking TACOS monthly shows whether your business is becoming more or less dependent on paid traffic over time.'],
              ['Real business profitability', 'ACOS can look great while TACOS is still high. Only TACOS gives you the full picture of advertising\'s true cost to the business.'],
            ].map(([title, body], i) => (
              <li key={i} className="border border-[#E6ECF2] rounded-xl p-4">
                <p className="font-700 text-[#0B1F33] mb-1 text-sm">{title}</p>
                <p className="text-[#4B5563] text-sm leading-relaxed">{body}</p>
              </li>
            ))}
          </ul>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            Successful Amazon brands track TACOS weekly alongside ACOS and use the trend — not just the number — to guide ad budget decisions.
          </p>

          {/* What is a good TACOS */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">What Is a Good TACOS on Amazon?</h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            A "good" TACOS depends entirely on your stage of growth. Here are the benchmarks:
          </p>
          <div className="overflow-x-auto my-6">
            <table className="border-collapse w-full text-sm">
              <thead>
                <tr className="bg-[#F2F4F8]">
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Stage</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Typical TACOS</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">What It Means</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Product Launch', '20–40%', 'Normal — ads are driving all early sales, organic is near zero'],
                  ['Growing Brand', '10–20%', 'Organic rank is improving, ads still needed to maintain momentum'],
                  ['Established Brand', 'Below 10%', 'Strong organic sales — ads are supplementing, not carrying the business'],
                ].map(([stage, tacos, meaning], i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#0B1F33] font-700">{stage}</td>
                    <td className={`border border-[#E6ECF2] px-4 py-3 font-700 ${i === 0 ? 'text-amber-600' : i === 1 ? 'text-blue-600' : 'text-[#065F46]'}`}>{tacos}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#4B5563] text-xs">{meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[#4B5563] text-sm leading-relaxed mb-5">
            The goal is not a specific number — it is a <span className="font-700 text-[#0B1F33]">declining trend</span>. If your TACOS is falling month over month while revenue grows, your Amazon advertising strategy is working.
          </p>

          {/* How large brands use TACOS */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">How Large Amazon Brands Use TACOS</h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Top-performing Amazon brands treat advertising as an investment in organic rank — not just a demand generation channel. The strategy follows a predictable cycle:
          </p>
          <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-6 mb-6">
            <div className="flex flex-col gap-0">
              {[
                ['Step 1', 'Increase ad spend to target high-volume keywords', 'Ads drive initial sales velocity'],
                ['Step 2', 'Sales velocity signals improve organic ranking', 'Amazon rewards converting products with rank'],
                ['Step 3', 'Organic ranking improves, organic sales increase', 'More sales happen without ads'],
                ['Step 4', 'Total revenue grows faster than ad spend', 'TACOS falls — advertising becomes more efficient'],
              ].map(([step, action, result], i, arr) => (
                <div key={i} className="flex flex-col items-center w-full">
                  <div className="w-full bg-white border border-[#E6ECF2] rounded-xl px-5 py-4">
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 bg-[#0B1F33] rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-white text-xs font-700">{i + 1}</span>
                      </div>
                      <div>
                        <p className="font-700 text-[#0B1F33] text-sm">{action}</p>
                        <p className="text-xs text-[#5E7F99] mt-0.5">{result}</p>
                      </div>
                    </div>
                  </div>
                  {i < arr.length - 1 && (
                    <ArrowDown size={16} className="text-[#8CA9C0] my-1" />
                  )}
                </div>
              ))}
            </div>
            <div className="mt-4 bg-[#ECFDF5] border border-green-200 rounded-xl p-3 flex items-center gap-2">
              <TrendingDown size={16} className="text-[#065F46] shrink-0" />
              <p className="text-sm font-700 text-[#065F46]">TACOS decreasing over time = healthy advertising strategy</p>
            </div>
          </div>

          {/* CTA mid-page */}
          <div className="bg-[#07111E] rounded-2xl p-6 text-center my-10">
            <p className="text-white font-700 text-lg mb-2">Not sure what your TACOS is telling you?</p>
            <p className="text-[#7EB8E0] text-sm mb-5">Our team reviews your Amazon ad account and gives you a clear picture of ACOS, TACOS, and where to optimize.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 bg-white text-[#0B1F33] font-700 text-sm px-6 py-3 rounded-xl hover:bg-[#EBF2F8] transition-colors w-full sm:w-auto justify-center">
                  Get Free Amazon Audit
                  <ChevronRight size={15} />
                </button>
              </Link>
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 border border-white/20 text-white font-600 text-sm px-6 py-3 rounded-xl hover:bg-white/10 transition-colors w-full sm:w-auto justify-center">
                  Book Free Consultation
                </button>
              </Link>
            </div>
          </div>

          {/* TACOS Growth Trend */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">TACOS Growth Trend Over Time</h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Understanding the TACOS lifecycle helps set realistic expectations at each stage of your Amazon growth:
          </p>
          <div className="space-y-3 mb-8">
            {[
              { month: 'Month 1', tacos: '25–35%', desc: 'High TACOS during product launch. Ads are driving all sales — organic rank is near zero.', color: 'text-red-500', bg: 'bg-red-50 border-red-200' },
              { month: 'Month 3', tacos: '18–25%', desc: 'Organic sales begin increasing as keyword rank improves. TACOS starts to fall.', color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200' },
              { month: 'Month 6', tacos: '10–18%', desc: 'Organic sales dominate revenue. Ads are supplementing, not carrying the business.', color: 'text-blue-600', bg: 'bg-blue-50 border-blue-200' },
              { month: 'Month 12+', tacos: 'Below 10%', desc: 'Established organic rank. Strong reviews. Ads are profitable additions to organic growth.', color: 'text-[#065F46]', bg: 'bg-[#ECFDF5] border-green-200' },
            ].map((row, i) => (
              <div key={i} className={`border rounded-xl p-4 ${row.bg}`}>
                <div className="flex justify-between items-center mb-1">
                  <p className="font-700 text-[#0B1F33] text-sm">{row.month}</p>
                  <span className={`font-700 text-sm ${row.color}`}>{row.tacos}</span>
                </div>
                <p className="text-[#4B5563] text-sm leading-relaxed">{row.desc}</p>
              </div>
            ))}
          </div>

          {/* How to Reduce TACOS */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">How to Reduce TACOS on Amazon</h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Reducing TACOS requires improving both advertising efficiency and organic sales simultaneously:
          </p>
          <div className="space-y-3 mb-6">
            {[
              {
                num: '1',
                title: 'Improve product listing conversion rate',
                body: 'Better images, benefit-driven bullet points, and A+ content directly improve conversion — meaning every click (paid or organic) is more likely to result in a sale. See our Amazon Listing Optimization Guide for a full framework.',
                link: '/guide/amazon-listing-optimization-guide',
                linkLabel: 'Listing Optimization Guide',
              },
              {
                num: '2',
                title: 'Optimize PPC campaigns aggressively',
                body: 'Pause keywords with high spend and no conversions. Add negative keywords weekly to stop wasting budget on irrelevant searches. Move budget to converting search terms.',
                link: null,
                linkLabel: null,
              },
              {
                num: '3',
                title: 'Target long-tail keywords',
                body: 'Long-tail keywords (3–5 words) have lower competition, lower CPCs, and often higher purchase intent. Ranking for them costs less and converts better — improving your TACOS from both sides.',
                link: null,
                linkLabel: null,
              },
              {
                num: '4',
                title: 'Generate more product reviews',
                body: 'Products with more reviews convert at higher rates organically. Higher organic conversion improves organic rank, which grows organic revenue — and a larger organic revenue base means a lower TACOS percentage.',
                link: null,
                linkLabel: null,
              },
              {
                num: '5',
                title: 'Scale profitable keywords, cut the rest',
                body: 'Identify the 20% of keywords driving 80% of profitable sales. Scale those. Pause everything else. Concentrated spend on proven keywords builds rank faster and reduces wasted ad spend.',
                link: null,
                linkLabel: null,
              },
              {
                num: '6',
                title: 'Improve organic product ranking',
                body: 'Every organic sale that happens without an ad click reduces TACOS. Build organic rank through consistent sales velocity, review accumulation, keyword relevance in your listing, and click-through rate optimization.',
                link: null,
                linkLabel: null,
              },
            ].map((item, i) => (
              <div key={i} className="border border-[#E6ECF2] rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 bg-[#0B1F33] rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-white text-xs font-700">{item.num}</span>
                  </div>
                  <div>
                    <p className="font-700 text-[#0B1F33] mb-1 text-sm flex items-center gap-1">
                      <TrendingDown size={14} className="text-blue-500" />
                      {item.title}
                    </p>
                    <p className="text-[#4B5563] text-sm leading-relaxed">{item.body}</p>
                    {item.link && (
                      <Link href={item.link} className="inline-flex items-center gap-1 text-xs font-700 text-[#113A63] mt-2 hover:text-[#0B1F33] transition-colors">
                        {item.linkLabel} <ChevronRight size={12} />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Real Example */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Real Example of TACOS Improvement</h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Here is how TACOS improves as a brand builds organic rank over 6 months:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="border border-red-200 bg-red-50 rounded-2xl p-5">
              <p className="text-xs font-700 text-red-600 uppercase tracking-wide mb-3">Before Optimization (Month 1)</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-[#4B5563]">Ad Spend</span><span className="font-700 text-[#0B1F33]">₹50,000</span></div>
                <div className="flex justify-between"><span className="text-[#4B5563]">Total Revenue</span><span className="font-700 text-[#0B1F33]">₹1,50,000</span></div>
                <div className="flex justify-between border-t border-red-200 pt-2 mt-2"><span className="font-700 text-red-700">TACOS</span><span className="font-700 text-red-600 text-lg">33%</span></div>
              </div>
            </div>
            <div className="border border-green-200 bg-[#ECFDF5] rounded-2xl p-5">
              <p className="text-xs font-700 text-[#065F46] uppercase tracking-wide mb-3">After Optimization (Month 6)</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-[#4B5563]">Ad Spend</span><span className="font-700 text-[#0B1F33]">₹60,000</span></div>
                <div className="flex justify-between"><span className="text-[#4B5563]">Total Revenue</span><span className="font-700 text-[#0B1F33]">₹4,00,000</span></div>
                <div className="flex justify-between border-t border-green-200 pt-2 mt-2"><span className="font-700 text-[#065F46]">TACOS</span><span className="font-700 text-[#065F46] text-lg">15%</span></div>
              </div>
            </div>
          </div>
          <div className="bg-[#EFF6FF] border border-blue-200 rounded-xl p-4 flex gap-3 mb-6">
            <TrendingUp size={16} className="text-blue-600 shrink-0 mt-0.5" />
            <p className="text-sm text-blue-800 leading-relaxed">
              <span className="font-700">Ad spend increased by only ₹10,000</span> — but total revenue grew by ₹2,50,000. TACOS dropped from 33% to 15% because organic sales grew much faster than ad spend. This is the goal of Amazon advertising strategy.
            </p>
          </div>

          {/* Common Mistakes */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Common TACOS Mistakes</h2>
          <ul className="space-y-3 mb-6">
            {[
              ['Only tracking ACOS', 'ACOS can look healthy while TACOS is high — if organic sales are large, ACOS and TACOS can diverge significantly. Track both.'],
              ['Ignoring organic sales growth', 'The whole point of tracking TACOS is to measure whether ads are building organic rank. If you do not track organic, you cannot measure this.'],
              ['Advertising poor-converting listings', 'Running ads to a listing with bad images or weak bullets burns spend without improving rank. Fix the listing before scaling ad spend.'],
              ['Not analyzing campaign data weekly', 'TACOS changes gradually. Weekly analysis allows you to spot trends and adjust before problems compound. Monthly reviews miss the window.'],
              ['Cutting ad spend too early to reduce TACOS', 'Reducing TACOS by cutting ads can hurt organic rank — the opposite of the goal. The right path is growing total revenue, not cutting ad spend.'],
            ].map(([title, body], i) => (
              <li key={i} className="border border-[#E6ECF2] rounded-xl p-4">
                <p className="font-700 text-[#0B1F33] mb-1 flex items-center gap-2 text-sm">
                  <AlertCircle size={14} className="text-amber-500" />
                  {title}
                </p>
                <p className="text-[#4B5563] text-sm leading-relaxed">{body}</p>
              </li>
            ))}
          </ul>

          {/* Checklist */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">TACOS Optimization Checklist</h2>
          <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-6 mb-8">
            <div className="space-y-3">
              {[
                ['Listing Images', 'Main image on white, 6+ total, lifestyle and infographic included'],
                ['Product Title', 'Primary keyword in first 80 characters, brand name present'],
                ['Negative Keywords', 'Added weekly from search term report to stop wasted spend'],
                ['Underperforming Keywords', 'Paused or bid-reduced if spend exceeds breakeven ACOS'],
                ['Reviews', 'Request a Review enabled for every order; Vine enrolled if available'],
                ['Campaign Analysis', 'Reviewed weekly — TACOS trend, ACOS by campaign, top search terms'],
                ['Organic Rank Tracked', 'Primary keywords tracked weekly to confirm rank improvements'],
                ['Profitable Keywords Scaled', 'Top 20% of keywords by profitable sales receiving increased bids'],
              ].map(([area, desc], i) => (
                <div key={i} className="flex items-start gap-3 py-2 border-b border-[#E6ECF2] last:border-0">
                  <div className="w-5 h-5 rounded border-2 border-[#8CA9C0] mt-0.5 shrink-0 flex items-center justify-center bg-white">
                    <CheckCircle size={13} className="text-[#065F46]" />
                  </div>
                  <div>
                    <p className="font-700 text-[#0B1F33] text-sm">{area}</p>
                    <p className="text-xs text-[#5E7F99] mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Why EcomGrow */}
          <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={18} className="text-[#113A63]" />
              <h2 className="text-lg font-700 text-[#0B1F33]">Why EcomGrow Understands Amazon Advertising</h2>
            </div>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
              Our team has worked with more than 200 ecommerce brands across categories — from electronics to personal care to home goods. We manage large-scale Amazon advertising campaigns where TACOS is the primary performance metric, not ROAS.
            </p>
            <p className="text-[#4B5563] text-sm leading-relaxed">
              Our focus is profit-driven growth — building organic rank through smart ad investment, not just increasing ad spend to chase revenue. If your TACOS is not declining over time, something in your strategy needs to change.
            </p>
          </div>

          {/* Key Takeaways */}
          <div className="bg-[#0B1F33] rounded-2xl p-6 text-white mt-10 mb-10">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={18} className="text-blue-300" />
              <p className="text-lg font-700 text-white">Key Takeaways</p>
            </div>
            <ul className="space-y-3">
              {[
                'TACOS = Ad Spend ÷ Total Revenue × 100. It includes organic sales — ACOS does not.',
                'A declining TACOS over time is the strongest signal of a healthy Amazon advertising strategy.',
                'Product launch TACOS of 20–40% is normal. Below 10% is the target for established brands.',
                'Reduce TACOS by improving listing conversion, not by cutting ad spend.',
                'Track TACOS weekly alongside ACOS. One tells you about your campaigns; the other tells you about your business.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle size={16} className="text-blue-300 mt-0.5 shrink-0" />
                  <span className="text-gray-200 leading-relaxed text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* FAQ */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4 mb-10">
            {[
              {
                q: 'What is TACOS on Amazon?',
                a: 'Amazon TACOS stands for Total Advertising Cost of Sales. It measures your advertising spend as a percentage of your total revenue — including both ad-attributed sales and organic sales. Formula: TACOS = (Ad Spend ÷ Total Revenue) × 100.',
              },
              {
                q: 'Is TACOS better than ACOS on Amazon?',
                a: 'Both metrics serve different purposes. ACOS measures the efficiency of your ad campaigns in isolation. TACOS measures the true impact of advertising on your entire business — including organic growth. Track both: ACOS to optimize campaigns day-to-day, TACOS to assess business health month-to-month.',
              },
              {
                q: 'How do Amazon sellers reduce TACOS?',
                a: 'Reduce TACOS by improving your listing conversion rate (images, title, bullet points), adding negative keywords to stop wasting ad spend, pausing underperforming keywords, and building organic rank through ad-driven sales velocity to increase organic revenue.',
              },
              {
                q: 'What is a good TACOS on Amazon?',
                a: 'A good TACOS depends on your stage: 20–40% during product launch, 10–20% for a growing brand, and below 10% for an established brand with strong organic sales. More important than the number is the trend — a falling TACOS over time signals healthy growth.',
              },
            ].map((item, i) => (
              <div key={i} className="border border-[#E6ECF2] rounded-xl p-5">
                <p className="font-700 text-[#0B1F33] mb-2">{item.q}</p>
                <p className="text-[#4B5563] text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          {/* Internal Links */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Related Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {internalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block border border-[#E6ECF2] rounded-2xl p-5 hover:border-[#113A63] hover:shadow-sm transition-all"
              >
                <p className="text-[#0B1F33] font-700 mb-1 flex items-center gap-1 text-sm">
                  {link.title}
                  <ChevronRight size={14} className="text-[#5E7F99]" />
                </p>
                <p className="text-sm text-[#5E7F99] leading-relaxed">{link.description}</p>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#F2F4F8] py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">
              Free Amazon Advertising Audit
            </h2>
            <p className="text-[#5E7F99] leading-relaxed max-w-xl mx-auto mb-6">
              Want to know your actual ACOS, TACOS, and campaign performance? Our team reviews your Amazon ad account and delivers a clear, actionable report — no obligation.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 bg-[#0B1F33] text-white font-700 text-sm px-6 py-3 rounded-xl hover:bg-[#113A63] transition-colors w-full sm:w-auto justify-center">
                  Get Free Amazon Audit
                  <ChevronRight size={15} />
                </button>
              </Link>
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 border border-[#0B1F33] text-[#0B1F33] font-600 text-sm px-6 py-3 rounded-xl hover:bg-[#F2F4F8] transition-colors w-full sm:w-auto justify-center">
                  Book Free Consultation
                </button>
              </Link>
            </div>
          </div>
          <ProfitAuditForm />
        </div>
      </section>
    </>
  );
}
