import { useState, useMemo, useCallback } from 'react';
import { Target, RotateCcw, TrendingUp, TrendingDown, Minus, ArrowRight, AlertCircle, CheckCircle, Info } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';

interface Inputs {
  sellingPrice: string;
  productCost: string;
  referralFee: string;
  closingFee: string;
  shippingCost: string;
  packagingCost: string;
  otherCosts: string;
}

interface Results {
  totalCost: number;
  profitBeforeAds: number;
  breakEvenACoS: number;
  profitMargin: number;
}

const EMPTY_INPUTS: Inputs = {
  sellingPrice: '',
  productCost: '',
  referralFee: '',
  closingFee: '',
  shippingCost: '',
  packagingCost: '',
  otherCosts: '',
};

const EXAMPLE_INPUTS: Inputs = {
  sellingPrice: '1000',
  productCost: '400',
  referralFee: '100',
  closingFee: '50',
  shippingCost: '80',
  packagingCost: '40',
  otherCosts: '30',
};

function parseVal(v: string): number {
  const n = parseFloat(v);
  return isNaN(n) || n < 0 ? 0 : n;
}

function compute(inp: Inputs): Results | null {
  const sellingPrice = parseVal(inp.sellingPrice);
  if (sellingPrice <= 0) return null;

  const productCost = parseVal(inp.productCost);
  const referralFee = parseVal(inp.referralFee);
  const closingFee = parseVal(inp.closingFee);
  const shippingCost = parseVal(inp.shippingCost);
  const packagingCost = parseVal(inp.packagingCost);
  const otherCosts = parseVal(inp.otherCosts);

  const totalCost = productCost + referralFee + closingFee + shippingCost + packagingCost + otherCosts;
  const profitBeforeAds = sellingPrice - totalCost;
  const breakEvenACoS = (profitBeforeAds / sellingPrice) * 100;
  const profitMargin = (profitBeforeAds / sellingPrice) * 100;

  return { totalCost, profitBeforeAds, breakEvenACoS, profitMargin };
}

function fmtINR(n: number) {
  return n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtPct(n: number) {
  return n.toFixed(2);
}

interface InputFieldProps {
  label: string;
  helper: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}

function InputField({ label, helper, value, onChange, placeholder }: InputFieldProps) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#1F2937] mb-1">{label}</label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-[#6B7280] pointer-events-none">₹</span>
        <input
          type="number"
          min="0"
          step="0.01"
          value={value}
          placeholder={placeholder ?? '0'}
          onChange={e => onChange(e.target.value)}
          className="w-full pl-7 pr-3 py-2.5 border border-[#D1D5DB] rounded-xl text-sm text-[#0B1F33] bg-white focus:outline-none focus:ring-2 focus:ring-[#E17229] focus:border-transparent transition-all"
        />
      </div>
      <p className="text-xs text-[#9CA3AF] mt-1 leading-relaxed">{helper}</p>
    </div>
  );
}

type AcosStatus = 'profitable' | 'breakeven' | 'loss' | 'negative';

function getAcosStatus(breakEvenACoS: number): AcosStatus {
  if (breakEvenACoS > 50) return 'profitable';
  if (breakEvenACoS >= 20) return 'profitable';
  if (breakEvenACoS > 0) return 'breakeven';
  return 'negative';
}

