import { useState, useMemo, useCallback } from 'react';
import { Target, RotateCcw, Copy, Check, TrendingUp, TrendingDown, Minus, ArrowRight, Lightbulb } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';

interface Inputs {
  sellingPrice: number;
  productCost: number;
  shippingCost: number;
  packagingCost: number;
  marketplaceFeeRate: number;
  paymentFeeRate: number;
}

interface Results {
  marketplaceFee: number;
  paymentFee: number;
  totalExpense: number;
  breakEvenROAS: number;
  profitAt2x: number;
  profitAt3x: number;
}

function compute(inp: Inputs): Results {
  const { sellingPrice, productCost, shippingCost, packagingCost, marketplaceFeeRate, paymentFeeRate } = inp;
  const marketplaceFee = sellingPrice * (marketplaceFeeRate / 100);
  const paymentFee = sellingPrice * (paymentFeeRate / 100);
  const totalExpense = productCost + shippingCost + packagingCost + marketplaceFee + paymentFee;
  const breakEvenROAS = totalExpense > 0 ? sellingPrice / totalExpense : 0;
  const profitAt2x = sellingPrice > 0 ? (sellingPrice / 2) - totalExpense : 0;
  const profitAt3x = sellingPrice > 0 ? (sellingPrice / 3) - totalExpense : 0;
  return { marketplaceFee, paymentFee, totalExpense, breakEvenROAS, profitAt2x, profitAt3x };
}

function fmt2(n: number) { return n.toFixed(2); }
function fmtUSD(n: number) { return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }

type ProfitStatus = 'loss' | 'low' | 'profitable';
function roasStatus(roas: number, beRoas: number): ProfitStatus {
  if (beRoas <= 0) return 'profitable';
  if (roas < beRoas) return 'loss';
  if (roas < beRoas * 1.15) return 'low';
  return 'profitable';
}

const STATUS_CFG: Record<ProfitStatus, { bg: string; text: string; border: string; icon: React.ReactNode }> = {
  loss: { bg: 'bg-[#FEF2F2]', text: 'text-[#DC2626]', border: 'border-[#FECACA]', icon: <TrendingDown size={14} /> },
  low: { bg: 'bg-[#FFFBEB]', text: 'text-[#D97706]', border: 'border-[#FDE68A]', icon: <Minus size={14} /> },
  profitable: { bg: 'bg-[#F0FDF4]', text: 'text-[#16A34A]', border: 'border-[#BBF7D0]', icon: <TrendingUp size={14} /> },
};

function NumInput({
  label, value, onChange, prefix, suffix, placeholder,
}: {
  label: string; value: number; onChange: (v: number) => void;
  prefix?: string; suffix?: string; placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#374151] mb-1.5">{label}</label>
      <div className="relative">
        {prefix && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#6B7280] pointer-events-none font-medium">{prefix}</span>
        )}
        <input
          type="number"
          min={0}
          step="0.01"
          value={value === 0 ? '' : value}
          placeholder={placeholder ?? '0'}
          onChange={e => onChange(parseFloat(e.target.value) || 0)}
          className={`w-full border border-[#D1D5DB] rounded-xl py-2.5 text-sm text-[#0B1F33] focus:outline-none focus:ring-2 focus:ring-[#0B6FFF] focus:border-transparent transition-all bg-white ${prefix ? 'pl-7' : 'pl-3'} ${suffix ? 'pr-10' : 'pr-3'}`}
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#9CA3AF] pointer-events-none">{suffix}</span>
        )}
      </div>
    </div>
  );
}

const SCENARIO_ROAS = [1, 2, 3, 4] as const;

