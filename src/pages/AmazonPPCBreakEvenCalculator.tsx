import { useState, useCallback } from 'react';
import {
  Target, RotateCcw, ArrowRight, AlertCircle, CheckCircle, Info,
  TrendingUp, TrendingDown, Minus, ChevronDown, ChevronUp, Zap,
  IndianRupee, Percent
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';

interface Inputs {
  sellingPrice: string;
  productCost: string;
  referralFee: string;
  fbaFee: string;
  shippingCost: string;
  packagingCost: string;
  otherCosts: string;
}

const EMPTY: Inputs = {
  sellingPrice: '',
  productCost: '',
  referralFee: '',
  fbaFee: '',
  shippingCost: '',
  packagingCost: '',
  otherCosts: '',
};

const SAMPLE: Inputs = {
  sellingPrice: '1000',
  productCost: '350',
  referralFee: '100',
  fbaFee: '80',
  shippingCost: '60',
  packagingCost: '40',
  otherCosts: '20',
};

function parseNum(v: string): number {
  const n = parseFloat(v);
  return isNaN(n) || n < 0 ? 0 : n;
}

interface CalcResult {
  sellingPrice: number;
  totalCost: number;
  profitBeforeAds: number;
  profitMargin: number;
  breakEvenACoS: number;
}

function compute(inp: Inputs): CalcResult | null {
  const sp = parseNum(inp.sellingPrice);
  if (sp <= 0) return null;

  const totalCost =
    parseNum(inp.productCost) +
    parseNum(inp.referralFee) +
    parseNum(inp.fbaFee) +
    parseNum(inp.shippingCost) +
    parseNum(inp.packagingCost) +
    parseNum(inp.otherCosts);

  const profitBeforeAds = sp - totalCost;
  const profitMargin = (profitBeforeAds / sp) * 100;
  const breakEvenACoS = profitMargin;

  return { sellingPrice: sp, totalCost, profitBeforeAds, profitMargin, breakEvenACoS };
}

function fmt(n: number, decimals = 2): string {
  return n.toFixed(decimals);
}

function fmtINR(n: number): string {
  return new Intl.NumberFormat('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(Math.abs(n));
}

interface InputFieldProps {
  label: string;
  helper: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  prefix?: boolean;
}

function InputField({ label, helper, placeholder, value, onChange, prefix = true }: InputFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-[#0B1F33]">{label}</label>
      <div className="relative">
        {prefix && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
            <IndianRupee size={13} />
          </span>
        )}
        <input
          type="number"
          min="0"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full border border-[#E5E7EB] rounded-xl bg-white text-[#0B1F33] font-medium text-sm
            py-3.5 pr-4 focus:outline-none focus:ring-2 focus:ring-[#0B1F33]/10 focus:border-[#0B1F33]
            transition-all placeholder:text-[#9CA3AF] ${prefix ? 'pl-8' : 'pl-4'}`}
        />
      </div>
      <p className="text-xs text-[#9CA3AF] leading-relaxed">{helper}</p>
    </div>
  );
}

type AcosStatus = 'safe' | 'break-even' | 'danger' | null;

function getAcosStatus(acosInput: string, breakEven: number): AcosStatus {
  const val = parseFloat(acosInput);
  if (isNaN(val)) return null;
  if (Math.abs(val - breakEven) < 0.5) return 'break-even';
  if (val < breakEven) return 'safe';
  return 'danger';
}

const STATUS_CONFIG = {
  safe: { icon: <TrendingUp size={16} />, label: 'Profitable', color: 'text-[#16A34A]', bg: 'bg-[#F0FDF4]', border: 'border-[#16A34A]/20' },
  'break-even': { icon: <Minus size={16} />, label: 'Breaking Even', color: 'text-[#D97706]', bg: 'bg-[#FFFBEB]', border: 'border-[#D97706]/20' },
  danger: { icon: <TrendingDown size={16} />, label: 'Unprofitable', color: 'text-[#DC2626]', bg: 'bg-[#FEF2F2]', border: 'border-[#DC2626]/20' },
};

const FAQ_DATA = [
  {
    q: 'What is the Amazon PPC break even point?',
    a: 'The PPC break even point is the maximum ACoS percentage your product can sustain without losing money. If your actual ACoS equals the break even ACoS, you are neither making nor losing profit from ads.',
  },
  {
    q: 'How do I calculate break even ACoS?',
    a: 'Break Even ACoS equals your profit margin before advertising spend. Use the formula: (Selling Price minus Total Costs) divided by Selling Price, multiplied by 100. The result is your safe maximum advertising percentage.',
  },
  {
    q: 'What is a good ACoS on Amazon?',
    a: 'A good ACoS depends on your profit margin. If your break even ACoS is 30%, then any ACoS below 25% to 28% leaves healthy profit after ads. The lower your ACoS relative to break even, the more profit you keep.',
  },
  {
    q: 'Why do sellers lose money on Amazon PPC?',
    a: 'Most sellers lose money on PPC because they do not calculate their break even ACoS first. They run campaigns without knowing how much they can safely spend, causing their ad cost to exceed the profit the product generates.',
  },
  {
    q: 'How can I improve Amazon PPC profitability?',
    a: 'To improve PPC profitability, first reduce your cost base (product cost, packaging, shipping). This increases your profit margin and raises your break even ACoS threshold, giving you more room for ad spend while staying profitable.',
  },
  {
    q: 'What is the difference between ACoS and break even ACoS?',
    a: 'ACoS is the actual advertising spend as a percentage of sales in your live campaigns. Break Even ACoS is the maximum ACoS your product can tolerate before ads stop being profitable. Your actual ACoS must stay below break even ACoS to profit from ads.',
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-[#E5E7EB] rounded-xl overflow-hidden">
      <button
        className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-[#F9FAFB] transition-colors"
        onClick={() => setOpen(v => !v)}
      >
        <span className="text-sm font-semibold text-[#0B1F33] pr-4">{q}</span>
        {open ? <ChevronUp size={16} className="text-[#6B7280] shrink-0" /> : <ChevronDown size={16} className="text-[#6B7280] shrink-0" />}
      </button>
      {open && (
        <div className="px-5 pb-4 pt-1 bg-white border-t border-[#F3F4F6]">
          <p className="text-sm text-[#4B5563] leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export function AmazonPPCBreakEvenCalculator() {
  const [inputs, setInputs] = useState<Inputs>(EMPTY);
  const [result, setResult] = useState<CalcResult | null>(null);
  const [acosCheck, setAcosCheck] = useState('');
  const [error, setError] = useState('');

  const setField = useCallback((field: keyof Inputs) => (v: string) => {
    setInputs(prev => ({ ...prev, [field]: v }));
    setResult(null);
    setError('');
  }, []);

  const handleCalculate = () => {
    if (!inputs.sellingPrice) {
      setError('Please enter the selling price to continue.');
      return;
    }
    const sp = parseNum(inputs.sellingPrice);
    if (sp <= 0) {
      setError('Selling price must be greater than zero.');
      return;
    }
    setError('');
    setResult(compute(inputs));
  };

  const handleReset = () => {
    setInputs(EMPTY);
    setResult(null);
    setAcosCheck('');
    setError('');
  };

  const acosStatus = result ? getAcosStatus(acosCheck, result.breakEvenACoS) : null;
  const acosStatusCfg = acosStatus ? STATUS_CONFIG[acosStatus] : null;

  return (
    <>
      <SEOHead
        title="Amazon PPC Break Even Calculator for Sellers"
        description="Use this free Amazon PPC Break Even Calculator to calculate the maximum advertising cost your product can afford before losing profit on Amazon ads."
        canonical="https://ecomgrow.in/calculators/amazon-ppc-break-even-calculator"
        keywords="amazon ppc break even calculator, break even acos calculator, amazon ppc profit calculator, amazon advertising break even, acos calculator india"
      />

      <div className="min-h-screen bg-[#F9FAFB]">
        <div className="bg-white border-b border-[#E5E7EB]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
            <Breadcrumb items={[
              { label: 'Home', href: '/' },
              { label: 'Calculators', href: '/calculators' },
              { label: 'Amazon PPC Break Even Calculator' },
            ]} />
          </div>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#0B1F33] flex items-center justify-center shrink-0">
                <Target size={20} className="text-white" />
              </div>
              <span className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">Free Tool</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1F33] mb-3 leading-tight">
              Amazon PPC Break Even Calculator
            </h1>
            <p className="text-base text-[#4B5563] max-w-2xl leading-relaxed">
              Many Amazon sellers run ads without knowing their profit limit. The Amazon PPC Break Even Calculator helps you calculate the exact advertising percentage your product can handle before your ads stop being profitable. Without knowing your break even ACoS, you may overspend on ads and unknowingly lose profit on every sale.
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

            {/* Calculator */}
            <div className="lg:col-span-3 bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">
              <div className="px-6 py-5 border-b border-[#F3F4F6] flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-[#0B1F33]">Enter Product Cost Details</h2>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">Include all costs before advertising spend</p>
                </div>
                <button
                  onClick={() => { setInputs(SAMPLE); setResult(null); setError(''); }}
                  className="text-xs font-semibold text-[#0B1F33] bg-[#F3F4F6] hover:bg-[#E5E7EB] px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <Zap size={12} />
                  Try Sample
                </button>
              </div>

              <div className="px-6 py-6 space-y-5">
                <InputField
                  label="Selling Price"
                  helper="Enter the product selling price on Amazon"
                  placeholder="1000"
                  value={inputs.sellingPrice}
                  onChange={setField('sellingPrice')}
                />

                <div className="border-t border-dashed border-[#E5E7EB] pt-4">
                  <p className="text-xs font-bold text-[#9CA3AF] uppercase tracking-wider mb-4">Costs Before Ads</p>
                  <div className="space-y-4">
                    <InputField
                      label="Product Cost"
                      helper="Cost of sourcing or manufacturing the product"
                      placeholder="350"
                      value={inputs.productCost}
                      onChange={setField('productCost')}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <InputField
                        label="Amazon Referral Fee"
                        helper="Typically 5–15% of selling price"
                        placeholder="100"
                        value={inputs.referralFee}
                        onChange={setField('referralFee')}
                      />
                      <InputField
                        label="FBA Fulfillment Fee"
                        helper="Amazon FBA fulfilment cost per unit"
                        placeholder="80"
                        value={inputs.fbaFee}
                        onChange={setField('fbaFee')}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <InputField
                        label="Shipping Cost"
                        helper="Inbound shipping to Amazon"
                        placeholder="60"
                        value={inputs.shippingCost}
                        onChange={setField('shippingCost')}
                      />
                      <InputField
                        label="Packaging Cost"
                        helper="Box, labels, inserts per unit"
                        placeholder="40"
                        value={inputs.packagingCost}
                        onChange={setField('packagingCost')}
                      />
                    </div>
                    <InputField
                      label="Other Costs"
                      helper="Any additional costs per unit (optional)"
                      placeholder="20"
                      value={inputs.otherCosts}
                      onChange={setField('otherCosts')}
                    />
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-2 px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl">
                    <AlertCircle size={15} className="text-[#DC2626] shrink-0" />
                    <p className="text-sm text-[#DC2626]">{error}</p>
                  </div>
                )}

                <div className="flex gap-3 pt-1">
                  <button
                    onClick={handleCalculate}
                    className="flex-1 bg-[#0B1F33] hover:bg-[#0D2A47] text-white font-bold py-3.5 px-6 rounded-xl transition-all text-sm active:scale-[0.98]"
                  >
                    Calculate Break Even ACoS
                  </button>
                  <button
                    onClick={handleReset}
                    className="p-3.5 border border-[#E5E7EB] rounded-xl text-[#6B7280] hover:bg-[#F9FAFB] hover:text-[#0B1F33] transition-colors"
                    title="Reset"
                  >
                    <RotateCcw size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Results Panel */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              {!result ? (
                <div className="bg-white rounded-2xl border border-[#E5E7EB] p-8 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-[#F3F4F6] flex items-center justify-center mx-auto mb-4">
                    <Target size={24} className="text-[#9CA3AF]" />
                  </div>
                  <p className="text-sm font-semibold text-[#0B1F33] mb-1">Results appear here</p>
                  <p className="text-xs text-[#9CA3AF]">Enter cost details and click Calculate</p>
                </div>
              ) : (
                <>
                  {/* Break Even ACoS — Hero Result */}
                  <div className="bg-[#0B1F33] rounded-2xl p-6 text-white">
                    <p className="text-xs font-bold text-white/50 uppercase tracking-wider mb-1">Break Even ACoS</p>
                    <p className="text-4xl font-black mb-1">{fmt(result.breakEvenACoS, 1)}%</p>
                    <p className="text-sm text-white/70 leading-relaxed">
                      Keep your ad ACoS below this value to stay profitable.
                    </p>
                  </div>

                  {/* Profit Breakdown */}
                  <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5">
                    <p className="text-xs font-bold text-[#9CA3AF] uppercase tracking-wider mb-4">Profit Breakdown</p>
                    <div className="space-y-2.5">
                      {[
                        { label: 'Selling Price', value: `₹${fmtINR(result.sellingPrice)}`, bold: false },
                        { label: 'Total Cost Before Ads', value: `₹${fmtINR(result.totalCost)}`, bold: false, negative: true },
                        { label: 'Profit Before Ads', value: `₹${fmtINR(result.profitBeforeAds)}`, bold: true, highlight: result.profitBeforeAds > 0 },
                        { label: 'Profit Margin Before Ads', value: `${fmt(result.profitMargin, 1)}%`, bold: true },
                      ].map((row, i) => (
                        <div key={i} className={`flex items-center justify-between py-2.5 px-3 rounded-lg ${row.highlight ? 'bg-[#F0FDF4]' : 'bg-[#F9FAFB]'}`}>
                          <span className={`text-sm ${row.bold ? 'font-bold text-[#0B1F33]' : 'text-[#6B7280]'}`}>{row.label}</span>
                          <span className={`text-sm font-bold ${row.negative ? 'text-[#DC2626]' : row.highlight ? 'text-[#16A34A]' : 'text-[#0B1F33]'}`}>
                            {row.negative ? '− ' : ''}{row.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ACoS Checker */}
                  <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5">
                    <p className="text-xs font-bold text-[#9CA3AF] uppercase tracking-wider mb-3">Check Your Current ACoS</p>
                    <div className="relative mb-3">
                      <input
                        type="number"
                        min="0"
                        max="200"
                        value={acosCheck}
                        onChange={e => setAcosCheck(e.target.value)}
                        placeholder="e.g. 22"
                        className="w-full border border-[#E5E7EB] rounded-xl bg-white text-[#0B1F33] font-medium text-sm
                          py-3.5 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-[#0B1F33]/10 focus:border-[#0B1F33] transition-all placeholder:text-[#9CA3AF]"
                      />
                      <Percent size={13} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
                    </div>
                    {acosStatusCfg && acosStatus && (
                      <div className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border ${acosStatusCfg.bg} ${acosStatusCfg.border}`}>
                        <span className={acosStatusCfg.color}>{acosStatusCfg.icon}</span>
                        <div>
                          <p className={`text-xs font-bold ${acosStatusCfg.color}`}>{acosStatusCfg.label}</p>
                          <p className={`text-xs ${acosStatusCfg.color} opacity-80`}>
                            {acosStatus === 'safe' && `${fmt(result.breakEvenACoS - parseFloat(acosCheck), 1)}% margin remaining`}
                            {acosStatus === 'break-even' && 'Exactly at break even — no ad profit'}
                            {acosStatus === 'danger' && `${fmt(parseFloat(acosCheck) - result.breakEvenACoS, 1)}% above safe limit`}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Interpretation Guide */}
                  <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5">
                    <p className="text-xs font-bold text-[#9CA3AF] uppercase tracking-wider mb-3">ACoS Guide</p>
                    <div className="space-y-2">
                      {[
                        { label: `Below ${fmt(result.breakEvenACoS, 1)}% ACoS`, note: 'Ads are profitable', color: 'text-[#16A34A]', bg: 'bg-[#F0FDF4]', border: 'border-[#16A34A]/20', icon: <CheckCircle size={13} /> },
                        { label: `At ${fmt(result.breakEvenACoS, 1)}% ACoS`, note: 'Breaking even on ads', color: 'text-[#D97706]', bg: 'bg-[#FFFBEB]', border: 'border-[#D97706]/20', icon: <Minus size={13} /> },
                        { label: `Above ${fmt(result.breakEvenACoS, 1)}% ACoS`, note: 'Ads are losing money', color: 'text-[#DC2626]', bg: 'bg-[#FEF2F2]', border: 'border-[#DC2626]/20', icon: <AlertCircle size={13} /> },
                      ].map((row, i) => (
                        <div key={i} className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg border ${row.bg} ${row.border}`}>
                          <span className={row.color}>{row.icon}</span>
                          <div>
                            <p className={`text-xs font-bold ${row.color}`}>{row.label}</p>
                            <p className={`text-xs ${row.color} opacity-75`}>{row.note}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-2 px-4 py-3 bg-[#FFFBEB] border border-[#D97706]/20 rounded-xl">
                    <Info size={14} className="text-[#D97706] shrink-0 mt-0.5" />
                    <p className="text-xs text-[#92400E] leading-relaxed">
                      This is an estimate. Actual profitability depends on live campaign performance and real-time Amazon fees.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-12">

              {/* What is Break Even */}
              <section id="what-is-break-even">
                <h2 className="text-2xl font-bold text-[#0B1F33] mb-4">What is Amazon PPC Break Even Point?</h2>
                <p className="text-[#4B5563] leading-relaxed mb-4">
                  The break even point is the maximum ACoS percentage your product can sustain without losing money. ACoS stands for Advertising Cost of Sale — it measures how much of your revenue goes toward ad spend.
                </p>
                <p className="text-[#4B5563] leading-relaxed mb-4">
                  If your break even ACoS is 30%, your campaigns must stay below 30% to remain profitable. At exactly 30%, you break even. Above 30%, every sale through ads costs you money.
                </p>
                <ul className="space-y-2.5">
                  {[
                    'Understand the maximum safe advertising percentage per product',
                    'Avoid running campaigns that erode your entire profit margin',
                    'Scale ads on products with a high break even ACoS first',
                    'Set smarter target ACoS bids in your Seller Central campaigns',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle size={14} className="text-[#16A34A] mt-0.5 shrink-0" />
                      <span className="text-sm text-[#4B5563]">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* How to Use */}
              <section id="how-to-use">
                <h2 className="text-2xl font-bold text-[#0B1F33] mb-4">How to Use the Amazon PPC Break Even Calculator</h2>
                <p className="text-[#4B5563] leading-relaxed mb-4">Follow these steps to get your break even ACoS instantly:</p>
                <ol className="space-y-3 mb-4">
                  {[
                    'Enter your product selling price on Amazon',
                    'Enter the product cost — what you pay to source or manufacture each unit',
                    'Enter the Amazon referral fee for your category',
                    'Enter the FBA fulfillment fee per unit',
                    'Add shipping and packaging costs',
                    'Add any other per-unit costs',
                    'Click Calculate Break Even ACoS',
                    'View your break even threshold and check how your current ACoS compares',
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#0B1F33] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                      <span className="text-sm text-[#4B5563] leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Formula */}
              <section id="formula-explained">
                <h2 className="text-2xl font-bold text-[#0B1F33] mb-4">Amazon PPC Break Even Formula Explained</h2>
                <p className="text-[#4B5563] leading-relaxed mb-4">
                  The calculator uses one simple formula. Break Even ACoS equals the profit margin before advertising.
                </p>
                <div className="bg-[#0B1F33] rounded-xl p-5 mb-5 font-mono text-sm text-white">
                  <p className="text-white/60 text-xs mb-2">Formula</p>
                  <p className="text-[#F9FAFB] mb-1">Break Even ACoS =</p>
                  <p className="text-[#F9FAFB] pl-4">((Selling Price − Total Costs) ÷ Selling Price) × 100</p>
                </div>
                <div className="bg-[#F0F9FF] border border-[#0369A1]/20 rounded-xl p-5 mb-4">
                  <p className="text-xs font-bold text-[#0369A1] uppercase tracking-wider mb-3">Worked Example</p>
                  <div className="space-y-1.5 text-sm text-[#0B1F33]">
                    <p>Selling Price = ₹1,000</p>
                    <p>Total Costs Before Ads = ₹700</p>
                    <p className="pt-1 border-t border-[#0369A1]/10">Profit Before Ads = ₹300</p>
                    <p className="font-bold text-[#0369A1]">Break Even ACoS = (300 ÷ 1000) × 100 = <span className="text-lg">30%</span></p>
                  </div>
                </div>
                <p className="text-[#4B5563] text-sm leading-relaxed">
                  This means your advertising spend must stay below 30% of your revenue. At 30%, ad spend exactly consumes all available profit.
                </p>
              </section>

              {/* Examples */}
              <section id="examples">
                <h2 className="text-2xl font-bold text-[#0B1F33] mb-5">Example Break Even Calculations</h2>
                <div className="space-y-4">
                  {[
                    {
                      n: 1,
                      sp: '₹1,200', totalCost: '₹840',
                      profit: '₹360', acos: '30%',
                      insight: 'Running campaigns at 20% ACoS keeps ₹120 per unit as ad profit. At 30% you break even.',
                      status: 'safe' as const,
                    },
                    {
                      n: 2,
                      sp: '₹1,500', totalCost: '₹1,050',
                      profit: '₹450', acos: '30%',
                      insight: 'At 35% ACoS, every sale through ads loses ₹75. The campaign would need to be paused or bids reduced.',
                      status: 'danger' as const,
                    },
                    {
                      n: 3,
                      sp: '₹800', totalCost: '₹480',
                      profit: '₹320', acos: '40%',
                      insight: 'Higher margin product — 40% break even ACoS gives more room to scale advertising aggressively.',
                      status: 'safe' as const,
                    },
                  ].map(ex => (
                    <div key={ex.n} className="bg-white border border-[#E5E7EB] rounded-xl p-5">
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-sm font-bold text-[#0B1F33]">Example {ex.n}</p>
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#0B1F33]/5 text-[#0B1F33]">
                          Break Even ACoS: {ex.acos}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 mb-3">
                        {[
                          { l: 'Selling Price', v: ex.sp },
                          { l: 'Total Costs', v: ex.totalCost },
                          { l: 'Profit Before Ads', v: ex.profit },
                        ].map(d => (
                          <div key={d.l} className="bg-[#F9FAFB] rounded-lg p-2.5 text-center">
                            <p className="text-xs text-[#9CA3AF] mb-1">{d.l}</p>
                            <p className="text-sm font-bold text-[#0B1F33]">{d.v}</p>
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-[#6B7280] leading-relaxed">{ex.insight}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Why It Matters */}
              <section id="why-it-matters">
                <h2 className="text-2xl font-bold text-[#0B1F33] mb-4">Why Amazon PPC Break Even Calculation Matters</h2>
                <p className="text-[#4B5563] leading-relaxed mb-4">
                  Running Amazon PPC without knowing your break even ACoS is like driving without a speedometer — you have no idea when you cross the limit.
                </p>
                <ul className="space-y-2.5 mb-5">
                  {[
                    'Control ad spending — set bid caps based on real margin data',
                    'Avoid losing money on PPC — spot unprofitable campaigns immediately',
                    'Scale profitable products — push more budget where break even ACoS is highest',
                    'Improve pricing strategy — higher prices increase your ad budget headroom',
                    'Understand real margins — see exactly how much profit survives after ads',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle size={14} className="text-[#16A34A] mt-0.5 shrink-0" />
                      <span className="text-sm text-[#4B5563]">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Common Mistakes */}
              <section id="common-mistakes">
                <h2 className="text-2xl font-bold text-[#0B1F33] mb-4">Common PPC Profit Calculation Mistakes</h2>
                <ul className="space-y-2.5">
                  {[
                    'Ignoring Amazon referral fees when calculating product margin',
                    'Forgetting inbound shipping costs in the total cost figure',
                    'Calculating ACoS without first knowing the profit margin threshold',
                    'Running campaigns at ACoS equal to or above break even',
                    'Using selling price instead of product cost in the formula',
                    'Not updating break even ACoS after Amazon fee changes',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <AlertCircle size={14} className="text-[#DC2626] mt-0.5 shrink-0" />
                      <span className="text-sm text-[#4B5563]">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* FAQ */}
              <section id="faq">
                <h2 className="text-2xl font-bold text-[#0B1F33] mb-5">Frequently Asked Questions</h2>
                <div className="space-y-3">
                  {FAQ_DATA.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} />)}
                </div>
              </section>

              {/* Conclusion */}
              <section id="conclusion">
                <div className="bg-[#0B1F33] rounded-2xl p-7 text-white">
                  <h2 className="text-xl font-bold mb-3">Know Your Ad Limit Before You Spend</h2>
                  <p className="text-white/80 text-sm leading-relaxed mb-4">
                    The Amazon PPC Break Even Calculator helps sellers understand exactly how much advertising cost their product can afford. Knowing this number allows sellers to run smarter Amazon PPC campaigns and protect their profit margins from being wiped out by ad spend.
                  </p>
                  <p className="text-white/80 text-sm leading-relaxed mb-5">
                    Use this Amazon PPC Break Even Calculator now to understand your safe advertising limit and make better Amazon PPC decisions.
                  </p>
                  <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="inline-flex items-center gap-2 bg-white text-[#0B1F33] font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-[#F3F4F6] transition-colors"
                  >
                    Calculate My Break Even ACoS
                    <ArrowRight size={14} />
                  </button>
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5">
                <p className="text-xs font-bold text-[#9CA3AF] uppercase tracking-wider mb-4">Related Tools</p>
                <div className="space-y-1">
                  {[
                    { label: 'Amazon Break Even ACoS Calculator', href: '/calculators/amazon-break-even-acos-calculator' },
                    { label: 'Amazon ACoS Calculator', href: '/calculators/amazon-acos-calculator' },
                    { label: 'Amazon India Profit Calculator', href: '/calculators/amazon-india-profit-calculator' },
                    { label: 'Amazon FBA Calculator', href: '/calculators/amazon-fba-calculator' },
                    { label: 'Amazon Size Tier Calculator', href: '/calculators/amazon-size-tier-calculator' },
                    { label: 'Break Even ROAS Calculator', href: '/calculators/break-even-roas-calculator' },
                  ].map(l => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm text-[#0B1F33] font-medium hover:bg-[#F9FAFB] transition-colors group"
                    >
                      <span>{l.label}</span>
                      <ArrowRight size={13} className="text-[#9CA3AF] group-hover:text-[#0B1F33] transition-colors" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5">
                <p className="text-xs font-bold text-[#9CA3AF] uppercase tracking-wider mb-4">PPC Guides</p>
                <div className="space-y-1">
                  {[
                    { label: 'Amazon PPC Strategy Guide', href: '/blog/amazon-ppc-strategy-india-2026' },
                    { label: 'How to Reduce ACoS', href: '/guide/how-to-reduce-acos-amazon' },
                    { label: 'Amazon TACoS Explained', href: '/guide/amazon-tacos-explained' },
                  ].map(l => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm text-[#0B1F33] font-medium hover:bg-[#F9FAFB] transition-colors group"
                    >
                      <span>{l.label}</span>
                      <ArrowRight size={13} className="text-[#9CA3AF] group-hover:text-[#0B1F33] transition-colors" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="bg-[#F0FDF4] rounded-2xl border border-[#16A34A]/20 p-5">
                <p className="text-xs font-bold text-[#16A34A] uppercase tracking-wider mb-3">Quick Reference</p>
                <div className="space-y-2.5 text-xs text-[#166534]">
                  <p><span className="font-bold">ACoS below break even</span> — Ads are profitable</p>
                  <p><span className="font-bold">ACoS equals break even</span> — No ad profit</p>
                  <p><span className="font-bold">ACoS above break even</span> — Losing money on ads</p>
                  <div className="border-t border-[#16A34A]/20 pt-2.5 mt-1">
                    <p className="font-bold mb-1">Target ACoS</p>
                    <p>Set your target ACoS at 60–70% of break even for healthy ad profit.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
