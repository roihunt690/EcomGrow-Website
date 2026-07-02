import { useState, useMemo, useCallback } from 'react';
import { TrendingUp, TrendingDown, RotateCcw, Copy, Check, ArrowRight, Lightbulb, Minus, Package, Info } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';

interface Inputs {
  sellingPrice: number;
  productCost: number;
  shippingToWarehouse: number;
  packagingCost: number;
  referralFeePercent: number;
  fbaFulfillmentFee: number;
  adCostPerSale: number;
  gstRate: number;
}

interface Results {
  referralFee: number;
  totalCost: number;
  profit: number;
  profitMarginPercent: number;
  breakEvenROAS: number;
}

function compute(inp: Inputs): Results {
  const referralFee = (inp.sellingPrice * inp.referralFeePercent) / 100;
  const totalCost =
    inp.productCost +
    inp.shippingToWarehouse +
    inp.packagingCost +
    inp.fbaFulfillmentFee +
    referralFee +
    inp.adCostPerSale;
  const profit = inp.sellingPrice - totalCost;
  const profitMarginPercent = inp.sellingPrice > 0 ? (profit / inp.sellingPrice) * 100 : 0;
  const breakEvenROAS = totalCost > 0 ? inp.sellingPrice / totalCost : 0;
  return { referralFee, totalCost, profit, profitMarginPercent, breakEvenROAS };
}

function fmtINR(n: number) {
  return n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function fmt2(n: number) { return n.toFixed(2); }
function fmtPct(n: number) { return n.toFixed(1) + '%'; }

type MarginStatus = 'loss' | 'low' | 'healthy';

function marginStatus(margin: number): MarginStatus {
  if (margin < 0) return 'loss';
  if (margin < 15) return 'low';
  return 'healthy';
}

const STATUS_MAP: Record<MarginStatus, { label: string; detail: string; bg: string; text: string; bar: string; ring: string; icon: React.ReactNode }> = {
  loss: {
    label: 'Loss Making',
    detail: 'Your total costs exceed your selling price. Reduce product/ad costs or increase your price.',
    bg: 'bg-[#FEF2F2]', text: 'text-[#DC2626]', bar: 'bg-[#DC2626]', ring: 'border-[#DC2626] ring-[#DC2626]/10',
    icon: <TrendingDown size={15} />,
  },
  low: {
    label: 'Low Margin',
    detail: 'Positive profit but margin is below 15%. Consider reducing costs or raising price.',
    bg: 'bg-[#FFFBEB]', text: 'text-[#D97706]', bar: 'bg-[#D97706]', ring: 'border-[#D97706] ring-[#D97706]/10',
    icon: <Minus size={15} />,
  },
  healthy: {
    label: 'Healthy Margin',
    detail: 'Strong profit margin. Your product economics look good for Amazon.',
    bg: 'bg-[#F0FDF4]', text: 'text-[#16A34A]', bar: 'bg-[#16A34A]', ring: 'border-[#16A34A] ring-[#16A34A]/10',
    icon: <TrendingUp size={15} />,
  },
};

function Tooltip({ text }: { text: string }) {
  const [show, setShow] = useState(false);
  return (
    <span className="relative inline-block ml-1 align-middle">
      <button
        type="button"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        onFocus={() => setShow(true)}
        onBlur={() => setShow(false)}
        onClick={() => setShow(s => !s)}
        className="w-4 h-4 rounded-full bg-[#E5E7EB] flex items-center justify-center hover:bg-[#D1D5DB] transition-colors focus:outline-none"
        aria-label="Help"
      >
        <Info size={9} className="text-[#6B7280]" />
      </button>
      {show && (
        <span className="absolute left-5 top-0 z-50 w-52 bg-[#0B1F33] text-white text-xs rounded-lg px-3 py-2 shadow-xl leading-relaxed pointer-events-none">
          {text}
          <span className="absolute -left-1.5 top-2 w-0 h-0 border-t-4 border-b-4 border-r-8 border-t-transparent border-b-transparent border-r-[#0B1F33]" />
        </span>
      )}
    </span>
  );
}

function NumInput({
  label, value, onChange, optional, placeholder, prefix, suffix, tooltip, step, min,
}: {
  label: string; value: number; onChange: (v: number) => void; optional?: boolean;
  placeholder?: string; prefix?: string; suffix?: string; tooltip?: string; step?: number; min?: number;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#374151] mb-1.5">
        {label}
        {tooltip && <Tooltip text={tooltip} />}
        {optional && <span className="ml-1.5 text-xs font-normal text-[#9CA3AF]">(optional)</span>}
      </label>
      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-3 text-sm text-[#6B7280] pointer-events-none font-medium">{prefix}</span>
        )}
        <input
          type="number"
          min={min ?? 0}
          step={step ?? 1}
          value={value === 0 ? '' : value}
          placeholder={placeholder ?? '0'}
          onChange={e => onChange(parseFloat(e.target.value) || 0)}
          className={`w-full border border-[#D1D5DB] rounded-xl py-2.5 text-sm text-[#0B1F33] focus:outline-none focus:ring-2 focus:ring-[#E17229] focus:border-transparent transition-all bg-white ${prefix ? 'pl-7 pr-3' : suffix ? 'pl-3 pr-8' : 'px-3'}`}
        />
        {suffix && (
          <span className="absolute right-3 text-sm text-[#6B7280] pointer-events-none font-medium">{suffix}</span>
        )}
      </div>
    </div>
  );
}