const FAQ_ITEMS = [
  {
    question: 'What is a good ROAS for ecommerce?',
    answer: "There is no universal 'good' ROAS — it entirely depends on your cost structure. A business with 50% margins can be profitable at a ROAS of 2, while a business with 20% margins may need a ROAS of 5 or more to stay profitable. Calculate your own Break Even ROAS first using this calculator, then target a ROAS that is meaningfully above that threshold. A practical goal is to target 20–30% above your Break Even ROAS to maintain a profit buffer.",
  },
  {
    question: 'How do I calculate break even ROAS?',
    answer: 'Break Even ROAS = Selling Price ÷ Total Expense. Total Expense includes product cost, shipping, packaging, marketplace commission fee (as a percentage of selling price), and payment processing fee (as a percentage of selling price). Example: Selling Price $100, Product Cost $40, Shipping $10, Packaging $5, Marketplace Fee 10% ($10), Payment Fee 3% ($3) → Total Expense = $68 → Break Even ROAS = $100 ÷ $68 = 1.47.',
  },
  {
    question: 'Why is ROAS important for ads?',
    answer: 'ROAS measures the direct return generated from every dollar of ad spend. Without knowing your ROAS, you cannot determine whether your advertising is profitable or loss-making. Critically, a high ROAS does not automatically mean profit — it depends on whether that ROAS is above your break-even threshold given your specific costs. ROAS is the primary efficiency metric for ecommerce paid advertising across Google, Meta, Amazon Ads, and Flipkart Ads.',
  },
  {
    question: 'How do ads impact ecommerce profit?',
    answer: "Ad spend is a variable cost that directly reduces profit per sale. If you spend $10 on ads to acquire a sale of $100, and your total expense (product + shipping + fees) is already $68, your profit after ads is only $22. As ad spend increases — or ROAS drops — profit per order shrinks rapidly. Understanding your break-even ROAS allows you to set bidding targets that protect margin while still allowing campaigns to scale. Running ads below Break Even ROAS guarantees a loss on every ad-driven sale.",
  },
];

const HOW_TO_IMPROVE = [
  { tip: 'Improve product page conversion rate', detail: 'Better images, clearer benefit copy, and strong reviews convert more ad clicks into sales without increasing spend.' },
  { tip: 'Increase average order value', detail: 'Bundles and cross-sells generate more revenue per click, improving ROAS without changing your ad budget.' },
  { tip: 'Tighten audience targeting', detail: 'Narrow targeting reduces wasted impressions and lowers cost per click on high-intent audiences.' },
  { tip: 'Reduce product cost (COGS)', detail: 'A lower break-even threshold makes campaigns profitable at a wider range of ROAS levels.' },
];

