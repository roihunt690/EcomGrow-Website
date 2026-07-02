import { useState, useCallback, useRef } from 'react';
import {
  ChevronRight, RotateCcw, ArrowRight, TrendingUp, AlertCircle,
  CheckCircle, Info, ChevronDown, Copy, Share2
} from 'lucide-react';
import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { navigate } from '../../router';

interface AmazonInputs {
  referralPercent: string;
  shippingFee: string;
  closingFee: string;
  fbaFee: string;
  packagingCost: string;
  returnRate: string;
  returnCost: string;
  gstPercent: string;
}

interface MeeshoInputs {
  commissionPercent: string;
  shippingFee: string;
  fixedFee: string;
  packagingCost: string;
  returnRate: string;
  returnCost: string;
  gstPercent: string;
}

interface CommonInputs {
  sellingPrice: string;
  productCost: string;
}

interface CalcResult {
  commissionFee: number;
  shippingFee: number;
  otherFees: number;
  feesBeforeGST: number;
  gstOnFees: number;
  returnImpact: number;
  totalPlatformCost: number;
  netProfit: number;
  netMarginPercent: number;
}

const SAMPLE: { common: CommonInputs; amazon: AmazonInputs; meesho: MeeshoInputs } = {
  common: { sellingPrice: '599', productCost: '200' },
  amazon: {
    referralPercent: '8', shippingFee: '65', closingFee: '0',
    fbaFee: '0', packagingCost: '10', returnRate: '5', returnCost: '80', gstPercent: '18',
  },
  meesho: {
    commissionPercent: '1.8', shippingFee: '0', fixedFee: '0',
    packagingCost: '10', returnRate: '18', returnCost: '55', gstPercent: '18',
  },
};

const defaultAmazon: AmazonInputs = {
  referralPercent: '', shippingFee: '', closingFee: '0',
  fbaFee: '0', packagingCost: '0', returnRate: '0', returnCost: '0', gstPercent: '18',
};

const defaultMeesho: MeeshoInputs = {
  commissionPercent: '', shippingFee: '0', fixedFee: '0',
  packagingCost: '0', returnRate: '0', returnCost: '0', gstPercent: '18',
};

const defaultCommon: CommonInputs = { sellingPrice: '', productCost: '' };

function pn(v: string): number {
  const n = parseFloat(v);
  return isNaN(n) ? 0 : n;
}

function calcAmazon(sp: number, cogs: number, inp: AmazonInputs): CalcResult {
  const commissionFee = sp * pn(inp.referralPercent) / 100;
  const shippingFee = pn(inp.shippingFee);
  const otherFees = pn(inp.closingFee) + pn(inp.fbaFee) + pn(inp.packagingCost);
  const feesBeforeGST = commissionFee + shippingFee + otherFees;
  const gstOnFees = feesBeforeGST * pn(inp.gstPercent) / 100;
  const returnImpact = (pn(inp.returnRate) / 100) * pn(inp.returnCost);
  const totalPlatformCost = feesBeforeGST + gstOnFees + returnImpact;
  const netProfit = sp - cogs - totalPlatformCost;
  const netMarginPercent = sp > 0 ? (netProfit / sp) * 100 : 0;
  return { commissionFee, shippingFee, otherFees, feesBeforeGST, gstOnFees, returnImpact, totalPlatformCost, netProfit, netMarginPercent };
}

function calcMeesho(sp: number, cogs: number, inp: MeeshoInputs): CalcResult {
  const commissionFee = sp * pn(inp.commissionPercent) / 100;
  const shippingFee = pn(inp.shippingFee);
  const otherFees = pn(inp.fixedFee) + pn(inp.packagingCost);
  const feesBeforeGST = commissionFee + shippingFee + otherFees;
  const gstOnFees = feesBeforeGST * pn(inp.gstPercent) / 100;
  const returnImpact = (pn(inp.returnRate) / 100) * pn(inp.returnCost);
  const totalPlatformCost = feesBeforeGST + gstOnFees + returnImpact;
  const netProfit = sp - cogs - totalPlatformCost;
  const netMarginPercent = sp > 0 ? (netProfit / sp) * 100 : 0;
  return { commissionFee, shippingFee, otherFees, feesBeforeGST, gstOnFees, returnImpact, totalPlatformCost, netProfit, netMarginPercent };
}

function fmt(n: number) { return '₹' + n.toFixed(2); }
function fmtPct(n: number) { return n.toFixed(2) + '%'; }

