import { useState, useMemo, useCallback } from 'react';
import { Package, RotateCcw, Copy, Check, ArrowRight, TrendingUp, TrendingDown, Minus, Lightbulb } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';

const COMMISSION_RATES = [5, 8, 10, 12, 15] as const;

interface Inputs {
  sellingPrice: number;
  productCost: number;
  shippingCost: number;
  packagingCost: number;
  importDuty: number;
  commissionRate: number;
  paymentFeeRate: number;
  moq: number;
}

interface Results {
  commissionFee: number;
  paymentFee: number;
  totalCost: number;
  profit: number;
  marginPct: number;
  breakEven: number;
  inventoryInvestment: number | null;
}

function compute(inp: Inputs): Results {
  const { sellingPrice, productCost, shippingCost, packagingCost, importDuty, commissionRate, paymentFeeRate, moq } = inp;
  const commissionFee = sellingPrice * (commissionRate / 100);
  const paymentFee = sellingPrice * (paymentFeeRate / 100);
  const totalCost = productCost + shippingCost + packagingCost + importDuty + commissionFee + paymentFee;
  const profit = sellingPrice - totalCost;
  const marginPct = sellingPrice > 0 ? (profit / sellingPrice) * 100 : 0;
  const combined = (commissionRate + paymentFeeRate) / 100;
  const breakEven = combined < 1 ? totalCost / (1 - combined) : 0;
  const inventoryInvestment = moq > 0 ? productCost * moq : null;
  return { commissionFee, paymentFee, totalCost, profit, marginPct, breakEven, inventoryInvestment };
}

