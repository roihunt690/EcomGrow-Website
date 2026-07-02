import { useState, useCallback } from 'react';
import { ChevronRight, RotateCcw, ArrowRight, TrendingUp, AlertCircle, CheckCircle, Info } from 'lucide-react';
import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { navigate } from '../../router';

interface PlatformInputs {
  referralPercent: string;
  closingFee: string;
  shippingFee: string;
  fbaFee: string;
  packagingCost: string;
  returnRate: string;
  returnCost: string;
  gstPercent: string;
}

interface CommonInputs {
  sellingPrice: string;
  productCost: string;
  weight: string;
}

interface CalcResult {
  referralFee: number;
  feesBeforeGST: number;
  gstOnFees: number;
  returnImpact: number;
  totalPlatformCost: number;
  netProfit: number;
  netMarginPercent: number;
  breakEvenPrice: number;
}

const defaultAmazon: PlatformInputs = {
  referralPercent: '8',
  closingFee: '0',
  shippingFee: '65',
  fbaFee: '0',
  packagingCost: '0',
  returnRate: '5',
  returnCost: '80',
  gstPercent: '18',
};

const defaultFlipkart: PlatformInputs = {
  referralPercent: '8',
  closingFee: '30',
  shippingFee: '55',
  fbaFee: '0',
  packagingCost: '0',
  returnRate: '8',
  returnCost: '60',
  gstPercent: '18',
};

const defaultCommon: CommonInputs = {
  sellingPrice: '',
  productCost: '',
  weight: '',
};

const faqData = [
  {
    q: 'What is the difference between Amazon referral fee and Flipkart commission?',
    a: 'Amazon referral fee is a percentage of the total selling price charged per sale, varying by category (typically 5% to 15%). Flipkart commission works similarly but uses its own category-based slab structure. Both are calculated on the selling price, but rates and category definitions differ, so the same product can have a meaningfully different fee on each platform.',
  },
  {
    q: 'Is GST charged on marketplace fees in India?',
    a: 'Yes. Both Amazon and Flipkart charge GST at 18% on marketplace service fees including referral fees, closing fees, shipping fees, and fulfilment fees. This GST is an additional cost over and above the base fee, not included in the headline fee percentage. Sellers with GST registration can claim input tax credit on these charges.',
  },
  {
    q: 'How do I calculate profit on Amazon vs Flipkart?',
    a: 'Net profit = Selling Price minus Product Cost minus Total Platform Cost. Total Platform Cost includes referral or commission fee, closing fee, shipping fee, packaging cost, GST on all fees, and expected return cost. This calculator performs all of these calculations automatically for both platforms side by side.',
  },
  {
    q: 'Which marketplace is better for low margin products?',
    a: 'For low-margin products, the platform with lower total fees wins. Flipkart sometimes has lower shipping fees for lighter products, while Amazon FBA adds storage costs but reduces return handling effort. The best way to answer this for your specific product is to run the numbers in this calculator with your actual selling price, cost, and weight slab.',
  },
  {
    q: 'What are common hidden charges on Amazon and Flipkart?',
    a: 'On Amazon: FBA long-term storage fees, weight reconciliation charges, return shipping costs under Easy Ship, and advertising spend that erodes contribution margin. On Flipkart: collection fee on certain categories, penalty charges for late dispatch, return pickup fees, and cancellation charges. This calculator captures the most impactful fees.',
  },
  {
    q: 'How do returns affect profitability on marketplaces?',
    a: 'Returns reduce net profit in two ways: you refund the customer (losing revenue) and incur a return shipping cost. On marketplaces with high return rates like fashion or electronics, a 10% return rate can reduce net margin by 3 to 8 percentage points depending on return cost structure. The return impact row in results shows this clearly.',
  },
  {
    q: 'Do shipping fees differ by product weight on Amazon and Flipkart?',
    a: 'Yes. Both Amazon and Flipkart use weight-based shipping slabs. Amazon Easy Ship and FBA have defined weight handling fee slabs (500g, 1kg, 2kg etc). Flipkart uses similar weight tier pricing. Heavier products face substantially higher shipping costs. Enter the actual shipping fee for your weight slab into this calculator for accurate results.',
  },
  {
    q: 'How can I improve net margin on Amazon or Flipkart?',
    a: 'Key levers: reduce return rate through better product listing and sizing guides; negotiate better shipping rates at volume; optimise product weight and packaging to hit lower weight slabs; focus advertising spend on high-margin SKUs first; and review your category classification — some products qualify for lower fee categories. EcomGrow specialises in exactly this kind of margin optimisation.',
  },
];

function parseNum(val: string): number {
  const n = parseFloat(val);
  return isNaN(n) ? 0 : n;
}

