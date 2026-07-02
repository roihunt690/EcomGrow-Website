import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { Link } from '../../router';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import {
  CheckCircle,
  AlertCircle,
  TrendingDown,
  TrendingUp,
  ChevronRight,
  BarChart2,
  Target,
  Info,
} from 'lucide-react';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is a good ACOS on Amazon?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A good ACOS depends on your product margin. Many sellers target an ACOS between 15% and 30%. The most important benchmark is your break-even ACOS — calculated as your profit margin percentage. If your ACOS is below your break-even, you are advertising profitably.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can ACOS be reduced quickly?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Pausing poor-performing keywords and adding negative keywords can reduce ACOS within a few weeks. Listing improvements and bid optimization take slightly longer but have a compounding effect on ACOS over time.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does listing quality affect ACOS?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. A higher conversion rate means more sales from the same number of clicks — which directly lowers ACOS. Better product images, clear titles, strong bullet points, and positive reviews all improve conversion rate and reduce ACOS.',
      },
    },
    {
      '@type': 'Question',
      name: 'How often should Amazon campaigns be optimized?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ideally every week. Weekly optimization allows you to catch wasted spend early, add negative keywords from fresh search term data, and adjust bids before poor performance compounds. Monthly reviews are too infrequent for active campaigns.',
      },
    },
  ],
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'How to Reduce ACOS on Amazon',
  description:
    'Learn how to reduce ACOS on Amazon using proven PPC strategies, keyword optimization, and listing improvements.',
  author: { '@type': 'Organization', name: 'EcomGrow' },
  publisher: { '@type': 'Organization', name: 'EcomGrow' },
  datePublished: '2026-03-05',
  dateModified: '2026-03-05',
};

const strategies = [
  {
    num: '1',
    title: 'Optimize Product Listings',
    body: 'Better images and descriptions increase conversion rates. A higher conversion rate means more sales from the same ad spend — which directly lowers ACOS.',
    link: '/guide/amazon-listing-optimization-guide',
    linkLabel: 'Amazon Listing Optimization Guide',
  },
  {
    num: '2',
    title: 'Use Long-Tail Keywords',
    body: 'Long-tail keywords have lower competition, lower CPCs, and higher purchase intent.',
    note: 'Instead of "wireless earbuds" → use "wireless earbuds for gym running"',
    link: null,
    linkLabel: null,
  },
  {
    num: '3',
    title: 'Pause Poor-Performing Keywords',
    body: 'Identify keywords with high spend but low or zero sales. Pause them or reduce bids to stop wasting budget.',
    link: null,
    linkLabel: null,
  },
  {
    num: '4',
    title: 'Separate Campaign Types',
    body: 'Running broad, phrase, and exact match keywords in the same campaign limits control. Create separate campaigns for each match type to manage bids and budgets independently.',
    link: null,
    linkLabel: null,
  },
  {
    num: '5',
    title: 'Use Negative Keywords',
    body: 'Negative keywords prevent your ads from showing for irrelevant searches. Review the search term report weekly and block terms like "cheap", "free", or unrelated category terms.',
    link: null,
    linkLabel: null,
  },
  {
    num: '6',
    title: 'Improve Product Conversion Rate',
    body: 'Every unsold click costs money. Better images, more reviews, and clearer descriptions turn more clicks into purchases — reducing what you spend per sale.',
    link: null,
    linkLabel: null,
  },
  {
    num: '7',
    title: 'Adjust Bidding Strategy',
    body: 'Reduce bids on keywords where CPC is high but conversion is low. Increase bids on keywords that already convert well to scale what is working.',
    link: null,
    linkLabel: null,
  },
  {
    num: '8',
    title: 'Focus on Best-Selling Products',
    body: 'Advertise products that already have good reviews and conversion rates. Sending traffic to weak listings wastes budget.',
    link: null,
    linkLabel: null,
  },
  {
    num: '9',
    title: 'Use Exact Match Campaigns',
    body: 'Exact match campaigns target highly specific searches. They typically deliver lower ACOS because every click is from a buyer using your exact keyword.',
    link: null,
    linkLabel: null,
  },
  {
    num: '10',
    title: 'Optimize Campaigns Weekly',
    body: 'Track ACOS, CPC, CTR, and conversion rate every week. Small, consistent improvements compound into major ACOS reductions over time.',
    link: null,
    linkLabel: null,
  },
];