const FAQ_ITEMS = [
  {
    q: 'What is Amazon Break Even ACoS?',
    a: 'Amazon Break Even ACoS is the maximum Advertising Cost of Sale percentage your product can sustain before your ads stop being profitable. If your actual ACoS is below this number, you are making profit from ads. If it equals or exceeds this number, you are at zero profit or a loss.',
  },
  {
    q: 'How do you calculate Break Even ACoS on Amazon?',
    a: 'Break Even ACoS = ((Selling Price - Total Cost Before Ads) ÷ Selling Price) × 100. Total Cost includes product cost, Amazon referral fee, closing fee, shipping cost, packaging cost, and any other costs. The result tells you the maximum percentage of your selling price you can spend on advertising.',
  },
  {
    q: 'What is a good ACoS for Amazon ads?',
    a: 'A "good" ACoS depends entirely on your product margin. Generally, any ACoS below your Break Even ACoS is profitable. If your Break Even ACoS is 30%, then keeping your actual ACoS at 20–25% is healthy. For brand awareness campaigns, sellers sometimes run above Break Even ACoS intentionally to capture market share.',
  },
  {
    q: 'Can I run ads above break even ACoS?',
    a: 'Yes, but you will lose money on every ad-driven sale. Some sellers do this intentionally when launching new products to gain ranking and reviews. However, for ongoing campaigns, running above Break Even ACoS is unsustainable unless offset by organic sales margin. Always know your break even point before making this decision.',
  },
  {
    q: 'How does Break Even ACoS help in Amazon PPC?',
    a: 'Break Even ACoS gives you a precise target to set campaign bids and budgets. It tells you exactly how much of each sale can go towards advertising before you go into loss. Use it to set target ACoS in your Sponsored Products campaigns and as a benchmark to optimize bids across your keyword portfolio.',
  },
  {
    q: 'What is the difference between ACoS and ROAS?',
    a: 'ACoS (Advertising Cost of Sale) = Ad Spend ÷ Sales × 100. It shows what percentage of your revenue went to ads. ROAS (Return on Ad Spend) = Sales ÷ Ad Spend. It shows how many rupees of revenue you got per rupee spent. They are inverses of each other. Break Even ACoS of 25% equals a Break Even ROAS of 4x.',
  },
];