function Field({ label, value, onChange, suffix, prefix, helper, required, error, max }: {
  label: string; value: string; onChange: (v: string) => void;
  suffix?: string; prefix?: string; helper?: string; required?: boolean; error?: string; max?: number;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-600 text-[#374151]">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <div className="relative flex items-center">
        {prefix && <span className="absolute left-3 text-[#6B7280] text-sm pointer-events-none">{prefix}</span>}
        <input
          type="number"
          value={value}
          min={0}
          max={max}
          step="any"
          onChange={e => onChange(e.target.value)}
          className={`w-full border rounded-lg py-2.5 text-sm text-[#0B1F33] bg-white focus:outline-none focus:ring-2 transition-all
            ${error ? 'border-red-400 focus:ring-red-200' : 'border-[#D1D9E0] focus:ring-[#0B1F33]/10 focus:border-[#0B1F33]'}
            ${prefix ? 'pl-7' : 'pl-3'} ${suffix ? 'pr-12' : 'pr-3'}`}
          placeholder="0"
        />
        {suffix && <span className="absolute right-3 text-[#9CA3AF] text-xs pointer-events-none">{suffix}</span>}
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
      {helper && !error && <p className="text-xs text-[#9CA3AF] leading-snug">{helper}</p>}
    </div>
  );
}

function BreakdownRow({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className={`flex justify-between py-1.5 text-sm border-b border-[#F0F4F8] last:border-0 ${bold ? 'font-700 text-[#0B1F33]' : 'text-[#4B5563]'}`}>
      <span className={bold ? 'text-[#0B1F33]' : ''}>{label}</span>
      <span className={bold ? 'text-[#0B1F33]' : 'font-600 text-[#0B1F33]'}>{value}</span>
    </div>
  );
}

const faqData = [
  { q: 'What are Meesho seller charges?', a: 'Meesho charges sellers a commission fee (percentage of selling price, which varies by category — often 1% to 5%), and in most cases zero shipping fee for standard prepaid orders. However, return handling, packaging costs, and GST on fees are real costs that reduce net profit. The effective total deduction on Meesho is often 2% to 8% of selling price depending on return rate and category.' },
  { q: 'Does Meesho charge commission in all categories?', a: 'Yes, Meesho charges a commission fee across all categories, but rates differ. Fashion and lifestyle categories tend to have lower commissions (1% to 3%), while electronics and appliances may have higher rates. Meesho also periodically offers zero-commission promotions for new sellers in specific categories. Always verify the current rate in your Meesho Supplier Panel before listing.' },
  { q: 'What is Amazon referral fee in India?', a: 'Amazon India referral fees range from 2% to 15% of the selling price depending on the product category. Fashion items are typically at 8% to 15%, electronics at 5% to 8%, and grocery at 2% to 5%. The referral fee is calculated on the total selling price including any applicable shipping charges displayed to the customer.' },
  { q: 'Is GST charged on marketplace fees?', a: 'Yes. Both Amazon and Meesho charge GST at 18% on their service fees — including commission, shipping fees, and closing fees. This GST is charged to the seller on top of the base fee. Sellers who are GST registered can claim this as input tax credit (ITC) in their GST returns, which effectively reduces the net fee burden.' },
  { q: 'How do returns affect seller profit on Amazon and Meesho?', a: 'Returns reduce profit in two ways: the selling price is refunded to the customer (lost revenue), and the seller bears a reverse shipping cost. Meesho sellers typically face higher return rates (15% to 30% in fashion) compared to Amazon (5% to 12% average). This return rate difference is one of the biggest factors when comparing Meesho vs Amazon profitability for high-return categories.' },
  { q: 'How to reduce shipping costs on Amazon and Meesho?', a: 'For Amazon: reduce product weight and dimensions to move to a lower weight slab. Use FBA for high-velocity items where the per-unit fulfilment cost is lower than Easy Ship. For Meesho: Meesho offers zero shipping fees for sellers using Meesho logistics for prepaid orders, making it naturally cheaper for shipping. Focus on reducing return rates to avoid costly reverse logistics.' },
  { q: 'Which platform is better for low margin products?', a: 'Meesho can be better for low-margin products because its commission rates are lower and shipping fees are often zero for prepaid orders. However, Meesho\'s high return rates can quickly eliminate this advantage in return-prone categories like fashion or accessories. Use this calculator to model both platforms with your actual return rate assumption before deciding.' },
  { q: 'How to calculate net margin percent?', a: 'Net Margin % = (Net Profit ÷ Selling Price) × 100. Net Profit = Selling Price − Product Cost − Total Platform Fees (commission + shipping + closing + packaging + GST on fees + return impact). For example: SP ₹500, COGS ₹150, Total Fees ₹90 → Net Profit = ₹260, Net Margin = 52%.' },
  { q: 'What fees are hidden or missed by sellers?', a: 'Common missed fees: (1) GST at 18% on all marketplace service fees — adds ~18% to base fees; (2) Return shipping costs — especially on Meesho; (3) Packaging costs — often underestimated; (4) Amazon FBA storage fees for slow-moving inventory; (5) TCS (Tax Collected at Source) at 1% on payments; (6) Category-specific closing fees on Amazon. This calculator covers all material fees.' },
  { q: 'Is Meesho better for new sellers?', a: 'Meesho can be a good starting platform for new sellers because of its low commission structure and zero shipping fees for prepaid orders. However, new sellers should be aware of Meesho\'s higher return rates and cash flow cycles. Amazon offers better brand visibility and lower return rates in most categories, but requires higher initial investment in listings and advertising. The right choice depends on your product category and margin structure.' },
];

const schema = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Amazon vs Meesho Profit Calculator India | EcomGrow',
    description: 'Compare net profit, total fees, GST, and return impact on Amazon vs Meesho for the same product. Free profit calculator for Indian ecommerce sellers.',
    url: 'https://ecomgrow.in/marketplace-comparison-tools/amazon-vs-meesho-profit-calculator',
    publisher: { '@type': 'Organization', name: 'EcomGrow', url: 'https://ecomgrow.in' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Amazon vs Meesho Profit Calculator',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: 'Free online tool for Indian ecommerce sellers to compare net profit margins on Amazon vs Meesho after all fees and charges.',
    url: 'https://ecomgrow.in/marketplace-comparison-tools/amazon-vs-meesho-profit-calculator',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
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

export function AmazonVsMeeshoCalculatorPage() {
  const [common, setCommon] = useState<CommonInputs>(defaultCommon);
  const [amazon, setAmazon] = useState<AmazonInputs>(defaultAmazon);
  const [meesho, setMeesho] = useState<MeeshoInputs>(defaultMeesho);
  const [results, setResults] = useState<{ amazon: CalcResult; meesho: CalcResult } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [amazonBreakdown, setAmazonBreakdown] = useState(false);
  const [meeshoBreakdown, setMeeshoBreakdown] = useState(false);
  const [copied, setCopied] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);
  const inputsRef = useRef<HTMLDivElement>(null);

  const validate = useCallback((): boolean => {
    const errs: Record<string, string> = {};
    const sp = parseFloat(common.sellingPrice);
    const cogs = parseFloat(common.productCost);

    if (!common.sellingPrice || isNaN(sp) || sp <= 0) errs.sp = 'Enter a valid selling price greater than 0';
    if (!common.productCost || isNaN(cogs) || cogs < 0) errs.cogs = 'Enter a valid product cost (0 or more)';

    if (!amazon.referralPercent || isNaN(parseFloat(amazon.referralPercent))) errs.aRef = 'Required';
    else if (pn(amazon.referralPercent) < 0 || pn(amazon.referralPercent) > 100) errs.aRef = 'Must be 0–100';

    if (!amazon.shippingFee || isNaN(parseFloat(amazon.shippingFee))) errs.aShip = 'Required';

    if (!meesho.commissionPercent || isNaN(parseFloat(meesho.commissionPercent))) errs.mComm = 'Required';
    else if (pn(meesho.commissionPercent) < 0 || pn(meesho.commissionPercent) > 100) errs.mComm = 'Must be 0–100';

    if (pn(amazon.returnRate) < 0 || pn(amazon.returnRate) > 100) errs.aRet = 'Must be 0–100';
    if (pn(meesho.returnRate) < 0 || pn(meesho.returnRate) > 100) errs.mRet = 'Must be 0–100';
    if (pn(amazon.gstPercent) < 0 || pn(amazon.gstPercent) > 100) errs.aGst = 'Must be 0–100';
    if (pn(meesho.gstPercent) < 0 || pn(meesho.gstPercent) > 100) errs.mGst = 'Must be 0–100';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  }, [common, amazon, meesho]);

  const handleCompare = useCallback(() => {
    if (!validate()) return;
    const sp = parseFloat(common.sellingPrice);
    const cogs = parseFloat(common.productCost);
    setResults({
      amazon: calcAmazon(sp, cogs, amazon),
      meesho: calcMeesho(sp, cogs, meesho),
    });
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }, [common, amazon, meesho, validate]);

  const handleReset = () => {
    setCommon(defaultCommon);
    setAmazon(defaultAmazon);
    setMeesho(defaultMeesho);
    setResults(null);
    setErrors({});
    setShowAdvanced(false);
  };

  const loadSample = () => {
    setCommon(SAMPLE.common);
    setAmazon(SAMPLE.amazon);
    setMeesho(SAMPLE.meesho);
    setResults(null);
    setErrors({});
  };

  const copyResults = () => {
    if (!results) return;
    const sp = parseFloat(common.sellingPrice);
    const cogs = parseFloat(common.productCost);
    const text = [
      `Amazon vs Meesho Profit Comparison — EcomGrow`,
      `Selling Price: ₹${sp} | Product Cost: ₹${cogs}`,
      ``,
      `AMAZON`,
      `  Net Profit: ${fmt(results.amazon.netProfit)}`,
      `  Net Margin: ${fmtPct(results.amazon.netMarginPercent)}`,
      `  Total Fees: ${fmt(results.amazon.totalPlatformCost)}`,
      ``,
      `MEESHO`,
      `  Net Profit: ${fmt(results.meesho.netProfit)}`,
      `  Net Margin: ${fmtPct(results.meesho.netMarginPercent)}`,
      `  Total Fees: ${fmt(results.meesho.totalPlatformCost)}`,
      ``,
      `Calculate yours: https://ecomgrow.in/marketplace-comparison-tools/amazon-vs-meesho-profit-calculator`,
    ].join('\n');
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const shareWhatsApp = () => {
    if (!results) return;
    const winner = results.amazon.netProfit >= results.meesho.netProfit ? 'Amazon' : 'Meesho';
    const msg = encodeURIComponent(
      `Amazon vs Meesho Profit Comparison\n\nAmazon: ${fmt(results.amazon.netProfit)} profit (${fmtPct(results.amazon.netMarginPercent)} margin)\nMeesho: ${fmt(results.meesho.netProfit)} profit (${fmtPct(results.meesho.netMarginPercent)} margin)\n\n${winner} wins for my product!\n\nCalculate yours: https://ecomgrow.in/marketplace-comparison-tools/amazon-vs-meesho-profit-calculator`
    );
    window.open(`https://wa.me/?text=${msg}`, '_blank', 'noopener');
  };

  const setC = (k: keyof CommonInputs) => (v: string) => setCommon(p => ({ ...p, [k]: v }));
  const setA = (k: keyof AmazonInputs) => (v: string) => setAmazon(p => ({ ...p, [k]: v }));
  const setM = (k: keyof MeeshoInputs) => (v: string) => setMeesho(p => ({ ...p, [k]: v }));

  const sp = parseFloat(common.sellingPrice) || 0;
  const cogs = parseFloat(common.productCost) || 0;
  const cogsWarning = sp > 0 && cogs >= sp;

  const winner = results
    ? results.amazon.netProfit > results.meesho.netProfit ? 'amazon'
      : results.meesho.netProfit > results.amazon.netProfit ? 'meesho'
      : 'tie'
    : null;

  const pw = (a: number, m: number) => a > m ? 'amazon' : m > a ? 'meesho' : 'tie';
  const fw = (a: number, m: number) => a < m ? 'amazon' : m < a ? 'meesho' : 'tie';

  const ResultCell = ({ val, w, isBetter }: { val: string; w: 'amazon' | 'meesho' | 'tie'; isBetter: boolean }) => (
    <td className={`py-3 px-4 text-sm text-right font-600 border-b border-[#E6ECF2] ${isBetter ? 'text-emerald-600' : 'text-[#374151]'}`}>
      {val}
      {isBetter && <span className="ml-1 text-[9px] text-emerald-600 font-700 bg-emerald-50 px-1.5 py-0.5 rounded">BETTER</span>}
    </td>
  );

  const winnerMargin = results ? Math.abs(results.amazon.netMarginPercent - results.meesho.netMarginPercent) : 0;
  const winnerProfit = results ? Math.abs(results.amazon.netProfit - results.meesho.netProfit) : 0;

  const lowerMarginWarning = results && (results.amazon.netMarginPercent < 15 || results.meesho.netMarginPercent < 15);
  const highReturnWarning = results && (results.amazon.returnImpact > 20 || results.meesho.returnImpact > 20);

  return (
    <>
      <SEOHead
        title="Amazon vs Meesho Profit Calculator India | EcomGrow"
        description="Compare net profit, fees, GST and return impact on Amazon vs Meesho for the same product. Free marketplace profit calculator for Indian sellers."
        canonical="https://ecomgrow.in/marketplace-comparison-tools/amazon-vs-meesho-profit-calculator"
        keywords="amazon vs meesho profit calculator, amazon vs meesho seller fees, amazon vs meesho commission comparison, meesho seller charges calculator, compare amazon vs meesho charges, best marketplace to sell in india"
        schema={schema}
      />

      <div>
        <section className="bg-[#F7F9FC] py-16 border-b border-[#E6ECF2]">
          <div className="max-w-5xl mx-auto px-6">
            <Breadcrumb items={[
              { label: 'Marketplace Comparison Tools', href: '/marketplace-comparison-tools' },
              { label: 'Amazon vs Meesho Calculator', href: '/marketplace-comparison-tools/amazon-vs-meesho-profit-calculator' },
            ]} />
            <h1 className="text-4xl lg:text-5xl font-800 text-[#0B1F33] mb-4 leading-tight">
              Amazon vs Meesho Profit Calculator India
            </h1>
            <p className="text-lg text-[#4B5563] leading-relaxed mb-3 max-w-3xl">
              Compare your net profit, total fees, GST, and return impact on Amazon vs Meesho in seconds. Enter your product details and see which platform gives you higher margins.
            </p>
            <p className="text-sm text-[#6B7280] italic mb-8">
              Sahi marketplace choose karo, profit bachaao.
            </p>
            <button
              onClick={() => inputsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#0B1F33] text-white rounded-lg font-700 text-base hover:bg-[#0D2A47] transition-colors"
            >
              Compare Profit Now
              <ArrowRight size={18} />
            </button>
          </div>
        </section>

        <section className="py-10 bg-white border-b border-[#E6ECF2]" ref={inputsRef}>
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <div>
                <h2 className="text-2xl font-800 text-[#0B1F33] mb-1">Enter Your Product Details</h2>
                <p className="text-sm text-[#6B7280]">Required fields first. Advanced options are collapsible.</p>
              </div>
              <button
                onClick={loadSample}
                className="text-sm text-[#0B1F33] font-600 border-b border-dashed border-[#0B1F33] hover:opacity-70 transition-opacity pb-0.5"
              >
                Use sample values
              </button>
            </div>

            <div className="bg-[#F7F9FC] rounded-2xl border border-[#E6ECF2] p-5 mb-6">
              <h3 className="text-xs font-700 text-[#0B1F33] uppercase tracking-wide mb-4">Common Inputs</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Selling Price per Unit" value={common.sellingPrice} onChange={setC('sellingPrice')} prefix="₹" required helper="Price the customer pays" error={errors.sp} />
                <Field label="Product Cost per Unit (COGS)" value={common.productCost} onChange={setC('productCost')} prefix="₹" required helper="Manufacturing + landed cost" error={errors.cogs} />
              </div>
              {cogsWarning && (
                <div className="mt-3 flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2.5">
                  <AlertCircle size={14} className="text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-700">You may be in loss even before marketplace fees — product cost is equal to or higher than selling price.</p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-2xl border border-[#E6ECF2] overflow-hidden">
                <div className="bg-[#FF9900]/10 border-b border-[#FF9900]/20 px-5 py-3 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#FF9900]"></div>
                  <h3 className="font-700 text-[#0B1F33] text-sm">Amazon Fees</h3>
                  <span className="ml-auto text-xs text-[#6B7280]">Easy Ship / FBA</span>
                </div>
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Referral Fee %" value={amazon.referralPercent} onChange={setA('referralPercent')} suffix="%" max={100} required helper="Category-based %" error={errors.aRef} />
                    <Field label="Shipping / Weight Fee" value={amazon.shippingFee} onChange={setA('shippingFee')} prefix="₹" required helper="Easy Ship or FBA shipping" error={errors.aShip} />
                  </div>
                  <button
                    onClick={() => setShowAdvanced(p => !p)}
                    className="w-full flex items-center justify-between text-xs font-600 text-[#6B7280] hover:text-[#0B1F33] transition-colors py-2 border-t border-[#F0F4F8]"
                  >
                    <span>Advanced options (optional)</span>
                    <ChevronDown size={14} className={`transition-transform duration-200 ${showAdvanced ? 'rotate-180' : ''}`} />
                  </button>
                  {showAdvanced && (
                    <div className="grid grid-cols-2 gap-4 pt-1">
                      <Field label="Closing Fee" value={amazon.closingFee} onChange={setA('closingFee')} prefix="₹" helper="Fixed per-order charge" />
                      <Field label="FBA Fee" value={amazon.fbaFee} onChange={setA('fbaFee')} prefix="₹" helper="If using FBA" />
                      <Field label="Packaging Cost" value={amazon.packagingCost} onChange={setA('packagingCost')} prefix="₹" />
                      <Field label="GST on Fees" value={amazon.gstPercent} onChange={setA('gstPercent')} suffix="%" max={100} helper="Typically 18%" error={errors.aGst} />
                      <Field label="Return Rate" value={amazon.returnRate} onChange={setA('returnRate')} suffix="%" max={100} helper="% of orders returned" error={errors.aRet} />
                      <Field label="Return Cost / Return" value={amazon.returnCost} onChange={setA('returnCost')} prefix="₹" helper="Reverse shipping cost" />
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#E6ECF2] overflow-hidden">
                <div className="bg-[#F43397]/10 border-b border-[#F43397]/20 px-5 py-3 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#F43397]"></div>
                  <h3 className="font-700 text-[#0B1F33] text-sm">Meesho Fees</h3>
                  <span className="ml-auto text-xs text-[#6B7280]">Meesho Logistics</span>
                </div>
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Commission %" value={meesho.commissionPercent} onChange={setM('commissionPercent')} suffix="%" max={100} required helper="Category commission %" error={errors.mComm} />
                    <Field label="Shipping Fee" value={meesho.shippingFee} onChange={setM('shippingFee')} prefix="₹" helper="Often ₹0 for prepaid orders" />
                  </div>
                  <button
                    onClick={() => setShowAdvanced(p => !p)}
                    className="w-full flex items-center justify-between text-xs font-600 text-[#6B7280] hover:text-[#0B1F33] transition-colors py-2 border-t border-[#F0F4F8]"
                  >
                    <span>Advanced options (optional)</span>
                    <ChevronDown size={14} className={`transition-transform duration-200 ${showAdvanced ? 'rotate-180' : ''}`} />
                  </button>
                  {showAdvanced && (
                    <div className="grid grid-cols-2 gap-4 pt-1">
                      <Field label="Fixed Fee" value={meesho.fixedFee} onChange={setM('fixedFee')} prefix="₹" helper="Fixed per-order charge" />
                      <Field label="Packaging Cost" value={meesho.packagingCost} onChange={setM('packagingCost')} prefix="₹" />
                      <Field label="GST on Fees" value={meesho.gstPercent} onChange={setM('gstPercent')} suffix="%" max={100} helper="Typically 18%" error={errors.mGst} />
                      <div />
                      <Field label="Return Rate" value={meesho.returnRate} onChange={setM('returnRate')} suffix="%" max={100} helper="% of orders returned" error={errors.mRet} />
                      <Field label="Return Cost / Return" value={meesho.returnCost} onChange={setM('returnCost')} prefix="₹" helper="Reverse shipping cost" />
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <button
                onClick={handleCompare}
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
          <section className="py-10 bg-[#F7F9FC] border-b border-[#E6ECF2]" ref={resultsRef}>
            <div className="max-w-5xl mx-auto px-6">
              <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <CheckCircle size={22} className="text-emerald-500" />
                  <h2 className="text-2xl font-800 text-[#0B1F33]">Comparison Results</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={copyResults}
                    className="inline-flex items-center gap-1.5 text-xs font-600 text-[#374151] border border-[#D1D9E0] rounded-lg px-3 py-2 hover:bg-white transition-colors"
                  >
                    <Copy size={13} />
                    {copied ? 'Copied!' : 'Copy Results'}
                  </button>
                  <button
                    onClick={shareWhatsApp}
                    className="inline-flex items-center gap-1.5 text-xs font-600 text-white bg-[#25D366] rounded-lg px-3 py-2 hover:bg-[#1ebe5d] transition-colors"
                  >
                    <Share2 size={13} />
                    Share on WhatsApp
                  </button>
                </div>
              </div>

              {winner && (
                <div className={`mb-5 p-5 rounded-xl border flex items-start gap-4 ${
                  winner === 'amazon' ? 'bg-[#FFF8EE] border-[#FF9900]/30'
                    : winner === 'meesho' ? 'bg-[#FFF0F7] border-[#F43397]/30'
                    : 'bg-[#F0FFF4] border-emerald-200'
                }`}>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    winner === 'amazon' ? 'bg-[#FF9900]/20'
                      : winner === 'meesho' ? 'bg-[#F43397]/20'
                      : 'bg-emerald-100'
                  }`}>
                    <TrendingUp size={18} className={
                      winner === 'amazon' ? 'text-[#FF9900]'
                        : winner === 'meesho' ? 'text-[#F43397]'
                        : 'text-emerald-600'
                    } />
                  </div>
                  <div>
                    {winner === 'tie'
                      ? <p className="font-700 text-[#0B1F33]">Both platforms give equal net profit for this product.</p>
                      : <>
                          <p className="font-700 text-[#0B1F33] text-base">
                            {winner === 'amazon' ? 'Amazon' : 'Meesho'} gives higher net profit for this product.
                          </p>
                          <p className="text-sm text-[#4B5563] mt-1">
                            Profit advantage: <span className="font-700 text-[#0B1F33]">{fmt(winnerProfit)} per unit</span>
                            {' '}({fmtPct(winnerMargin)} margin difference)
                          </p>
                        </>
                    }
                  </div>
                </div>
              )}

              <div className="bg-white rounded-2xl border border-[#E6ECF2] overflow-hidden mb-5">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-[#F7F9FC] border-b border-[#E6ECF2]">
                        <th className="py-3 px-4 text-left text-xs font-700 text-[#6B7280] uppercase tracking-wide w-2/5">Metric</th>
                        <th className="py-3 px-4 text-right text-xs font-700 text-[#6B7280] uppercase tracking-wide">
                          <span className="flex items-center justify-end gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#FF9900] inline-block"></span>Amazon
                          </span>
                        </th>
                        <th className="py-3 px-4 text-right text-xs font-700 text-[#6B7280] uppercase tracking-wide">
                          <span className="flex items-center justify-end gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#F43397] inline-block"></span>Meesho
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { label: 'Net Profit per Unit', av: fmt(results.amazon.netProfit), mv: fmt(results.meesho.netProfit), w: pw(results.amazon.netProfit, results.meesho.netProfit), highlight: true },
                        { label: 'Net Margin %', av: fmtPct(results.amazon.netMarginPercent), mv: fmtPct(results.meesho.netMarginPercent), w: pw(results.amazon.netMarginPercent, results.meesho.netMarginPercent), highlight: false },
                        { label: 'Total Fees & Charges', av: fmt(results.amazon.totalPlatformCost), mv: fmt(results.meesho.totalPlatformCost), w: fw(results.amazon.totalPlatformCost, results.meesho.totalPlatformCost), highlight: false },
                        { label: 'GST on Fees', av: fmt(results.amazon.gstOnFees), mv: fmt(results.meesho.gstOnFees), w: fw(results.amazon.gstOnFees, results.meesho.gstOnFees), highlight: false },
                        { label: 'Expected Return Impact', av: fmt(results.amazon.returnImpact), mv: fmt(results.meesho.returnImpact), w: fw(results.amazon.returnImpact, results.meesho.returnImpact), highlight: false },
                      ].map((row, i) => (
                        <tr key={i} className={row.highlight ? 'bg-[#F0F7FF]' : ''}>
                          <td className="py-3 px-4 text-sm text-[#374151] font-500 border-b border-[#E6ECF2]">{row.label}</td>
                          <ResultCell val={row.av} w={row.w} isBetter={row.w === 'amazon'} />
                          <ResultCell val={row.mv} w={row.w} isBetter={row.w === 'meesho'} />
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                {[
                  {
                    platform: 'Amazon', color: '#FF9900', isOpen: amazonBreakdown,
                    toggle: () => setAmazonBreakdown(p => !p),
                    r: results.amazon, commLabel: 'Referral Fee',
                  },
                  {
                    platform: 'Meesho', color: '#F43397', isOpen: meeshoBreakdown,
                    toggle: () => setMeeshoBreakdown(p => !p),
                    r: results.meesho, commLabel: 'Commission Fee',
                  },
                ].map((p, i) => (
                  <div key={i} className="bg-white rounded-xl border border-[#E6ECF2] overflow-hidden">
                    <button
                      onClick={p.toggle}
                      className="w-full flex items-center justify-between gap-2 px-4 py-3 hover:bg-[#F7F9FC] transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ background: p.color }}></span>
                        <span className="font-700 text-[#0B1F33] text-sm">{p.platform} Breakdown</span>
                      </div>
                      <ChevronDown size={15} className={`text-[#6B7280] transition-transform duration-200 ${p.isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {p.isOpen && (
                      <div className="px-4 pb-4">
                        <BreakdownRow label={p.commLabel} value={fmt(p.r.commissionFee)} />
                        <BreakdownRow label="Shipping Fee" value={fmt(p.r.shippingFee)} />
                        <BreakdownRow label="Other Fees (pre-GST)" value={fmt(p.r.otherFees)} />
                        <BreakdownRow label="GST on Fees" value={fmt(p.r.gstOnFees)} />
                        <BreakdownRow label="Return Impact" value={fmt(p.r.returnImpact)} />
                        <BreakdownRow label="Total Platform Cost" value={fmt(p.r.totalPlatformCost)} bold />
                        <BreakdownRow label="Net Profit" value={fmt(p.r.netProfit)} bold />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {(lowerMarginWarning || highReturnWarning) && (
                <div className="mb-5 p-4 bg-amber-50 border border-amber-200 rounded-xl space-y-1.5">
                  <p className="text-xs font-700 text-amber-800 uppercase tracking-wide mb-2">Action Tips</p>
                  {lowerMarginWarning && (
                    <div className="flex items-start gap-2 text-sm text-amber-700">
                      <Info size={14} className="flex-shrink-0 mt-0.5" />
                      Margin is below 15% on one or both platforms — review your pricing and shipping fee inputs.
                    </div>
                  )}
                  {highReturnWarning && (
                    <div className="flex items-start gap-2 text-sm text-amber-700">
                      <Info size={14} className="flex-shrink-0 mt-0.5" />
                      Return impact is high — check product quality, listing accuracy, and size/specification descriptions.
                    </div>
                  )}
                </div>
              )}

              <div className="bg-[#F7F9FC] rounded-xl border border-[#E6ECF2] p-5 mb-5">
                <p className="text-xs font-700 text-[#0B1F33] uppercase tracking-wide mb-2">Want a free profit and fee audit?</p>
                <p className="text-sm text-[#4B5563] mb-3">Share your details and we will send a quick margin improvement plan.</p>
                <a
                  href="/contact"
                  onClick={e => { e.preventDefault(); navigate('/contact'); }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1F33] text-white rounded-lg font-600 text-sm hover:bg-[#0D2A47] transition-colors"
                >
                  Get Free Audit
                  <ArrowRight size={14} />
                </a>
              </div>

              <div className="flex flex-wrap gap-4 text-xs text-[#6B7280]">
                {['Built by EcomGrow ecommerce team', '200+ brands optimised', 'Profit-first approach'].map((t, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <CheckCircle size={12} className="text-emerald-500" />
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="py-14 bg-white border-b border-[#E6ECF2]">
          <div className="max-w-5xl mx-auto px-6 space-y-10">
            <div>
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Why Compare Amazon vs Meesho Profit?</h2>
              <p className="text-[#4B5563] leading-relaxed mb-4">
                Amazon and Meesho are fundamentally different marketplaces. Amazon targets metro buyers with higher purchasing power and charges referral fees starting at 2% going up to 15%, plus shipping, FBA, and closing fees. Meesho targets Tier 2 and Tier 3 India with a low-commission model and typically zero shipping fees for prepaid orders — but compensates with significantly higher return rates, especially in fashion categories.
              </p>
              <p className="text-[#4B5563] leading-relaxed mb-4">
                Many sellers list on Meesho assuming zero or near-zero fees means higher profit. The reality is more nuanced. A 20% return rate on a ₹300 product with ₹50 reverse shipping can eliminate the entire commission saving and more. This tool makes those trade-offs visible.
              </p>
              <p className="text-[#4B5563] leading-relaxed">
                Har seller ka product alag hai. Commission rates, return rates, aur shipping costs sab alag hote hain. Isliye generic advice nahi, real calculation zaroori hai. Yahi ye tool karta hai.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Amazon vs Meesho Fees Explained in Simple Words</h2>
              <p className="text-[#4B5563] leading-relaxed mb-4">
                Both platforms charge fees in multiple layers. Here is how each works:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#F7F9FC]">
                      <th className="text-left px-4 py-3 font-700 text-[#0B1F33] border border-[#E6ECF2]">Fee Type</th>
                      <th className="text-left px-4 py-3 font-700 text-[#0B1F33] border border-[#E6ECF2]">Amazon</th>
                      <th className="text-left px-4 py-3 font-700 text-[#0B1F33] border border-[#E6ECF2]">Meesho</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Commission', '2%–15% of SP', '1%–5% of SP'],
                      ['Shipping', '₹35–₹120 (weight-based)', '₹0 for prepaid (mostly)'],
                      ['Closing Fee', '₹0–₹25 (category-based)', 'Usually ₹0'],
                      ['GST on Fees', '18% on all fees', '18% on all fees'],
                      ['Return Rate (avg)', '5%–12%', '15%–30% (fashion)'],
                      ['FBA / Fulfilment', 'Optional, adds cost', 'Meesho Logistics'],
                    ].map(([type, az, mees], i) => (
                      <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}>
                        <td className="px-4 py-2.5 font-600 text-[#0B1F33] border border-[#E6ECF2]">{type}</td>
                        <td className="px-4 py-2.5 text-[#4B5563] border border-[#E6ECF2]">{az}</td>
                        <td className="px-4 py-2.5 text-[#4B5563] border border-[#E6ECF2]">{mees}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">How to Use This Calculator</h2>
              <ol className="space-y-3">
                {[
                  'Enter your selling price and product cost in the Common Inputs section.',
                  'Enter Amazon referral fee percentage for your category and your expected shipping fee.',
                  'Enter Meesho commission percentage and shipping fee (usually ₹0 for prepaid orders).',
                  'Click Advanced Options to add return rates, GST, FBA fees, or packaging costs if needed.',
                  'Click Compare Profit. Results appear instantly with a winner banner and detailed breakdown.',
                  'Use Copy Results or Share on WhatsApp to save or share your comparison.',
                ].map((step, i) => (
                  <li key={i} className="flex gap-3 text-[#4B5563] leading-relaxed">
                    <span className="w-6 h-6 bg-[#0B1F33] text-white rounded flex items-center justify-center flex-shrink-0 text-xs font-800">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Example Calculation</h2>
              <p className="text-[#4B5563] leading-relaxed mb-4">
                Let us compare a ₹599 product with ₹200 product cost, sold on both platforms.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#F7F9FC]">
                      <th className="text-left px-4 py-3 font-700 text-[#0B1F33] border border-[#E6ECF2]">Item</th>
                      <th className="text-right px-4 py-3 font-700 text-[#0B1F33] border border-[#E6ECF2]">
                        <span className="flex items-center justify-end gap-1.5"><span className="w-2 h-2 rounded-full bg-[#FF9900] inline-block"></span>Amazon</span>
                      </th>
                      <th className="text-right px-4 py-3 font-700 text-[#0B1F33] border border-[#E6ECF2]">
                        <span className="flex items-center justify-end gap-1.5"><span className="w-2 h-2 rounded-full bg-[#F43397] inline-block"></span>Meesho</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Selling Price', '₹599', '₹599'],
                      ['Product Cost', '₹200', '₹200'],
                      ['Commission / Referral (8% / 1.8%)', '₹47.92', '₹10.78'],
                      ['Shipping Fee', '₹65', '₹0'],
                      ['Packaging Cost', '₹10', '₹10'],
                      ['GST on Fees (18%)', '₹22.13', '₹1.94'],
                      ['Return Impact (5% × ₹80 / 18% × ₹55)', '₹4.00', '₹9.90'],
                      ['Total Platform Cost', '₹149.05', '₹32.62'],
                      ['Net Profit', '₹249.95', '₹366.38'],
                      ['Net Margin %', '41.7%', '61.2%'],
                    ].map(([item, az, mees], i) => (
                      <tr key={i} className={i >= 8 ? 'bg-[#F0FFF4] font-700' : i % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}>
                        <td className="px-4 py-2.5 text-[#0B1F33] border border-[#E6ECF2]">{item}</td>
                        <td className="px-4 py-2.5 text-right text-[#4B5563] border border-[#E6ECF2]">{az}</td>
                        <td className="px-4 py-2.5 text-right text-[#4B5563] border border-[#E6ECF2]">{mees}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-[#6B7280]">In this example, Meesho wins — but only because return rate is moderate. If Meesho return rate rises to 30%, the return impact becomes ₹16.50 and the advantage shrinks. Use your actual return rate for accurate results.</p>
            </div>

            <div>
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Tips to Increase Profit on Amazon and Meesho</h2>
              <div className="space-y-3">
                {[
                  { tip: 'Reduce return rate on Meesho', desc: 'High returns are the biggest profit killer on Meesho. Improve product images, add accurate size charts, write clear product descriptions, and respond to customer queries before disputes arise.' },
                  { tip: 'Optimise product weight for Amazon', desc: 'Amazon weight slabs are ₹35 for under 500g, ₹45 for 500g to 1kg, and more beyond. Reducing packaging to hit a lower slab saves ₹10–20 per shipment. At 1,000 orders per month, that is ₹10,000–20,000 saved.' },
                  { tip: 'Claim GST input tax credit', desc: 'If you are GST registered, claim ITC on all marketplace fees — commission, shipping, FBA. This reduces the effective fee burden on both platforms by approximately 18%.' },
                  { tip: 'Use Meesho for price-sensitive SKUs', desc: 'Meesho\'s low-commission + zero-shipping model works best for low-ticket, high-volume, low-return products. Use Amazon for premium products where buyer quality and intent is higher.' },
                  { tip: 'Review category classification', desc: 'Some products qualify for multiple categories with different commission slabs on both Amazon and Meesho. Double-check your product is classified in the most favourable category.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3 bg-[#F7F9FC] rounded-lg p-4 border border-[#E6ECF2]">
                    <div className="w-6 h-6 bg-[#0B1F33] text-white rounded flex items-center justify-center flex-shrink-0 text-xs font-800">{i + 1}</div>
                    <div>
                      <p className="font-700 text-[#0B1F33] text-sm mb-0.5">{item.tip}</p>
                      <p className="text-[#4B5563] text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Common Mistakes Sellers Make</h2>
              <ul className="space-y-3">
                {[
                  'Ignoring GST at 18% on all marketplace fees — this adds ~18% to every fee item and is the most commonly missed cost.',
                  'Not accounting for return costs on Meesho — many sellers enter ₹0 return cost because Meesho\'s forward shipping is free, not realising reverse logistics still costs money.',
                  'Comparing platforms only on commission rate without including shipping, return rates, and order volume differences.',
                  'Using the same pricing on both platforms without adjusting for different cost structures — a product priced for Amazon margins may be unprofitable on Meesho after returns.',
                  'Assuming low commission = high profit. Meesho\'s 1.8% commission sounds great until a 25% return rate is factored in.',
                ].map((mistake, i) => (
                  <li key={i} className="flex gap-3 text-sm text-[#4B5563] leading-relaxed bg-[#FFF8EE] rounded-lg p-3 border border-amber-100">
                    <AlertCircle size={15} className="text-amber-500 flex-shrink-0 mt-0.5" />
                    {mistake}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex flex-wrap gap-4">
                {[
                  { title: 'Amazon vs Flipkart Calculator', href: '/marketplace-comparison-tools/amazon-vs-flipkart-profit-calculator' },
                  { title: 'Amazon India Profit Calculator', href: '/calculators/amazon-india-profit-calculator' },
                  { title: 'Meesho Profit Calculator', href: '/calculators/meesho-profit-calculator' },
                  { title: 'All Comparison Tools', href: '/marketplace-comparison-tools' },
                  { title: 'All Calculators', href: '/calculators' },
                ].map((link, i) => (
                  <a
                    key={i}
                    href={link.href}
                    onClick={e => { e.preventDefault(); navigate(link.href); }}
                    className="inline-flex items-center gap-1.5 text-sm text-[#0B1F33] font-600 border-b border-[#0B1F33] pb-0.5 hover:opacity-70 transition-opacity"
                  >
                    {link.title}
                    <ChevronRight size={13} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 bg-[#F7F9FC] border-b border-[#E6ECF2]">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-2xl font-800 text-[#0B1F33] mb-6">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {faqData.map((faq, i) => (
                <div key={i} className="bg-white rounded-xl border border-[#E6ECF2] overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#F7F9FC] transition-colors"
                  >
                    <span className="font-600 text-[#0B1F33] text-sm leading-snug">{faq.q}</span>
                    <ChevronDown size={15} className={`text-[#6B7280] flex-shrink-0 transition-transform duration-200 ${openFaq === i ? 'rotate-180' : ''}`} />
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

        <section className="py-20 bg-[#0B1F33]">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-3xl lg:text-4xl font-800 text-white mb-4">
              Want us to optimise your marketplace profit?
            </h2>
            <p className="text-[#A0B4C8] text-lg mb-8">
              We help sellers improve contribution margin and scale profitably across Amazon, Meesho, and Flipkart.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/contact"
                onClick={e => { e.preventDefault(); navigate('/contact'); }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#0B1F33] rounded-lg font-700 hover:bg-[#EFF4FA] transition-colors text-base"
              >
                Talk to EcomGrow
                <ArrowRight size={18} />
              </a>
              <a
                href="/marketplace-comparison-tools"
                onClick={e => { e.preventDefault(); navigate('/marketplace-comparison-tools'); }}
                className="inline-flex items-center gap-2 px-8 py-4 border border-[#A0B4C8] text-[#A0B4C8] rounded-lg font-600 hover:border-white hover:text-white transition-colors text-base"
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