const checklist = [
  ['Listing Images', 'Main image on white, 6+ total, includes lifestyle and infographic'],
  ['Product Title', 'Primary keyword in first 80 characters, benefit-focused'],
  ['Pause Bad Keywords', 'High spend + low sales keywords paused or bid-reduced'],
  ['Add Negative Keywords', 'Reviewed search term report and blocked irrelevant terms'],
  ['Improve Reviews', 'Request a Review enabled for every order'],
  ['Optimize Bids', 'Increased bids on converting keywords, reduced on non-converting'],
  ['Monitor Weekly', 'ACOS, CPC, CTR, conversion rate reviewed every 7 days'],
];

const mistakes = [
  ['Running only broad keywords', 'Broad keywords often match irrelevant searches, wasting spend on clicks that never convert.'],
  ['Ignoring negative keywords', 'Without negatives, your budget leaks into searches that will never buy your product.'],
  ['Not optimizing listings', 'Sending paid traffic to a weak listing is like filling a leaking bucket — fix the listing first.'],
  ['Advertising low-review products', 'Products with fewer than 10 reviews convert poorly. Ads amplify the problem.'],
  ['Not analyzing data weekly', 'Monthly reviews miss the window to stop wasted spend before it compounds.'],
];

const relatedGuides = [
  {
    href: '/blog/amazon-ppc-strategy-india-2026',
    title: 'Amazon PPC Strategy Guide',
    description: 'Build a complete Amazon advertising strategy from the ground up.',
  },
  {
    href: '/guide/amazon-listing-optimization-guide',
    title: 'Amazon Listing Optimization Guide',
    description: 'Improve conversion rates to reduce ACOS without cutting ad spend.',
  },
  {
    href: '/guide/amazon-fba-fees-and-profit-guide',
    title: 'Amazon FBA Fees and Profit Guide',
    description: 'Understand all cost layers before setting your advertising budget.',
  },
  {
    href: '/guide/amazon-tacos-explained',
    title: 'Amazon TACOS Explained',
    description: 'Learn how TACOS and ACOS work together to measure advertising health.',
  },
];