const REFERRAL_GUIDE = [
  { category: 'Electronics', fee: '5 – 8%' },
  { category: 'Home & Kitchen', fee: '15%' },
  { category: 'Apparel & Fashion', fee: '17%' },
  { category: 'Beauty & Personal Care', fee: '8 – 15%' },
  { category: 'Books', fee: '15%' },
  { category: 'Toys & Games', fee: '15%' },
  { category: 'Sports & Outdoors', fee: '15%' },
];

const TIPS = [
  { tip: 'Reduce sourcing cost', detail: 'Negotiate with suppliers for better rates at higher quantities. Even a 10% reduction in product cost meaningfully improves margin.' },
  { tip: 'Improve packaging efficiency', detail: 'Reducing dimensional weight of your package can lower FBA fulfillment fees, which are calculated by size tier.' },
  { tip: 'Optimise advertising spend', detail: 'Target high-converting keywords, use negative keyword lists, and shift budget to campaigns with the best TACoS to reduce ad cost per sale.' },
  { tip: 'Increase selling price incrementally', detail: 'Test small price increases (5–10%). If conversion rate holds, your profit per unit improves significantly without any cost change.' },
];

const FAQ_ITEMS = [
  {
    question: 'What is Amazon FBA fee?',
    answer: 'Amazon FBA (Fulfilled by Amazon) fee is the charge Amazon deducts for storing, packing, and shipping your product to the end customer. FBA fees are based on the product\'s size tier and weight. In India, FBA fulfillment fees typically range from ₹28 for small, lightweight items to ₹200+ for heavier products. FBA fees cover pick and pack, delivery, and customer returns handling. They are separate from the referral fee (commission), which Amazon charges as a percentage of the selling price.',
  },
  {
    question: 'How much does Amazon charge sellers?',
    answer: 'Amazon charges sellers two primary fees on each sale: (1) Referral Fee — a percentage of the selling price, typically ranging from 5% to 17% depending on the product category. For most categories on Amazon India, it\'s 15%. (2) FBA Fulfillment Fee — a flat per-unit fee for storage, packing, and shipping. There are also optional fees like advertising cost, storage fees for slow-moving inventory, and the monthly subscription fee if you are a Professional seller (₹999/month on Amazon India). Total seller fees typically range from 25% to 40% of the selling price depending on category and product size.',
  },
  {
    question: 'What is a good profit margin on Amazon?',
    answer: 'A healthy profit margin on Amazon India is typically 20% or above after all fees including referral fee, FBA, and advertising. Margins below 10% are difficult to sustain because any cost increase (advertising, returns, price drops) can quickly turn a product loss-making. Many successful Amazon sellers target 25–35% net margin to give themselves buffer for promotions and cost fluctuations. Categories with lower referral fees (like electronics at 5–8%) can be viable even with slimmer margins if volumes are high.',
  },
  {
    question: 'How do I calculate Amazon FBA profit?',
    answer: 'To calculate Amazon FBA profit: (1) Start with your Selling Price. (2) Subtract the Referral Fee (Selling Price × Referral Fee %). (3) Subtract the FBA Fulfillment Fee (flat per-unit rate based on size/weight). (4) Subtract your Product Cost (what you pay the supplier). (5) Subtract Inbound Shipping to Amazon warehouse. (6) Subtract Packaging Cost. (7) Subtract Advertising Cost per Sale. The remaining amount is your Net Profit per unit. Divide by Selling Price and multiply by 100 to get Profit Margin %.',
  },
];