function fmtUSD(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function fmtPct(n: number) {
  return n.toFixed(1);
}

type MarginStatus = 'loss' | 'low' | 'healthy';
function marginStatus(pct: number): MarginStatus {
  if (pct < 0) return 'loss';
  if (pct < 15) return 'low';
  return 'healthy';
}

const STATUS_CONFIG: Record<MarginStatus, { label: string; icon: React.ReactNode; bg: string; text: string; border: string }> = {
  loss: {
    label: 'Loss',
    icon: <TrendingDown size={15} />,
    bg: 'bg-[#FEF2F2]',
    text: 'text-[#DC2626]',
    border: 'border-[#FECACA]',
  },
  low: {
    label: 'Low Margin',
    icon: <Minus size={15} />,
    bg: 'bg-[#FFFBEB]',
    text: 'text-[#D97706]',
    border: 'border-[#FDE68A]',
  },
  healthy: {
    label: 'Healthy Profit',
    icon: <TrendingUp size={15} />,
    bg: 'bg-[#F0FDF4]',
    text: 'text-[#16A34A]',
    border: 'border-[#BBF7D0]',
  },
};

function NumInput({
  label, value, onChange, prefix, placeholder, optional,
}: {
  label: string; value: number; onChange: (v: number) => void;
  prefix?: string; placeholder?: string; optional?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#374151] mb-1.5">
        {label}
        {optional && <span className="ml-1.5 text-xs font-normal text-[#9CA3AF]">optional</span>}
      </label>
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
          className={`w-full border border-[#D1D5DB] rounded-xl py-2.5 text-sm text-[#0B1F33] focus:outline-none focus:ring-2 focus:ring-[#EA580C] focus:border-transparent transition-all bg-white ${prefix ? 'pl-7' : 'pl-3'} pr-3`}
        />
      </div>
    </div>
  );
}

const COMMISSION_TABLE = [
  { category: 'Electronics', fee: '5–8%' },
  { category: 'Computers & Peripherals', fee: '5–8%' },
  { category: 'Home & Kitchen', fee: '8–12%' },
  { category: 'Tools & Hardware', fee: '8–10%' },
  { category: 'Toys & Hobbies', fee: '10–12%' },
  { category: 'Sports & Outdoors', fee: '10%' },
  { category: 'Apparel & Fashion', fee: '10–12%' },
  { category: 'Health & Beauty', fee: '10–15%' },
  { category: 'Jewelry & Accessories', fee: '12–15%' },
  { category: 'General Merchandise', fee: '10%' },
];

const PROFIT_TIPS = [
  { tip: 'Negotiate MOQ with your supplier', detail: 'Higher order quantities unlock lower unit prices. Even a 10% reduction in product cost directly adds to your margin.' },
  { tip: 'Reduce shipping cost with sea freight', detail: 'Air freight is 4–6x more expensive than sea freight for bulk orders. For non-urgent inventory, sea freight significantly improves margins.' },
  { tip: 'Improve product differentiation', detail: 'Custom packaging, private labeling, or bundling allows you to command a higher price without increasing product cost proportionally.' },
  { tip: 'Adjust pricing to absorb fees', detail: 'A small price increase (5–8%) often has minimal impact on conversion but significantly improves profit margin per unit sold.' },
];

const FAQ_ITEMS = [
  {
    question: 'What fees does Alibaba charge sellers?',
    answer: "Alibaba.com charges sellers a commission fee on completed transactions, typically ranging from 5% to 15% depending on the product category and whether you are selling through Alibaba's International platform or Alibaba.com B2B marketplace. In addition to the commission, payment processing fees (usually 2–3.5%) apply when buyers pay through Alibaba's secure payment system. Sellers on premium plans may also pay annual membership fees for enhanced visibility.",
  },
  {
    question: 'How much commission does Alibaba take?',
    answer: 'Alibaba commission rates vary by product category. Electronics typically attract 5–8% commission, while Apparel and Beauty products are charged 10–15%. The standard commission for general merchandise is around 10%. These rates are charged on the transaction value (selling price), not on your profit. Always check your specific category rate in the Alibaba Seller Center before pricing your products.',
  },
  {
    question: 'How to calculate Alibaba profit?',
    answer: 'To calculate Alibaba profit: 1) Commission Fee = Selling Price × Commission Rate%. 2) Payment Fee = Selling Price × Payment Rate%. 3) Total Cost = Product Cost + Shipping + Packaging + Import Duty + Commission Fee + Payment Fee. 4) Profit = Selling Price − Total Cost. 5) Margin % = (Profit ÷ Selling Price) × 100. Example: Selling $100, Cost $40, Shipping $10, Commission 10% ($10), Payment 3% ($3) → Total Cost $63, Profit $37, Margin 37%.',
  },
  {
    question: 'What is a good profit margin on Alibaba?',
    answer: "A healthy profit margin when selling Alibaba-sourced products is generally 25–40% after accounting for all costs including import duties and marketplace fees. Margins below 15% leave little buffer for returns, promotions, or advertising. Because Alibaba often involves bulk purchasing and import logistics, sellers should target at least 25% net margin to ensure the business remains viable once all variable costs are factored in.",
  },
];

export function AlibabaCalculator() {
  const [inputs, setInputs] = useState<Inputs>({
    sellingPrice: 100,
    productCost: 40,
    shippingCost: 10,
    packagingCost: 0,
    importDuty: 0,
    commissionRate: 10,
    paymentFeeRate: 3,
    moq: 0,
  });
  const [copied, setCopied] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const set = useCallback(<K extends keyof Inputs>(key: K, val: Inputs[K]) => {
    setInputs(prev => ({ ...prev, [key]: val }));
  }, []);

  const results = useMemo(() => compute(inputs), [inputs]);
  const status = marginStatus(results.marginPct);
  const statusCfg = STATUS_CONFIG[status];

  const scenarioRows = useMemo(() => {
    const prices = [
      { label: 'Price −10%', price: inputs.sellingPrice * 0.9 },
      { label: 'Current Price', price: inputs.sellingPrice, highlight: true },
      { label: 'Price +10%', price: inputs.sellingPrice * 1.1 },
      { label: 'Price +20%', price: inputs.sellingPrice * 1.2 },
    ];
    return prices.map(row => {
      const r = compute({ ...inputs, sellingPrice: row.price });
      return { ...row, profit: r.profit, margin: r.marginPct, status: marginStatus(r.marginPct) };
    });
  }, [inputs]);

  const handleReset = useCallback(() => {
    setInputs({ sellingPrice: 100, productCost: 40, shippingCost: 10, packagingCost: 0, importDuty: 0, commissionRate: 10, paymentFeeRate: 3, moq: 0 });
  }, []);

  const handleCopy = useCallback(() => {
    const lines = [
      'Alibaba Fees Calculator Result',
      `Selling Price: $${fmtUSD(inputs.sellingPrice)}`,
      `Commission Fee (${inputs.commissionRate}%): $${fmtUSD(results.commissionFee)}`,
      `Payment Processing Fee (${inputs.paymentFeeRate}%): $${fmtUSD(results.paymentFee)}`,
      `Total Cost: $${fmtUSD(results.totalCost)}`,
      `Net Profit: $${fmtUSD(results.profit)}`,
      `Profit Margin: ${fmtPct(results.marginPct)}%`,
      `Break-Even Price: $${fmtUSD(results.breakEven)}`,
    ];
    if (results.inventoryInvestment !== null) {
      lines.push(`Total Inventory Investment (MOQ ${inputs.moq}): $${fmtUSD(results.inventoryInvestment)}`);
    }
    navigator.clipboard.writeText(lines.join('\n')).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [inputs, results]);

  const schemaData = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Alibaba Fees Calculator',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: 'Free Alibaba fees calculator for sellers. Estimate Alibaba commission, payment fees, import duty, net profit, profit margin, and break-even price instantly.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      url: 'https://ecomgrow.in/calculators/alibaba-fees-calculator',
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
        title="Alibaba Fees Calculator – Commission, Profit & Break-Even Estimator 2026"
        description="Free Alibaba fees calculator for sellers. Estimate Alibaba commission fee, payment processing fee, import duty, net profit, profit margin, and break-even price instantly for any product."
        canonical="https://ecomgrow.in/calculators/alibaba-fees-calculator"
        keywords="alibaba fees calculator, alibaba seller fee calculator, alibaba profit calculator, alibaba commission calculator, alibaba import cost calculator, alibaba margin calculator, alibaba break even calculator"
        schema={schemaData}
      />

      <section style={{ background: 'linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)' }} className="py-10 border-b border-[#FED7AA]">
        <div className="max-w-7xl mx-auto px-6">
          <Breadcrumb items={[
            { label: 'Calculators', href: '/calculators' },
            { label: 'Alibaba Fees Calculator', href: '/calculators/alibaba-fees-calculator' },
          ]} />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FEF3C7] rounded-full text-xs font-semibold text-[#92400E] mb-4">
              <Package size={13} />
              Free Tool · 2026 Updated
            </div>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-[#0B1F33] mb-4 leading-tight">
              Alibaba Fees Calculator
            </h1>
            <p className="text-lg text-[#4B5563] leading-relaxed max-w-2xl">
              Estimate Alibaba seller fees, import cost, and product profit instantly. Built for sourcing sellers who want to know their true landed cost and margin before placing orders.
            </p>
            <p className="mt-3 text-sm text-[#6B7280]">
              Used by ecommerce sellers to estimate Alibaba marketplace profitability.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-sm">
                <h2 className="text-base font-bold text-[#0B1F33] mb-5">Calculator Inputs</h2>
                <div className="space-y-4">
                  <NumInput label="Selling Price ($)" value={inputs.sellingPrice} onChange={v => set('sellingPrice', v)} prefix="$" placeholder="100" />
                  <NumInput label="Product Cost ($)" value={inputs.productCost} onChange={v => set('productCost', v)} prefix="$" placeholder="40" />
                  <NumInput label="Shipping Cost ($)" value={inputs.shippingCost} onChange={v => set('shippingCost', v)} prefix="$" placeholder="10" />
                  <NumInput label="Packaging Cost ($)" value={inputs.packagingCost} onChange={v => set('packagingCost', v)} prefix="$" placeholder="0" />
                  <NumInput label="Import Duty / Customs Cost ($)" value={inputs.importDuty} onChange={v => set('importDuty', v)} prefix="$" placeholder="0" optional />

                  <div>
                    <label className="block text-sm font-semibold text-[#374151] mb-1.5">Alibaba Commission Fee (%)</label>
                    <select
                      value={inputs.commissionRate}
                      onChange={e => set('commissionRate', Number(e.target.value))}
                      className="w-full border border-[#D1D5DB] rounded-xl px-3 py-2.5 text-sm text-[#0B1F33] focus:outline-none focus:ring-2 focus:ring-[#EA580C] focus:border-transparent transition-all bg-white appearance-none cursor-pointer"
                    >
                      {COMMISSION_RATES.map(r => (
                        <option key={r} value={r}>{r}%{r === 10 ? ' (standard)' : ''}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                      Payment Processing Fee (%)
                      <span className="ml-1.5 text-xs font-normal text-[#9CA3AF]">default 3%</span>
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        min={0}
                        max={10}
                        step="0.1"
                        value={inputs.paymentFeeRate === 0 ? '' : inputs.paymentFeeRate}
                        placeholder="3"
                        onChange={e => set('paymentFeeRate', parseFloat(e.target.value) || 0)}
                        className="w-full border border-[#D1D5DB] rounded-xl pl-3 pr-8 py-2.5 text-sm text-[#0B1F33] focus:outline-none focus:ring-2 focus:ring-[#EA580C] focus:border-transparent transition-all bg-white"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#6B7280] pointer-events-none">%</span>
                    </div>
                  </div>

                  <NumInput label="MOQ Quantity" value={inputs.moq} onChange={v => set('moq', Math.floor(v))} placeholder="0" optional />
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

              <div className="bg-[#FFF7ED] border border-[#FED7AA] rounded-2xl p-5">
                <p className="text-xs font-bold text-[#92400E] uppercase tracking-wide mb-3">Example</p>
                <div className="space-y-1.5 text-xs text-[#4B5563]">
                  <div className="flex justify-between"><span>Selling Price</span><span className="font-semibold">$100.00</span></div>
                  <div className="flex justify-between"><span>Product Cost</span><span className="font-semibold">$40.00</span></div>
                  <div className="flex justify-between"><span>Shipping Cost</span><span className="font-semibold">$10.00</span></div>
                  <div className="flex justify-between"><span>Commission (10%)</span><span className="font-semibold text-[#D97706]">$10.00</span></div>
                  <div className="flex justify-between"><span>Payment Fee (3%)</span><span className="font-semibold text-[#D97706]">$3.00</span></div>
                  <div className="border-t border-[#FDE68A] pt-1.5 flex justify-between"><span>Total Cost</span><span className="font-bold">$63.00</span></div>
                  <div className="flex justify-between"><span>Profit</span><span className="font-bold text-[#16A34A]">$37.00</span></div>
                  <div className="flex justify-between"><span>Margin</span><span className="font-bold text-[#16A34A]">37%</span></div>
                </div>
                <button
                  onClick={() => setInputs({ sellingPrice: 100, productCost: 40, shippingCost: 10, packagingCost: 0, importDuty: 0, commissionRate: 10, paymentFeeRate: 3, moq: 0 })}
                  className="mt-3 w-full text-xs font-semibold text-[#EA580C] hover:underline text-center"
                >
                  Load this example
                </button>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <div className={`rounded-2xl border p-4 flex items-center gap-3 ${statusCfg.bg} ${statusCfg.border}`}>
                <span className={`flex items-center gap-1.5 text-sm font-bold ${statusCfg.text}`}>
                  {statusCfg.icon}
                  {statusCfg.label}
                </span>
                <span className={`text-xs ${statusCfg.text} opacity-80`}>
                  {status === 'loss' ? 'Reduce costs or increase price.' : status === 'low' ? 'Margin is thin — review supplier costs and fees.' : 'This product is profitable at current pricing.'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                  <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Commission Fee</p>
                  <p className="text-3xl font-extrabold text-[#0B1F33] leading-tight">${fmtUSD(results.commissionFee)}</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">{inputs.commissionRate}% of selling price</p>
                </div>
                <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                  <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Payment Fee</p>
                  <p className="text-3xl font-extrabold text-[#0B1F33] leading-tight">${fmtUSD(results.paymentFee)}</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">{inputs.paymentFeeRate}% processing charge</p>
                </div>
              </div>

              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Total Cost</p>
                <p className="text-3xl font-extrabold text-[#0B1F33] leading-tight">${fmtUSD(results.totalCost)}</p>
                <p className="text-xs text-[#9CA3AF] mt-1">All costs including fees</p>
              </div>

              <div className={`rounded-2xl p-6 border ${results.profit >= 0 ? 'bg-[#F0FDF4] border-[#BBF7D0]' : 'bg-[#FEF2F2] border-[#FECACA]'}`}>
                <p className={`text-xs font-semibold uppercase tracking-wide mb-1 ${results.profit >= 0 ? 'text-[#15803D]' : 'text-[#DC2626]'}`}>Net Profit</p>
                <p className={`text-4xl font-extrabold leading-tight ${results.profit >= 0 ? 'text-[#15803D]' : 'text-[#DC2626]'}`}>${fmtUSD(results.profit)}</p>
                <p className={`text-xs mt-1 ${results.profit >= 0 ? 'text-[#16A34A]' : 'text-[#EF4444]'}`}>Per unit after all costs</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#FFF7ED] border border-[#FED7AA] rounded-2xl p-5">
                  <p className="text-xs font-semibold text-[#92400E] uppercase tracking-wide mb-1">Profit Margin</p>
                  <p className="text-3xl font-extrabold text-[#C2410C] leading-tight">{fmtPct(results.marginPct)}%</p>
                  <p className="text-xs text-[#B45309] mt-1">Of selling price</p>
                </div>
                <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-5">
                  <p className="text-xs font-semibold text-[#1D4ED8] uppercase tracking-wide mb-1">Break-Even Price</p>
                  <p className="text-3xl font-extrabold text-[#1D4ED8] leading-tight">${fmtUSD(results.breakEven)}</p>
                  <p className="text-xs text-[#3B82F6] mt-1">Minimum to avoid loss</p>
                </div>
              </div>

              {results.inventoryInvestment !== null && (
                <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-2xl p-5">
                  <p className="text-xs font-semibold text-[#15803D] uppercase tracking-wide mb-1">Total Inventory Investment</p>
                  <p className="text-3xl font-extrabold text-[#15803D] leading-tight">${fmtUSD(results.inventoryInvestment)}</p>
                  <p className="text-xs text-[#16A34A] mt-1">Product cost × MOQ of {inputs.moq} units</p>
                </div>
              )}

              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5">
                <p className="text-xs font-bold text-[#374151] uppercase tracking-wide mb-4">Calculation Breakdown</p>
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
                    <span className="text-[#6B7280]">Import Duty</span>
                    <span className="font-semibold text-[#DC2626]">− ${fmtUSD(inputs.importDuty)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B7280]">Commission ({inputs.commissionRate}%)</span>
                    <span className="font-semibold text-[#D97706]">− ${fmtUSD(results.commissionFee)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B7280]">Payment Fee ({inputs.paymentFeeRate}%)</span>
                    <span className="font-semibold text-[#D97706]">− ${fmtUSD(results.paymentFee)}</span>
                  </div>
                  <div className="border-t border-[#F3F4F6] pt-2.5 flex justify-between font-bold text-[#0B1F33]">
                    <span>Net Profit</span>
                    <span className={results.profit >= 0 ? 'text-[#16A34A]' : 'text-[#DC2626]'}>${fmtUSD(results.profit)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-[#F3F4F6] bg-[#F8FAFC]">
              <p className="text-sm font-bold text-[#0B1F33]">Profit at Different Prices</p>
              <p className="text-xs text-[#9CA3AF] mt-0.5">Scenario analysis based on your current inputs</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#F3F4F6]">
                    <th className="text-left px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Scenario</th>
                    <th className="text-right px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Price</th>
                    <th className="text-right px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Profit</th>
                    <th className="text-right px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Margin</th>
                  </tr>
                </thead>
                <tbody>
                  {scenarioRows.map((row, i) => {
                    const s = STATUS_CONFIG[row.status];
                    return (
                      <tr key={i} className={`border-b border-[#F9FAFB] ${row.highlight ? 'bg-[#FFF7ED]' : 'bg-white'}`}>
                        <td className="px-6 py-3 font-medium text-[#374151]">
                          {row.label}
                          {row.highlight && <span className="ml-2 text-[10px] font-bold bg-[#FED7AA] text-[#92400E] px-1.5 py-0.5 rounded-full">Current</span>}
                        </td>
                        <td className="px-6 py-3 text-right font-semibold text-[#0B1F33]">${fmtUSD(row.price)}</td>
                        <td className={`px-6 py-3 text-right font-bold ${row.profit >= 0 ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>${fmtUSD(row.profit)}</td>
                        <td className="px-6 py-3 text-right">
                          <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${s.bg} ${s.text}`}>
                            {s.icon}
                            {fmtPct(row.margin)}%
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F8FAFC] border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-xl font-extrabold text-[#0B1F33] mb-3">What are Alibaba Seller Fees?</h2>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Alibaba charges sellers a commission on each completed transaction, typically between 5% and 15% depending on the product category. This is separate from optional annual membership or Gold Supplier fees, which provide enhanced visibility. Additionally, payment processing fees of around 2–3.5% apply when buyers pay through Alibaba's Trade Assurance payment system.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-[#0B1F33] mb-3">How Alibaba Commission Works</h2>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                The Alibaba commission fee is calculated as a percentage of the transaction value (the selling price). It is deducted automatically when the buyer completes payment. Rates vary by product category — Electronics attract lower fees (5–8%), while Fashion and Beauty products attract higher fees (10–15%). The commission is in addition to any payment processing fees.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-[#0B1F33] mb-3">How to Calculate Profit on Alibaba</h2>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Your true profit on Alibaba is selling price minus all landed costs: product cost, shipping, packaging, import duty, commission fee, and payment processing fee. Divide the remaining profit by the selling price to get your margin percentage. Use the break-even price to ensure you never underprice a listing.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-[#0B1F33] mb-3">Import Cost Impact for Alibaba Products</h2>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Import duties and customs charges can significantly affect profitability when sourcing from Alibaba. Depending on the product category and destination country, duties can range from 0% to 25%+. Use the Import Duty field in this calculator to include your country-specific customs charges and see the true impact on your margin before placing a bulk order.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-2">Alibaba Commission by Category</h2>
              <p className="text-sm text-[#6B7280] mb-5">Reference rates for common Alibaba product categories. Verify current rates in the Alibaba Seller Center.</p>
              <div className="overflow-x-auto rounded-2xl border border-[#E5E7EB]">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#F8FAFC] border-b border-[#E5E7EB]">
                      <th className="text-left px-5 py-3 text-xs font-bold text-[#374151] uppercase tracking-wide">Category</th>
                      <th className="text-right px-5 py-3 text-xs font-bold text-[#374151] uppercase tracking-wide">Commission</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMMISSION_TABLE.map((row, i) => (
                      <tr key={i} className={`border-b border-[#F3F4F6] ${i % 2 === 0 ? 'bg-white' : 'bg-[#FAFAFA]'}`}>
                        <td className="px-5 py-3 text-[#374151]">{row.category}</td>
                        <td className="px-5 py-3 text-right font-bold text-[#EA580C]">{row.fee}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-2">Tips to Improve Alibaba Profit</h2>
              <p className="text-sm text-[#6B7280] mb-5">Actionable ways to increase your margin when sourcing and selling through Alibaba.</p>
              <div className="space-y-3">
                {PROFIT_TIPS.map((item, i) => (
                  <div key={i} className="flex gap-3 bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl p-4">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center">
                      <Lightbulb size={12} className="text-[#D97706]" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#0B1F33]">{item.tip}</p>
                      <p className="text-xs text-[#6B7280] mt-0.5 leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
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
                  <span className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${openFAQ === i ? 'border-[#EA580C] bg-[#FFF7ED]' : 'border-[#D1D5DB]'}`}>
                    <span className={`text-xs font-bold ${openFAQ === i ? 'text-[#EA580C]' : 'text-[#9CA3AF]'}`}>{openFAQ === i ? '−' : '+'}</span>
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
          <p className="text-sm text-[#6B7280] mb-6">Calculate fees and profit margins across Amazon, Walmart, Meesho, and more.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: 'Amazon India Profit Calculator', desc: 'Referral fees, FBA, closing fees & GST', href: '/calculators/amazon-india-profit-calculator' },
              { label: 'Break Even ROAS Calculator', desc: 'Find minimum ROAS before ads turn profitable', href: '/calculators/break-even-roas-calculator' },
              { label: 'Amazon Volumetric Weight Calculator', desc: 'Dimensional weight & chargeable weight', href: '/calculators/amazon-volumetric-weight-calculator-india' },
              { label: 'Walmart Seller Fee Calculator', desc: 'Referral fee, profit & break-even for Walmart', href: '/calculators/walmart-seller-fee-calculator' },
            ].map(item => (
              <Link key={item.href} href={item.href} className="group flex items-center justify-between bg-white border border-[#E5E7EB] rounded-xl px-5 py-4 hover:shadow-md hover:border-[#D1D5DB] transition-all">
                <div>
                  <p className="text-sm font-bold text-[#0B1F33] group-hover:text-[#EA580C] transition-colors">{item.label}</p>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">{item.desc}</p>
                </div>
                <ArrowRight size={15} className="text-[#9CA3AF] group-hover:text-[#EA580C] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