export function ReduceACOSGuide() {
  const breadcrumbItems = [
    { label: 'Guides', href: '/guides' },
    { label: 'How to Reduce ACOS on Amazon', href: '/guide/how-to-reduce-acos-amazon' },
  ];

  return (
    <>
      <SEOHead
        title="How to Reduce ACOS on Amazon (Complete Guide)"
        description="Learn how to reduce ACOS on Amazon using proven PPC strategies, keyword optimization, and listing improvements."
        canonical="https://ecomgrow.in/guide/how-to-reduce-acos-amazon"
        keywords="how to reduce ACOS on Amazon, reduce ACOS Amazon, Amazon ACOS optimization, lower ACOS Amazon ads, Amazon PPC optimization, Amazon advertising strategy"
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
            How to Reduce ACOS on Amazon
          </h1>
          <p className="text-xl text-[#4B5563] leading-relaxed mb-4 font-400">
            A practical guide to improving Amazon advertising efficiency and increasing profitability.
          </p>
          <p className="text-[#5E7F99] leading-relaxed mb-6 text-sm">
            If your Amazon ads generate sales but your ACOS is too high, your profits get reduced.
            This guide explains simple and practical ways to lower ACOS while increasing sales.
          </p>
          <p className="text-sm text-[#5E7F99] mb-6">
            EcomGrow Editorial Team &middot; March 2026 &middot; 12 min read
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

          {/* What is ACOS */}
          <div className="bg-[#0B1F33] rounded-2xl p-6 mb-10 text-white">
            <div className="flex items-center gap-2 mb-4">
              <Info size={18} className="text-blue-300 shrink-0" />
              <h2 className="text-lg font-700 text-white">What is ACOS on Amazon?</h2>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              ACOS stands for <span className="text-white font-700">Advertising Cost of Sales</span>. It measures how much advertising spend is required to generate revenue from ads.
            </p>
            <div className="bg-[#0D2137] rounded-xl p-4 mb-4 font-mono text-sm">
              <p className="text-blue-300 font-700 mb-1">ACOS Formula</p>
              <p className="text-white">ACOS = (Ad Spend ÷ Ad Revenue) × 100</p>
            </div>
            <div className="bg-[#0D2137] rounded-xl p-4">
              <p className="text-blue-300 font-700 mb-2 text-xs uppercase tracking-wide">Example</p>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between"><span className="text-gray-300">Ad Spend</span><span className="text-white font-700">₹1,000</span></div>
                <div className="flex justify-between"><span className="text-gray-300">Ad Revenue</span><span className="text-white font-700">₹5,000</span></div>
                <div className="flex justify-between border-t border-white/10 pt-2 mt-1"><span className="text-blue-300 font-700">ACOS</span><span className="text-blue-300 font-700 text-lg">20%</span></div>
              </div>
            </div>
            <p className="text-gray-400 text-xs mt-3">Lower ACOS generally means higher profitability from advertising.</p>
          </div>

          {/* Quick Summary */}
          <div className="bg-[#EFF6FF] border border-blue-200 rounded-2xl p-6 mb-10">
            <div className="flex items-center gap-2 mb-4">
              <BarChart2 size={18} className="text-blue-600 shrink-0" />
              <p className="font-700 text-[#0B1F33]">Quick Summary</p>
            </div>
            <ul className="space-y-2">
              {[
                'ACOS = Ad Spend ÷ Ad Revenue × 100. Lower is better.',
                'Your break-even ACOS equals your product profit margin percentage.',
                'Listing quality directly affects ACOS — better listings convert more clicks into sales.',
                'Weekly campaign optimization is the most reliable way to reduce ACOS.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle size={15} className="text-blue-500 mt-0.5 shrink-0" />
                  <span className="text-sm text-[#4B5563]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* ACOS vs ROAS */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">ACOS vs ROAS</h2>
          <p className="text-[#4B5563] leading-relaxed mb-5 text-sm">
            Both metrics measure advertising efficiency but from different angles.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="border-collapse w-full text-sm">
              <thead>
                <tr className="bg-[#0B1F33]">
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">Metric</th>
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">Formula</th>
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">What It Shows</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['ACOS', 'Ad Spend ÷ Ad Revenue × 100', 'Ad cost as % of revenue — lower is better'],
                  ['ROAS', 'Ad Revenue ÷ Ad Spend', 'Revenue earned per ₹1 of spend — higher is better'],
                ].map(([metric, formula, desc], i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#0B1F33] font-700">{metric}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#4B5563] font-mono text-xs">{formula}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#4B5563]">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-xl p-4 mb-6">
            <p className="text-xs font-700 text-[#5E7F99] uppercase tracking-wide mb-2">Example</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              {[['Ad Spend', '₹1,000'], ['Revenue', '₹5,000'], ['ACOS', '20%'], ['ROAS', '5x']].map(([label, val], i) => (
                <div key={i} className="bg-white border border-[#E6ECF2] rounded-lg p-3 text-center">
                  <p className="text-[#5E7F99] text-xs mb-1">{label}</p>
                  <p className="font-700 text-[#0B1F33]">{val}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Break Even ACOS */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">What is Break-Even ACOS?</h2>
          <p className="text-[#4B5563] leading-relaxed mb-4 text-sm">
            Break-even ACOS is the maximum advertising cost your product can sustain before ads start losing money.
          </p>
          <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-6 mb-4">
            <p className="text-sm font-700 text-[#5E7F99] uppercase tracking-wide mb-4">Formula & Example</p>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-4 mb-4 font-mono text-sm">
              <p className="text-[#113A63] font-700 mb-1">Break-Even ACOS = Profit Margin %</p>
            </div>
            <div className="space-y-0">
              {[
                ['Selling Price', '₹1,000', false],
                ['Product Cost (COGS + Fees)', '₹600', false],
                ['Profit Margin', '₹400', false],
                ['Break-Even ACOS', '40%', true],
              ].map(([label, value, highlight], i) => (
                <div
                  key={i}
                  className={`flex justify-between items-center py-3 ${i < 3 ? 'border-b border-[#E6ECF2]' : ''} ${highlight ? 'bg-[#ECFDF5] rounded-xl px-3 mt-2' : ''}`}
                >
                  <span className={highlight ? 'text-[#065F46] font-700 text-sm' : 'text-[#4B5563] text-sm'}>{label}</span>
                  <span className={`font-700 ${highlight ? 'text-[#065F46] text-xl' : 'text-[#0B1F33]'}`}>{value}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#5E7F99] mt-4">If ACOS stays below 40%, advertising remains profitable on this product.</p>
          </div>

          {/* What is a Good ACOS */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">What is a Good ACOS on Amazon?</h2>
          <p className="text-[#4B5563] leading-relaxed mb-5 text-sm">
            A good ACOS depends entirely on your product margin. There is no universal target.
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="border-collapse w-full text-sm">
              <thead>
                <tr className="bg-[#F2F4F8]">
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Product Type</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Typical Margin</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Target ACOS</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Low margin product', '15–25%', '10–20%'],
                  ['Medium margin product', '30–40%', '20–30%'],
                  ['High margin product', '50%+', '30–40%'],
                ].map(([type, margin, target], i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#0B1F33] font-600">{type}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#4B5563]">{margin}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#065F46] font-700">{target}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 mb-8">
            <AlertCircle size={16} className="text-amber-600 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800 leading-relaxed">
              <span className="font-700">Always calculate your break-even ACOS first.</span> A 25% ACOS might be excellent for one product and catastrophic for another depending on margin.
            </p>
          </div>

          {/* Why ACOS Gets High */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Why ACOS Gets High</h2>
          <p className="text-[#4B5563] leading-relaxed mb-4 text-sm">
            High ACOS usually comes from one or more of these root causes:
          </p>
          <ul className="space-y-2 mb-8">
            {[
              'Poor keyword targeting — ads showing for irrelevant searches',
              'Weak product listing — low conversion rate wastes every click',
              'Incorrect bidding strategy — overbidding on low-converting keywords',
              'Broad keywords consuming budget without targeted results',
              'Low product ratings reducing conversion rate',
              'Poor product images that fail to convert browsers into buyers',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <AlertCircle size={14} className="text-red-400 mt-0.5 shrink-0" />
                <span className="text-sm text-[#4B5563]">{item}</span>
              </li>
            ))}
          </ul>

          {/* 10 Proven Strategies */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-2">10 Proven Ways to Reduce ACOS on Amazon</h2>
          <p className="text-[#5E7F99] text-sm mb-6">Implement these in order for the fastest results.</p>
          <div className="space-y-3 mb-8">
            {strategies.map((item, i) => (
              <div key={i} className="border border-[#E6ECF2] rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 bg-[#0B1F33] rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-white text-xs font-700">{item.num}</span>
                  </div>
                  <div>
                    <p className="font-700 text-[#0B1F33] mb-1 text-sm flex items-center gap-1.5">
                      <TrendingDown size={13} className="text-blue-500" />
                      {item.title}
                    </p>
                    <p className="text-[#4B5563] text-sm leading-relaxed">{item.body}</p>
                    {item.note && (
                      <div className="mt-2 bg-[#F7F9FC] border border-[#E6ECF2] rounded-lg px-3 py-2 font-mono text-xs text-[#4B5563]">
                        {item.note}
                      </div>
                    )}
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

          {/* Mid-page CTA */}
          <div className="bg-[#07111E] rounded-2xl p-6 text-center my-10">
            <p className="text-white font-700 text-lg mb-2">Is your ACOS too high?</p>
            <p className="text-[#7EB8E0] text-sm mb-5">Our team reviews your Amazon ad account and identifies exactly where budget is being wasted.</p>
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

          {/* Checklist */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">ACOS Optimization Checklist</h2>
          <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-6 mb-8">
            <div className="space-y-3">
              {checklist.map(([area, desc], i) => (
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

          {/* Real Example */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Real Example: Before and After Optimization</h2>
          <p className="text-[#4B5563] text-sm leading-relaxed mb-5">
            This is what structured ACOS optimization can achieve over 8 weeks:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div className="border border-red-200 bg-red-50 rounded-2xl p-5">
              <p className="text-xs font-700 text-red-600 uppercase tracking-wide mb-3">Before Optimization</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-[#4B5563]">Ad Spend</span><span className="font-700 text-[#0B1F33]">₹50,000</span></div>
                <div className="flex justify-between"><span className="text-[#4B5563]">Ad Revenue</span><span className="font-700 text-[#0B1F33]">₹1,20,000</span></div>
                <div className="flex justify-between border-t border-red-200 pt-2 mt-2"><span className="font-700 text-red-700">ACOS</span><span className="font-700 text-red-600 text-lg">41%</span></div>
              </div>
            </div>
            <div className="border border-green-200 bg-[#ECFDF5] rounded-2xl p-5">
              <p className="text-xs font-700 text-[#065F46] uppercase tracking-wide mb-3">After Optimization</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-[#4B5563]">Ad Spend</span><span className="font-700 text-[#0B1F33]">₹45,000</span></div>
                <div className="flex justify-between"><span className="text-[#4B5563]">Ad Revenue</span><span className="font-700 text-[#0B1F33]">₹2,20,000</span></div>
                <div className="flex justify-between border-t border-green-200 pt-2 mt-2"><span className="font-700 text-[#065F46]">ACOS</span><span className="font-700 text-[#065F46] text-lg">20%</span></div>
              </div>
            </div>
          </div>
          <div className="bg-[#EFF6FF] border border-blue-200 rounded-xl p-4 flex gap-3 mb-8">
            <TrendingUp size={16} className="text-blue-600 shrink-0 mt-0.5" />
            <p className="text-sm text-blue-800 leading-relaxed">
              <span className="font-700">Ad spend dropped by ₹5,000 while revenue nearly doubled.</span> This was achieved through negative keyword cleanup, long-tail keyword targeting, listing image improvements, and weekly bid optimization.
            </p>
          </div>

          {/* Common Mistakes */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Common Amazon ACOS Mistakes</h2>
          <ul className="space-y-3 mb-8">
            {mistakes.map(([title, body], i) => (
              <li key={i} className="border border-[#E6ECF2] rounded-xl p-4">
                <p className="font-700 text-[#0B1F33] mb-1 flex items-center gap-2 text-sm">
                  <AlertCircle size={14} className="text-amber-500" />
                  {title}
                </p>
                <p className="text-[#4B5563] text-sm leading-relaxed">{body}</p>
              </li>
            ))}
          </ul>

          {/* Why EcomGrow */}
          <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Target size={18} className="text-[#113A63]" />
              <h2 className="text-lg font-700 text-[#0B1F33]">Why EcomGrow Understands Amazon ACOS Optimization</h2>
            </div>
            <ul className="space-y-2">
              {[
                'Our team has worked with more than 200 ecommerce brands.',
                'We manage large-scale Amazon advertising campaigns across categories.',
                'We focus on profit-focused growth — not just increasing sales volume.',
                'We analyze campaign structure, keyword targeting, listing quality, and advertising efficiency together.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle size={14} className="text-[#065F46] mt-0.5 shrink-0" />
                  <span className="text-sm text-[#4B5563]">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/services/marketplace-strategy" className="inline-flex items-center gap-1 text-xs font-700 text-[#113A63] hover:text-[#0B1F33] transition-colors">
                Amazon PPC Services <ChevronRight size={12} />
              </Link>
              <Link href="/services/profitability-audit" className="inline-flex items-center gap-1 text-xs font-700 text-[#113A63] hover:text-[#0B1F33] transition-colors">
                Amazon SEO Services <ChevronRight size={12} />
              </Link>
              <Link href="/calculators/amazon-india-profit-calculator" className="inline-flex items-center gap-1 text-xs font-700 text-[#113A63] hover:text-[#0B1F33] transition-colors">
                Amazon Profit Calculator <ChevronRight size={12} />
              </Link>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="bg-[#0B1F33] rounded-2xl p-6 text-white mt-10 mb-10">
            <div className="flex items-center gap-2 mb-4">
              <TrendingDown size={18} className="text-blue-300" />
              <p className="text-lg font-700 text-white">Key Takeaways</p>
            </div>
            <ul className="space-y-3">
              {[
                'ACOS = Ad Spend ÷ Ad Revenue × 100. Your break-even ACOS equals your profit margin %.',
                'Listing quality is the single biggest lever for reducing ACOS — better conversion = lower ACOS.',
                'Negative keywords stop budget leaking into irrelevant searches. Add them every week.',
                'Separate broad, phrase, and exact campaigns for better bid control.',
                'Optimize weekly. Small consistent improvements compound into major ACOS reductions.',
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
                q: 'What is a good ACOS on Amazon?',
                a: 'It depends on your product margin. Many sellers target an ACOS between 15% and 30%. The most accurate benchmark is your own break-even ACOS — if your profit margin is 35%, any ACOS below 35% means your ads are profitable.',
              },
              {
                q: 'Can ACOS be reduced quickly?',
                a: 'Yes. Pausing poor keywords and adding negative keywords can reduce ACOS within a few weeks. Listing improvements and bid optimization have a compounding effect over time.',
              },
              {
                q: 'Does listing quality affect ACOS?',
                a: 'Yes. A higher conversion rate means more sales from the same number of clicks — which directly lowers ACOS. Better product images, clear titles, strong bullet points, and positive reviews all improve conversion and reduce ACOS.',
              },
              {
                q: 'How often should campaigns be optimized?',
                a: 'Ideally every week. Weekly optimization allows you to catch wasted spend early, add negative keywords from fresh search term data, and adjust bids before poor performance compounds.',
              },
            ].map((item, i) => (
              <div key={i} className="border border-[#E6ECF2] rounded-xl p-5">
                <p className="font-700 text-[#0B1F33] mb-2">{item.q}</p>
                <p className="text-[#4B5563] text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          {/* Related Guides */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Related Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {relatedGuides.map((link) => (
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

      {/* Bottom CTA */}
      <section className="bg-[#F2F4F8] py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">
              Free Amazon ACOS Audit
            </h2>
            <p className="text-[#5E7F99] leading-relaxed max-w-xl mx-auto mb-6 text-sm">
              If your Amazon ads generate sales but profits remain low, our team can review your account.
              We analyze campaign structure, keyword targeting, listing quality, and advertising efficiency.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 bg-[#0B1F33] text-white font-700 text-sm px-6 py-3 rounded-xl hover:bg-[#113A63] transition-colors w-full sm:w-auto justify-center">
                  Get Free Amazon Audit
                  <ChevronRight size={15} />
                </button>
              </Link>
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 border border-[#0B1F33] text-[#0B1F33] font-600 text-sm px-6 py-3 rounded-xl hover:bg-white transition-colors w-full sm:w-auto justify-center">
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
