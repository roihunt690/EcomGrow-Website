import { useState, useMemo, useCallback } from 'react';
import { TrendingUp, TrendingDown, RotateCcw, Copy, Check, ArrowRight, Lightbulb, Minus, Users } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';

interface Inputs {
  adSpend: number;
  toolsCost: number;
  salaryCost: number;
  agencyFees: number;
  otherCosts: number;
  customersAcquired: number;
  aov: number;
  lifetimeOrders: number;
}

interface Results {
  totalMarketingCost: number;
  cac: number;
  ltv: number;
  ltvCacRatio: number;
}

function compute(inp: Inputs): Results {
  const totalMarketingCost = inp.adSpend + inp.toolsCost + inp.salaryCost + inp.agencyFees + inp.otherCosts;
  const cac = inp.customersAcquired > 0 ? totalMarketingCost / inp.customersAcquired : 0;
  const ltv = inp.aov * inp.lifetimeOrders;
  const ltvCacRatio = cac > 0 && ltv > 0 ? ltv / cac : 0;
  return { totalMarketingCost, cac, ltv, ltvCacRatio };
}

function fmtINR(n: number) {
  return n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function fmt2(n: number) { return n.toFixed(2); }

type RatioStatus = 'bad' | 'average' | 'good';

function ratioStatus(ratio: number): RatioStatus {
  if (ratio < 1) return 'bad';
  if (ratio < 3) return 'average';
  return 'good';
}

const STATUS_MAP: Record<RatioStatus, { label: string; detail: string; bg: string; text: string; bar: string; ring: string; icon: React.ReactNode }> = {
  bad: {
    label: 'Losing Money',
    detail: 'Your LTV is less than what you spent to acquire the customer. Marketing is not yet profitable.',
    bg: 'bg-[#FEF2F2]', text: 'text-[#DC2626]', bar: 'bg-[#DC2626]', ring: 'border-[#DC2626] ring-[#DC2626]/10',
    icon: <TrendingDown size={16} />,
  },
  average: {
    label: 'Average',
    detail: 'You are recovering your acquisition cost but margins are thin. There is room to improve.',
    bg: 'bg-[#FFFBEB]', text: 'text-[#D97706]', bar: 'bg-[#D97706]', ring: 'border-[#D97706] ring-[#D97706]/10',
    icon: <Minus size={16} />,
  },
  good: {
    label: 'Healthy',
    detail: 'Strong LTV:CAC ratio. Your marketing is sustainably profitable.',
    bg: 'bg-[#F0FDF4]', text: 'text-[#16A34A]', bar: 'bg-[#16A34A]', ring: 'border-[#16A34A] ring-[#16A34A]/10',
    icon: <TrendingUp size={16} />,
  },
};

function NumInput({
  label, value, onChange, optional, placeholder, prefix,
}: {
  label: string; value: number; onChange: (v: number) => void; optional?: boolean; placeholder?: string; prefix?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#374151] mb-1.5">
        {label}
        {optional && <span className="ml-1.5 text-xs font-normal text-[#9CA3AF]">(optional)</span>}
      </label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#6B7280] pointer-events-none font-medium">
          {prefix ?? '₹'}
        </span>
        <input
          type="number"
          min={0}
          step="1"
          value={value === 0 ? '' : value}
          placeholder={placeholder ?? '0'}
          onChange={e => onChange(parseFloat(e.target.value) || 0)}
          className="w-full border border-[#D1D5DB] rounded-xl py-2.5 pl-7 pr-3 text-sm text-[#0B1F33] focus:outline-none focus:ring-2 focus:ring-[#0B6FFF] focus:border-transparent transition-all bg-white"
        />
      </div>
    </div>
  );
}

const FAQ_ITEMS = [
  {
    question: 'What is a good CAC for ecommerce?',
    answer: 'A good CAC depends on your Average Order Value and Lifetime Value. The key metric is your LTV:CAC ratio. A ratio of 3:1 or higher (meaning each customer generates at least 3x what it cost to acquire them) is considered healthy for ecommerce. For Indian D2C brands, typical CAC ranges from ₹300 to ₹1,500 depending on the category and channel. Marketplace sellers on Amazon or Flipkart generally see lower CAC (₹200–₹800) because the marketplace provides organic discovery.',
  },
  {
    question: 'How do you calculate CAC?',
    answer: 'CAC = Total Marketing Cost ÷ Total New Customers Acquired in the same period. Total Marketing Cost includes all spend related to acquiring customers — ad spend, marketing tools, marketing team salaries, agency fees, and any other marketing-related expenses. The calculation should only count new customers, not repeat purchases. Example: If you spend ₹1,70,000 in a month and acquire 500 new customers, your CAC is ₹340.',
  },
  {
    question: 'What is the difference between CAC and CPA?',
    answer: 'CPA (Cost Per Acquisition) and CAC (Customer Acquisition Cost) are often used interchangeably but have a subtle difference. CPA typically refers to the cost of a single conversion action — which could be a purchase, lead, or signup — and is usually measured at the campaign level. CAC is broader: it represents the fully-loaded cost of acquiring a new customer, including all marketing expenses (not just ad spend), divided by only new customers (not repeat buyers). CAC is more useful for business strategy; CPA is more useful for campaign optimisation.',
  },
  {
    question: 'Why does CAC matter for business growth?',
    answer: 'CAC determines the sustainability of your marketing investment. If your CAC is higher than your LTV, you lose money on every customer you acquire — and scaling marketing only accelerates losses. Businesses with a healthy LTV:CAC ratio (3:1 or better) can profitably invest more in marketing to grow. Investors also use LTV:CAC ratio to evaluate growth-stage ecommerce businesses. Tracking CAC over time reveals whether marketing efficiency is improving or degrading as you scale.',
  },
];

const BENCHMARKS = [
  { industry: 'D2C Ecommerce', range: '₹300 – ₹1,500', note: 'Varies by category and channel mix' },
  { industry: 'Marketplace Sellers', range: '₹200 – ₹800', note: 'Amazon / Flipkart organic + ads' },
  { industry: 'Fashion & Apparel', range: '₹500 – ₹2,000', note: 'High intent ads + social media' },
  { industry: 'Beauty & Personal Care', range: '₹400 – ₹1,500', note: 'Strong repeat purchase potential' },
  { industry: 'SaaS Businesses', range: '₹2,000 – ₹10,000', note: 'Higher LTV justifies higher CAC' },
];

const TIPS = [
  { tip: 'Improve landing page conversion rate', detail: 'A 2× improvement in conversion rate halves your CAC without touching ad spend. Test headlines, social proof, and checkout flow.' },
  { tip: 'Increase repeat purchase rate', detail: 'Repeat buyers cost near zero to acquire. Email sequences, loyalty rewards, and post-purchase follow-up all reduce effective CAC.' },
  { tip: 'Refine ad targeting', detail: 'Precise audience targeting reduces wasted impressions. Lookalike audiences built from your highest-LTV customers typically outperform broad targeting.' },
  { tip: 'Add organic channels', detail: 'SEO, content marketing, and referral programmes build channels where acquisition cost approaches zero over time, bringing down blended CAC.' },
];

export function CACCalculator() {
  const [inputs, setInputs] = useState<Inputs>({
    adSpend: 100000,
    toolsCost: 10000,
    salaryCost: 40000,
    agencyFees: 20000,
    otherCosts: 0,
    customersAcquired: 500,
    aov: 1200,
    lifetimeOrders: 3,
  });
  const [copied, setCopied] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const set = useCallback(<K extends keyof Inputs>(key: K, val: Inputs[K]) => {
    setInputs(prev => ({ ...prev, [key]: val }));
  }, []);

  const results = useMemo(() => compute(inputs), [inputs]);
  const isValid = inputs.customersAcquired > 0;
  const hasLTV = inputs.aov > 0 && inputs.lifetimeOrders > 0;
  const status = ratioStatus(hasLTV ? results.ltvCacRatio : 0);
  const cfg = STATUS_MAP[hasLTV ? status : 'bad'];

  const barWidth = useMemo(() => {
    if (!hasLTV || results.ltvCacRatio <= 0) return 0;
    return Math.min((results.ltvCacRatio / 6) * 100, 100);
  }, [results.ltvCacRatio, hasLTV]);

  const scenarioRows = useMemo(() => {
    const deltas = [0, -0.2, 0.2] as const;
    const labels = ['Current CAC', 'CAC −20%', 'CAC +20%'] as const;
    return deltas.map((d, i) => {
      const cac = results.cac * (1 + d);
      const profitPerCustomer = hasLTV ? results.ltv - cac : null;
      return { label: labels[i], cac, profitPerCustomer, isCurrent: d === 0 };
    });
  }, [results.cac, results.ltv, hasLTV]);

  const handleReset = useCallback(() => {
    setInputs({ adSpend: 100000, toolsCost: 10000, salaryCost: 40000, agencyFees: 20000, otherCosts: 0, customersAcquired: 500, aov: 1200, lifetimeOrders: 3 });
  }, []);

  const handleCopy = useCallback(() => {
    const lines = [
      'CAC Calculator — EcomGrow',
      `Total Marketing Cost: ₹${fmtINR(results.totalMarketingCost)}`,
      `Customers Acquired: ${inputs.customersAcquired.toLocaleString('en-IN')}`,
      `CAC: ₹${fmtINR(results.cac)}`,
      ...(hasLTV ? [
        `LTV: ₹${fmtINR(results.ltv)}`,
        `LTV:CAC Ratio: ${fmt2(results.ltvCacRatio)}`,
      ] : []),
    ];
    navigator.clipboard.writeText(lines.join('\n')).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [inputs, results, hasLTV]);

  const schemaData = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Customer Acquisition Cost (CAC) Calculator',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: 'Free CAC calculator for ecommerce. Calculate customer acquisition cost, LTV, and LTV:CAC ratio instantly.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map(f => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ];

  return (
    <>
      <SEOHead
        title="Customer Acquisition Cost (CAC) Calculator for Ecommerce 2026 | EcomGrow"
        description="Free CAC calculator for ecommerce. Calculate your customer acquisition cost, LTV:CAC ratio, and understand whether your marketing spend is profitable. Built for Indian D2C and marketplace sellers."
        canonical="https://ecomgrow.in/calculators/cac-calculator"
        keywords="cac calculator, customer acquisition cost calculator, ecommerce cac calculator, marketing cac calculator, ltv cac ratio calculator, d2c customer acquisition cost india"
        schema={schemaData}
      />

      <section style={{ background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)' }} className="py-10 border-b border-[#BFDBFE]">
        <div className="max-w-7xl mx-auto px-6">
          <Breadcrumb items={[
            { label: 'Calculators', href: '/calculators' },
            { label: 'CAC Calculator', href: '/calculators/cac-calculator' },
          ]} />
          <div className="max-w-3xl mt-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#DBEAFE] rounded-full text-xs font-semibold text-[#1D4ED8] mb-4">
              <Users size={13} />
              Free Tool · 2026 Updated
            </div>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-[#0B1F33] mb-4 leading-tight">
              Customer Acquisition Cost (CAC) Calculator
            </h1>
            <p className="text-lg text-[#4B5563] leading-relaxed max-w-2xl">
              Calculate your real customer acquisition cost and understand marketing profitability.
            </p>
            <p className="mt-2 text-sm text-[#6B7280] max-w-2xl">
              Customer Acquisition Cost (CAC) is one of the most important metrics for ecommerce businesses. This tool helps founders and marketers calculate how much they spend to acquire each new customer and whether their marketing strategy is sustainable.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

            <div className="lg:col-span-2 space-y-5">
              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-sm">
                <h2 className="text-base font-bold text-[#0B1F33] mb-1">Marketing Costs</h2>
                <p className="text-xs text-[#9CA3AF] mb-5">Enter your total spend for the period</p>
                <div className="space-y-4">
                  <NumInput label="Total Ad Spend" value={inputs.adSpend} onChange={v => set('adSpend', v)} placeholder="100000" />
                  <NumInput label="Marketing Tools Cost" value={inputs.toolsCost} onChange={v => set('toolsCost', v)} placeholder="10000" />
                  <NumInput label="Marketing Team Salary" value={inputs.salaryCost} onChange={v => set('salaryCost', v)} placeholder="40000" />
                  <NumInput label="Agency Fees" value={inputs.agencyFees} onChange={v => set('agencyFees', v)} placeholder="20000" />
                  <NumInput label="Other Marketing Costs" value={inputs.otherCosts} onChange={v => set('otherCosts', v)} optional placeholder="0" />
                </div>

                <div className="border-t border-[#F3F4F6] mt-5 pt-5">
                  <h3 className="text-sm font-bold text-[#0B1F33] mb-1">Customers & LTV</h3>
                  <p className="text-xs text-[#9CA3AF] mb-4">For LTV:CAC ratio calculation</p>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-[#374151] mb-1.5">Total Customers Acquired</label>
                      <input
                        type="number"
                        min={1}
                        step="1"
                        value={inputs.customersAcquired === 0 ? '' : inputs.customersAcquired}
                        placeholder="500"
                        onChange={e => set('customersAcquired', parseFloat(e.target.value) || 0)}
                        className="w-full border border-[#D1D5DB] rounded-xl py-2.5 px-3 text-sm text-[#0B1F33] focus:outline-none focus:ring-2 focus:ring-[#0B6FFF] focus:border-transparent transition-all bg-white"
                      />
                    </div>
                    <NumInput label="Avg Order Value (AOV)" value={inputs.aov} onChange={v => set('aov', v)} optional placeholder="1200" />
                    <div>
                      <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                        Avg Lifetime Orders
                        <span className="ml-1.5 text-xs font-normal text-[#9CA3AF]">(optional)</span>
                      </label>
                      <input
                        type="number"
                        min={1}
                        step="0.5"
                        value={inputs.lifetimeOrders === 0 ? '' : inputs.lifetimeOrders}
                        placeholder="3"
                        onChange={e => set('lifetimeOrders', parseFloat(e.target.value) || 0)}
                        className="w-full border border-[#D1D5DB] rounded-xl py-2.5 px-3 text-sm text-[#0B1F33] focus:outline-none focus:ring-2 focus:ring-[#0B6FFF] focus:border-transparent transition-all bg-white"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={handleCopy}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#D1D5DB] text-sm font-semibold text-[#374151] hover:bg-[#F9FAFB] transition-colors"
                  >
                    {copied ? <Check size={15} className="text-[#16A34A]" /> : <Copy size={15} />}
                    {copied ? 'Copied!' : 'Copy Result'}
                  </button>
                  <button
                    onClick={handleReset}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#D1D5DB] text-sm font-semibold text-[#374151] hover:bg-[#F9FAFB] transition-colors"
                  >
                    <RotateCcw size={15} />
                    Reset
                  </button>
                </div>
              </div>

              <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-5">
                <p className="text-xs font-bold text-[#1E40AF] uppercase tracking-wide mb-3">Example</p>
                <div className="space-y-1.5 text-xs text-[#1E40AF]">
                  <div className="flex justify-between"><span>Ad Spend</span><span className="font-semibold">₹1,00,000</span></div>
                  <div className="flex justify-between"><span>Tools</span><span className="font-semibold">₹10,000</span></div>
                  <div className="flex justify-between"><span>Salary</span><span className="font-semibold">₹40,000</span></div>
                  <div className="flex justify-between"><span>Agency Fee</span><span className="font-semibold">₹20,000</span></div>
                  <div className="flex justify-between"><span>Customers</span><span className="font-semibold">500</span></div>
                  <div className="border-t border-[#BFDBFE] pt-1.5 flex justify-between font-bold text-[#1E3A8A]"><span>Total Cost</span><span>₹1,70,000</span></div>
                  <div className="flex justify-between font-bold text-[#1D4ED8]"><span>CAC</span><span>₹340</span></div>
                </div>
                <button
                  onClick={() => setInputs({ adSpend: 100000, toolsCost: 10000, salaryCost: 40000, agencyFees: 20000, otherCosts: 0, customersAcquired: 500, aov: 1200, lifetimeOrders: 3 })}
                  className="mt-3 w-full text-xs font-semibold text-[#1D4ED8] hover:underline text-center"
                >
                  Load this example
                </button>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-4">
              {!isValid && (
                <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl px-5 py-4 text-sm text-[#92400E]">
                  Enter your marketing costs and number of customers acquired to calculate CAC.
                </div>
              )}

              {isValid && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-md">
                      <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Customer Acquisition Cost</p>
                      <p className="text-5xl font-extrabold text-[#0B1F33] leading-none">
                        ₹{fmtINR(results.cac)}
                      </p>
                      <p className="text-xs text-[#9CA3AF] mt-1.5">per new customer acquired</p>
                    </div>
                    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                      <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Total Marketing Cost</p>
                      <p className="text-2xl font-extrabold text-[#374151]">₹{fmtINR(results.totalMarketingCost)}</p>
                      <p className="text-xs text-[#9CA3AF] mt-1">All marketing spend</p>
                    </div>
                    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                      <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Customers Acquired</p>
                      <p className="text-2xl font-extrabold text-[#374151]">{inputs.customersAcquired.toLocaleString('en-IN')}</p>
                      <p className="text-xs text-[#9CA3AF] mt-1">New customers this period</p>
                    </div>
                  </div>

                  {hasLTV && (
                    <>
                      <div className={`rounded-2xl p-6 border-2 ring-4 ${cfg.ring} bg-white shadow-md`}>
                        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${cfg.bg} ${cfg.text} mb-3`}>
                          {cfg.icon}
                          {cfg.label}
                        </div>
                        <p className={`text-xs font-semibold uppercase tracking-wider mb-1 ${cfg.text}`}>LTV : CAC Ratio</p>
                        <p className={`text-5xl font-extrabold leading-none ${cfg.text}`}>
                          {fmt2(results.ltvCacRatio)}
                          <span className="text-xl font-medium text-[#9CA3AF] ml-1">: 1</span>
                        </p>
                        <p className="text-xs text-[#6B7280] mt-2">{cfg.detail}</p>
                        <div className="mt-4 bg-[#F3F4F6] rounded-full h-2.5 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${cfg.bar}`}
                            style={{ width: `${barWidth}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-[10px] text-[#9CA3AF] mt-1">
                          <span>0</span>
                          <span>1 (break-even)</span>
                          <span>3 (healthy)</span>
                          <span>6+</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                          <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Customer LTV</p>
                          <p className="text-2xl font-extrabold text-[#0B6FFF]">₹{fmtINR(results.ltv)}</p>
                          <p className="text-xs text-[#9CA3AF] mt-1">AOV × lifetime orders</p>
                        </div>
                        <div className={`rounded-2xl p-5 shadow-sm border ${results.ltv - results.cac >= 0 ? 'bg-[#F0FDF4] border-[#BBF7D0]' : 'bg-[#FEF2F2] border-[#FECACA]'}`}>
                          <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Profit per Customer</p>
                          <p className={`text-2xl font-extrabold ${results.ltv - results.cac >= 0 ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                            {results.ltv - results.cac >= 0 ? '' : '−'}₹{fmtINR(Math.abs(results.ltv - results.cac))}
                          </p>
                          <p className="text-xs text-[#9CA3AF] mt-1">LTV minus CAC</p>
                        </div>
                      </div>
                    </>
                  )}

                  <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                    <p className="text-xs font-bold text-[#374151] uppercase tracking-wide mb-4">Cost Breakdown</p>
                    <div className="space-y-2.5 text-sm">
                      {[
                        { label: 'Total Ad Spend', value: inputs.adSpend },
                        { label: 'Marketing Tools', value: inputs.toolsCost },
                        { label: 'Marketing Team Salary', value: inputs.salaryCost },
                        { label: 'Agency Fees', value: inputs.agencyFees },
                        { label: 'Other Marketing Costs', value: inputs.otherCosts },
                      ].map(row => (
                        <div key={row.label} className="flex justify-between">
                          <span className="text-[#6B7280]">{row.label}</span>
                          <span className="font-semibold text-[#374151]">₹{fmtINR(row.value)}</span>
                        </div>
                      ))}
                      <div className="border-t border-[#F3F4F6] pt-2.5 flex justify-between font-bold text-[#0B1F33]">
                        <span>Total Marketing Cost</span>
                        <span>₹{fmtINR(results.totalMarketingCost)}</span>
                      </div>
                      <div className="flex justify-between font-bold text-[#1D4ED8]">
                        <span>CAC (÷ {inputs.customersAcquired.toLocaleString('en-IN')} customers)</span>
                        <span>₹{fmtINR(results.cac)}</span>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {isValid && (
            <div className="mt-10 bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-[#F3F4F6] bg-[#F8FAFC]">
                <p className="text-sm font-bold text-[#0B1F33]">CAC Impact on Profit</p>
                <p className="text-xs text-[#9CA3AF] mt-0.5">
                  {hasLTV ? `Based on LTV of ₹${fmtINR(results.ltv)}` : 'Add AOV and Lifetime Orders to see profit per customer'}
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#F3F4F6] bg-[#F9FAFB]">
                      <th className="text-left px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Scenario</th>
                      <th className="text-right px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">CAC</th>
                      {hasLTV && <th className="text-right px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Profit per Customer</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {scenarioRows.map(row => (
                      <tr key={row.label} className={`border-b border-[#F9FAFB] ${row.isCurrent ? 'bg-[#EFF6FF]' : 'bg-white'}`}>
                        <td className="px-6 py-3.5">
                          <span className={`text-sm font-semibold ${row.isCurrent ? 'text-[#1D4ED8]' : 'text-[#374151]'}`}>
                            {row.label}
                          </span>
                          {row.isCurrent && (
                            <span className="ml-2 text-[10px] font-bold bg-[#DBEAFE] text-[#1D4ED8] px-1.5 py-0.5 rounded-full">Current</span>
                          )}
                        </td>
                        <td className="px-6 py-3.5 text-right font-mono font-semibold text-[#374151]">₹{fmtINR(row.cac)}</td>
                        {hasLTV && row.profitPerCustomer !== null && (
                          <td className={`px-6 py-3.5 text-right font-bold ${row.profitPerCustomer >= 0 ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                            {row.profitPerCustomer >= 0 ? '+' : '−'}₹{fmtINR(Math.abs(row.profitPerCustomer))}
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="mt-8 bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-[#F3F4F6] bg-[#F8FAFC]">
              <p className="text-sm font-bold text-[#0B1F33]">Industry CAC Benchmarks</p>
              <p className="text-xs text-[#9CA3AF] mt-0.5">Typical CAC ranges across ecommerce categories in India</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#F3F4F6] bg-[#F9FAFB]">
                    <th className="text-left px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Industry</th>
                    <th className="text-right px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Typical CAC</th>
                    <th className="text-right px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide hidden sm:table-cell">Note</th>
                  </tr>
                </thead>
                <tbody>
                  {BENCHMARKS.map((row, i) => (
                    <tr key={i} className="border-b border-[#F9FAFB] hover:bg-[#F9FAFB] transition-colors">
                      <td className="px-6 py-3.5 font-semibold text-[#374151]">{row.industry}</td>
                      <td className="px-6 py-3.5 text-right font-bold text-[#1D4ED8]">{row.range}</td>
                      <td className="px-6 py-3.5 text-right text-[#9CA3AF] text-xs hidden sm:table-cell">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F8FAFC] border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6 space-y-10">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-3">What is Customer Acquisition Cost?</h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Customer Acquisition Cost (CAC) is the total amount a business spends to bring in one new paying customer. It is calculated by dividing all marketing and sales costs by the number of new customers acquired in the same period. CAC is a fundamental metric for understanding whether a business's growth is sustainable — if it costs more to acquire a customer than that customer will ever generate in revenue, the business model is broken regardless of revenue growth.
            </p>
            <p className="text-sm text-[#4B5563] leading-relaxed mt-3">
              A common mistake is measuring only ad spend when calculating CAC. True CAC includes every cost attributable to acquiring customers: advertising, marketing tools and software, marketing team salaries, agency fees, content production costs, and any promotional discounts specifically used to drive first purchases. Using a partial figure understates the true cost of growth and leads to overconfident scaling decisions.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-3">CAC Formula Explained</h2>
            <p className="text-sm text-[#4B5563] leading-relaxed mb-3">
              The CAC formula for ecommerce:
            </p>
            <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-4 text-sm space-y-2">
              <p className="font-mono text-[#1D4ED8] font-semibold">CAC = Total Marketing Cost ÷ New Customers Acquired</p>
              <p className="font-mono text-[#1E40AF]">Total Marketing Cost = Ad Spend + Tools + Salaries + Agency Fees + Other</p>
              <p className="font-mono text-[#3B82F6] text-xs">LTV = Average Order Value × Average Lifetime Orders</p>
              <p className="font-mono text-[#3B82F6] text-xs">LTV:CAC Ratio = LTV ÷ CAC</p>
            </div>
            <div className="mt-4 bg-white border border-[#E5E7EB] rounded-xl p-4 text-sm">
              <p className="font-semibold text-[#0B1F33] mb-2">Worked Example</p>
              <p className="text-[#4B5563]">Ad Spend ₹1,00,000 · Tools ₹10,000 · Salary ₹40,000 · Agency ₹20,000 · Customers 500</p>
              <p className="text-[#1D4ED8] font-bold mt-1">Total Cost = ₹1,70,000 · CAC = ₹340 per customer</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-3">Why CAC Matters for Ecommerce Growth</h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              CAC is only meaningful when viewed alongside Customer Lifetime Value (LTV). The LTV:CAC ratio tells you whether your marketing is building value or destroying it. An LTV:CAC ratio below 1 means you are paying more to acquire a customer than they will ever return — a business in this position cannot grow its way to profitability. A ratio of 3:1 or higher indicates that each customer generates three times the cost of acquiring them, creating sustainable unit economics for growth.
            </p>
            <p className="text-sm text-[#4B5563] leading-relaxed mt-3">
              Tracking CAC over time is as important as the absolute number. Rising CAC with flat LTV signals that marketing is becoming less efficient — often due to audience saturation, increasing competition, or poor creative performance. A downward trend in CAC with stable LTV is a strong indicator of maturing, efficient marketing operations.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-3">How to Reduce CAC in Marketing</h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              The most direct path to lower CAC is improving conversion rate — converting more of your existing traffic without increasing spend. A conversion rate improvement from 1% to 2% halves CAC from the same ad investment. Beyond conversion, building organic acquisition channels (SEO, referral programmes, social content) reduces blended CAC because organic visitors cost near zero to acquire. Retention is also a powerful CAC lever: improving repeat purchase rates means a greater share of revenue comes from existing customers rather than paid acquisition.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-2">Ways to Reduce CAC</h2>
          <p className="text-sm text-[#6B7280] mb-6">Practical actions to lower your customer acquisition cost.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TIPS.map((item, i) => (
              <div key={i} className="flex gap-3 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl p-4">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center">
                  <Lightbulb size={12} className="text-[#1D4ED8]" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#0B1F33]">{item.tip}</p>
                  <p className="text-xs text-[#6B7280] mt-0.5 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F8FAFC] border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-6">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, i) => (
              <div key={i} className="border border-[#E5E7EB] rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-[#F9FAFB] transition-colors"
                >
                  <span className="text-sm font-semibold text-[#0B1F33] pr-4">{item.question}</span>
                  <span className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${openFAQ === i ? 'border-[#1D4ED8] bg-[#EFF6FF]' : 'border-[#D1D5DB]'}`}>
                    <span className={`text-xs font-bold ${openFAQ === i ? 'text-[#1D4ED8]' : 'text-[#9CA3AF]'}`}>{openFAQ === i ? '−' : '+'}</span>
                  </span>
                </button>
                {openFAQ === i && (
                  <div className="px-5 pb-4 bg-white border-t border-[#F3F4F6]">
                    <p className="text-sm text-[#4B5563] leading-relaxed pt-3">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-xl font-extrabold text-[#0B1F33] mb-2">Related Ecommerce Tools</h2>
          <p className="text-sm text-[#6B7280] mb-6">More calculators to plan your ecommerce profitability.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: 'Break Even ROAS Calculator', desc: 'Minimum ROAS to run profitable ad campaigns', href: '/calculators/break-even-roas-calculator' },
              { label: 'Profit Margin Calculator', desc: 'Profit, margin %, markup, and break-even price', href: '/calculators/profit-margin-calculator' },
              { label: 'Amazon India Profit Calculator', desc: 'Net profit after referral fees, FBA, and GST', href: '/calculators/amazon-india-profit-calculator' },
              { label: 'GST Calculator for Ecommerce', desc: 'Calculate GST amount and inclusive/exclusive price', href: '/calculators/gst-calculator-india' },
            ].map(item => (
              <Link key={item.href} href={item.href} className="group flex items-center justify-between bg-white border border-[#E5E7EB] rounded-xl px-5 py-4 hover:shadow-md hover:border-[#D1D5DB] transition-all">
                <div>
                  <p className="text-sm font-bold text-[#0B1F33] group-hover:text-[#1D4ED8] transition-colors">{item.label}</p>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">{item.desc}</p>
                </div>
                <ArrowRight size={15} className="text-[#9CA3AF] group-hover:text-[#1D4ED8] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