const STEPS = [
  { n: '01', text: 'Enter your selling price — the price customers will see on Amazon.' },
  { n: '02', text: 'Add product cost and inbound shipping to your Amazon warehouse.' },
  { n: '03', text: 'Enter the Amazon referral fee % for your category (default 15%).' },
  { n: '04', text: 'Enter the FBA fulfillment fee based on your product size and weight.' },
  { n: '05', text: 'Add your estimated advertising cost per sale to see true net profit.' },
];

const DEFAULT_INPUTS: Inputs = {
  sellingPrice: 1000,
  productCost: 400,
  shippingToWarehouse: 40,
  packagingCost: 30,
  referralFeePercent: 15,
  fbaFulfillmentFee: 120,
  adCostPerSale: 120,
  gstRate: 0,
};

export function AmazonFBACalculatorPage() {
  const [inputs, setInputs] = useState<Inputs>(DEFAULT_INPUTS);
  const [copied, setCopied] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const set = useCallback(<K extends keyof Inputs>(key: K, val: Inputs[K]) => {
    setInputs(prev => ({ ...prev, [key]: val }));
  }, []);

  const results = useMemo(() => compute(inputs), [inputs]);
  const status = marginStatus(results.profitMarginPercent);
  const cfg = STATUS_MAP[status];

  const marginBarWidth = useMemo(() => {
    return Math.min(Math.max(results.profitMarginPercent, 0), 50) / 50 * 100;
  }, [results.profitMarginPercent]);

  const scenarioRows = useMemo(() => {
    const deltas = [-0.1, 0, 0.1, 0.2] as const;
    const labels = ['Price −10%', 'Current Price', 'Price +10%', 'Price +20%'] as const;
    return deltas.map((d, i) => {
      const sp = inputs.sellingPrice * (1 + d);
      const r = compute({ ...inputs, sellingPrice: sp });
      return { label: labels[i], price: sp, profit: r.profit, margin: r.profitMarginPercent, isCurrent: d === 0 };
    });
  }, [inputs]);

  const handleReset = useCallback(() => setInputs(DEFAULT_INPUTS), []);

  const handleCopy = useCallback(() => {
    const lines = [
      'Amazon FBA Calculator — EcomGrow',
      `Selling Price: ₹${fmtINR(inputs.sellingPrice)}`,
      `Referral Fee (${inputs.referralFeePercent}%): ₹${fmtINR(results.referralFee)}`,
      `FBA Fee: ₹${fmtINR(inputs.fbaFulfillmentFee)}`,
      `Total Cost: ₹${fmtINR(results.totalCost)}`,
      `Net Profit: ₹${fmtINR(results.profit)}`,
      `Profit Margin: ${fmtPct(results.profitMarginPercent)}`,
      `Break Even ROAS: ${fmt2(results.breakEvenROAS)}`,
    ];
    navigator.clipboard.writeText(lines.join('\n')).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {
      setCopied(false);
    });
  }, [inputs, results]);

  const schemaData = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Amazon FBA Calculator',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: 'Free Amazon FBA calculator for Indian sellers. Estimate referral fees, FBA fees, net profit, and profit margin instantly.',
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

  const costBreakdown = [
    { label: 'Product Cost', value: inputs.productCost },
    { label: 'Shipping to Warehouse', value: inputs.shippingToWarehouse },
    { label: 'Packaging Cost', value: inputs.packagingCost },
    { label: `Referral Fee (${inputs.referralFeePercent}%)`, value: results.referralFee },
    { label: 'FBA Fulfillment Fee', value: inputs.fbaFulfillmentFee },
    { label: 'Advertising Cost per Sale', value: inputs.adCostPerSale },
  ];

  return (
    <>
      <SEOHead
        title="Amazon FBA Calculator India 2026 — Fees, Profit & Margin | EcomGrow"
        description="Free Amazon FBA calculator for Indian sellers. Estimate referral fees, FBA fulfillment fees, net profit, profit margin, and break-even ROAS before listing your product."
        canonical="https://ecomgrow.in/calculators/amazon-fba-calculator"
        keywords="amazon fba calculator, amazon fba fee calculator, amazon seller calculator, amazon profit calculator india, amazon referral fee calculator, fba fees india"
        schema={schemaData}
      />

      <section style={{ background: 'linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)' }} className="py-10 border-b border-[#FED7AA]">
        <div className="max-w-7xl mx-auto px-6">
          <Breadcrumb items={[
            { label: 'Calculators', href: '/calculators' },
            { label: 'Amazon FBA Calculator', href: '/calculators/amazon-fba-calculator' },
          ]} />
          <div className="max-w-3xl mt-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FFEDD5] rounded-full text-xs font-semibold text-[#C2410C] mb-4">
              <Package size={13} />
              Free Tool · 2026 Updated
            </div>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-[#0B1F33] mb-4 leading-tight">
              Amazon FBA Profit Calculator
            </h1>
            <p className="text-lg text-[#4B5563] leading-relaxed max-w-2xl">
              Estimate Amazon FBA fees, seller commission, and real profit before listing your product.
            </p>
            <p className="mt-2 text-sm text-[#6B7280] max-w-2xl">
              This Amazon FBA calculator helps sellers estimate the real profit of a product after Amazon referral fees, fulfillment costs, and advertising expenses.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

            <div className="lg:col-span-2 space-y-5">
              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-sm">
                <h2 className="text-base font-bold text-[#0B1F33] mb-1">Product Details</h2>
                <p className="text-xs text-[#9CA3AF] mb-5">Enter your product and cost information</p>
                <div className="space-y-4">
                  <NumInput
                    label="Selling Price"
                    value={inputs.sellingPrice}
                    onChange={v => set('sellingPrice', v)}
                    placeholder="1000"
                    prefix="₹"
                    tooltip="The price at which you sell your product on Amazon, inclusive of any taxes charged to the buyer."
                  />
                  <NumInput
                    label="Product Cost (COGS)"
                    value={inputs.productCost}
                    onChange={v => set('productCost', v)}
                    placeholder="400"
                    prefix="₹"
                    tooltip="What you pay your supplier for one unit of the product. Also called Cost of Goods Sold (COGS)."
                  />
                  <NumInput
                    label="Shipping to Amazon Warehouse"
                    value={inputs.shippingToWarehouse}
                    onChange={v => set('shippingToWarehouse', v)}
                    placeholder="40"
                    prefix="₹"
                    tooltip="Inbound freight cost to send your inventory from your location to Amazon's fulfillment centre. Divide total shipment cost by units to get per-unit cost."
                  />
                  <NumInput
                    label="Packaging Cost"
                    value={inputs.packagingCost}
                    onChange={v => set('packagingCost', v)}
                    placeholder="30"
                    prefix="₹"
                    tooltip="Cost of boxes, labels, inserts, bubble wrap, or any other packaging materials per unit."
                  />
                </div>

                <div className="border-t border-[#F3F4F6] mt-5 pt-5">
                  <h3 className="text-sm font-bold text-[#0B1F33] mb-1">Amazon Fees</h3>
                  <p className="text-xs text-[#9CA3AF] mb-4">Charges Amazon deducts on each sale</p>
                  <div className="space-y-4">
                    <NumInput
                      label="Amazon Referral Fee"
                      value={inputs.referralFeePercent}
                      onChange={v => set('referralFeePercent', v)}
                      placeholder="15"
                      suffix="%"
                      step={0.5}
                      tooltip="Amazon's commission on each sale, calculated as a percentage of the selling price. Varies by category — typically 5–17%. Default is 15% for most categories."
                    />
                    <NumInput
                      label="FBA Fulfillment Fee"
                      value={inputs.fbaFulfillmentFee}
                      onChange={v => set('fbaFulfillmentFee', v)}
                      placeholder="120"
                      prefix="₹"
                      tooltip="Per-unit fee Amazon charges for picking, packing, and delivering your product. Depends on the product's size tier and weight. Check Amazon's fee schedule for your exact tier."
                    />
                  </div>
                </div>

                <div className="border-t border-[#F3F4F6] mt-5 pt-5">
                  <h3 className="text-sm font-bold text-[#0B1F33] mb-1">Marketing</h3>
                  <p className="text-xs text-[#9CA3AF] mb-4">Optional advertising cost per unit sold</p>
                  <div className="space-y-4">
                    <NumInput
                      label="Ad Cost per Sale"
                      value={inputs.adCostPerSale}
                      onChange={v => set('adCostPerSale', v)}
                      placeholder="120"
                      prefix="₹"
                      optional
                      tooltip="Average advertising spend (Amazon PPC) required to generate one sale. Calculate this by dividing total ad spend by total orders in a period."
                    />
                    <NumInput
                      label="GST Rate"
                      value={inputs.gstRate}
                      onChange={v => set('gstRate', v)}
                      placeholder="0"
                      suffix="%"
                      optional
                      step={0.5}
                      tooltip="Optional. Enter if you want to track GST separately. Most Amazon seller calculations work pre-GST since Amazon collects and remits GST."
                    />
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

              <div className="bg-[#FFF7ED] border border-[#FED7AA] rounded-2xl p-5">
                <p className="text-xs font-bold text-[#C2410C] uppercase tracking-wide mb-3">Example</p>
                <div className="space-y-1.5 text-xs text-[#92400E]">
                  <div className="flex justify-between"><span>Selling Price</span><span className="font-semibold">₹1,000</span></div>
                  <div className="flex justify-between"><span>Product Cost</span><span className="font-semibold">₹400</span></div>
                  <div className="flex justify-between"><span>FBA Fee</span><span className="font-semibold">₹120</span></div>
                  <div className="flex justify-between"><span>Referral Fee (15%)</span><span className="font-semibold">₹150</span></div>
                  <div className="flex justify-between"><span>Ad Cost</span><span className="font-semibold">₹120</span></div>
                  <div className="border-t border-[#FED7AA] pt-1.5 flex justify-between font-bold text-[#7C2D12]"><span>Total Cost</span><span>₹790</span></div>
                  <div className="flex justify-between font-bold text-[#C2410C]"><span>Profit</span><span>₹210</span></div>
                  <div className="flex justify-between font-bold text-[#C2410C]"><span>Margin</span><span>21%</span></div>
                </div>
                <button
                  onClick={() => setInputs(DEFAULT_INPUTS)}
                  className="mt-3 w-full text-xs font-semibold text-[#C2410C] hover:underline text-center"
                >
                  Load this example
                </button>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-md">
                  <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Net Profit per Unit</p>
                  <p className={`text-5xl font-extrabold leading-none ${results.profit >= 0 ? 'text-[#0B1F33]' : 'text-[#DC2626]'}`}>
                    {results.profit < 0 ? '−' : ''}₹{fmtINR(Math.abs(results.profit))}
                  </p>
                  <p className="text-xs text-[#9CA3AF] mt-1.5">after all costs and fees</p>
                </div>
                <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                  <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Referral Fee</p>
                  <p className="text-2xl font-extrabold text-[#374151]">₹{fmtINR(results.referralFee)}</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">{inputs.referralFeePercent}% of selling price</p>
                </div>
                <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                  <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">FBA Fee</p>
                  <p className="text-2xl font-extrabold text-[#374151]">₹{fmtINR(inputs.fbaFulfillmentFee)}</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">per unit fulfillment</p>
                </div>
                <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                  <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Total Cost</p>
                  <p className="text-2xl font-extrabold text-[#374151]">₹{fmtINR(results.totalCost)}</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">all expenses combined</p>
                </div>
                <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                  <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Break Even ROAS</p>
                  <p className="text-2xl font-extrabold text-[#374151]">{fmt2(results.breakEvenROAS)}</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">minimum ROAS to not lose money</p>
                </div>
              </div>

              <div className={`rounded-2xl p-6 border-2 ring-4 ${cfg.ring} bg-white shadow-md`}>
                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${cfg.bg} ${cfg.text} mb-3`}>
                  {cfg.icon}
                  {cfg.label}
                </div>
                <p className={`text-xs font-semibold uppercase tracking-wider mb-1 ${cfg.text}`}>Profit Margin</p>
                <p className={`text-5xl font-extrabold leading-none ${cfg.text}`}>
                  {fmtPct(results.profitMarginPercent)}
                </p>
                <p className="text-xs text-[#6B7280] mt-2">{cfg.detail}</p>
                <div className="mt-4 bg-[#F3F4F6] rounded-full h-2.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${cfg.bar}`}
                    style={{ width: `${marginBarWidth}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-[#9CA3AF] mt-1">
                  <span>0%</span>
                  <span>15% (viable)</span>
                  <span>25% (good)</span>
                  <span>50%+</span>
                </div>
              </div>

              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                <p className="text-xs font-bold text-[#374151] uppercase tracking-wide mb-4">Cost Breakdown</p>
                <div className="space-y-2.5 text-sm">
                  {costBreakdown.map(row => {
                    const pct = inputs.sellingPrice > 0 ? (row.value / inputs.sellingPrice * 100).toFixed(1) : '0.0';
                    return (
                      <div key={row.label} className="flex justify-between items-center">
                        <span className="text-[#6B7280]">{row.label}</span>
                        <span className="flex items-center gap-2">
                          <span className="text-xs text-[#9CA3AF]">{pct}%</span>
                          <span className="font-semibold text-[#374151] w-20 text-right">₹{fmtINR(row.value)}</span>
                        </span>
                      </div>
                    );
                  })}
                  <div className="border-t border-[#F3F4F6] pt-2.5 flex justify-between font-bold text-[#0B1F33]">
                    <span>Total Cost</span>
                    <span>₹{fmtINR(results.totalCost)}</span>
                  </div>
                  <div className={`flex justify-between font-bold ${results.profit >= 0 ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                    <span>Net Profit</span>
                    <span>{results.profit < 0 ? '−' : '+'}₹{fmtINR(Math.abs(results.profit))}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-[#F3F4F6] bg-[#F8FAFC]">
              <p className="text-sm font-bold text-[#0B1F33]">Profit at Different Prices</p>
              <p className="text-xs text-[#9CA3AF] mt-0.5">See how profit changes if you raise or lower your selling price</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#F3F4F6] bg-[#F9FAFB]">
                    <th className="text-left px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Scenario</th>
                    <th className="text-right px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Selling Price</th>
                    <th className="text-right px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Profit</th>
                    <th className="text-right px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Margin</th>
                  </tr>
                </thead>
                <tbody>
                  {scenarioRows.map(row => (
                    <tr key={row.label} className={`border-b border-[#F9FAFB] ${row.isCurrent ? 'bg-[#FFF7ED]' : 'bg-white hover:bg-[#F9FAFB]'} transition-colors`}>
                      <td className="px-6 py-3.5">
                        <span className={`text-sm font-semibold ${row.isCurrent ? 'text-[#C2410C]' : 'text-[#374151]'}`}>
                          {row.label}
                        </span>
                        {row.isCurrent && (
                          <span className="ml-2 text-[10px] font-bold bg-[#FFEDD5] text-[#C2410C] px-1.5 py-0.5 rounded-full">Current</span>
                        )}
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-[#374151]">₹{fmtINR(row.price)}</td>
                      <td className={`px-6 py-3.5 text-right font-bold ${row.profit >= 0 ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                        {row.profit < 0 ? '−' : '+'}₹{fmtINR(Math.abs(row.profit))}
                      </td>
                      <td className={`px-6 py-3.5 text-right font-bold ${row.margin >= 15 ? 'text-[#16A34A]' : row.margin >= 0 ? 'text-[#D97706]' : 'text-[#DC2626]'}`}>
                        {fmtPct(row.margin)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-[#F3F4F6] bg-[#F8FAFC]">
              <p className="text-sm font-bold text-[#0B1F33]">Amazon Referral Fee by Category</p>
              <p className="text-xs text-[#9CA3AF] mt-0.5">Set the correct referral fee for your product category</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#F3F4F6] bg-[#F9FAFB]">
                    <th className="text-left px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Category</th>
                    <th className="text-right px-6 py-3 text-xs font-bold text-[#6B7280] uppercase tracking-wide">Typical Fee</th>
                  </tr>
                </thead>
                <tbody>
                  {REFERRAL_GUIDE.map((row, i) => (
                    <tr key={i} className="border-b border-[#F9FAFB] hover:bg-[#F9FAFB] transition-colors">
                      <td className="px-6 py-3.5 font-medium text-[#374151]">{row.category}</td>
                      <td className="px-6 py-3.5 text-right font-bold text-[#C2410C]">{row.fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#F8FAFC] border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-2">How to Use This Calculator</h2>
          <p className="text-sm text-[#6B7280] mb-6">Follow these steps to calculate your Amazon FBA profit accurately.</p>
          <div className="space-y-3">
            {STEPS.map((step, i) => (
              <div key={i} className="flex gap-4 bg-white border border-[#E5E7EB] rounded-xl px-5 py-4 shadow-sm">
                <span className="flex-shrink-0 w-9 h-9 rounded-full bg-[#FFEDD5] flex items-center justify-center text-xs font-extrabold text-[#C2410C]">{step.n}</span>
                <p className="text-sm text-[#4B5563] leading-relaxed pt-1">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6 space-y-10">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-3">What is Amazon FBA?</h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Fulfilled by Amazon (FBA) is a service where Amazon stores your inventory in its fulfillment centres, then picks, packs, and ships orders to customers on your behalf. Amazon also handles customer service and returns for FBA orders. The key advantage is access to Amazon Prime customers and the reliability of Amazon's logistics network. In return, Amazon charges a fulfillment fee per unit shipped, on top of the standard referral fee (commission) for each sale. Understanding all these costs is critical before deciding whether a product is viable on Amazon.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-3">How Amazon Referral Fees Work</h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Amazon's referral fee is a percentage of the selling price deducted automatically at the time of each sale. Rates differ by product category — electronics are charged 5–8%, while most categories including Home & Kitchen, Health, and Toys are charged 15%. Apparel and fashion carry a higher rate of 17%. The referral fee applies to the total selling price including shipping charges (if you charge separately), but Amazon India has specific rules about which components of the transaction price are subject to fees. Always check Amazon's official fee schedule for your exact category code since rates can be updated.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-3">How to Calculate Amazon Profit</h2>
            <p className="text-sm text-[#4B5563] leading-relaxed mb-3">
              Many sellers make the mistake of calculating profit as Selling Price minus Product Cost. True Amazon profit requires deducting all cost layers:
            </p>
            <div className="bg-[#FFF7ED] border border-[#FED7AA] rounded-xl p-4 text-sm space-y-1.5">
              <p className="font-mono text-[#C2410C] font-semibold">Net Profit = Selling Price − Total Cost</p>
              <p className="font-mono text-[#92400E] text-xs">Total Cost = COGS + Inbound Shipping + Packaging + Referral Fee + FBA Fee + Ad Cost</p>
              <p className="font-mono text-[#92400E] text-xs">Profit Margin = Net Profit ÷ Selling Price × 100</p>
              <p className="font-mono text-[#92400E] text-xs">Break Even ROAS = Selling Price ÷ Total Cost</p>
            </div>
            <div className="mt-4 bg-white border border-[#E5E7EB] rounded-xl p-4 text-sm">
              <p className="font-semibold text-[#0B1F33] mb-2">Worked Example</p>
              <p className="text-[#4B5563]">Price ₹1,000 · COGS ₹400 · Shipping ₹40 · Packaging ₹30 · Referral ₹150 · FBA ₹120 · Ads ₹120</p>
              <p className="text-[#C2410C] font-bold mt-1">Total Cost = ₹860 · Net Profit = ₹140 · Margin = 14%</p>
            </div>
            <p className="text-xs text-[#9CA3AF] mt-2">Note: The default example in the calculator uses ₹790 total cost as shown above since shipping (₹40) + packaging (₹30) are included in the default inputs.</p>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-3">Why Profit Margin Matters on Amazon</h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              A product with a slim margin has no buffer for the cost pressures every Amazon seller encounters: competitor price drops, rising ad costs, seasonal storage fee increases, product returns, and stock liquidation. Sellers targeting at least 20% net margin have room to run promotions, test new ad campaigns, and respond to competition without immediately going into loss. Products below 10% margin are vulnerable — a single month of high ad spend or elevated returns can wipe out profitability entirely. Use this calculator to find the minimum selling price needed to hit your target margin before you source or list a product.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F8FAFC] border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-2">Ways to Increase Amazon Profit</h2>
          <p className="text-sm text-[#6B7280] mb-6">Practical levers to improve your margin on Amazon.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TIPS.map((item, i) => (
              <div key={i} className="flex gap-3 bg-white border border-[#E5E7EB] rounded-xl p-4">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#FFEDD5] border border-[#FED7AA] flex items-center justify-center">
                  <Lightbulb size={12} className="text-[#C2410C]" />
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

      <section className="py-14 bg-white border-t border-[#E5E7EB]">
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
                  <span className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${openFAQ === i ? 'border-[#C2410C] bg-[#FFEDD5]' : 'border-[#D1D5DB]'}`}>
                    <span className={`text-xs font-bold ${openFAQ === i ? 'text-[#C2410C]' : 'text-[#9CA3AF]'}`}>{openFAQ === i ? '−' : '+'}</span>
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

      <section className="py-14 bg-[#F8FAFC] border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-xl font-extrabold text-[#0B1F33] mb-2">Related Ecommerce Tools</h2>
          <p className="text-sm text-[#6B7280] mb-6">More calculators to plan your Amazon and ecommerce profitability.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: 'Amazon India Profit Calculator', desc: 'Full Amazon India fee + profit calculator', href: '/calculators/amazon-india-profit-calculator' },
              { label: 'Break Even ROAS Calculator', desc: 'Min ROAS to run profitable ad campaigns', href: '/calculators/break-even-roas-calculator' },
              { label: 'Profit Margin Calculator', desc: 'Margin, markup, and break-even price', href: '/calculators/profit-margin-calculator' },
              { label: 'CAC Calculator', desc: 'Customer acquisition cost and LTV:CAC ratio', href: '/calculators/cac-calculator' },
            ].map(item => (
              <Link key={item.href} href={item.href} className="group flex items-center justify-between bg-white border border-[#E5E7EB] rounded-xl px-5 py-4 hover:shadow-md hover:border-[#D1D5DB] transition-all">
                <div>
                  <p className="text-sm font-bold text-[#0B1F33] group-hover:text-[#C2410C] transition-colors">{item.label}</p>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">{item.desc}</p>
                </div>
                <ArrowRight size={15} className="text-[#9CA3AF] group-hover:text-[#C2410C] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
