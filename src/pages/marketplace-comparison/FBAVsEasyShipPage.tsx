import { useState, useCallback, useRef } from 'react';
import {
  ChevronRight, RotateCcw, TrendingUp, AlertCircle,
  CheckCircle, Info, ChevronDown, Copy, Share2, ArrowRight, Package
} from 'lucide-react';
import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { navigate } from '../../router';

interface CommonInputs {
  sellingPrice: string;
  productCost: string;
  referralPercent: string;
  gstPercent: string;
  returnRate: string;
  returnCost: string;
}

interface FBAInputs {
  fulfillmentFee: string;
  shippingFee: string;
  packagingCost: string;
  monthlyStorageFee: string;
  storageMonths: string;
  inboundShippingCost: string;
  removalFee: string;
  pickPackFee: string;
}

interface EasyShipInputs {
  shippingFee: string;
  closingFee: string;
  packagingCost: string;
  selfShippingCost: string;
  warehouseHandlingCost: string;
}

interface CalcResult {
  referralFee: number;
  shippingFee: number;
  closingOrFulfillmentFee: number;
  packagingCost: number;
  pickPackFee: number;
  storageCost: number;
  inboundShipping: number;
  removalFee: number;
  selfShipping: number;
  warehouseHandling: number;
  feesBeforeGST: number;
  gstOnFees: number;
  returnImpact: number;
  totalCost: number;
  netProfit: number;
  netMarginPercent: number;
}

const defaultCommon: CommonInputs = {
  sellingPrice: '', productCost: '', referralPercent: '',
  gstPercent: '18', returnRate: '0', returnCost: '0',
};
const defaultFBA: FBAInputs = {
  fulfillmentFee: '', shippingFee: '', packagingCost: '0',
  monthlyStorageFee: '0', storageMonths: '0', inboundShippingCost: '0',
  removalFee: '0', pickPackFee: '0',
};
const defaultEasyShip: EasyShipInputs = {
  shippingFee: '', closingFee: '0', packagingCost: '0',
  selfShippingCost: '0', warehouseHandlingCost: '0',
};

const SAMPLE = {
  common: { sellingPrice: '999', productCost: '350', referralPercent: '8', gstPercent: '18', returnRate: '10', returnCost: '75' },
  fba: { fulfillmentFee: '55', shippingFee: '0', packagingCost: '0', monthlyStorageFee: '8', storageMonths: '2', inboundShippingCost: '12', removalFee: '0', pickPackFee: '0' },
  easyShip: { shippingFee: '65', closingFee: '10', packagingCost: '18', selfShippingCost: '0', warehouseHandlingCost: '0' },
};

function pn(v: string): number {
  const n = parseFloat(v);
  return isNaN(n) ? 0 : n;
}

function calcFBA(sp: number, cogs: number, c: CommonInputs, f: FBAInputs): CalcResult {
  const referralFee = sp * pn(c.referralPercent) / 100;
  const storageCost = pn(f.monthlyStorageFee) * pn(f.storageMonths);
  const feesBeforeGST = referralFee + pn(f.fulfillmentFee) + pn(f.shippingFee) + pn(f.packagingCost) +
    pn(f.pickPackFee) + storageCost + pn(f.inboundShippingCost) + pn(f.removalFee);
  const gstOnFees = feesBeforeGST * pn(c.gstPercent) / 100;
  const returnImpact = pn(c.returnRate) / 100 * pn(c.returnCost);
  const totalCost = feesBeforeGST + gstOnFees + returnImpact;
  const netProfit = sp - cogs - totalCost;
  const netMarginPercent = sp > 0 ? (netProfit / sp) * 100 : 0;
  return {
    referralFee, shippingFee: pn(f.shippingFee),
    closingOrFulfillmentFee: pn(f.fulfillmentFee),
    packagingCost: pn(f.packagingCost), pickPackFee: pn(f.pickPackFee),
    storageCost, inboundShipping: pn(f.inboundShippingCost),
    removalFee: pn(f.removalFee), selfShipping: 0, warehouseHandling: 0,
    feesBeforeGST, gstOnFees, returnImpact, totalCost, netProfit, netMarginPercent,
  };
}

function calcEasyShip(sp: number, cogs: number, c: CommonInputs, e: EasyShipInputs): CalcResult {
  const referralFee = sp * pn(c.referralPercent) / 100;
  const feesBeforeGST = referralFee + pn(e.shippingFee) + pn(e.closingFee) + pn(e.packagingCost) +
    pn(e.selfShippingCost) + pn(e.warehouseHandlingCost);
  const gstOnFees = feesBeforeGST * pn(c.gstPercent) / 100;
  const returnImpact = pn(c.returnRate) / 100 * pn(c.returnCost);
  const totalCost = feesBeforeGST + gstOnFees + returnImpact;
  const netProfit = sp - cogs - totalCost;
  const netMarginPercent = sp > 0 ? (netProfit / sp) * 100 : 0;
  return {
    referralFee, shippingFee: pn(e.shippingFee),
    closingOrFulfillmentFee: pn(e.closingFee),
    packagingCost: pn(e.packagingCost), pickPackFee: 0,
    storageCost: 0, inboundShipping: 0, removalFee: 0,
    selfShipping: pn(e.selfShippingCost), warehouseHandling: pn(e.warehouseHandlingCost),
    feesBeforeGST, gstOnFees, returnImpact, totalCost, netProfit, netMarginPercent,
  };
}

function fmt(n: number) { return '₹' + n.toFixed(2); }
function fmtPct(n: number) { return n.toFixed(2) + '%'; }