function calcPlatform(sp: number, cogs: number, inputs: PlatformInputs, isFlipkart = false): CalcResult {
  const referralFee = sp * parseNum(inputs.referralPercent) / 100;
  const closingFee = parseNum(inputs.closingFee);
  const shippingFee = parseNum(inputs.shippingFee);
  const extraFee = parseNum(inputs.fbaFee);
  const packagingCost = parseNum(inputs.packagingCost);

  let collectionFee = 0;
  if (isFlipkart) {
    collectionFee = sp * parseNum(inputs.fbaFee) / 100;
  }

  const feesBeforeGST = referralFee + closingFee + shippingFee + (isFlipkart ? collectionFee : extraFee) + packagingCost;
  const gstOnFees = feesBeforeGST * parseNum(inputs.gstPercent) / 100;
  const returnImpact = (parseNum(inputs.returnRate) / 100) * parseNum(inputs.returnCost);
  const totalPlatformCost = feesBeforeGST + gstOnFees + returnImpact;
  const netProfit = sp - cogs - totalPlatformCost;
  const netMarginPercent = sp > 0 ? (netProfit / sp) * 100 : 0;

  const referralRateDecimal = parseNum(inputs.referralPercent) / 100;
  const gstMult = 1 + parseNum(inputs.gstPercent) / 100;
  const fixedFees = (closingFee + shippingFee + packagingCost + returnImpact) * gstMult;
  const denominator = 1 - referralRateDecimal * gstMult;
  const breakEvenPrice = denominator > 0 ? (cogs + fixedFees) / denominator : 0;

  return { referralFee, feesBeforeGST, gstOnFees, returnImpact, totalPlatformCost, netProfit, netMarginPercent, breakEvenPrice };
}

function fmt(n: number): string {
  return '₹' + n.toFixed(2);
}

function fmtPct(n: number): string {
  return n.toFixed(2) + '%';
}

function InputField({ label, value, onChange, suffix, prefix, min, max, helper, required, error }: {
  label: string; value: string; onChange: (v: string) => void;
  suffix?: string; prefix?: string; min?: number; max?: number;
  helper?: string; required?: boolean; error?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-600 text-[#374151]">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-3 text-[#6B7280] text-sm font-500 pointer-events-none">{prefix}</span>
        )}
        <input
          type="number"
          value={value}
          min={min ?? 0}
          max={max}
          step="any"
          onChange={e => onChange(e.target.value)}
          className={`w-full border rounded-lg py-2.5 text-sm text-[#0B1F33] bg-white focus:outline-none focus:ring-2 transition-all ${
            error ? 'border-red-400 focus:ring-red-200' : 'border-[#D1D9E0] focus:ring-[#0B1F33]/10 focus:border-[#0B1F33]'
          } ${prefix ? 'pl-7' : 'pl-3'} ${suffix ? 'pr-10' : 'pr-3'}`}
          placeholder="0"
        />
        {suffix && (
          <span className="absolute right-3 text-[#9CA3AF] text-xs pointer-events-none">{suffix}</span>
        )}
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
      {helper && !error && <p className="text-xs text-[#9CA3AF]">{helper}</p>}
    </div>
  );
}

function ResultRow({ label, amazon, flipkart, highlight, isPercent, winner }: {
  label: string; amazon: number; flipkart: number;
  highlight?: boolean; isPercent?: boolean; winner?: 'amazon' | 'flipkart' | 'tie';
}) {
  const fmt2 = isPercent ? fmtPct : fmt;
  return (
    <tr className={highlight ? 'bg-[#F0F7FF]' : ''}>
      <td className="py-3 px-4 text-sm text-[#374151] font-500 border-b border-[#E6ECF2]">{label}</td>
      <td className={`py-3 px-4 text-sm text-right font-600 border-b border-[#E6ECF2] ${
        winner === 'amazon' ? 'text-emerald-600' : winner === 'tie' ? 'text-[#374151]' : 'text-[#374151]'
      }`}>
        {fmt2(amazon)}
        {winner === 'amazon' && <span className="ml-1 text-[9px] text-emerald-600 font-700 bg-emerald-50 px-1.5 py-0.5 rounded">BETTER</span>}
      </td>
      <td className={`py-3 px-4 text-sm text-right font-600 border-b border-[#E6ECF2] ${
        winner === 'flipkart' ? 'text-emerald-600' : winner === 'tie' ? 'text-[#374151]' : 'text-[#374151]'
      }`}>
        {fmt2(flipkart)}
        {winner === 'flipkart' && <span className="ml-1 text-[9px] text-emerald-600 font-700 bg-emerald-50 px-1.5 py-0.5 rounded">BETTER</span>}
      </td>
    </tr>
  );
}

const schema = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Amazon vs Flipkart Profit Calculator India | EcomGrow',
    description: 'Compare net profit, commissions and fees on Amazon vs Flipkart for the same product. Free seller profit comparison calculator for Indian ecommerce sellers.',
    url: 'https://ecomgrow.in/marketplace-comparison-tools/amazon-vs-flipkart-profit-calculator',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqData.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  },
];