export function BreakEvenROASCalculator() {
  const [inputs, setInputs] = useState<Inputs>({
    sellingPrice: 100,
    productCost: 40,
    shippingCost: 10,
    packagingCost: 5,
    marketplaceFeeRate: 10,
    paymentFeeRate: 3,
  });
  const [copied, setCopied] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const set = useCallback(<K extends keyof Inputs>(key: K, val: Inputs[K]) => {
    setInputs(prev => ({ ...prev, [key]: val }));
  }, []);

  const results = useMemo(() => compute(inputs), [inputs]);
  const isValid = inputs.sellingPrice > 0 && results.totalExpense > 0;

  const scenarioRows = useMemo(() =>
    SCENARIO_ROAS.map(roas => {
      const adSpend = inputs.sellingPrice > 0 ? inputs.sellingPrice / roas : 0;
      const revenue = inputs.sellingPrice;
      const profit = revenue - results.totalExpense - adSpend;
      const status = roasStatus(roas, results.breakEvenROAS);
      return { roas, adSpend, revenue, profit, status };
    }),
    [inputs.sellingPrice, results.totalExpense, results.breakEvenROAS]
  );

  const handleReset = useCallback(() => {
    setInputs({ sellingPrice: 100, productCost: 40, shippingCost: 10, packagingCost: 5, marketplaceFeeRate: 10, paymentFeeRate: 3 });
  }, []);

  const handleCopy = useCallback(() => {
    const lines = [
      'Break Even ROAS Calculator Result — EcomGrow',
      `Selling Price: $${fmtUSD(inputs.sellingPrice)}`,
      `Marketplace Fee (${inputs.marketplaceFeeRate}%): $${fmtUSD(results.marketplaceFee)}`,
      `Payment Fee (${inputs.paymentFeeRate}%): $${fmtUSD(results.paymentFee)}`,
      `Total Expense: $${fmtUSD(results.totalExpense)}`,
      `Break Even ROAS: ${fmt2(results.breakEvenROAS)}x`,
      `Profit at 2x ROAS: $${fmtUSD(results.profitAt2x)}`,
      `Profit at 3x ROAS: $${fmtUSD(results.profitAt3x)}`,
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
      name: 'Break Even ROAS Calculator',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: 'Free Break Even ROAS calculator for ecommerce sellers. Find the minimum Return on Ad Spend required to cover all costs including marketplace fees, shipping, and product cost.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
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
        title="Break Even ROAS Calculator for Ecommerce Sellers 2026 | EcomGrow"
        description="Free Break Even ROAS calculator for ecommerce. Calculate the exact minimum ROAS required to break even after product cost, shipping, marketplace fees, and payment fees. Instant results."
        canonical="https://ecomgrow.in/calculators/break-even-roas-calculator"
        keywords="break even roas calculator, roas calculator ecommerce, minimum roas calculator, ecommerce roas calculator, break even roas formula, what is break even roas"
        schema={schemaData}
      />

      <section style={{ background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)' }} className="py-10 border-b border-[#BFDBFE]">
        <div className="max-w-7xl mx-auto px-6">
          <Breadcrumb items={[
            { label: 'Calculators', href: '/calculators' },
            { label: 'Break Even ROAS Calculator', href: '/calculators/break-even-roas-calculator' },
          ]} />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#DBEAFE] rounded-full text-xs font-semibold text-[#1D4ED8] mb-4">
              <Target size={13} />
              Free Tool · 2026 Updated
            </div>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-[#0B1F33] mb-4 leading-tight">
              Break Even ROAS Calculator
            </h1>
            <p className="text-lg text-[#4B5563] leading-relaxed max-w-2xl">
              Calculate the minimum Return on Ad Spend required to stay profitable in ecommerce. This calculator helps you understand the exact ROAS required to break even after product costs, shipping, and operational expenses.
            </p>
            <p className="mt-3 text-sm text-[#6B7280]">
              Used by ecommerce founders and performance marketers to plan profitable ad campaigns.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

            <div className="lg:col-span-2 space-y-5">
              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-sm">
                <h2 className="text-base font-bold text-[#0B1F33] mb-5">Calculator Inputs</h2>
                <div className="space-y-4">
                  <NumInput label="Selling Price per Product" value={inputs.sellingPrice} onChange={v => set('sellingPrice', v)} prefix="$" placeholder="100" />
                  <NumInput label="Product Cost" value={inputs.productCost} onChange={v => set('productCost', v)} prefix="$" placeholder="40" />
                  <NumInput label="Shipping Cost" value={inputs.shippingCost} onChange={v => set('shippingCost', v)} prefix="$" placeholder="10" />
                  <NumInput label="Packaging Cost" value={inputs.packagingCost} onChange={v => set('packagingCost', v)} prefix="$" placeholder="5" />
                  <NumInput label="Marketplace Fees (%)" value={inputs.marketplaceFeeRate} onChange={v => set('marketplaceFeeRate', v)} suffix="%" placeholder="10" />
                  <NumInput label="Payment Gateway Fees (%)" value={inputs.paymentFeeRate} onChange={v => set('paymentFeeRate', v)} suffix="%" placeholder="3" />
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
                  <div className="flex justify-between"><span>Selling Price</span><span className="font-semibold">$100.00</span></div>
                  <div className="flex justify-between"><span>Product Cost</span><span className="font-semibold">$40.00</span></div>
                  <div className="flex justify-between"><span>Shipping</span><span className="font-semibold">$10.00</span></div>
                  <div className="flex justify-between"><span>Packaging</span><span className="font-semibold">$5.00</span></div>
                  <div className="flex justify-between"><span>Marketplace Fee (10%)</span><span className="font-semibold">$10.00</span></div>
                  <div className="flex justify-between"><span>Payment Fee (3%)</span><span className="font-semibold">$3.00</span></div>
                  <div className="border-t border-[#BFDBFE] pt-1.5 flex justify-between font-bold text-[#1E3A8A]"><span>Total Expense</span><span>$68.00</span></div>
                  <div className="flex justify-between font-bold text-[#1D4ED8]"><span>Break Even ROAS</span><span>1.47x</span></div>
                </div>
                <button
                  onClick={() => setInputs({ sellingPrice: 100, productCost: 40, shippingCost: 10, packagingCost: 5, marketplaceFeeRate: 10, paymentFeeRate: 3 })}
                  className="mt-3 w-full text-xs font-semibold text-[#1D4ED8] hover:underline text-center"
                >
                  Load this example
                </button>
                <p className="mt-2 text-xs text-[#3B82F6] leading-relaxed">
                  You must generate at least <strong>1.47 ROAS</strong> to avoid losing money on this product.
                </p>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-4">
              {!isValid && (
                <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl px-5 py-4 text-sm text-[#92400E]">
                  Enter your selling price and costs above to calculate your Break Even ROAS.
                </div>
              )}

              {isValid && (
                <>
                  <div className="bg-white border-2 border-[#0B6FFF] ring-4 ring-[#0B6FFF]/10 rounded-2xl p-6 shadow-md">
                    <p className="text-xs font-semibold text-[#0B6FFF] uppercase tracking-wider mb-2">Break Even ROAS</p>
                    <p className="text-6xl font-extrabold text-[#0B1F33] leading-none">
                      {fmt2(results.breakEvenROAS)}
                      <span className="text-2xl font-medium text-[#9CA3AF] ml-1">x</span>
                    </p>
                    <p className="text-sm text-[#6B7280] mt-3 leading-relaxed">
                      Your campaigns must generate <strong className="text-[#0B1F33]">${fmt2(results.breakEvenROAS)} in revenue for every $1 spent on ads</strong> to cover all costs. Any ROAS above this is profitable.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                      <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Total Expense</p>
                      <p className="text-3xl font-extrabold text-[#0B1F33]">${fmtUSD(results.totalExpense)}</p>
                      <p className="text-xs text-[#9CA3AF] mt-1">All costs per unit</p>
                    </div>
                    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                      <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Marketplace Fee</p>
                      <p className="text-3xl font-extrabold text-[#0B1F33]">${fmtUSD(results.marketplaceFee)}</p>
                      <p className="text-xs text-[#9CA3AF] mt-1">{inputs.marketplaceFeeRate}% of selling price</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className={`rounded-2xl p-5 border ${results.profitAt2x >= 0 ? 'bg-[#F0FDF4] border-[#BBF7D0]' : 'bg-[#FEF2F2] border-[#FECACA]'}`}>
                      <p className={`text-xs font-semibold uppercase tracking-wide mb-1 ${results.profitAt2x >= 0 ? 'text-[#15803D]' : 'text-[#DC2626]'}`}>Profit at 2x ROAS</p>
                      <p className={`text-2xl font-extrabold ${results.profitAt2x >= 0 ? 'text-[#15803D]' : 'text-[#DC2626]'}`}>${fmtUSD(results.profitAt2x)}</p>
                      <p className={`text-xs mt-1 ${results.profitAt2x >= 0 ? 'text-[#16A34A]' : 'text-[#EF4444]'}`}>After ad spend + costs</p>
                    </div>
                    <div className={`rounded-2xl p-5 border ${results.profitAt3x >= 0 ? 'bg-[#F0FDF4] border-[#BBF7D0]' : 'bg-[#FEF2F2] border-[#FECACA]'}`}>
                      <p className={`text-xs font-semibold uppercase tracking-wide mb-1 ${results.profitAt3x >= 0 ? 'text-[#15803D]' : 'text-[#DC2626]'}`}>Profit at 3x ROAS</p>
                      <p className={`text-2xl font-extrabold ${results.profitAt3x >= 0 ? 'text-[#15803D]' : 'text-[#DC2626]'}`}>${fmtUSD(results.profitAt3x)}</p>
                      <p className={`text-xs mt-1 ${results.profitAt3x >= 0 ? 'text-[#16A34A]' : 'text-[#EF4444]'}`}>After ad spend + costs</p>
                    </div>
                  </div>

                  <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                    <p className="text-xs font-bold text-[#374151] uppercase tracking-wide mb-4">Cost Breakdown</p>
                    <div className="space-y-2.5 text-sm">
                      <div className="flex justify-between">
                        <span className="text-[#6B7280]">Selling Price</span>
                        <span className="font-semibold text-[#0B1F33]">${fmtUSD(inputs.sellingPrice)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6B7280]">Product Cost</span>
                        <span className="font-semibold text-[#DC2626]">− ${fmtUSD(inputs.productCost)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6B7280]">Shipping Cost</span>
                        <span className="font-semibold text-[#DC2626]">− ${fmtUSD(inputs.shippingCost)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6B7280]">Packaging Cost</span>
                        <span className="font-semibold text-[#DC2626]">− ${fmtUSD(inputs.packagingCost)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6B7280]">Marketplace Fee ({inputs.marketplaceFeeRate}%)</span>
                        <span className="font-semibold text-[#D97706]">− ${fmtUSD(results.marketplaceFee)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6B7280]">Payment Fee ({inputs.paymentFeeRate}%)</span>
                        <span className="font-semibold text-[#D97706]">− ${fmtUSD(results.paymentFee)}</span>
                      </div>
                      <div className="border-t border-[#F3F4F6] pt-2.5 flex justify-between font-bold text-[#0B1F33]">
                        <span>Total Expense</span>
                        <span>${fmtUSD(results.totalExpense)}</span>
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
                <p className="text-sm font-bold text-[#0B1F33]">Profit at Different ROAS Levels</p>
                <p className="text-xs text-[#9CA3AF] mt-0.5">Ad spend is modeled as Selling Price ÷ ROAS per unit</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#F3F4F6] bg-[#F9FAFB]">
                      <th className="text-left px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">ROAS</th>
                      <th className="text-right px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Ad Spend / Unit</th>
                      <th className="text-right px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Revenue</th>
                      <th className="text-right px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Profit / Loss</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scenarioRows.map((row) => {
                      const cfg = STATUS_CFG[row.status];
                      return (
                        <tr key={row.roas} className={`border-b border-[#F9FAFB] ${cfg.bg}`}>
                          <td className="px-6 py-3.5">
                            <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full border ${cfg.bg} ${cfg.text} ${cfg.border}`}>
                              {cfg.icon}
                              {row.roas}x ROAS
                            </span>
                            {row.roas === Math.round(results.breakEvenROAS) && (
                              <span className="ml-2 text-[10px] font-bold bg-[#DBEAFE] text-[#1D4ED8] px-1.5 py-0.5 rounded-full">≈ Break Even</span>
                            )}
                          </td>
                          <td className="px-6 py-3.5 text-right font-mono font-medium text-[#374151]">${fmtUSD(row.adSpend)}</td>
                          <td className="px-6 py-3.5 text-right font-semibold text-[#0B1F33]">${fmtUSD(row.revenue)}</td>
                          <td className={`px-6 py-3.5 text-right font-bold ${row.profit >= 0 ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                            {row.profit >= 0 ? '+' : ''}${fmtUSD(row.profit)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="px-6 py-3 bg-[#F9FAFB] border-t border-[#F3F4F6] flex flex-wrap gap-4 text-xs text-[#6B7280]">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#DC2626] inline-block" />Below break even — Loss</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#D97706] inline-block" />Near break even — Low margin</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] inline-block" />Above break even — Profitable</span>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-14 bg-[#F8FAFC] border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6 space-y-10">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-3">What is Break Even ROAS?</h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Break Even ROAS is the minimum Return on Ad Spend your advertising campaigns must achieve before ad costs are fully covered by revenue. At Break Even ROAS, you are not generating profit from advertising — but you are not losing money either. Any ROAS above this threshold means each ad-driven sale adds to net profit. Any ROAS below it means advertising is actively eroding your margin on every sale.
            </p>
            <p className="text-sm text-[#4B5563] leading-relaxed mt-3">
              The formula is straightforward: <strong className="text-[#0B1F33]">Break Even ROAS = Selling Price ÷ Total Expense</strong>. Total Expense covers all variable costs per unit — product cost, shipping, packaging, marketplace commission, and payment processing fees. This gives you a single, actionable number to set as your campaign ROAS floor.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-3">How to Calculate Break Even ROAS</h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              To calculate your Break Even ROAS manually, follow these steps:
            </p>
            <ol className="mt-3 space-y-2 text-sm text-[#4B5563] list-none">
              {[
                'Calculate Marketplace Fee: Selling Price × Marketplace Fee %',
                'Calculate Payment Fee: Selling Price × Payment Gateway Fee %',
                'Calculate Total Expense: Product Cost + Shipping + Packaging + Marketplace Fee + Payment Fee',
                'Calculate Break Even ROAS: Selling Price ÷ Total Expense',
              ].map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#DBEAFE] text-[#1D4ED8] text-xs font-bold flex items-center justify-center">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-4 bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-4 text-sm">
              <p className="text-[#1E40AF] font-semibold mb-1">Worked Example</p>
              <p className="text-[#1E40AF]">Selling $100 · Cost $40 · Shipping $10 · Packaging $5 · Marketplace 10% ($10) · Payment 3% ($3)</p>
              <p className="text-[#1D4ED8] font-bold mt-1">Total Expense = $68 &nbsp;·&nbsp; Break Even ROAS = $100 ÷ $68 = <strong>1.47x</strong></p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-3">Why Break Even ROAS Matters in Ecommerce</h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Most ecommerce sellers optimise for a "good" ROAS without knowing what their specific break-even threshold is. A business with thin margins may need a ROAS of 3 or higher just to break even — while another product with stronger margins can be profitable at 1.5x. Without calculating your own Break Even ROAS, setting target ROAS values in ad campaigns is guesswork.
            </p>
            <p className="text-sm text-[#4B5563] leading-relaxed mt-3">
              For sellers on Amazon, Flipkart, Shopify, or any marketplace running paid ads, Break Even ROAS is the foundation of every profitable advertising decision. It tells you exactly when to scale a campaign and exactly when to pause one — based on your own cost structure, not industry benchmarks.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-2">Tips to Improve Your ROAS</h2>
          <p className="text-sm text-[#6B7280] mb-6">Actionable ways to either increase your effective ROAS or lower your break-even threshold.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {HOW_TO_IMPROVE.map((item, i) => (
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
                  <span className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${openFAQ === i ? 'border-[#0B6FFF] bg-[#EFF6FF]' : 'border-[#D1D5DB]'}`}>
                    <span className={`text-xs font-bold ${openFAQ === i ? 'text-[#0B6FFF]' : 'text-[#9CA3AF]'}`}>{openFAQ === i ? '−' : '+'}</span>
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
          <h2 className="text-xl font-extrabold text-[#0B1F33] mb-2">Related Ecommerce Calculators</h2>
          <p className="text-sm text-[#6B7280] mb-6">More tools to plan profitability across marketplaces and ad channels.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: 'Amazon India Profit Calculator', desc: 'Referral fees, FBA, closing fees & GST', href: '/calculators/amazon-india-profit-calculator' },
              { label: 'Flipkart Fee Calculator', desc: 'Commission, shipping, and profit margin', href: '/calculators/flipkart-seller-fee-calculator' },
              { label: 'Meesho Profit Calculator', desc: 'Meesho commission and net profit per order', href: '/calculators/meesho-profit-calculator' },
              { label: 'Alibaba Fees Calculator', desc: 'Commission, import duty, profit & break-even', href: '/calculators/alibaba-fees-calculator' },
            ].map(item => (
              <Link key={item.href} href={item.href} className="group flex items-center justify-between bg-white border border-[#E5E7EB] rounded-xl px-5 py-4 hover:shadow-md hover:border-[#D1D5DB] transition-all">
                <div>
                  <p className="text-sm font-bold text-[#0B1F33] group-hover:text-[#0B6FFF] transition-colors">{item.label}</p>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">{item.desc}</p>
                </div>
                <ArrowRight size={15} className="text-[#9CA3AF] group-hover:text-[#0B6FFF] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