function Field({
  label, value, onChange, suffix, prefix, helper, required, error, max, tooltip
}: {
  label: string; value: string; onChange: (v: string) => void;
  suffix?: string; prefix?: string; helper?: string; required?: boolean;
  error?: string; max?: number; tooltip?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-1.5">
        <label className="text-sm font-700 text-[#1A2E3F]">
          {label}{required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
        {tooltip && (
          <div className="group relative">
            <Info size={13} className="text-[#94A3B8] cursor-help" />
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 bg-[#1A2E3F] text-white text-xs rounded-lg px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 leading-relaxed shadow-lg">
              {tooltip}
              <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#1A2E3F]" />
            </div>
          </div>
        )}
      </div>
      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-3.5 text-[#475569] text-sm font-600 pointer-events-none select-none">{prefix}</span>
        )}
        <input
          type="number"
          value={value}
          min={0}
          max={max}
          step="any"
          onChange={e => onChange(e.target.value)}
          className={`w-full border-2 rounded-xl py-3 text-sm font-600 text-[#1A2E3F] bg-white focus:outline-none focus:ring-2 transition-all
            ${error ? 'border-red-400 focus:ring-red-100 focus:border-red-500' : 'border-[#CBD5E1] focus:ring-[#1A2E3F]/10 focus:border-[#1A2E3F]'}
            ${prefix ? 'pl-8' : 'pl-4'} ${suffix ? 'pr-14' : 'pr-4'}`}
          placeholder="0"
        />
        {suffix && (
          <span className="absolute right-3.5 text-[#64748B] text-xs font-600 pointer-events-none select-none">{suffix}</span>
        )}
      </div>
      {error && <p className="text-xs font-600 text-red-600">{error}</p>}
      {helper && !error && <p className="text-xs text-[#64748B] leading-snug">{helper}</p>}
    </div>
  );
}

function BreakdownRow({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className={`flex justify-between items-center py-2 border-b border-[#F1F5F9] last:border-0 ${bold ? 'font-800' : ''}`}>
      <span className={`text-sm ${bold ? 'text-[#1A2E3F] font-800' : 'text-[#475569] font-600'}`}>{label}</span>
      <span className={`text-sm font-700 ${bold ? 'text-[#1A2E3F] text-base' : 'text-[#1A2E3F]'}`}>{value}</span>
    </div>
  );
}

const faqData = [
  {
    q: 'What are Amazon FBA fees in India?',
    a: 'Amazon FBA fees in India include: (1) Referral fee — 2–15% of selling price depending on category; (2) Fulfillment fee — ₹35 to ₹200+ based on product weight and size slab; (3) Monthly storage fee — ₹25–₹75 per cubic foot per month; (4) Inbound shipping cost to the FBA warehouse; (5) GST at 18% on all the above. Total FBA cost typically ranges from 20–35% of selling price for a standard product.',
  },
  {
    q: 'Does FBA include shipping to the customer?',
    a: 'Yes. When you use Amazon FBA (Fulfilled by Amazon), Amazon handles all customer-facing delivery. The fulfillment fee you pay covers picking, packing, and shipping to the end customer. You only pay inbound shipping from your location to the FBA warehouse once. This is one of FBA\'s biggest advantages — you pay a predictable fee per order and Amazon handles all forward and reverse logistics.',
  },
  {
    q: 'What is Easy Ship on Amazon India?',
    a: 'Amazon Easy Ship is a seller-fulfilled service where you handle storage and packaging at your own location, and Amazon\'s courier picks up the shipment from your premises and delivers it to the customer. You pay a per-shipment delivery fee based on weight and zone. You retain control of your inventory but use Amazon\'s delivery network. It\'s a good middle ground between FBA and fully self-shipping (Merchant Fulfilled Network, or MFN).',
  },
  {
    q: 'Which is cheaper — FBA or Easy Ship?',
    a: 'It depends on product weight, size, and volume. For lightweight, small products (under 500g), Easy Ship is usually cheaper because FBA\'s minimum fulfillment fee is fixed at ₹35–₹55 regardless of weight. For heavier products (1kg+), FBA can become more expensive. However, FBA often wins on total unit economics when you account for storage offloading, better Buy Box positioning, and Prime eligibility driving higher conversion rates.',
  },
  {
    q: 'How do storage fees affect profit?',
    a: 'FBA storage fees are charged per cubic foot per month. For slow-moving inventory, this becomes a significant drain. A product stored for 6 months at ₹8 per unit per month adds ₹48 to per-unit cost. Long-term storage (over 365 days) attracts much higher charges. Always include estimated storage duration in your FBA profit calculation to get the true per-unit cost.',
  },
  {
    q: 'How to reduce FBA fulfillment fee?',
    a: 'FBA fulfillment fees are based on weight and dimensions. To reduce them: (1) Minimize packaging weight — use lighter boxes and reduced void fill; (2) Reduce product dimensions where possible — compact packaging reduces fee slabs; (3) Opt for multi-unit bundling — one FBA fee for a bundle of 2–3 units is cheaper than 2–3 separate fees; (4) Review fee category — ensure your product is in the correct weight slab by measuring accurately.',
  },
  {
    q: 'Do returns cost more in FBA?',
    a: 'FBA handles customer returns automatically, but you are charged a returns processing fee for some categories. The returned product may be returned to your FBA inventory if in sellable condition, or destroyed/returned to you at a removal fee (₹25–₹75 per unit). Easy Ship returns require you to arrange reverse logistics pickup. FBA generally makes returns operationally easier but adds fee complexity in the P&L.',
  },
  {
    q: 'Is GST charged on Amazon fees in India?',
    a: 'Yes. Amazon charges GST at 18% on all service fees — referral fee, fulfillment fee, shipping fee, storage fee, and closing fee. This is claimable as Input Tax Credit (ITC) if you are a GST-registered seller with a valid GSTIN. For businesses with full ITC eligibility, the net fee impact is reduced by roughly 15% effectively. This calculator shows gross fees including GST so you can see worst-case impact.',
  },
  {
    q: 'How to calculate net margin on Amazon?',
    a: 'Net Margin = (Selling Price − Product Cost − Total Amazon Fees including GST − Return Cost) ÷ Selling Price × 100. Total Amazon fees include referral fee, fulfillment or shipping fee, closing fee, storage cost, GST on all fees, and a weighted return cost based on return rate × return cost per unit. This calculator does all that math for you for both FBA and Easy Ship.',
  },
  {
    q: 'Which option gives faster delivery to customers?',
    a: 'FBA products are Prime-eligible and typically deliver in 1–2 days across India. Prime badge directly improves conversion rates — Amazon reports Prime products convert 3–5x better on competitive listings. Easy Ship delivery time depends on Amazon\'s logistics zone — usually 3–5 days for most pin codes but slower for remote areas. If fast delivery and Prime badge matter for your category, FBA has a compounding advantage beyond just the fee calculation.',
  },
];

const schemaData = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'FBA vs Easy Ship Profit Calculator India | EcomGrow',
    description: 'Compare net profit and margin between Amazon FBA and Easy Ship for Indian sellers. Free fulfillment fee calculator with accurate 2024 fee structures.',
    url: 'https://ecomgrow.in/marketplace-comparison-tools/fba-vs-easy-ship-profit-calculator',
    publisher: { '@type': 'Organization', name: 'EcomGrow', url: 'https://ecomgrow.in' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Amazon FBA vs Easy Ship Profit Calculator',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: 'Free online calculator to compare Amazon FBA vs Easy Ship net profit, fees, and margins for Indian Amazon sellers.',
    url: 'https://ecomgrow.in/marketplace-comparison-tools/fba-vs-easy-ship-profit-calculator',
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

export function FBAVsEasyShipPage() {
  const [common, setCommon] = useState<CommonInputs>(defaultCommon);
  const [fba, setFBA] = useState<FBAInputs>(defaultFBA);
  const [easyShip, setEasyShip] = useState<EasyShipInputs>(defaultEasyShip);
  const [results, setResults] = useState<{ fba: CalcResult; easyShip: CalcResult } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showFBAAdvanced, setShowFBAAdvanced] = useState(false);
  const [showESAdvanced, setShowESAdvanced] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [fbaBreakdown, setFBABreakdown] = useState(false);
  const [esBreakdown, setESBreakdown] = useState(false);
  const [copied, setCopied] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);
  const inputsRef = useRef<HTMLDivElement>(null);

  const validate = useCallback((): boolean => {
    const errs: Record<string, string> = {};
    const sp = parseFloat(common.sellingPrice);
    const cogs = parseFloat(common.productCost);
    if (!common.sellingPrice || isNaN(sp) || sp <= 0) errs.sp = 'Enter a valid selling price greater than 0';
    if (!common.productCost || isNaN(cogs) || cogs < 0) errs.cogs = 'Enter a valid product cost (0 or more)';
    if (!common.referralPercent || isNaN(parseFloat(common.referralPercent))) errs.ref = 'Required';
    else if (pn(common.referralPercent) < 0 || pn(common.referralPercent) > 100) errs.ref = 'Must be 0–100';
    if (pn(common.gstPercent) < 0 || pn(common.gstPercent) > 100) errs.gst = 'Must be 0–100';
    if (pn(common.returnRate) < 0 || pn(common.returnRate) > 100) errs.ret = 'Must be 0–100';
    if (!fba.fulfillmentFee || isNaN(parseFloat(fba.fulfillmentFee))) errs.fbaFulf = 'Required';
    if (!fba.shippingFee || isNaN(parseFloat(fba.shippingFee))) errs.fbaShip = 'Required';
    if (!easyShip.shippingFee || isNaN(parseFloat(easyShip.shippingFee))) errs.esShip = 'Required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }, [common, fba, easyShip]);

  const handleCompare = useCallback(() => {
    if (!validate()) return;
    const sp = parseFloat(common.sellingPrice);
    const cogs = parseFloat(common.productCost);
    setResults({
      fba: calcFBA(sp, cogs, common, fba),
      easyShip: calcEasyShip(sp, cogs, common, easyShip),
    });
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }, [common, fba, easyShip, validate]);

  const handleReset = () => {
    setCommon(defaultCommon);
    setFBA(defaultFBA);
    setEasyShip(defaultEasyShip);
    setResults(null);
    setErrors({});
    setShowFBAAdvanced(false);
    setShowESAdvanced(false);
  };

  const loadSample = () => {
    setCommon(SAMPLE.common);
    setFBA(SAMPLE.fba);
    setEasyShip(SAMPLE.easyShip);
    setResults(null);
    setErrors({});
  };

  const copyResults = () => {
    if (!results) return;
    const text = [
      'FBA vs Easy Ship Profit Comparison — EcomGrow',
      `Selling Price: ₹${common.sellingPrice} | Product Cost: ₹${common.productCost}`,
      '',
      'FBA (Fulfilled by Amazon)',
      `  Net Profit: ${fmt(results.fba.netProfit)}`,
      `  Net Margin: ${fmtPct(results.fba.netMarginPercent)}`,
      `  Total Cost: ${fmt(results.fba.totalCost)}`,
      '',
      'Easy Ship',
      `  Net Profit: ${fmt(results.easyShip.netProfit)}`,
      `  Net Margin: ${fmtPct(results.easyShip.netMarginPercent)}`,
      `  Total Cost: ${fmt(results.easyShip.totalCost)}`,
      '',
      'Calculate yours: https://ecomgrow.in/marketplace-comparison-tools/fba-vs-easy-ship-profit-calculator',
    ].join('\n');
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const shareWhatsApp = () => {
    if (!results) return;
    const winner = results.fba.netProfit >= results.easyShip.netProfit ? 'FBA' : 'Easy Ship';
    const msg = encodeURIComponent(
      `FBA vs Easy Ship Profit Comparison\n\nFBA: ${fmt(results.fba.netProfit)} profit (${fmtPct(results.fba.netMarginPercent)} margin)\nEasy Ship: ${fmt(results.easyShip.netProfit)} profit (${fmtPct(results.easyShip.netMarginPercent)} margin)\n\n${winner} wins for my product!\n\nCalculate yours: https://ecomgrow.in/marketplace-comparison-tools/fba-vs-easy-ship-profit-calculator`
    );
    window.open(`https://wa.me/?text=${msg}`, '_blank', 'noopener');
  };

  const setC = (k: keyof CommonInputs) => (v: string) => setCommon(p => ({ ...p, [k]: v }));
  const setF = (k: keyof FBAInputs) => (v: string) => setFBA(p => ({ ...p, [k]: v }));
  const setE = (k: keyof EasyShipInputs) => (v: string) => setEasyShip(p => ({ ...p, [k]: v }));

  const sp = parseFloat(common.sellingPrice) || 0;
  const cogs = parseFloat(common.productCost) || 0;
  const cogsWarning = sp > 0 && cogs >= sp;

  const winner = results
    ? results.fba.netProfit > results.easyShip.netProfit ? 'fba'
      : results.easyShip.netProfit > results.fba.netProfit ? 'es'
      : 'tie'
    : null;

  const profitDiff = results ? Math.abs(results.fba.netProfit - results.easyShip.netProfit) : 0;
  const marginDiff = results ? Math.abs(results.fba.netMarginPercent - results.easyShip.netMarginPercent) : 0;

  const pw = (a: number, b: number) => a > b ? 'fba' : b > a ? 'es' : 'tie';
  const fw = (a: number, b: number) => a < b ? 'fba' : b < a ? 'es' : 'tie';

  return (
    <>
      <SEOHead
        title="FBA vs Easy Ship Profit Calculator India"
        description="Compare Amazon FBA vs Easy Ship net profit, fulfillment fees, and margins for Indian sellers. Free per-unit profit calculator with full cost breakdown."
        canonical="https://ecomgrow.in/marketplace-comparison-tools/fba-vs-easy-ship-profit-calculator"
        keywords="fba vs easy ship profit calculator, amazon fba fees india, easy ship charges amazon india, amazon fulfillment fee calculator india, amazon seller profit calculator india"
        schema={schemaData}
      />

      <div>
        <section className="bg-gradient-to-br from-[#0B1F33] to-[#0D2A47] py-16 border-b border-white/10">
          <div className="max-w-5xl mx-auto px-6">
            <Breadcrumb
              items={[
                { label: 'Marketplace Comparison Tools', href: '/marketplace-comparison-tools' },
                { label: 'FBA vs Easy Ship Calculator', href: '/marketplace-comparison-tools/fba-vs-easy-ship-profit-calculator' },
              ]}
            />
            <h1 className="text-4xl lg:text-5xl font-800 text-white mb-4 leading-tight">
              FBA vs Easy Ship Profit Calculator India
            </h1>
            <p className="text-lg text-[#A0B8CC] leading-relaxed mb-3 max-w-3xl">
              Use this free FBA vs Easy Ship profit calculator to compare real net margin for your Amazon product after all fulfillment fees, GST, and returns. One product, two fulfilment methods, instant comparison.
            </p>
            <p className="text-sm text-[#7A98AE] italic mb-8">
              FBA ka Prime badge better hai ya Easy Ship ki flexibility — numbers decide karte hain.
            </p>
            <button
              onClick={() => inputsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-[#0B1F33] rounded-xl font-700 text-base hover:bg-[#EFF4FA] transition-colors"
            >
              <Package size={18} />
              Compare Fulfillment Profit
            </button>
          </div>
        </section>

        <section className="py-10 bg-[#F8FAFC] border-b border-[#E2E8F0]" ref={inputsRef}>
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
              <div>
                <h2 className="text-2xl font-800 text-[#1A2E3F] mb-1">Enter Your Product Details</h2>
                <p className="text-sm font-500 text-[#64748B]">Fill in the required fields to compare FBA and Easy Ship profit instantly.</p>
              </div>
              <button
                onClick={loadSample}
                className="text-sm text-[#1A2E3F] font-700 border-b-2 border-dashed border-[#1A2E3F] hover:opacity-60 transition-opacity pb-0.5"
              >
                Use sample values
              </button>
            </div>

            <div className="bg-white rounded-2xl border-2 border-[#E2E8F0] p-6 mb-6 shadow-sm">
              <h3 className="text-xs font-800 text-[#1A2E3F] uppercase tracking-wider mb-4">Common Inputs — Applies to Both Methods</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                <Field label="Selling Price per Unit" value={common.sellingPrice} onChange={setC('sellingPrice')} prefix="₹" required helper="Final price customer pays" error={errors.sp} />
                <Field label="Product Cost per Unit (COGS)" value={common.productCost} onChange={setC('productCost')} prefix="₹" required helper="Manufacturing + landed cost" error={errors.cogs} />
                <Field label="Referral / Commission Fee" value={common.referralPercent} onChange={setC('referralPercent')} suffix="%" max={100} required helper="Category-based % of selling price" error={errors.ref} tooltip="Amazon referral fee ranges from 2% to 15% depending on category. Check Seller Central for your exact category." />
                <Field label="GST on Fees" value={common.gstPercent} onChange={setC('gstPercent')} suffix="%" max={100} helper="18% by default on all Amazon fees" error={errors.gst} tooltip="Amazon charges GST at 18% on top of all service fees. If you are GST registered, this is claimable as ITC." />
                <Field label="Return Rate" value={common.returnRate} onChange={setC('returnRate')} suffix="%" max={100} helper="% of orders returned" error={errors.ret} />
                <Field label="Return Cost per Return" value={common.returnCost} onChange={setC('returnCost')} prefix="₹" helper="Reverse logistics or restocking cost" />
              </div>
              {cogsWarning && (
                <div className="mt-4 flex items-start gap-2.5 bg-amber-50 border-2 border-amber-200 rounded-xl px-4 py-3">
                  <AlertCircle size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm font-600 text-amber-800">Product cost is equal to or higher than selling price — you may be in loss before any fees are applied.</p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-2xl border-2 border-[#E2E8F0] overflow-hidden shadow-sm">
                <div className="bg-gradient-to-r from-[#FF6B00]/10 to-[#FF9900]/10 border-b-2 border-[#FF9900]/20 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#FF9900]/20 flex items-center justify-center">
                      <Package size={16} className="text-[#D97706]" />
                    </div>
                    <div>
                      <h3 className="font-800 text-[#1A2E3F] text-base">FBA (Fulfilled by Amazon)</h3>
                      <p className="text-xs font-500 text-[#64748B]">Prime eligible, Amazon handles delivery</p>
                    </div>
                  </div>
                </div>
                <div className="p-5 space-y-4">
                  <Field label="FBA Fulfillment Fee" value={fba.fulfillmentFee} onChange={setF('fulfillmentFee')} prefix="₹" required helper="Weight and size slab based per-unit fee" error={errors.fbaFulf} tooltip="FBA fulfillment fee is based on product weight and dimensions. Check Amazon's fee schedule for your weight slab." />
                  <Field label="FBA Shipping Fee (Inbound to Customer)" value={fba.shippingFee} onChange={setF('shippingFee')} prefix="₹" required helper="0 if included in fulfillment fee" error={errors.fbaShip} tooltip="In most cases this is ₹0 as Amazon's fulfillment fee covers customer delivery. Enter only if charged separately." />
                  <Field label="Packaging Cost per Unit" value={fba.packagingCost} onChange={setF('packagingCost')} prefix="₹" helper="Your cost to prep unit for FBA" />
                  <button
                    onClick={() => setShowFBAAdvanced(p => !p)}
                    className="w-full flex items-center justify-between text-sm font-700 text-[#64748B] hover:text-[#1A2E3F] transition-colors py-2 border-t-2 border-[#F1F5F9]"
                  >
                    <span>Advanced options — Storage, Inbound, Removal</span>
                    <ChevronDown size={15} className={`transition-transform duration-200 ${showFBAAdvanced ? 'rotate-180' : ''}`} />
                  </button>
                  {showFBAAdvanced && (
                    <div className="space-y-4 pt-1">
                      <div className="grid grid-cols-2 gap-4">
                        <Field label="Monthly Storage Fee" value={fba.monthlyStorageFee} onChange={setF('monthlyStorageFee')} prefix="₹" helper="Per unit per month" tooltip="FBA storage fee is ₹25–₹75 per cubic foot per month. Convert to per-unit using your product's volume." />
                        <Field label="Storage Period" value={fba.storageMonths} onChange={setF('storageMonths')} suffix="mo" helper="Average months in FBA warehouse" />
                      </div>
                      <Field label="Inbound Shipping to FBA Warehouse" value={fba.inboundShippingCost} onChange={setF('inboundShippingCost')} prefix="₹" helper="Your cost to ship to FBA warehouse per unit" tooltip="Divide your total inbound shipment cost by number of units sent to get per-unit cost." />
                      <div className="grid grid-cols-2 gap-4">
                        <Field label="Pick and Pack Fee" value={fba.pickPackFee} onChange={setF('pickPackFee')} prefix="₹" helper="If charged separately" />
                        <Field label="Removal / Disposal Fee" value={fba.removalFee} onChange={setF('removalFee')} prefix="₹" helper="Per unit removal cost if applicable" />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-2xl border-2 border-[#E2E8F0] overflow-hidden shadow-sm">
                <div className="bg-gradient-to-r from-[#0EA5E9]/10 to-[#38BDF8]/10 border-b-2 border-[#0EA5E9]/20 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#0EA5E9]/20 flex items-center justify-center">
                      <TrendingUp size={16} className="text-[#0284C7]" />
                    </div>
                    <div>
                      <h3 className="font-800 text-[#1A2E3F] text-base">Easy Ship</h3>
                      <p className="text-xs font-500 text-[#64748B]">Seller-stored, Amazon delivers</p>
                    </div>
                  </div>
                </div>
                <div className="p-5 space-y-4">
                  <Field label="Easy Ship Shipping Fee" value={easyShip.shippingFee} onChange={setE('shippingFee')} prefix="₹" required helper="Weight and zone based delivery charge" error={errors.esShip} tooltip="Easy Ship fee is charged per kg based on delivery zone (local, regional, national). Check your seller account for current rates." />
                  <Field label="Closing Fee" value={easyShip.closingFee} onChange={setE('closingFee')} prefix="₹" helper="Category-specific fixed fee per order" tooltip="Closing fee is a fixed per-order fee in certain categories. Check Amazon fee page for your category." />
                  <Field label="Packaging Cost per Unit" value={easyShip.packagingCost} onChange={setE('packagingCost')} prefix="₹" helper="Box, tape, and inserts cost" />
                  <button
                    onClick={() => setShowESAdvanced(p => !p)}
                    className="w-full flex items-center justify-between text-sm font-700 text-[#64748B] hover:text-[#1A2E3F] transition-colors py-2 border-t-2 border-[#F1F5F9]"
                  >
                    <span>Advanced options — Self Ship, Warehouse</span>
                    <ChevronDown size={15} className={`transition-transform duration-200 ${showESAdvanced ? 'rotate-180' : ''}`} />
                  </button>
                  {showESAdvanced && (
                    <div className="space-y-4 pt-1">
                      <Field label="Self Shipping Cost per Unit" value={easyShip.selfShippingCost} onChange={setE('selfShippingCost')} prefix="₹" helper="If using own courier or local delivery" />
                      <Field label="Warehouse Handling Cost per Unit" value={easyShip.warehouseHandlingCost} onChange={setE('warehouseHandlingCost')} prefix="₹" helper="Storage + pick cost at own warehouse" />
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <button
                onClick={handleCompare}
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#1A2E3F] text-white rounded-xl font-800 text-base hover:bg-[#0D2A47] transition-colors shadow-lg"
              >
                <TrendingUp size={18} />
                Compare Profit
              </button>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-6 py-4 border-2 border-[#CBD5E1] text-[#475569] rounded-xl font-700 text-sm hover:bg-white hover:border-[#1A2E3F] hover:text-[#1A2E3F] transition-all"
              >
                <RotateCcw size={15} />
                Reset
              </button>
            </div>

            {Object.keys(errors).length > 0 && (
              <div className="mt-4 flex items-start gap-2.5 bg-red-50 border-2 border-red-200 rounded-xl px-4 py-3.5">
                <AlertCircle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm font-700 text-red-700">Please fill in all required fields to compare fulfillment profit.</p>
              </div>
            )}
          </div>
        </section>

        {results && (
          <section className="py-10 bg-white border-b border-[#E2E8F0]" ref={resultsRef}>
            <div className="max-w-5xl mx-auto px-6">
              <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                    <CheckCircle size={20} className="text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-800 text-[#1A2E3F]">Comparison Results</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={copyResults}
                    className="inline-flex items-center gap-1.5 text-sm font-700 text-[#475569] border-2 border-[#CBD5E1] rounded-xl px-4 py-2.5 hover:bg-[#F8FAFC] hover:border-[#1A2E3F] transition-all"
                  >
                    <Copy size={14} />
                    {copied ? 'Copied!' : 'Copy Results'}
                  </button>
                  <button
                    onClick={shareWhatsApp}
                    className="inline-flex items-center gap-1.5 text-sm font-700 text-white bg-[#25D366] rounded-xl px-4 py-2.5 hover:bg-[#1ebe5d] transition-colors"
                  >
                    <Share2 size={14} />
                    Share
                  </button>
                </div>
              </div>

              {winner && (
                <div className={`mb-6 rounded-2xl p-6 border-2 ${
                  winner === 'fba' ? 'bg-[#FFF8EE] border-[#FF9900]/40'
                    : winner === 'es' ? 'bg-[#EFF9FF] border-[#0EA5E9]/40'
                    : 'bg-[#F0FFF4] border-emerald-300'
                }`}>
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                      winner === 'fba' ? 'bg-[#FF9900]/20' : winner === 'es' ? 'bg-[#0EA5E9]/20' : 'bg-emerald-100'
                    }`}>
                      <Package size={24} className={winner === 'fba' ? 'text-[#D97706]' : winner === 'es' ? 'text-[#0284C7]' : 'text-emerald-600'} />
                    </div>
                    <div>
                      {winner === 'tie'
                        ? <p className="text-xl font-800 text-[#1A2E3F]">FBA and Easy Ship deliver equal net profit for this product.</p>
                        : <>
                            <p className="text-xl font-800 text-[#1A2E3F] mb-1">
                              {winner === 'fba' ? 'FBA (Fulfilled by Amazon)' : 'Easy Ship'} gives higher net profit per unit.
                            </p>
                            <div className="flex flex-wrap gap-4 mt-2">
                              <div className="bg-white rounded-xl px-4 py-2.5 border border-[#E2E8F0]">
                                <p className="text-xs font-600 text-[#64748B] mb-0.5">Profit Advantage</p>
                                <p className="text-2xl font-800 text-[#1A2E3F]">{fmt(profitDiff)}</p>
                                <p className="text-xs font-500 text-[#94A3B8]">per unit</p>
                              </div>
                              <div className="bg-white rounded-xl px-4 py-2.5 border border-[#E2E8F0]">
                                <p className="text-xs font-600 text-[#64748B] mb-0.5">Margin Difference</p>
                                <p className="text-2xl font-800 text-[#1A2E3F]">{fmtPct(marginDiff)}</p>
                                <p className="text-xs font-500 text-[#94A3B8]">percentage points</p>
                              </div>
                            </div>
                          </>
                      }
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {[
                  { label: 'FBA', r: results.fba, color: '#FF9900', bg: 'bg-[#FFF8EE]', border: 'border-[#FF9900]/30', isWinner: winner === 'fba' },
                  { label: 'Easy Ship', r: results.easyShip, color: '#0EA5E9', bg: 'bg-[#EFF9FF]', border: 'border-[#0EA5E9]/30', isWinner: winner === 'es' },
                ].map((p, i) => (
                  <div key={i} className={`rounded-2xl border-2 ${p.bg} ${p.border} p-5 ${p.isWinner ? 'ring-2 ring-offset-2 ring-emerald-400' : ''}`}>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-3 h-3 rounded-full" style={{ background: p.color }}></span>
                      <span className="font-800 text-[#1A2E3F] text-sm">{p.label}</span>
                      {p.isWinner && <span className="ml-auto text-[10px] font-800 text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full uppercase tracking-wide">Winner</span>}
                    </div>
                    <p className={`text-4xl font-800 mb-1 ${p.r.netProfit >= 0 ? 'text-[#1A2E3F]' : 'text-red-600'}`}>{fmt(p.r.netProfit)}</p>
                    <p className="text-sm font-600 text-[#64748B]">Net Profit per Unit</p>
                    <div className="mt-3 pt-3 border-t border-white/60">
                      <p className={`text-2xl font-800 ${p.r.netMarginPercent >= 0 ? 'text-[#1A2E3F]' : 'text-red-600'}`}>{fmtPct(p.r.netMarginPercent)}</p>
                      <p className="text-xs font-600 text-[#64748B]">Net Margin</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-2xl border-2 border-[#E2E8F0] overflow-hidden mb-6 shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-[#F8FAFC] border-b-2 border-[#E2E8F0]">
                        <th className="py-3.5 px-5 text-left text-xs font-800 text-[#64748B] uppercase tracking-wider w-2/5">Metric</th>
                        <th className="py-3.5 px-5 text-right text-xs font-800 text-[#64748B] uppercase tracking-wider">
                          <span className="inline-flex items-center justify-end gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#FF9900] inline-block"></span>FBA</span>
                        </th>
                        <th className="py-3.5 px-5 text-right text-xs font-800 text-[#64748B] uppercase tracking-wider">
                          <span className="inline-flex items-center justify-end gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#0EA5E9] inline-block"></span>Easy Ship</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { label: 'Net Profit per Unit', fbaV: fmt(results.fba.netProfit), esV: fmt(results.easyShip.netProfit), w: pw(results.fba.netProfit, results.easyShip.netProfit), highlight: true },
                        { label: 'Net Margin %', fbaV: fmtPct(results.fba.netMarginPercent), esV: fmtPct(results.easyShip.netMarginPercent), w: pw(results.fba.netMarginPercent, results.easyShip.netMarginPercent), highlight: false },
                        { label: 'Total Fees & Charges', fbaV: fmt(results.fba.totalCost), esV: fmt(results.easyShip.totalCost), w: fw(results.fba.totalCost, results.easyShip.totalCost), highlight: false },
                        { label: 'Referral Fee (same)', fbaV: fmt(results.fba.referralFee), esV: fmt(results.easyShip.referralFee), w: 'tie' as const, highlight: false },
                        { label: 'Fulfillment / Shipping Fee', fbaV: fmt(results.fba.closingOrFulfillmentFee), esV: fmt(results.easyShip.shippingFee), w: fw(results.fba.closingOrFulfillmentFee, results.easyShip.shippingFee), highlight: false },
                        { label: 'GST on Fees', fbaV: fmt(results.fba.gstOnFees), esV: fmt(results.easyShip.gstOnFees), w: fw(results.fba.gstOnFees, results.easyShip.gstOnFees), highlight: false },
                        { label: 'Returns Impact', fbaV: fmt(results.fba.returnImpact), esV: fmt(results.easyShip.returnImpact), w: 'tie' as const, highlight: false },
                        { label: 'Storage Impact', fbaV: fmt(results.fba.storageCost), esV: '—', w: null, highlight: false },
                      ].map((row, i) => (
                        <tr key={i} className={row.highlight ? 'bg-[#F0F7FF]' : i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'}>
                          <td className="py-3 px-5 text-sm font-600 text-[#475569] border-b border-[#E2E8F0]">{row.label}</td>
                          <td className={`py-3 px-5 text-sm text-right font-700 border-b border-[#E2E8F0] ${row.w === 'fba' ? 'text-emerald-600' : 'text-[#1A2E3F]'}`}>
                            {row.fbaV}
                            {row.w === 'fba' && <span className="ml-1 text-[9px] bg-emerald-50 text-emerald-600 font-800 px-1.5 py-0.5 rounded">BETTER</span>}
                          </td>
                          <td className={`py-3 px-5 text-sm text-right font-700 border-b border-[#E2E8F0] ${row.w === 'es' ? 'text-emerald-600' : 'text-[#1A2E3F]'}`}>
                            {row.esV}
                            {row.w === 'es' && row.esV !== '—' && <span className="ml-1 text-[9px] bg-emerald-50 text-emerald-600 font-800 px-1.5 py-0.5 rounded">BETTER</span>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {[
                  {
                    label: 'FBA Breakdown', color: '#FF9900', isOpen: fbaBreakdown, toggle: () => setFBABreakdown(p => !p),
                    rows: [
                      { label: 'Referral Fee', value: fmt(results.fba.referralFee) },
                      { label: 'Fulfillment Fee', value: fmt(results.fba.closingOrFulfillmentFee) },
                      { label: 'Shipping Fee', value: fmt(results.fba.shippingFee) },
                      { label: 'Packaging Cost', value: fmt(results.fba.packagingCost) },
                      { label: 'Pick and Pack Fee', value: fmt(results.fba.pickPackFee) },
                      { label: 'Storage Cost', value: fmt(results.fba.storageCost) },
                      { label: 'Inbound Shipping', value: fmt(results.fba.inboundShipping) },
                      { label: 'Removal / Disposal Fee', value: fmt(results.fba.removalFee) },
                      { label: 'GST on Fees', value: fmt(results.fba.gstOnFees) },
                      { label: 'Returns Impact', value: fmt(results.fba.returnImpact) },
                      { label: 'Total Cost', value: fmt(results.fba.totalCost), bold: true },
                      { label: 'Net Profit', value: fmt(results.fba.netProfit), bold: true },
                    ],
                  },
                  {
                    label: 'Easy Ship Breakdown', color: '#0EA5E9', isOpen: esBreakdown, toggle: () => setESBreakdown(p => !p),
                    rows: [
                      { label: 'Referral Fee', value: fmt(results.easyShip.referralFee) },
                      { label: 'Shipping Fee', value: fmt(results.easyShip.shippingFee) },
                      { label: 'Closing Fee', value: fmt(results.easyShip.closingOrFulfillmentFee) },
                      { label: 'Packaging Cost', value: fmt(results.easyShip.packagingCost) },
                      { label: 'Self Shipping', value: fmt(results.easyShip.selfShipping) },
                      { label: 'Warehouse Handling', value: fmt(results.easyShip.warehouseHandling) },
                      { label: 'GST on Fees', value: fmt(results.easyShip.gstOnFees) },
                      { label: 'Returns Impact', value: fmt(results.easyShip.returnImpact) },
                      { label: 'Total Cost', value: fmt(results.easyShip.totalCost), bold: true },
                      { label: 'Net Profit', value: fmt(results.easyShip.netProfit), bold: true },
                    ],
                  },
                ].map((p, i) => (
                  <div key={i} className="bg-white rounded-2xl border-2 border-[#E2E8F0] overflow-hidden shadow-sm">
                    <button onClick={p.toggle} className="w-full flex items-center justify-between gap-3 px-5 py-4 hover:bg-[#F8FAFC] transition-colors">
                      <div className="flex items-center gap-2.5">
                        <span className="w-3 h-3 rounded-full" style={{ background: p.color }}></span>
                        <span className="font-800 text-[#1A2E3F] text-sm">{p.label}</span>
                      </div>
                      <ChevronDown size={15} className={`text-[#64748B] transition-transform duration-200 ${p.isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {p.isOpen && (
                      <div className="px-5 pb-4">
                        {p.rows.map((row, j) => <BreakdownRow key={j} label={row.label} value={row.value} bold={row.bold} />)}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="bg-[#F8FAFC] rounded-2xl border-2 border-[#E2E8F0] p-6 mb-6">
                <p className="text-base font-800 text-[#1A2E3F] mb-1.5">Want a free Amazon fee and profit audit?</p>
                <p className="text-sm font-500 text-[#64748B] mb-4">We will review your fee structure and share a quick plan to improve per-unit profit on Amazon.</p>
                <a
                  href="/contact"
                  onClick={e => { e.preventDefault(); navigate('/contact'); }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#1A2E3F] text-white rounded-xl font-700 text-sm hover:bg-[#0D2A47] transition-colors"
                >
                  Get Free Audit
                  <ArrowRight size={15} />
                </a>
              </div>

              <div className="flex flex-wrap gap-5 text-sm font-600 text-[#475569]">
                {['Built by EcomGrow ecommerce team', 'Profit-first approach', 'Used by marketplace sellers'].map((t, i) => (
                  <div key={i} className="flex items-center gap-2"><CheckCircle size={15} className="text-emerald-500" />{t}</div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="py-14 bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <div className="max-w-5xl mx-auto px-6 space-y-12">
            <div>
              <h2 className="text-2xl font-800 text-[#1A2E3F] mb-3">What is FBA and What is Easy Ship?</h2>
              <p className="text-[#475569] font-500 leading-relaxed mb-4">
                Amazon offers Indian sellers three fulfilment options. <strong className="text-[#1A2E3F]">FBA (Fulfilled by Amazon)</strong> means you ship your inventory to an Amazon warehouse. Amazon then picks, packs, and ships each order to the customer. Your products get the coveted Prime badge and deliver in 1–2 days. The tradeoff: you pay a fulfillment fee per unit plus monthly storage charges.
              </p>
              <p className="text-[#475569] font-500 leading-relaxed mb-4">
                <strong className="text-[#1A2E3F]">Easy Ship</strong> means you store inventory at your own premises. When an order arrives, you package it and Amazon's courier picks it up from your location and delivers it to the customer. You pay a delivery fee per shipment. You retain inventory control but handle packaging yourself.
              </p>
              <p className="text-[#475569] font-500 leading-relaxed">
                The third option, MFN (Merchant Fulfilled Network), is where you also arrange your own courier — this calculator focuses specifically on FBA vs Easy Ship, the two most commonly used methods for growing sellers on Amazon India.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-800 text-[#1A2E3F] mb-3">FBA vs Easy Ship Costs Explained</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-white border-2 border-[#E2E8F0]">
                      <th className="text-left px-4 py-3.5 font-800 text-[#1A2E3F] border border-[#E2E8F0]">Cost Component</th>
                      <th className="text-left px-4 py-3.5 font-800 text-[#1A2E3F] border border-[#E2E8F0]">FBA</th>
                      <th className="text-left px-4 py-3.5 font-800 text-[#1A2E3F] border border-[#E2E8F0]">Easy Ship</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Referral Fee', '2–15% of SP (same for both)', '2–15% of SP (same for both)'],
                      ['Fulfillment / Delivery Fee', '₹35–₹200+ per unit (weight + size slab)', '₹35–₹150 per shipment (weight + zone)'],
                      ['Storage Fee', '₹25–₹75 per cubic foot/month', 'None — stored at your premises'],
                      ['Closing Fee', 'Not applicable', '₹0–₹25 in certain categories'],
                      ['GST on Fees', '18% on all FBA charges', '18% on all Easy Ship charges'],
                      ['Inbound Shipping', 'Your cost to send stock to FBA warehouse', 'None'],
                      ['Packaging', 'You prep for FBA (minimal labelling)', 'You pack every order yourself'],
                      ['Prime Badge', 'Yes — improves conversion 3–5x', 'No (unless FBA Fast Track)'],
                    ].map(([c, f, e], i) => (
                      <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'}>
                        <td className="px-4 py-3 font-700 text-[#1A2E3F] border border-[#E2E8F0]">{c}</td>
                        <td className="px-4 py-3 font-600 text-[#475569] border border-[#E2E8F0]">{f}</td>
                        <td className="px-4 py-3 font-600 text-[#475569] border border-[#E2E8F0]">{e}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-800 text-[#1A2E3F] mb-3">When FBA is Better</h2>
              <ul className="space-y-2">
                {[
                  'Your product is lightweight and compact — FBA fulfillment fee for sub-500g items is very competitive',
                  'Your category is competitive and Prime badge visibility directly drives Buy Box wins',
                  'You have consistent, predictable demand and want to offload all logistics operations',
                  'Your products sell fast — low storage duration means minimal storage cost impact',
                  'You are scaling and cannot handle volume packing operations in-house',
                ].map((p, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm font-600 text-[#475569] bg-white rounded-xl px-4 py-3 border-2 border-[#E2E8F0]">
                    <CheckCircle size={15} className="text-[#FF9900] flex-shrink-0 mt-0.5" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-800 text-[#1A2E3F] mb-3">When Easy Ship is Better</h2>
              <ul className="space-y-2">
                {[
                  'Your product is heavy or bulky — FBA fulfillment fees for 2kg+ products are high',
                  'You have slow-moving inventory that would incur significant FBA storage charges',
                  'You need flexibility to manage stock for multiple channels from one location',
                  'Your product requires special storage conditions (temperature, fragile) not suited to FBA warehouses',
                  'You are in early stages and want to test without committing to FBA minimum inbound quantities',
                ].map((p, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm font-600 text-[#475569] bg-white rounded-xl px-4 py-3 border-2 border-[#E2E8F0]">
                    <CheckCircle size={15} className="text-[#0EA5E9] flex-shrink-0 mt-0.5" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-800 text-[#1A2E3F] mb-3">How to Use This Calculator</h2>
              <ol className="space-y-3">
                {[
                  'Enter selling price, product cost, and referral fee percent — these are common to both FBA and Easy Ship.',
                  'Under FBA, enter the fulfillment fee from Amazon\'s fee schedule for your product\'s weight slab. Set FBA shipping fee to 0 unless charged separately.',
                  'Under Easy Ship, enter the shipping fee for your product\'s average weight and zone.',
                  'Open Advanced options to add storage cost (FBA) or warehouse handling cost (Easy Ship) for a complete picture.',
                  'Click Compare Profit to see side-by-side results with a winner banner and full cost breakdown.',
                  'Share or copy your results to discuss with your team or sourcing partner.',
                ].map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm font-600 text-[#475569] leading-relaxed">
                    <span className="w-7 h-7 bg-[#1A2E3F] text-white rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-800">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h2 className="text-2xl font-800 text-[#1A2E3F] mb-3">Example Calculation</h2>
              <p className="text-sm font-600 text-[#475569] mb-4">Product: ₹999 selling price, ₹350 COGS, 8% referral fee, 10% return rate at ₹75/return. FBA: ₹55 fulfillment, ₹8/mo storage for 2 months, ₹12 inbound. Easy Ship: ₹65 delivery, ₹10 closing fee, ₹18 packaging.</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-white border-2 border-[#E2E8F0]">
                      <th className="text-left px-4 py-3.5 font-800 text-[#1A2E3F] border border-[#E2E8F0]">Item</th>
                      <th className="text-right px-4 py-3.5 font-800 text-[#1A2E3F] border border-[#E2E8F0]">
                        <span className="inline-flex items-center justify-end gap-1.5"><span className="w-2 h-2 rounded-full bg-[#FF9900] inline-block"></span>FBA</span>
                      </th>
                      <th className="text-right px-4 py-3.5 font-800 text-[#1A2E3F] border border-[#E2E8F0]">
                        <span className="inline-flex items-center justify-end gap-1.5"><span className="w-2 h-2 rounded-full bg-[#0EA5E9] inline-block"></span>Easy Ship</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Selling Price', '₹999', '₹999'],
                      ['Product Cost (COGS)', '₹350', '₹350'],
                      ['Referral Fee (8%)', '₹79.92', '₹79.92'],
                      ['Fulfillment / Shipping Fee', '₹55.00', '₹65.00'],
                      ['Closing Fee', '—', '₹10.00'],
                      ['Packaging Cost', '₹0', '₹18.00'],
                      ['Storage (₹8 × 2 months)', '₹16.00', '—'],
                      ['Inbound Shipping', '₹12.00', '—'],
                      ['Fees Before GST', '₹162.92', '₹172.92'],
                      ['GST on Fees (18%)', '₹29.33', '₹31.13'],
                      ['Returns Impact (10% × ₹75)', '₹7.50', '₹7.50'],
                      ['Total Cost', '₹549.75', '₹561.55'],
                      ['Net Profit', '₹449.25', '₹437.45'],
                      ['Net Margin %', '44.97%', '43.79%'],
                    ].map(([item, fbaV, esV], i) => (
                      <tr key={i} className={i >= 11 ? 'bg-[#F0FFF4] font-800' : i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'}>
                        <td className="px-4 py-2.5 font-600 text-[#1A2E3F] border border-[#E2E8F0]">{item}</td>
                        <td className="px-4 py-2.5 text-right font-600 text-[#475569] border border-[#E2E8F0]">{fbaV}</td>
                        <td className="px-4 py-2.5 text-right font-600 text-[#475569] border border-[#E2E8F0]">{esV}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs font-600 text-[#94A3B8]">FBA wins by ₹11.80/unit. The margin difference seems small, but at 3,000 units/month that is ₹35,400 per month. FBA also gets Prime badge which can increase conversion by 20–30%, further widening the effective advantage.</p>
            </div>

            <div>
              <h2 className="text-2xl font-800 text-[#1A2E3F] mb-3">Common Mistakes Sellers Make</h2>
              <ul className="space-y-3">
                {[
                  'Comparing only the headline fulfillment fee vs shipping fee — missing inbound shipping cost, storage accumulation, and packaging labor in the FBA vs Easy Ship comparison.',
                  'Not accounting for storage duration — an FBA product stored for 4 months at ₹10/unit/month adds ₹40 per unit cost, flipping the winner entirely.',
                  'Ignoring GST on fees — the 18% GST on Amazon fees is real cash outflow until you claim ITC. Non-GST sellers (under threshold) cannot claim it at all.',
                  'Assuming FBA always wins because of Prime badge — for heavy products (2kg+), Easy Ship is often cheaper on a pure per-unit cost basis.',
                  'Forgetting that Easy Ship requires you to pack every order — this is a real cost in labor time even if not entered as an INR value.',
                ].map((mistake, i) => (
                  <li key={i} className="flex gap-3 text-sm font-600 text-[#475569] leading-relaxed bg-amber-50 rounded-xl px-4 py-3.5 border-2 border-amber-100">
                    <AlertCircle size={15} className="text-amber-600 flex-shrink-0 mt-0.5" />
                    {mistake}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-800 text-[#1A2E3F] mb-3">Tips to Increase Profit on Amazon</h2>
              <div className="space-y-3">
                {[
                  { tip: 'Optimise packaging to reduce FBA fee slab', desc: 'FBA fees jump in bands by weight and dimensions. Reducing packaging weight from 600g to 480g can drop you into a lower slab, saving ₹15–₹30 per unit on the fulfillment fee alone.' },
                  { tip: 'Keep IVR days of inventory low in FBA', desc: 'Storage fees compound over time. Use Inventory Performance Index (IPI) data in Seller Central to identify slow-moving ASINs. Remove or reduce inbound quantity for items with sell-through under 8 weeks.' },
                  { tip: 'Claim GST ITC on all Amazon fees', desc: 'If you are GST registered, the 18% GST on referral fee, fulfillment fee, and storage fee is claimable as Input Tax Credit. At ₹10,000 monthly fees, ITC of ₹1,800 is recoverable every month.' },
                  { tip: 'Use FBA for fast-movers, Easy Ship for slow-movers', desc: 'A hybrid approach is often optimal. Route your top-selling SKUs through FBA for Prime advantage and operational efficiency. Use Easy Ship for long-tail or seasonal products to avoid storage fee accumulation.' },
                  { tip: 'Negotiate higher selling price instead of cutting costs', desc: 'A ₹50 increase in selling price on a ₹999 product (+5%) adds ₹50 to profit but only increases referral fee by ₹4. Revenue growth has far higher leverage than cost reduction once you have optimised the obvious levers.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 bg-white rounded-xl border-2 border-[#E2E8F0] p-4">
                    <div className="w-8 h-8 bg-[#1A2E3F] text-white rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-800">{i + 1}</div>
                    <div>
                      <p className="font-800 text-[#1A2E3F] text-sm mb-1">{item.tip}</p>
                      <p className="text-sm font-500 text-[#64748B] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex flex-wrap gap-4">
                {[
                  { title: 'Amazon vs Flipkart Calculator', href: '/marketplace-comparison-tools/amazon-vs-flipkart-profit-calculator' },
                  { title: 'Marketplace vs D2C Calculator', href: '/marketplace-comparison-tools/marketplace-vs-d2c-profit-calculator' },
                  { title: 'All Comparison Tools', href: '/marketplace-comparison-tools' },
                  { title: 'All Calculators', href: '/calculators' },
                ].map((link, i) => (
                  <a
                    key={i}
                    href={link.href}
                    onClick={e => { e.preventDefault(); navigate(link.href); }}
                    className="inline-flex items-center gap-1.5 text-sm font-700 text-[#1A2E3F] border-b-2 border-[#1A2E3F] pb-0.5 hover:opacity-60 transition-opacity"
                  >
                    {link.title}
                    <ChevronRight size={13} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 bg-white border-b border-[#E2E8F0]">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-2xl font-800 text-[#1A2E3F] mb-6">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {faqData.map((faq, i) => (
                <div key={i} className="bg-[#F8FAFC] rounded-2xl border-2 border-[#E2E8F0] overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#F1F5F9] transition-colors"
                  >
                    <span className="font-700 text-[#1A2E3F] text-sm leading-snug">{faq.q}</span>
                    <ChevronDown size={15} className={`text-[#94A3B8] flex-shrink-0 transition-transform duration-200 ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-5 border-t border-[#E2E8F0]">
                      <p className="text-sm font-500 text-[#475569] leading-relaxed pt-4">{faq.a}</p>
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
              Want help maximising Amazon profit?
            </h2>
            <p className="text-[#A0B8CC] font-500 text-lg mb-8">
              EcomGrow helps Amazon sellers choose the right fulfillment strategy, reduce per-unit costs, and grow net margin.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/contact"
                onClick={e => { e.preventDefault(); navigate('/contact'); }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#0B1F33] rounded-xl font-800 hover:bg-[#EFF4FA] transition-colors text-base"
              >
                Talk to EcomGrow
                <ArrowRight size={18} />
              </a>
              <a
                href="/marketplace-comparison-tools"
                onClick={e => { e.preventDefault(); navigate('/marketplace-comparison-tools'); }}
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#A0B8CC] text-[#A0B8CC] rounded-xl font-700 hover:border-white hover:text-white transition-colors text-base"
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