export function AmazonVsFlipkartCalculatorPage() {
  const [common, setCommon] = useState<CommonInputs>(defaultCommon);
  const [amazon, setAmazon] = useState<PlatformInputs>(defaultAmazon);
  const [flipkart, setFlipkart] = useState<PlatformInputs>(defaultFlipkart);
  const [results, setResults] = useState<{ amazon: CalcResult; flipkart: CalcResult } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const validate = useCallback((): boolean => {
    const errs: Record<string, string> = {};
    const sp = parseFloat(common.sellingPrice);
    const cogs = parseFloat(common.productCost);

    if (!common.sellingPrice || isNaN(sp) || sp <= 0) errs.sellingPrice = 'Enter a valid selling price greater than 0';
    if (!common.productCost || isNaN(cogs) || cogs < 0) errs.productCost = 'Enter a valid product cost (0 or more)';
    if (sp > 0 && cogs >= sp) errs.productCost = 'Product cost must be less than selling price';

    const pctFields: [string, string, PlatformInputs][] = [
      ['amazonReferral', 'Referral fee', amazon],
      ['amazonGST', 'GST', amazon],
      ['flipkartReferral', 'Commission', flipkart],
      ['flipkartGST', 'GST', flipkart],
    ];

    const aRef = parseFloat(amazon.referralPercent);
    if (isNaN(aRef) || aRef < 0 || aRef > 100) errs.amazonReferral = 'Must be 0–100';
    const fRef = parseFloat(flipkart.referralPercent);
    if (isNaN(fRef) || fRef < 0 || fRef > 100) errs.flipkartReferral = 'Must be 0–100';
    const aGst = parseFloat(amazon.gstPercent);
    if (isNaN(aGst) || aGst < 0 || aGst > 100) errs.amazonGST = 'Must be 0–100';
    const fGst = parseFloat(flipkart.gstPercent);
    if (isNaN(fGst) || fGst < 0 || fGst > 100) errs.flipkartGST = 'Must be 0–100';

    const aRet = parseFloat(amazon.returnRate);
    if (!isNaN(aRet) && (aRet < 0 || aRet > 100)) errs.amazonReturn = 'Must be 0–100';
    const fRet = parseFloat(flipkart.returnRate);
    if (!isNaN(fRet) && (fRet < 0 || fRet > 100)) errs.flipkartReturn = 'Must be 0–100';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  }, [common, amazon, flipkart]);

  const handleCalculate = useCallback(() => {
    if (!validate()) return;
    const sp = parseFloat(common.sellingPrice);
    const cogs = parseFloat(common.productCost);
    setResults({
      amazon: calcPlatform(sp, cogs, amazon, false),
      flipkart: calcPlatform(sp, cogs, flipkart, true),
    });
  }, [common, amazon, flipkart, validate]);

  const handleReset = () => {
    setCommon(defaultCommon);
    setAmazon(defaultAmazon);
    setFlipkart(defaultFlipkart);
    setResults(null);
    setErrors({});
  };

  const updateAmazon = (key: keyof PlatformInputs) => (val: string) => setAmazon(p => ({ ...p, [key]: val }));
  const updateFlipkart = (key: keyof PlatformInputs) => (val: string) => setFlipkart(p => ({ ...p, [key]: val }));

  const winner = results
    ? results.amazon.netProfit > results.flipkart.netProfit
      ? 'amazon'
      : results.flipkart.netProfit > results.amazon.netProfit
      ? 'flipkart'
      : 'tie'
    : null;

  const profitWinner = (a: number, f: number): 'amazon' | 'flipkart' | 'tie' =>
    a > f ? 'amazon' : f > a ? 'flipkart' : 'tie';

  const feesWinner = (a: number, f: number): 'amazon' | 'flipkart' | 'tie' =>
    a < f ? 'amazon' : f < a ? 'flipkart' : 'tie';

  return (
    <>
      <SEOHead
        title="Amazon vs Flipkart Profit Calculator India | EcomGrow"
        description="Compare net profit, fees and margins on Amazon vs Flipkart for any product. Free Amazon vs Flipkart profit calculator for Indian ecommerce sellers."
        canonical="https://ecomgrow.in/marketplace-comparison-tools/amazon-vs-flipkart-profit-calculator"
        keywords="Amazon vs Flipkart profit calculator, Amazon vs Flipkart seller fees, Amazon vs Flipkart commission calculator, Amazon vs Flipkart profit margin, compare Amazon vs Flipkart charges, best marketplace to sell in India"
        schema={schema}
      />

      <div>
        <section className="bg-[#F7F9FC] py-16 border-b border-[#E6ECF2]">
          <div className="max-w-5xl mx-auto px-6">
            <Breadcrumb items={[
              { label: 'Marketplace Comparison Tools', href: '/marketplace-comparison-tools' },
              { label: 'Amazon vs Flipkart Calculator', href: '/marketplace-comparison-tools/amazon-vs-flipkart-profit-calculator' },
            ]} />
            <h1 className="text-4xl lg:text-5xl font-800 text-[#0B1F33] mb-4 leading-tight">
              Amazon vs Flipkart Profit Calculator India
            </h1>
            <p className="text-lg text-[#4B5563] leading-relaxed max-w-3xl">
              Enter your product details once and see your real net profit, margin, and total fees on Amazon and Flipkart side by side. Ek hi product ke liye dono platforms ka profit compare karein — accurately.
            </p>
          </div>
        </section>

        <section className="py-10 bg-white border-b border-[#E6ECF2]">
          <div className="max-w-5xl mx-auto px-6">
            <div className="mb-6">
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-1">Enter Your Product Details</h2>
              <p className="text-sm text-[#6B7280]">Fill in common details first, then review Amazon and Flipkart fee inputs below.</p>
            </div>

            <div className="bg-[#F7F9FC] rounded-2xl border border-[#E6ECF2] p-6 mb-6">
              <h3 className="text-sm font-700 text-[#0B1F33] uppercase tracking-wide mb-4">Common Inputs</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <InputField
                  label="Selling Price per Unit"
                  value={common.sellingPrice}
                  onChange={v => setCommon(p => ({ ...p, sellingPrice: v }))}
                  prefix="₹"
                  required
                  helper="The price the customer pays"
                  error={errors.sellingPrice}
                />
                <InputField
                  label="Product Cost per Unit (COGS)"
                  value={common.productCost}
                  onChange={v => setCommon(p => ({ ...p, productCost: v }))}
                  prefix="₹"
                  required
                  helper="Manufacturing + landed cost"
                  error={errors.productCost}
                />
                <InputField
                  label="Product Weight"
                  value={common.weight}
                  onChange={v => setCommon(p => ({ ...p, weight: v }))}
                  suffix="grams"
                  helper="For reference — use actual fee slabs below"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-2xl border border-[#E6ECF2] overflow-hidden">
                <div className="bg-[#FF9900]/10 border-b border-[#FF9900]/20 px-5 py-3 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#FF9900]"></div>
                  <h3 className="font-700 text-[#0B1F33] text-sm">Amazon Fees</h3>
                  <span className="ml-auto text-xs text-[#6B7280]">Easy Ship / FBA</span>
                </div>
                <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label="Referral Fee"
                    value={amazon.referralPercent}
                    onChange={updateAmazon('referralPercent')}
                    suffix="%"
                    max={100}
                    helper="Category referral %"
                    error={errors.amazonReferral}
                  />
                  <InputField
                    label="Closing Fee"
                    value={amazon.closingFee}
                    onChange={updateAmazon('closingFee')}
                    prefix="₹"
                    helper="Fixed per order charge"
                  />
                  <InputField
                    label="Shipping / Weight Handling Fee"
                    value={amazon.shippingFee}
                    onChange={updateAmazon('shippingFee')}
                    prefix="₹"
                    helper="Easy Ship or FBA shipping"
                  />
                  <InputField
                    label="FBA Fee (optional)"
                    value={amazon.fbaFee}
                    onChange={updateAmazon('fbaFee')}
                    prefix="₹"
                    helper="If using FBA fulfilment"
                  />
                  <InputField
                    label="Packaging Cost (optional)"
                    value={amazon.packagingCost}
                    onChange={updateAmazon('packagingCost')}
                    prefix="₹"
                  />
                  <InputField
                    label="GST on Fees"
                    value={amazon.gstPercent}
                    onChange={updateAmazon('gstPercent')}
                    suffix="%"
                    max={100}
                    helper="Typically 18%"
                    error={errors.amazonGST}
                  />
                  <InputField
                    label="Return Rate (optional)"
                    value={amazon.returnRate}
                    onChange={updateAmazon('returnRate')}
                    suffix="%"
                    max={100}
                    helper="% of orders returned"
                    error={errors.amazonReturn}
                  />
                  <InputField
                    label="Return Cost per Return (optional)"
                    value={amazon.returnCost}
                    onChange={updateAmazon('returnCost')}
                    prefix="₹"
                    helper="Reverse shipping cost"
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#E6ECF2] overflow-hidden">
                <div className="bg-[#2874F0]/10 border-b border-[#2874F0]/20 px-5 py-3 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#2874F0]"></div>
                  <h3 className="font-700 text-[#0B1F33] text-sm">Flipkart Fees</h3>
                  <span className="ml-auto text-xs text-[#6B7280]">Flipkart Fulfilment / Self-ship</span>
                </div>
                <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label="Commission Fee"
                    value={flipkart.referralPercent}
                    onChange={updateFlipkart('referralPercent')}
                    suffix="%"
                    max={100}
                    helper="Category commission %"
                    error={errors.flipkartReferral}
                  />
                  <InputField
                    label="Fixed Fee"
                    value={flipkart.closingFee}
                    onChange={updateFlipkart('closingFee')}
                    prefix="₹"
                    helper="Fixed per order charge"
                  />
                  <InputField
                    label="Shipping Fee"
                    value={flipkart.shippingFee}
                    onChange={updateFlipkart('shippingFee')}
                    prefix="₹"
                    helper="Shipping / weight handling"
                  />
                  <InputField
                    label="Collection Fee % (optional)"
                    value={flipkart.fbaFee}
                    onChange={updateFlipkart('fbaFee')}
                    suffix="%"
                    max={100}
                    helper="% of SP if applicable"
                  />
                  <InputField
                    label="Packaging Cost (optional)"
                    value={flipkart.packagingCost}
                    onChange={updateFlipkart('packagingCost')}
                    prefix="₹"
                  />
                  <InputField
                    label="GST on Fees"
                    value={flipkart.gstPercent}
                    onChange={updateFlipkart('gstPercent')}
                    suffix="%"
                    max={100}
                    helper="Typically 18%"
                    error={errors.flipkartGST}
                  />
                  <InputField
                    label="Return Rate (optional)"
                    value={flipkart.returnRate}
                    onChange={updateFlipkart('returnRate')}
                    suffix="%"
                    max={100}
                    helper="% of orders returned"
                    error={errors.flipkartReturn}
                  />
                  <InputField
                    label="Return Cost per Return (optional)"
                    value={flipkart.returnCost}
                    onChange={updateFlipkart('returnCost')}
                    prefix="₹"
                    helper="Reverse shipping cost"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleCalculate}
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#0B1F33] text-white rounded-lg font-700 text-sm hover:bg-[#0D2A47] transition-colors"
              >
                <TrendingUp size={16} />
                Compare Profit
              </button>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#D1D9E0] text-[#374151] rounded-lg font-600 text-sm hover:bg-[#F7F9FC] transition-colors"
              >
                <RotateCcw size={15} />
                Reset
              </button>
            </div>

            {Object.keys(errors).length > 0 && (
              <div className="mt-4 flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                <AlertCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-600">Please fix the highlighted fields before comparing.</p>
              </div>
            )}
          </div>
        </section>

        {results && (
          <section className="py-10 bg-[#F7F9FC] border-b border-[#E6ECF2]">
            <div className="max-w-5xl mx-auto px-6">
              <div className="flex items-center gap-3 mb-6">
                <CheckCircle size={22} className="text-emerald-500" />
                <h2 className="text-2xl font-800 text-[#0B1F33]">Comparison Results</h2>
              </div>

              {winner && (
                <div className={`mb-6 p-5 rounded-xl border flex items-start gap-4 ${
                  winner === 'amazon'
                    ? 'bg-[#FFF8EE] border-[#FF9900]/30'
                    : winner === 'flipkart'
                    ? 'bg-[#EEF4FF] border-[#2874F0]/30'
                    : 'bg-[#F0FFF4] border-emerald-200'
                }`}>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    winner === 'amazon' ? 'bg-[#FF9900]/20' : winner === 'flipkart' ? 'bg-[#2874F0]/20' : 'bg-emerald-100'
                  }`}>
                    <TrendingUp size={18} className={winner === 'amazon' ? 'text-[#FF9900]' : winner === 'flipkart' ? 'text-[#2874F0]' : 'text-emerald-600'} />
                  </div>
                  <div>
                    {winner === 'tie' ? (
                      <p className="font-700 text-[#0B1F33]">Both platforms give equal net profit for this product.</p>
                    ) : (
                      <>
                        <p className="font-700 text-[#0B1F33]">
                          {winner === 'amazon' ? 'Amazon' : 'Flipkart'} gives higher net profit for this product.
                        </p>
                        <p className="text-sm text-[#4B5563] mt-1">
                          Profit advantage:{' '}
                          <span className="font-700 text-[#0B1F33]">
                            {fmt(Math.abs(results.amazon.netProfit - results.flipkart.netProfit))} per unit
                          </span>
                          {' '}({fmtPct(Math.abs(results.amazon.netMarginPercent - results.flipkart.netMarginPercent))} margin difference)
                        </p>
                      </>
                    )}
                  </div>
                </div>
              )}

              <div className="bg-white rounded-2xl border border-[#E6ECF2] overflow-hidden mb-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-[#F7F9FC] border-b border-[#E6ECF2]">
                        <th className="py-3 px-4 text-left text-xs font-700 text-[#6B7280] uppercase tracking-wide w-2/5">Metric</th>
                        <th className="py-3 px-4 text-right text-xs font-700 text-[#6B7280] uppercase tracking-wide">
                          <span className="flex items-center justify-end gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#FF9900] inline-block"></span>
                            Amazon
                          </span>
                        </th>
                        <th className="py-3 px-4 text-right text-xs font-700 text-[#6B7280] uppercase tracking-wide">
                          <span className="flex items-center justify-end gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#2874F0] inline-block"></span>
                            Flipkart
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <ResultRow
                        label="Net Profit per Unit"
                        amazon={results.amazon.netProfit}
                        flipkart={results.flipkart.netProfit}
                        highlight
                        winner={profitWinner(results.amazon.netProfit, results.flipkart.netProfit)}
                      />
                      <ResultRow
                        label="Net Margin %"
                        amazon={results.amazon.netMarginPercent}
                        flipkart={results.flipkart.netMarginPercent}
                        isPercent
                        winner={profitWinner(results.amazon.netMarginPercent, results.flipkart.netMarginPercent)}
                      />
                      <ResultRow
                        label="Total Fees & Charges"
                        amazon={results.amazon.totalPlatformCost}
                        flipkart={results.flipkart.totalPlatformCost}
                        winner={feesWinner(results.amazon.totalPlatformCost, results.flipkart.totalPlatformCost)}
                      />
                      <ResultRow
                        label="GST on Fees"
                        amazon={results.amazon.gstOnFees}
                        flipkart={results.flipkart.gstOnFees}
                        winner={feesWinner(results.amazon.gstOnFees, results.flipkart.gstOnFees)}
                      />
                      <ResultRow
                        label="Expected Return Impact"
                        amazon={results.amazon.returnImpact}
                        flipkart={results.flipkart.returnImpact}
                        winner={feesWinner(results.amazon.returnImpact, results.flipkart.returnImpact)}
                      />
                      <ResultRow
                        label="Break-Even Selling Price (approx)"
                        amazon={results.amazon.breakEvenPrice}
                        flipkart={results.flipkart.breakEvenPrice}
                        winner={feesWinner(results.amazon.breakEvenPrice, results.flipkart.breakEvenPrice)}
                      />
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-white rounded-xl border border-[#E6ECF2] p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF9900]"></span>
                    <p className="font-700 text-[#0B1F33] text-sm">Amazon Fee Breakdown</p>
                  </div>
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between"><span className="text-[#6B7280]">Referral Fee</span><span className="font-600 text-[#0B1F33]">{fmt(results.amazon.referralFee)}</span></div>
                    <div className="flex justify-between"><span className="text-[#6B7280]">Other Fees (pre-GST)</span><span className="font-600 text-[#0B1F33]">{fmt(results.amazon.feesBeforeGST - results.amazon.referralFee)}</span></div>
                    <div className="flex justify-between"><span className="text-[#6B7280]">GST on Fees (18%)</span><span className="font-600 text-[#0B1F33]">{fmt(results.amazon.gstOnFees)}</span></div>
                    <div className="flex justify-between"><span className="text-[#6B7280]">Return Impact</span><span className="font-600 text-[#0B1F33]">{fmt(results.amazon.returnImpact)}</span></div>
                    <div className="flex justify-between pt-1.5 border-t border-[#E6ECF2]"><span className="font-700 text-[#0B1F33]">Total Platform Cost</span><span className="font-700 text-[#0B1F33]">{fmt(results.amazon.totalPlatformCost)}</span></div>
                  </div>
                </div>
                <div className="bg-white rounded-xl border border-[#E6ECF2] p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#2874F0]"></span>
                    <p className="font-700 text-[#0B1F33] text-sm">Flipkart Fee Breakdown</p>
                  </div>
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between"><span className="text-[#6B7280]">Commission Fee</span><span className="font-600 text-[#0B1F33]">{fmt(results.flipkart.referralFee)}</span></div>
                    <div className="flex justify-between"><span className="text-[#6B7280]">Other Fees (pre-GST)</span><span className="font-600 text-[#0B1F33]">{fmt(results.flipkart.feesBeforeGST - results.flipkart.referralFee)}</span></div>
                    <div className="flex justify-between"><span className="text-[#6B7280]">GST on Fees (18%)</span><span className="font-600 text-[#0B1F33]">{fmt(results.flipkart.gstOnFees)}</span></div>
                    <div className="flex justify-between"><span className="text-[#6B7280]">Return Impact</span><span className="font-600 text-[#0B1F33]">{fmt(results.flipkart.returnImpact)}</span></div>
                    <div className="flex justify-between pt-1.5 border-t border-[#E6ECF2]"><span className="font-700 text-[#0B1F33]">Total Platform Cost</span><span className="font-700 text-[#0B1F33]">{fmt(results.flipkart.totalPlatformCost)}</span></div>
                  </div>
                </div>
              </div>

              <div className="bg-[#0B1F33] rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
                <div>
                  <p className="font-700 text-white mb-1">Want us to optimise your marketplace profit?</p>
                  <p className="text-[#A0B4C8] text-sm">We help sellers improve contribution margin and scale profitably across marketplaces.</p>
                </div>
                <a
                  href="/contact"
                  onClick={e => { e.preventDefault(); navigate('/contact'); }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#0B1F33] rounded-lg font-700 text-sm hover:bg-[#EFF4FA] transition-colors whitespace-nowrap flex-shrink-0"
                >
                  Talk to EcomGrow
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </section>
        )}

        <section className="py-14 bg-white border-b border-[#E6ECF2]">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">How We Calculate</h2>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-6">
              All calculations are transparent and based on the inputs you provide. No hidden assumptions. Here is the exact formula used for both platforms.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                {
                  platform: 'Amazon',
                  color: '#FF9900',
                  steps: [
                    'Referral Fee = Selling Price × Referral %',
                    'Fees Before GST = Referral + Closing + Shipping + FBA + Packaging',
                    'GST on Fees = Fees Before GST × GST %',
                    'Return Impact = Return Rate % × Return Cost per Return',
                    'Total Platform Cost = Fees Before GST + GST + Return Impact',
                    'Net Profit = Selling Price − Product Cost − Total Platform Cost',
                    'Net Margin % = Net Profit ÷ Selling Price × 100',
                  ],
                },
                {
                  platform: 'Flipkart',
                  color: '#2874F0',
                  steps: [
                    'Commission Fee = Selling Price × Commission %',
                    'Collection Fee = Selling Price × Collection Fee %',
                    'Fees Before GST = Commission + Fixed Fee + Shipping + Collection + Packaging',
                    'GST on Fees = Fees Before GST × GST %',
                    'Return Impact = Return Rate % × Return Cost per Return',
                    'Total Platform Cost = Fees Before GST + GST + Return Impact',
                    'Net Profit = Selling Price − Product Cost − Total Platform Cost',
                  ],
                },
              ].map((p, i) => (
                <div key={i} className="bg-[#F7F9FC] rounded-xl border border-[#E6ECF2] p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: p.color }}></span>
                    <p className="font-700 text-[#0B1F33] text-sm">{p.platform} Formula</p>
                  </div>
                  <ol className="space-y-2">
                    {p.steps.map((s, j) => (
                      <li key={j} className="flex gap-2 text-xs text-[#4B5563] leading-relaxed">
                        <span className="font-700 text-[#0B1F33] flex-shrink-0">{j + 1}.</span>
                        <span className="font-mono">{s}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-start gap-2 text-xs text-[#6B7280] bg-[#F7F9FC] rounded-lg p-3 border border-[#E6ECF2]">
              <Info size={14} className="flex-shrink-0 mt-0.5 text-[#9CA3AF]" />
              Break-even price is calculated as: (COGS + Fixed Fees × GST multiplier) ÷ (1 − Referral Rate × GST multiplier). This is an approximation — actual break-even may vary slightly with complex fee structures.
            </div>
          </div>
        </section>

        <section className="py-14 bg-[#F7F9FC] border-b border-[#E6ECF2]">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Why This Comparison Matters for Indian Sellers</h2>
            <p className="text-[#4B5563] leading-relaxed mb-6">
              Amazon and Flipkart are the two largest ecommerce marketplaces in India, but their fee structures are fundamentally different. Selling on the wrong platform — or not knowing the difference — directly reduces your contribution margin. Ek hi product par dono platforms ke fees alag hote hain, aur agar aapne comparison nahi kiya to profit silently kam ho jaata hai.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {[
                'Amazon referral fees range from 5% to 15% depending on category, while Flipkart commissions follow a similar but distinct slab structure.',
                'Amazon FBA adds storage and fulfilment fees; Flipkart has its own fulfilment program with different weight slabs.',
                'Return rates vary by category and platform. Fashion returns are higher on Amazon; some categories see higher return rates on Flipkart.',
                'GST at 18% applies to all marketplace service fees on both platforms — this is a significant hidden cost many sellers miss.',
                'Shipping fee structures differ by weight, zone, and fulfilment mode. The same 500g product can have ₹20 to ₹40 shipping cost difference between platforms.',
                'Break-even price differs by platform — knowing this prevents sellers from listing below profitability thresholds.',
              ].map((point, i) => (
                <div key={i} className="flex gap-3 text-sm text-[#4B5563] leading-relaxed bg-white rounded-lg p-4 border border-[#E6ECF2]">
                  <CheckCircle size={16} className="text-[#0B1F33] flex-shrink-0 mt-0.5" />
                  {point}
                </div>
              ))}
            </div>

            <h3 className="text-lg font-700 text-[#0B1F33] mb-3">How to Reduce Fees on Amazon and Flipkart</h3>
            <div className="space-y-3">
              {[
                { tip: 'Optimise product packaging weight', desc: 'Reducing a product from 510g to 490g can move it to a lower weight slab, saving ₹20–40 per shipment. At 1,000 orders per month, that is ₹20,000–40,000 in savings.' },
                { tip: 'Use FBA selectively', desc: 'FBA makes sense for high-volume, small products where the fulfilment efficiency offsets storage costs. For slow-moving or bulky products, Easy Ship is often cheaper.' },
                { tip: 'Reduce return rates', desc: 'Improve product images, add size guides, set accurate category attributes, and respond quickly to negative reviews. A 3% reduction in return rate significantly improves net margin.' },
                { tip: 'Review category classification', desc: 'Some products qualify for multiple categories with different commission rates. Ensure your product is listed in the category with the most favourable rate.' },
                { tip: 'Claim GST input tax credit', desc: 'If registered under GST, you can claim input tax credit on all marketplace fees including commissions and shipping. This reduces the effective cost of fees.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-3 bg-white rounded-lg p-4 border border-[#E6ECF2]">
                  <div className="w-6 h-6 bg-[#0B1F33] text-white rounded flex items-center justify-center flex-shrink-0 text-xs font-800">{i + 1}</div>
                  <div>
                    <p className="font-700 text-[#0B1F33] text-sm mb-0.5">{item.tip}</p>
                    <p className="text-[#4B5563] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 bg-white border-b border-[#E6ECF2]">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-2xl font-800 text-[#0B1F33] mb-6">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {faqData.map((faq, i) => (
                <div key={i} className="bg-[#F7F9FC] rounded-xl border border-[#E6ECF2] overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#EFF4FA] transition-colors"
                  >
                    <span className="font-600 text-[#0B1F33] text-sm leading-snug">{faq.q}</span>
                    <ChevronRight
                      size={16}
                      className={`text-[#6B7280] flex-shrink-0 transition-transform duration-200 ${openFaq === i ? 'rotate-90' : ''}`}
                    />
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-4">
                      <p className="text-[#4B5563] text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 bg-[#F7F9FC] border-b border-[#E6ECF2]">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Other Free Calculators</h2>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-6">
              Use these individual marketplace calculators alongside this comparison tool for deeper fee analysis.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { title: 'Amazon India Profit Calculator', href: '/calculators/amazon-india-profit-calculator', desc: 'Detailed fee breakdown for Amazon India sellers.' },
                { title: 'Flipkart Seller Fee Calculator', href: '/calculators/flipkart-seller-fee-calculator', desc: 'Category-wise commission and fee calculator for Flipkart.' },
                { title: 'Meesho Profit Calculator', href: '/calculators/meesho-profit-calculator', desc: 'Net margin calculator for Meesho suppliers.' },
              ].map((c, i) => (
                <div key={i} className="bg-white rounded-xl border border-[#E6ECF2] p-4 flex flex-col">
                  <p className="font-700 text-[#0B1F33] text-sm mb-1.5">{c.title}</p>
                  <p className="text-[#4B5563] text-xs leading-relaxed flex-1 mb-3">{c.desc}</p>
                  <a
                    href={c.href}
                    onClick={e => { e.preventDefault(); navigate(c.href); }}
                    className="inline-flex items-center gap-1 text-[#0B1F33] font-600 text-xs border-b border-[#0B1F33] pb-0.5 hover:opacity-70 transition-opacity self-start"
                  >
                    Open Calculator
                    <ChevronRight size={12} />
                  </a>
                </div>
              ))}
            </div>
            <div className="mt-5">
              <a
                href="/calculators"
                onClick={e => { e.preventDefault(); navigate('/calculators'); }}
                className="inline-flex items-center gap-2 text-[#0B1F33] font-600 text-sm border-b border-[#0B1F33] pb-0.5 hover:opacity-70 transition-opacity"
              >
                View all marketplace calculators
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#0B1F33]">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-3xl lg:text-4xl font-800 text-white mb-4">
              Want us to optimise your marketplace profit?
            </h2>
            <p className="text-[#A0B4C8] text-lg mb-8">
              We help sellers improve contribution margin and scale profitably across marketplaces.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/contact"
                onClick={e => { e.preventDefault(); navigate('/contact'); }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#0B1F33] rounded-lg font-700 hover:bg-[#EFF4FA] transition-colors duration-200 text-base"
              >
                Talk to EcomGrow
                <ArrowRight size={18} />
              </a>
              <a
                href="/marketplace-comparison-tools"
                onClick={e => { e.preventDefault(); navigate('/marketplace-comparison-tools'); }}
                className="inline-flex items-center gap-2 px-8 py-4 border border-[#A0B4C8] text-[#A0B4C8] rounded-lg font-600 hover:border-white hover:text-white transition-colors duration-200 text-base"
              >
                More Comparison Tools
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