export function AmazonBreakEvenACOSCalculator() {
  const [inputs, setInputs] = useState<Inputs>(EXAMPLE_INPUTS);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const set = useCallback((key: keyof Inputs, val: string) => {
    setInputs(prev => ({ ...prev, [key]: val }));
  }, []);

  const results = useMemo(() => compute(inputs), [inputs]);
  const sellingPrice = parseVal(inputs.sellingPrice);
  const hasValidInputs = sellingPrice > 0;

  const handleReset = useCallback(() => setInputs(EMPTY_INPUTS), []);
  const handleLoadExample = useCallback(() => setInputs(EXAMPLE_INPUTS), []);

  const schemaData = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Amazon Break Even ACoS Calculator',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: 'Free Amazon Break Even ACoS Calculator for Amazon sellers. Find the maximum Advertising Cost of Sale your product can afford before ads stop being profitable.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  const acosStatus = results ? getAcosStatus(results.breakEvenACoS) : null;

  return (
    <>
      <SEOHead
        title="Amazon Break Even ACoS Calculator for Amazon Sellers | EcomGrow"
        description="Use this free Amazon Break Even ACoS Calculator to find the maximum ACoS your product can afford before your Amazon ads stop being profitable."
        canonical="https://ecomgrow.in/calculators/amazon-break-even-acos-calculator"
        keywords="amazon break even acos calculator, break even acos amazon, amazon acos calculator, amazon ppc break even, break even acos formula, amazon advertising acos"
        schema={schemaData}
      />

      <section className="bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] py-10 border-b border-[#FED7AA]">
        <div className="max-w-7xl mx-auto px-6">
          <Breadcrumb items={[
            { label: 'Calculators', href: '/calculators' },
            { label: 'Amazon Break Even ACoS Calculator', href: '/calculators/amazon-break-even-acos-calculator' },
          ]} />
          <div className="max-w-3xl mt-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FED7AA] rounded-full text-xs font-semibold text-[#9A3412] mb-4">
              <Target size={13} />
              Free Amazon PPC Tool · 2026 Updated
            </div>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-[#0B1F33] mb-4 leading-tight">
              Amazon Break Even ACoS Calculator
            </h1>
            <p className="text-lg text-[#4B5563] leading-relaxed max-w-2xl">
              Amazon sellers often run ads without knowing how much ACoS they can afford. This Amazon Break Even ACoS Calculator helps you instantly find the maximum ACoS your product can handle before your ads stop being profitable.
            </p>
            <p className="mt-3 text-sm text-[#6B7280]">
              Enter your selling price and costs below. The calculator instantly shows your break even ACoS so you can run smarter Amazon PPC campaigns.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

            <div className="lg:col-span-2 space-y-5">
              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-base font-bold text-[#0B1F33]">Enter Your Costs</h2>
                  <div className="flex gap-2">
                    <button
                      onClick={handleLoadExample}
                      className="text-xs font-semibold text-[#E17229] hover:underline"
                    >
                      Load Example
                    </button>
                    <span className="text-[#E5E7EB]">|</span>
                    <button
                      onClick={handleReset}
                      className="flex items-center gap-1 text-xs font-semibold text-[#6B7280] hover:text-[#374151] transition-colors"
                    >
                      <RotateCcw size={11} />
                      Reset
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <InputField
                    label="Selling Price"
                    helper="The price at which you sell on Amazon. Example: ₹999"
                    value={inputs.sellingPrice}
                    onChange={v => set('sellingPrice', v)}
                    placeholder="1000"
                  />
                  <InputField
                    label="Product Cost"
                    helper="Cost of manufacturing or sourcing your product"
                    value={inputs.productCost}
                    onChange={v => set('productCost', v)}
                    placeholder="400"
                  />
                  <InputField
                    label="Amazon Referral Fee"
                    helper="Amazon commission charged on the selling price (varies by category)"
                    value={inputs.referralFee}
                    onChange={v => set('referralFee', v)}
                    placeholder="100"
                  />
                  <InputField
                    label="Closing Fee"
                    helper="Amazon fixed closing fee per order (applicable for certain categories)"
                    value={inputs.closingFee}
                    onChange={v => set('closingFee', v)}
                    placeholder="50"
                  />
                  <InputField
                    label="Shipping Cost"
                    helper="Cost to ship the product to the customer or Amazon warehouse"
                    value={inputs.shippingCost}
                    onChange={v => set('shippingCost', v)}
                    placeholder="80"
                  />
                  <InputField
                    label="Packaging Cost"
                    helper="Box, bubble wrap, labels, and packing materials per unit"
                    value={inputs.packagingCost}
                    onChange={v => set('packagingCost', v)}
                    placeholder="40"
                  />
                  <InputField
                    label="Other Costs"
                    helper="Any other variable costs like GST impact, returns provisioning, etc."
                    value={inputs.otherCosts}
                    onChange={v => set('otherCosts', v)}
                    placeholder="30"
                  />
                </div>
              </div>

              <div className="bg-[#FFF7ED] border border-[#FED7AA] rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Info size={14} className="text-[#C2410C] flex-shrink-0" />
                  <p className="text-xs font-bold text-[#9A3412] uppercase tracking-wide">Example Calculation</p>
                </div>
                <div className="space-y-1.5 text-xs text-[#92400E]">
                  <div className="flex justify-between"><span>Selling Price</span><span className="font-semibold">₹1,000</span></div>
                  <div className="flex justify-between"><span>Total Cost Before Ads</span><span className="font-semibold">₹700</span></div>
                  <div className="flex justify-between"><span>Profit Before Ads</span><span className="font-semibold">₹300</span></div>
                  <div className="border-t border-[#FED7AA] pt-1.5 flex justify-between font-bold text-[#9A3412]">
                    <span>Break Even ACoS</span>
                    <span>30%</span>
                  </div>
                </div>
                <p className="mt-3 text-xs text-[#C2410C] leading-relaxed">
                  300 ÷ 1000 × 100 = <strong>30%</strong>. Your ads must stay below 30% ACoS to stay profitable.
                </p>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-4">
              {!hasValidInputs && (
                <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl px-5 py-5 flex items-start gap-3">
                  <AlertCircle size={18} className="text-[#D97706] flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-[#92400E] leading-relaxed">
                    Enter your selling price and product costs above to calculate your Amazon Break Even ACoS instantly.
                  </p>
                </div>
              )}

              {hasValidInputs && results && results.breakEvenACoS > 0 && (
                <>
                  <div className="bg-white border-2 border-[#E17229] ring-4 ring-[#E17229]/10 rounded-2xl p-6 shadow-md">
                    <p className="text-xs font-semibold text-[#E17229] uppercase tracking-wider mb-2">Break Even ACoS</p>
                    <div className="flex items-end gap-3">
                      <p className="text-6xl font-extrabold text-[#0B1F33] leading-none">
                        {fmtPct(results.breakEvenACoS)}
                        <span className="text-2xl font-medium text-[#9CA3AF] ml-1">%</span>
                      </p>
                    </div>
                    <p className="text-sm text-[#6B7280] mt-3 leading-relaxed">
                      Your Amazon ads must stay <strong className="text-[#0B1F33]">below {fmtPct(results.breakEvenACoS)}% ACoS</strong> to remain profitable. This is the maximum advertising spend as a percentage of revenue your product can support.
                    </p>

                    <div className="mt-4 space-y-2">
                      <div className="flex items-start gap-2.5 p-3 bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl">
                        <CheckCircle size={14} className="text-[#16A34A] flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-[#15803D] leading-relaxed">
                          <strong>ACoS below {fmtPct(results.breakEvenACoS)}%</strong> — You are making profit on every ad-driven sale.
                        </p>
                      </div>
                      <div className="flex items-start gap-2.5 p-3 bg-[#FFFBEB] border border-[#FDE68A] rounded-xl">
                        <Minus size={14} className="text-[#D97706] flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-[#92400E] leading-relaxed">
                          <strong>ACoS equals {fmtPct(results.breakEvenACoS)}%</strong> — You are at zero profit. All ad revenue goes to cover costs.
                        </p>
                      </div>
                      <div className="flex items-start gap-2.5 p-3 bg-[#FEF2F2] border border-[#FECACA] rounded-xl">
                        <TrendingDown size={14} className="text-[#DC2626] flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-[#B91C1C] leading-relaxed">
                          <strong>ACoS above {fmtPct(results.breakEvenACoS)}%</strong> — You are losing money on every ad-driven sale.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 shadow-sm">
                      <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Profit Before Ads</p>
                      <p className={`text-2xl font-extrabold ${results.profitBeforeAds >= 0 ? 'text-[#15803D]' : 'text-[#DC2626]'}`}>
                        ₹{fmtINR(results.profitBeforeAds)}
                      </p>
                      <p className="text-xs text-[#9CA3AF] mt-1">Per unit sold</p>
                    </div>
                    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 shadow-sm">
                      <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Total Cost</p>
                      <p className="text-2xl font-extrabold text-[#0B1F33]">₹{fmtINR(results.totalCost)}</p>
                      <p className="text-xs text-[#9CA3AF] mt-1">Before ad spend</p>
                    </div>
                    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 shadow-sm">
                      <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Profit Margin</p>
                      <p className={`text-2xl font-extrabold ${results.profitMargin >= 0 ? 'text-[#15803D]' : 'text-[#DC2626]'}`}>
                        {fmtPct(results.profitMargin)}%
                      </p>
                      <p className="text-xs text-[#9CA3AF] mt-1">Before ads</p>
                    </div>
                  </div>

                  <div className="bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-sm">
                    <div className="px-5 py-4 bg-[#F8FAFC] border-b border-[#F3F4F6]">
                      <p className="text-sm font-bold text-[#0B1F33]">Cost Breakdown</p>
                    </div>
                    <div className="p-5 space-y-2.5 text-sm">
                      <div className="flex justify-between">
                        <span className="text-[#6B7280]">Selling Price</span>
                        <span className="font-semibold text-[#0B1F33]">₹{fmtINR(sellingPrice)}</span>
                      </div>
                      {parseVal(inputs.productCost) > 0 && (
                        <div className="flex justify-between">
                          <span className="text-[#6B7280]">Product Cost</span>
                          <span className="font-semibold text-[#DC2626]">− ₹{fmtINR(parseVal(inputs.productCost))}</span>
                        </div>
                      )}
                      {parseVal(inputs.referralFee) > 0 && (
                        <div className="flex justify-between">
                          <span className="text-[#6B7280]">Referral Fee</span>
                          <span className="font-semibold text-[#D97706]">− ₹{fmtINR(parseVal(inputs.referralFee))}</span>
                        </div>
                      )}
                      {parseVal(inputs.closingFee) > 0 && (
                        <div className="flex justify-between">
                          <span className="text-[#6B7280]">Closing Fee</span>
                          <span className="font-semibold text-[#D97706]">− ₹{fmtINR(parseVal(inputs.closingFee))}</span>
                        </div>
                      )}
                      {parseVal(inputs.shippingCost) > 0 && (
                        <div className="flex justify-between">
                          <span className="text-[#6B7280]">Shipping Cost</span>
                          <span className="font-semibold text-[#DC2626]">− ₹{fmtINR(parseVal(inputs.shippingCost))}</span>
                        </div>
                      )}
                      {parseVal(inputs.packagingCost) > 0 && (
                        <div className="flex justify-between">
                          <span className="text-[#6B7280]">Packaging Cost</span>
                          <span className="font-semibold text-[#DC2626]">− ₹{fmtINR(parseVal(inputs.packagingCost))}</span>
                        </div>
                      )}
                      {parseVal(inputs.otherCosts) > 0 && (
                        <div className="flex justify-between">
                          <span className="text-[#6B7280]">Other Costs</span>
                          <span className="font-semibold text-[#DC2626]">− ₹{fmtINR(parseVal(inputs.otherCosts))}</span>
                        </div>
                      )}
                      <div className="border-t border-[#F3F4F6] pt-2.5 flex justify-between font-bold text-[#0B1F33]">
                        <span>Total Cost Before Ads</span>
                        <span>₹{fmtINR(results.totalCost)}</span>
                      </div>
                      <div className={`flex justify-between font-bold text-lg ${results.profitBeforeAds >= 0 ? 'text-[#15803D]' : 'text-[#DC2626]'}`}>
                        <span>Profit Before Ads</span>
                        <span>₹{fmtINR(results.profitBeforeAds)}</span>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {hasValidInputs && results && results.breakEvenACoS <= 0 && (
                <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-2xl px-5 py-5 flex items-start gap-3">
                  <TrendingDown size={18} className="text-[#DC2626] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-[#B91C1C] mb-1">Your costs exceed your selling price</p>
                    <p className="text-sm text-[#DC2626] leading-relaxed">
                      Your total costs (₹{fmtINR(results.totalCost)}) are higher than your selling price (₹{fmtINR(sellingPrice)}). You cannot afford any advertising at this price point. Reduce costs or increase the selling price before running ads.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F8FAFC] border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6 space-y-12">

          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-3">What is Amazon Break Even ACoS?</h2>
            <p className="text-[#4B5563] leading-relaxed mb-3">
              Amazon Break Even ACoS (Advertising Cost of Sale) is the maximum percentage of your selling price you can spend on Amazon ads without losing money on each sale.
            </p>
            <p className="text-[#4B5563] leading-relaxed mb-3">
              It equals your profit margin before advertising costs. If your product earns ₹300 profit on a ₹1,000 sale, your Break Even ACoS is 30%. Run your campaigns below 30% ACoS and every ad-driven sale adds to your profit.
            </p>
            <div className="bg-[#FFF7ED] border border-[#FED7AA] rounded-xl p-5 text-sm">
              <p className="font-bold text-[#9A3412] mb-2">The Formula</p>
              <p className="text-[#92400E] font-mono">Break Even ACoS = ((Selling Price − Total Cost Before Ads) ÷ Selling Price) × 100</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-3">How to Use the Amazon Break Even ACoS Calculator</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">Follow these simple steps to find your break even ACoS in seconds:</p>
            <ol className="space-y-3">
              {[
                { step: '1', text: 'Enter the selling price of your product on Amazon.' },
                { step: '2', text: 'Enter your product cost — manufacturing, sourcing, or purchase price.' },
                { step: '3', text: 'Add your Amazon referral fee (commission charged by Amazon per sale).' },
                { step: '4', text: 'Add closing fee, shipping cost, packaging cost, and any other variable costs.' },
                { step: '5', text: 'The calculator instantly shows your Break Even ACoS percentage.' },
              ].map(item => (
                <li key={item.step} className="flex gap-3 items-start">
                  <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#E17229] text-white text-xs font-bold flex items-center justify-center">
                    {item.step}
                  </span>
                  <span className="text-[#4B5563] text-sm pt-1 leading-relaxed">{item.text}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-3">Amazon Break Even ACoS Formula Explained</h2>
            <p className="text-[#4B5563] leading-relaxed mb-3">
              Break Even ACoS shows the maximum advertising percentage you can spend without losing money.
            </p>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              If your profit margin before ads is 25%, your Break Even ACoS is also 25%. Every rupee above that percentage on ad spend becomes a loss.
            </p>
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 text-sm">
              <p className="font-bold text-[#0B1F33] mb-3">Worked Example</p>
              <div className="space-y-2 text-[#4B5563]">
                <div className="flex justify-between"><span>Selling Price</span><span className="font-semibold text-[#0B1F33]">₹1,000</span></div>
                <div className="flex justify-between"><span>Total Cost Before Ads</span><span className="font-semibold text-[#0B1F33]">₹700</span></div>
                <div className="flex justify-between"><span>Profit Before Ads</span><span className="font-semibold text-[#15803D]">₹300</span></div>
                <div className="border-t border-[#F3F4F6] pt-2 flex justify-between font-bold text-[#E17229]">
                  <span>Break Even ACoS</span>
                  <span>300 ÷ 1000 × 100 = 30%</span>
                </div>
              </div>
              <p className="mt-3 text-[#6B7280] text-xs">
                This means your ads must stay below 30% ACoS to stay profitable. At 30% ACoS you break even. Above 30% you lose money.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-3">Why Break Even ACoS is Important for Amazon Sellers</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              Without knowing your Break Even ACoS, you are running Amazon ads blindly. Here is why this number matters:
            </p>
            <ul className="space-y-3">
              {[
                { title: 'Controls your Amazon ad spend', desc: 'Set a clear ACoS ceiling for every campaign so you never advertise at a loss.' },
                { title: 'Shows your real profit margin', desc: 'Understand exactly how much of your revenue is available to fund advertising.' },
                { title: 'Prevents money loss on ads', desc: 'Stop campaigns that run above break even before they drain your margin.' },
                { title: 'Helps scale winning products', desc: 'Products with high Break Even ACoS can sustain aggressive advertising to capture market share.' },
                { title: 'Improves Amazon PPC strategy', desc: 'Use it to set target ACoS across Sponsored Products, Sponsored Brands, and Sponsored Display campaigns.' },
              ].map((item, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#DCFCE7] flex items-center justify-center mt-0.5">
                    <TrendingUp size={10} className="text-[#15803D]" />
                  </span>
                  <span className="text-sm text-[#4B5563] leading-relaxed">
                    <strong className="text-[#0B1F33]">{item.title}:</strong> {item.desc}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-3">Common Mistakes Sellers Make with ACoS</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              These mistakes cause sellers to lose money on Amazon advertising without realising it:
            </p>
            <ul className="space-y-2">
              {[
                'Ignoring Amazon fees when calculating profit margin',
                'Forgetting to include shipping and packaging costs',
                'Using incorrect or outdated product cost figures',
                'Running ads above break even ACoS for extended periods without a clear strategy',
                'Not checking profit margin regularly as costs change',
                'Setting the same target ACoS across all products regardless of margin',
              ].map((mistake, i) => (
                <li key={i} className="flex gap-2.5 items-start text-sm text-[#4B5563]">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#FEE2E2] flex items-center justify-center mt-0.5">
                    <span className="text-[#DC2626] text-xs font-bold">×</span>
                  </span>
                  {mistake}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-2">Frequently Asked Questions</h2>
          <p className="text-sm text-[#6B7280] mb-6">Common questions about Amazon Break Even ACoS and how to use it.</p>
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, i) => (
              <div key={i} className="border border-[#E5E7EB] rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-[#F9FAFB] transition-colors"
                >
                  <span className="text-sm font-semibold text-[#0B1F33] pr-4">{item.q}</span>
                  <span className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${openFAQ === i ? 'border-[#E17229] bg-[#FFF7ED]' : 'border-[#D1D5DB]'}`}>
                    <span className={`text-xs font-bold ${openFAQ === i ? 'text-[#E17229]' : 'text-[#9CA3AF]'}`}>{openFAQ === i ? '−' : '+'}</span>
                  </span>
                </button>
                {openFAQ === i && (
                  <div className="px-5 pb-4 bg-white border-t border-[#F3F4F6]">
                    <p className="text-sm text-[#4B5563] leading-relaxed pt-3">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F8FAFC] border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-xl font-extrabold text-[#0B1F33] mb-2">Related Amazon Seller Tools</h2>
          <p className="text-sm text-[#6B7280] mb-6">Use these calculators alongside your Break Even ACoS to build a complete profitability picture.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: 'Amazon FBA Calculator', desc: 'Estimate FBA fees, referral fees, and net profit per unit', href: '/calculators/amazon-fba-calculator' },
              { label: 'Amazon India Profit Calculator', desc: 'Full profit calculation with referral fees, FBA, and GST', href: '/calculators/amazon-india-profit-calculator' },
              { label: 'Amazon Storage Fee Calculator', desc: 'Estimate monthly FBA storage fees by dimensions and units', href: '/calculators/amazon-storage-fee-calculator-india' },
              { label: 'Break Even ROAS Calculator', desc: 'Calculate minimum ROAS needed for profitable ad campaigns', href: '/calculators/break-even-roas-calculator' },
            ].map(item => (
              <Link key={item.href} href={item.href} className="group flex items-center justify-between bg-white border border-[#E5E7EB] rounded-xl px-5 py-4 hover:shadow-md hover:border-[#FED7AA] transition-all">
                <div>
                  <p className="text-sm font-bold text-[#0B1F33] group-hover:text-[#E17229] transition-colors">{item.label}</p>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">{item.desc}</p>
                </div>
                <ArrowRight size={15} className="text-[#9CA3AF] group-hover:text-[#E17229] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-4">Conclusion</h2>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            The Amazon Break Even ACoS Calculator helps sellers understand exactly how much advertising cost their product can afford. By knowing your break even point, you can run smarter Amazon PPC campaigns and protect your profit margins.
          </p>
          <p className="text-[#4B5563] leading-relaxed mb-6">
            Use this Amazon Break Even ACoS Calculator to understand your advertising limits and make better Amazon PPC decisions. Recalculate whenever your product cost, selling price, or Amazon fees change to keep your campaigns profitable.
          </p>
          <div className="bg-[#FFF7ED] border border-[#FED7AA] rounded-2xl p-6">
            <p className="text-sm font-bold text-[#9A3412] mb-2">Quick Tips to Improve Your Break Even ACoS</p>
            <ul className="space-y-2 text-sm text-[#92400E]">
              <li className="flex gap-2"><span className="text-[#E17229]">→</span> Reduce product or packaging cost to widen your margin</li>
              <li className="flex gap-2"><span className="text-[#E17229]">→</span> Optimise your Amazon listing to improve organic conversion</li>
              <li className="flex gap-2"><span className="text-[#E17229]">→</span> Use negative keywords in PPC to reduce wasted ad spend</li>
              <li className="flex gap-2"><span className="text-[#E17229]">→</span> Check referral fee category and move to lower-fee variants if possible</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
