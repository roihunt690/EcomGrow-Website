import { useState, useMemo, useCallback } from 'react';
import { TrendingUp, TrendingDown, RotateCcw, Copy, Check, ArrowRight, Lightbulb, Minus } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';

interface Inputs {
  sellingPrice: number;
  cogs: number;
  shipping: number;
  packaging: number;
  platformFees: number;
  adCost: number;
}

interface Results {
  totalCost: number;
  profit: number;
  profitMarginPct: number;
  markupPct: number;
  breakEvenPrice: number;
}

function compute(inp: Inputs): Results {
  const totalCost = inp.cogs + inp.shipping + inp.packaging + inp.platformFees + inp.adCost;
  const profit = inp.sellingPrice - totalCost;
  const profitMarginPct = inp.sellingPrice > 0 ? (profit / inp.sellingPrice) * 100 : 0;
  const markupPct = totalCost > 0 ? (profit / totalCost) * 100 : 0;
  const breakEvenPrice = totalCost;
  return { totalCost, profit, profitMarginPct, markupPct, breakEvenPrice };
}

function fmtINR(n: number) {
  return n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function fmt2(n: number) { return n.toFixed(2); }

type MarginStatus = 'loss' | 'low' | 'ok' | 'healthy';

function marginStatus(pct: number): MarginStatus {
  if (pct < 0) return 'loss';
  if (pct < 10) return 'low';
  if (pct < 25) return 'ok';
  return 'healthy';
}

const STATUS_MAP: Record<MarginStatus, { label: string; bg: string; text: string; bar: string; icon: React.ReactNode }> = {
  loss: { label: 'Loss', bg: 'bg-[#FEF2F2]', text: 'text-[#DC2626]', bar: 'bg-[#DC2626]', icon: <TrendingDown size={16} /> },
  low: { label: 'Low Margin', bg: 'bg-[#FFFBEB]', text: 'text-[#D97706]', bar: 'bg-[#D97706]', icon: <Minus size={16} /> },
  ok: { label: 'Moderate', bg: 'bg-[#EFF6FF]', text: 'text-[#1D4ED8]', bar: 'bg-[#3B82F6]', icon: <TrendingUp size={16} /> },
  healthy: { label: 'Healthy', bg: 'bg-[#F0FDF4]', text: 'text-[#16A34A]', bar: 'bg-[#16A34A]', icon: <TrendingUp size={16} /> },
};

function NumInput({
  label, value, onChange, optional, placeholder,
}: {
  label: string; value: number; onChange: (v: number) => void; optional?: boolean; placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#374151] mb-1.5">
        {label}
        {optional && <span className="ml-1.5 text-xs font-normal text-[#9CA3AF]">(optional)</span>}
      </label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#6B7280] pointer-events-none font-medium">₹</span>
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

const SCENARIO_DELTAS = [-0.1, 0, 0.1, 0.2] as const;
const SCENARIO_LABELS = ['Price −10%', 'Current Price', 'Price +10%', 'Price +20%'] as const;

const FAQ_ITEMS = [
  {
    question: 'How do I calculate profit margin?',
    answer: 'Profit margin is calculated as: (Profit ÷ Selling Price) × 100. Profit is your Selling Price minus all costs — product cost (COGS), shipping, packaging, platform fees, and advertising. For example, if you sell at ₹1,000 and your total cost is ₹650, your profit is ₹350 and your profit margin is (₹350 ÷ ₹1,000) × 100 = 35%.',
  },
  {
    question: 'What is a good profit margin in ecommerce?',
    answer: 'A healthy ecommerce profit margin varies by category. Fashion and apparel typically target 40–60% gross margin. Electronics and commodities often operate at 10–20%. A widely cited rule of thumb is that any product below 20% margin after all variable costs is difficult to scale profitably once advertising and returns are factored in. For Indian marketplace sellers, a post-all-fees profit margin of 20–30% is considered solid.',
  },
  {
    question: 'What is the difference between margin and markup?',
    answer: 'Profit margin is profit as a percentage of the selling price. Markup is profit as a percentage of the cost. Example: cost ₹650, selling price ₹1,000, profit ₹350. Margin = (₹350 ÷ ₹1,000) × 100 = 35%. Markup = (₹350 ÷ ₹650) × 100 = 53.85%. Margin is the more important metric in ecommerce because it tells you how much of every rupee of revenue is actual profit.',
  },
  {
    question: 'How do I increase profit margin in ecommerce?',
    answer: 'The four primary levers are: (1) Reduce product cost through supplier negotiation, higher MOQ, or alternative sourcing. (2) Increase selling price — premium positioning, bundling, or category upgrades. (3) Reduce operational costs — optimise packaging weight, improve return rates, or switch fulfillment methods. (4) Reduce ad cost per sale through better targeting, creative, and conversion rate optimisation. Often the fastest improvement comes from reducing returns in high-return categories like fashion.',
  },
];

const TIPS = [
  { tip: 'Reduce return rates', detail: 'High return rates in fashion and electronics directly compress net margin. Accurate sizing charts and detailed product images reduce return-driven losses.' },
  { tip: 'Negotiate COGS at scale', detail: 'Supplier pricing improves significantly at higher MOQ. A 10% reduction in COGS on ₹1,000 selling price adds ₹100 directly to profit.' },
  { tip: 'Optimise packaging weight', detail: 'Chargeable shipping weight often exceeds actual weight. Lighter packaging reduces per-order shipping cost without affecting product quality.' },
  { tip: 'Increase average order value', detail: 'Bundles and cross-sells distribute fixed costs across more revenue, improving effective margin per order.' },
];

export function ProfitMarginCalculator() {
  const [inputs, setInputs] = useState<Inputs>({
    sellingPrice: 1000,
    cogs: 500,
    shipping: 80,
    packaging: 30,
    platformFees: 40,
    adCost: 0,
  });
  const [copied, setCopied] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const set = useCallback(<K extends keyof Inputs>(key: K, val: Inputs[K]) => {
    setInputs(prev => ({ ...prev, [key]: val }));
  }, []);

  const results = useMemo(() => compute(inputs), [inputs]);
  const status = marginStatus(results.profitMarginPct);
  const cfg = STATUS_MAP[status];
  const isValid = inputs.sellingPrice > 0;

  const barWidth = useMemo(() => {
    if (!isValid) return 0;
    const clamped = Math.min(Math.max(results.profitMarginPct, 0), 60);
    return (clamped / 60) * 100;
  }, [results.profitMarginPct, isValid]);

  const scenarioRows = useMemo(() =>
    SCENARIO_DELTAS.map((delta, i) => {
      const price = inputs.sellingPrice * (1 + delta);
      const profit = price - results.totalCost;
      const margin = price > 0 ? (profit / price) * 100 : 0;
      return { label: SCENARIO_LABELS[i], price, profit, margin, isCurrent: delta === 0 };
    }),
    [inputs.sellingPrice, results.totalCost]
  );

  const handleReset = useCallback(() => {
    setInputs({ sellingPrice: 1000, cogs: 500, shipping: 80, packaging: 30, platformFees: 40, adCost: 0 });
  }, []);

  const handleCopy = useCallback(() => {
    const lines = [
      'Profit Margin Calculator — EcomGrow',
      `Selling Price: ₹${fmtINR(inputs.sellingPrice)}`,
      `Total Cost: ₹${fmtINR(results.totalCost)}`,
      `Profit: ₹${fmtINR(results.profit)}`,
      `Profit Margin: ${fmt2(results.profitMarginPct)}%`,
      `Markup: ${fmt2(results.markupPct)}%`,
      `Break Even Price: ₹${fmtINR(results.breakEvenPrice)}`,
    ];
    navigator.clipboard.writeText(lines.join('\n')).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [inputs, results]);

  const schemaData = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Profit Margin Calculator',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: 'Free profit margin calculator for ecommerce sellers. Calculate profit, profit margin percentage, markup, and break-even price instantly.',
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
        title="Profit Margin Calculator for Ecommerce Sellers 2026 | EcomGrow"
        description="Free profit margin calculator for ecommerce. Calculate profit, profit margin %, markup %, break-even price, and cost breakdown instantly. Built for Indian D2C and marketplace sellers."
        canonical="https://ecomgrow.in/calculators/profit-margin-calculator"
        keywords="profit margin calculator, profit margin calculator ecommerce, profit percentage calculator, margin vs markup calculator, ecommerce profit calculator, profit margin formula india"
        schema={schemaData}
      />

      <section style={{ background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)' }} className="py-10 border-b border-[#BBF7D0]">
        <div className="max-w-7xl mx-auto px-6">
          <Breadcrumb items={[
            { label: 'Calculators', href: '/calculators' },
            { label: 'Profit Margin Calculator', href: '/calculators/profit-margin-calculator' },
          ]} />
          <div className="max-w-3xl mt-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#DCFCE7] rounded-full text-xs font-semibold text-[#15803D] mb-4">
              <TrendingUp size={13} />
              Free Tool · 2026 Updated
            </div>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-[#0B1F33] mb-4 leading-tight">
              Profit Margin Calculator
            </h1>
            <p className="text-lg text-[#4B5563] leading-relaxed max-w-2xl">
              Calculate profit and profit margin instantly for any product or ecommerce order.
            </p>
            <p className="mt-2 text-sm text-[#6B7280]">
              Used by ecommerce sellers to calculate pricing and profit quickly.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

            <div className="lg:col-span-2 space-y-5">
              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-sm">
                <h2 className="text-base font-bold text-[#0B1F33] mb-5">Enter Your Costs</h2>
                <div className="space-y-4">
                  <NumInput label="Selling Price" value={inputs.sellingPrice} onChange={v => set('sellingPrice', v)} placeholder="1000" />
                  <NumInput label="Product Cost / COGS" value={inputs.cogs} onChange={v => set('cogs', v)} placeholder="500" />
                  <NumInput label="Shipping Cost" value={inputs.shipping} onChange={v => set('shipping', v)} placeholder="80" />
                  <NumInput label="Packaging Cost" value={inputs.packaging} onChange={v => set('packaging', v)} placeholder="30" />
                  <NumInput label="Platform Fees" value={inputs.platformFees} onChange={v => set('platformFees', v)} optional placeholder="40" />
                  <NumInput label="Ad Cost" value={inputs.adCost} onChange={v => set('adCost', v)} optional placeholder="0" />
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
                  <div className="flex justify-between"><span>Selling Price</span><span className="font-semibold">₹1,000</span></div>
                  <div className="flex justify-between"><span>Total Cost</span><span className="font-semibold">₹650</span></div>
                  <div className="border-t border-[#BFDBFE] pt-1.5 flex justify-between font-bold text-[#1E3A8A]"><span>Profit</span><span>₹350</span></div>
                  <div className="flex justify-between font-bold text-[#1D4ED8]"><span>Profit Margin</span><span>35%</span></div>
                  <div className="flex justify-between text-[#3B82F6]"><span>Markup</span><span>53.85%</span></div>
                </div>
                <button
                  onClick={() => setInputs({ sellingPrice: 1000, cogs: 500, shipping: 80, packaging: 30, platformFees: 40, adCost: 0 })}
                  className="mt-3 w-full text-xs font-semibold text-[#1D4ED8] hover:underline text-center"
                >
                  Load this example
                </button>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-4">
              {!isValid && (
                <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl px-5 py-4 text-sm text-[#92400E]">
                  Enter your selling price and costs above to calculate profit margin.
                </div>
              )}

              {isValid && (
                <>
                  <div className={`rounded-2xl p-6 border-2 ${status === 'loss' ? 'border-[#DC2626] ring-4 ring-[#DC2626]/10' : status === 'low' ? 'border-[#D97706] ring-4 ring-[#D97706]/10' : status === 'ok' ? 'border-[#3B82F6] ring-4 ring-[#3B82F6]/10' : 'border-[#16A34A] ring-4 ring-[#16A34A]/10'} bg-white shadow-md`}>
                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${cfg.bg} ${cfg.text} mb-3`}>
                      {cfg.icon}
                      {cfg.label}
                    </div>
                    <p className={`text-xs font-semibold uppercase tracking-wider mb-1 ${cfg.text}`}>Profit Margin</p>
                    <p className={`text-6xl font-extrabold leading-none ${cfg.text}`}>
                      {fmt2(results.profitMarginPct)}
                      <span className="text-2xl font-medium text-[#9CA3AF] ml-1">%</span>
                    </p>
                    <div className="mt-4 bg-[#F3F4F6] rounded-full h-2.5 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${cfg.bar}`}
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-[#9CA3AF] mt-1">
                      <span>0%</span>
                      <span>10%</span>
                      <span>25%</span>
                      <span>60%+</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                      <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Profit</p>
                      <p className={`text-3xl font-extrabold ${results.profit >= 0 ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                        {results.profit >= 0 ? '' : '−'}₹{fmtINR(Math.abs(results.profit))}
                      </p>
                      <p className="text-xs text-[#9CA3AF] mt-1">Per unit</p>
                    </div>
                    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                      <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Total Cost</p>
                      <p className="text-3xl font-extrabold text-[#0B1F33]">₹{fmtINR(results.totalCost)}</p>
                      <p className="text-xs text-[#9CA3AF] mt-1">All costs per unit</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                      <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Markup %</p>
                      <p className={`text-2xl font-extrabold ${results.markupPct >= 0 ? 'text-[#0B6FFF]' : 'text-[#DC2626]'}`}>
                        {fmt2(results.markupPct)}%
                      </p>
                      <p className="text-xs text-[#9CA3AF] mt-1">Profit as % of cost</p>
                    </div>
                    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                      <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Break Even Price</p>
                      <p className="text-2xl font-extrabold text-[#374151]">₹{fmtINR(results.breakEvenPrice)}</p>
                      <p className="text-xs text-[#9CA3AF] mt-1">Minimum selling price</p>
                    </div>
                  </div>

                  <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                    <p className="text-xs font-bold text-[#374151] uppercase tracking-wide mb-4">Cost Breakdown</p>
                    <div className="space-y-2.5 text-sm">
                      {[
                        { label: 'Product Cost / COGS', value: inputs.cogs, color: 'text-[#DC2626]' },
                        { label: 'Shipping Cost', value: inputs.shipping, color: 'text-[#DC2626]' },
                        { label: 'Packaging Cost', value: inputs.packaging, color: 'text-[#DC2626]' },
                        { label: 'Platform Fees', value: inputs.platformFees, color: 'text-[#D97706]' },
                        { label: 'Ad Cost', value: inputs.adCost, color: 'text-[#D97706]' },
                      ].map(row => (
                        <div key={row.label} className="flex justify-between">
                          <span className="text-[#6B7280]">{row.label}</span>
                          <span className={`font-semibold ${row.color}`}>− ₹{fmtINR(row.value)}</span>
                        </div>
                      ))}
                      <div className="border-t border-[#F3F4F6] pt-2.5 flex justify-between font-bold text-[#0B1F33]">
                        <span>Total Cost</span>
                        <span>₹{fmtINR(results.totalCost)}</span>
                      </div>
                      <div className={`flex justify-between font-bold ${results.profit >= 0 ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                        <span>Profit</span>
                        <span>{results.profit >= 0 ? '+' : '−'}₹{fmtINR(Math.abs(results.profit))}</span>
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
                <p className="text-sm font-bold text-[#0B1F33]">Profit at Different Prices</p>
                <p className="text-xs text-[#9CA3AF] mt-0.5">Based on your current cost structure of ₹{fmtINR(results.totalCost)}</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#F3F4F6] bg-[#F9FAFB]">
                      <th className="text-left px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Price Point</th>
                      <th className="text-right px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Selling Price</th>
                      <th className="text-right px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Profit</th>
                      <th className="text-right px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Margin %</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scenarioRows.map(row => {
                      const s = marginStatus(row.margin);
                      const rowCfg = STATUS_MAP[s];
                      return (
                        <tr key={row.label} className={`border-b border-[#F9FAFB] ${row.isCurrent ? 'bg-[#EFF6FF]' : rowCfg.bg}`}>
                          <td className="px-6 py-3.5">
                            <span className={`text-sm font-semibold ${row.isCurrent ? 'text-[#1D4ED8]' : 'text-[#374151]'}`}>
                              {row.label}
                            </span>
                            {row.isCurrent && (
                              <span className="ml-2 text-[10px] font-bold bg-[#DBEAFE] text-[#1D4ED8] px-1.5 py-0.5 rounded-full">Current</span>
                            )}
                          </td>
                          <td className="px-6 py-3.5 text-right font-mono font-medium text-[#374151]">₹{fmtINR(row.price)}</td>
                          <td className={`px-6 py-3.5 text-right font-bold ${row.profit >= 0 ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                            {row.profit >= 0 ? '+' : '−'}₹{fmtINR(Math.abs(row.profit))}
                          </td>
                          <td className={`px-6 py-3.5 text-right font-bold ${rowCfg.text}`}>
                            {fmt2(row.margin)}%
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="px-6 py-3 bg-[#F9FAFB] border-t border-[#F3F4F6] flex flex-wrap gap-4 text-xs text-[#6B7280]">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#DC2626] inline-block" />Loss — below cost</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#D97706] inline-block" />Low — under 10%</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6] inline-block" />Moderate — 10–25%</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] inline-block" />Healthy — above 25%</span>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-14 bg-[#F8FAFC] border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6 space-y-10">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-3">What is Profit Margin?</h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Profit margin is the percentage of revenue that remains as profit after all costs are deducted. It is one of the most important metrics in ecommerce because it shows how efficiently a business converts revenue into actual earnings. A higher margin means more money is retained from each sale — a lower margin means most of the revenue is consumed by costs.
            </p>
            <p className="text-sm text-[#4B5563] leading-relaxed mt-3">
              For ecommerce sellers, profit margin should account for all variable costs — not just the product cost. Shipping, packaging, marketplace platform fees, payment processing fees, advertising, and expected returns must all be included for an accurate margin figure. Many sellers calculate margin only on product cost and discover later that their "profitable" products are actually running at a loss once all costs are included.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-3">Profit Margin Formula</h2>
            <p className="text-sm text-[#4B5563] leading-relaxed mb-3">
              The profit margin formula for ecommerce sellers:
            </p>
            <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-4 text-sm space-y-2">
              <p className="font-mono text-[#1D4ED8] font-semibold">Profit = Selling Price − Total Cost</p>
              <p className="font-mono text-[#1D4ED8] font-semibold">Profit Margin % = (Profit ÷ Selling Price) × 100</p>
              <p className="font-mono text-[#1E40AF]">Total Cost = COGS + Shipping + Packaging + Platform Fees + Ad Cost</p>
            </div>
            <div className="mt-4 bg-white border border-[#E5E7EB] rounded-xl p-4 text-sm">
              <p className="font-semibold text-[#0B1F33] mb-2">Worked Example</p>
              <p className="text-[#4B5563]">Selling Price ₹1,000 · COGS ₹500 · Shipping ₹80 · Packaging ₹30 · Platform Fees ₹40</p>
              <p className="text-[#16A34A] font-bold mt-1">Total Cost = ₹650 · Profit = ₹350 · Margin = 35%</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-3">Difference Between Margin and Markup</h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Margin and markup are both calculated from profit, but they use different denominators. <strong className="text-[#0B1F33]">Margin</strong> divides profit by the selling price. <strong className="text-[#0B1F33]">Markup</strong> divides profit by the cost. This makes them express different things: margin tells you what percentage of revenue is profit, while markup tells you by how much the cost was increased to reach the selling price.
            </p>
            <p className="text-sm text-[#4B5563] leading-relaxed mt-3">
              For the same product — cost ₹650, selling price ₹1,000 — margin is 35% while markup is 53.85%. This difference is significant in pricing decisions. If you want a 35% margin, you cannot simply mark up your cost by 35% — you would need to mark up by 53.85% to achieve that margin. Using this calculator ensures your pricing targets the correct margin, not an equivalent-sounding but different markup figure.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-3">Why Profit Margin Matters in Ecommerce</h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              In ecommerce, revenue is a vanity metric without understanding the margin it generates. A seller doing ₹10 lakh monthly revenue at 5% margin generates ₹50,000 in profit — significantly less than a seller doing ₹3 lakh revenue at 40% margin who takes home ₹1.2 lakh. Focussing on margin rather than revenue is the defining characteristic of sustainably profitable ecommerce businesses.
            </p>
            <p className="text-sm text-[#4B5563] leading-relaxed mt-3">
              Marketplace platform fees and advertising costs mean that the effective profit margin on any order is often 10–15% lower than sellers estimate without a dedicated calculator. Understanding your exact margin on every SKU is foundational to profitable pricing, sourcing decisions, and advertising spend management on platforms like Amazon, Flipkart, and Meesho.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-2">How to Improve Profit Margin</h2>
          <p className="text-sm text-[#6B7280] mb-6">Practical levers for ecommerce sellers to increase margin per order.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TIPS.map((item, i) => (
              <div key={i} className="flex gap-3 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl p-4">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#F0FDF4] border border-[#BBF7D0] flex items-center justify-center">
                  <Lightbulb size={12} className="text-[#16A34A]" />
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
                  <span className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${openFAQ === i ? 'border-[#16A34A] bg-[#F0FDF4]' : 'border-[#D1D5DB]'}`}>
                    <span className={`text-xs font-bold ${openFAQ === i ? 'text-[#16A34A]' : 'text-[#9CA3AF]'}`}>{openFAQ === i ? '−' : '+'}</span>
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
          <h2 className="text-xl font-extrabold text-[#0B1F33] mb-2">Other Ecommerce Tools</h2>
          <p className="text-sm text-[#6B7280] mb-6">More calculators to plan your ecommerce profitability.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: 'Break Even ROAS Calculator', desc: 'Minimum ROAS to run profitable ad campaigns', href: '/calculators/break-even-roas-calculator' },
              { label: 'Amazon India Profit Calculator', desc: 'Referral fees, FBA charges, GST & net profit', href: '/calculators/amazon-india-profit-calculator' },
              { label: 'GST Calculator for Ecommerce', desc: 'Calculate GST amount and inclusive/exclusive price', href: '/calculators/gst-calculator-india' },
              { label: 'Meesho Shipping Calculator', desc: 'Volumetric weight and chargeable shipping cost', href: '/calculators/meesho-shipping-weight-calculator' },
            ].map(item => (
              <Link key={item.href} href={item.href} className="group flex items-center justify-between bg-white border border-[#E5E7EB] rounded-xl px-5 py-4 hover:shadow-md hover:border-[#D1D5DB] transition-all">
                <div>
                  <p className="text-sm font-bold text-[#0B1F33] group-hover:text-[#16A34A] transition-colors">{item.label}</p>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">{item.desc}</p>
                </div>
                <ArrowRight size={15} className="text-[#9CA3AF] group-hover:text-[#16A34A] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
