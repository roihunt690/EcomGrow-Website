import { useState, useCallback, useRef } from 'react';
import {
  ChevronRight, RotateCcw, TrendingUp, AlertCircle,
  CheckCircle, Info, ChevronDown, Copy, Share2, ArrowRight
} from 'lucide-react';
import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { navigate } from '../../router';

interface MarketplaceInputs {
  commissionPercent: string;
  shippingFee: string;
  fixedFee: string;
  gstPercent: string;
  returnRate: string;
  returnCost: string;
}

interface D2CInputs {
  paymentGatewayPercent: string;
  shippingCost: string;
  marketingCost: string;
  returnRate: string;
  returnCost: string;
  codFee: string;
  codPercentShare: string;
  rtoRate: string;
  rtoCost: string;
  packagingCost: string;
  techCost: string;
}

interface CommonInputs {
  sellingPrice: string;
  productCost: string;
}

interface CalcResult {
  commissionOrGatewayFee: number;
  shippingImpact: number;
  fixedOrMarketingCost: number;
  gstOnFees: number;
  returnImpact: number;
  rtoImpact: number;
  codImpact: number;
  packagingCost: number;
  techCost: number;
  totalCost: number;
  netProfit: number;
  netMarginPercent: number;
}

const SAMPLE = {
  common: { sellingPrice: '999', productCost: '350' },
  marketplace: {
    commissionPercent: '8', shippingFee: '65', fixedFee: '0',
    gstPercent: '18', returnRate: '8', returnCost: '80',
  },
  d2c: {
    paymentGatewayPercent: '2', shippingCost: '80', marketingCost: '120',
    returnRate: '5', returnCost: '90', codFee: '35', codPercentShare: '30',
    rtoRate: '8', rtoCost: '90', packagingCost: '15', techCost: '10',
  },
};

const defaultMarketplace: MarketplaceInputs = {
  commissionPercent: '', shippingFee: '', fixedFee: '0',
  gstPercent: '18', returnRate: '0', returnCost: '0',
};

const defaultD2C: D2CInputs = {
  paymentGatewayPercent: '2', shippingCost: '', marketingCost: '',
  returnRate: '0', returnCost: '0', codFee: '0', codPercentShare: '0',
  rtoRate: '0', rtoCost: '0', packagingCost: '0', techCost: '0',
};

const defaultCommon: CommonInputs = { sellingPrice: '', productCost: '' };

function pn(v: string): number {
  const n = parseFloat(v);
  return isNaN(n) ? 0 : n;
}

function calcMarketplace(sp: number, cogs: number, inp: MarketplaceInputs): CalcResult {
  const commissionOrGatewayFee = sp * pn(inp.commissionPercent) / 100;
  const shippingImpact = pn(inp.shippingFee);
  const fixedOrMarketingCost = pn(inp.fixedFee);
  const feesBeforeGST = commissionOrGatewayFee + shippingImpact + fixedOrMarketingCost;
  const gstOnFees = feesBeforeGST * pn(inp.gstPercent) / 100;
  const returnImpact = (pn(inp.returnRate) / 100) * pn(inp.returnCost);
  const totalCost = feesBeforeGST + gstOnFees + returnImpact;
  const netProfit = sp - cogs - totalCost;
  const netMarginPercent = sp > 0 ? (netProfit / sp) * 100 : 0;
  return {
    commissionOrGatewayFee, shippingImpact, fixedOrMarketingCost,
    gstOnFees, returnImpact, rtoImpact: 0, codImpact: 0,
    packagingCost: 0, techCost: 0, totalCost, netProfit, netMarginPercent,
  };
}

function calcD2C(sp: number, cogs: number, inp: D2CInputs): CalcResult {
  const commissionOrGatewayFee = sp * pn(inp.paymentGatewayPercent) / 100;
  const shippingImpact = pn(inp.shippingCost);
  const fixedOrMarketingCost = pn(inp.marketingCost);
  const returnImpact = (pn(inp.returnRate) / 100) * pn(inp.returnCost);
  const codImpact = (pn(inp.codPercentShare) / 100) * pn(inp.codFee);
  const rtoImpact = (pn(inp.rtoRate) / 100) * pn(inp.rtoCost);
  const packagingCost = pn(inp.packagingCost);
  const techCost = pn(inp.techCost);
  const totalCost = commissionOrGatewayFee + shippingImpact + fixedOrMarketingCost +
    returnImpact + codImpact + rtoImpact + packagingCost + techCost;
  const netProfit = sp - cogs - totalCost;
  const netMarginPercent = sp > 0 ? (netProfit / sp) * 100 : 0;
  return {
    commissionOrGatewayFee, shippingImpact, fixedOrMarketingCost,
    gstOnFees: 0, returnImpact, rtoImpact, codImpact,
    packagingCost, techCost, totalCost, netProfit, netMarginPercent,
  };
}

function fmt(n: number) {
  return '₹' + n.toFixed(2);
}
function fmtPct(n: number) {
  return n.toFixed(2) + '%';
}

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

function BreakdownRow({ label, value, bold, indent }: {
  label: string; value: string; bold?: boolean; indent?: boolean;
}) {
  return (
    <div className={`flex justify-between items-center py-2 border-b border-[#F1F5F9] last:border-0
      ${bold ? 'font-800 text-[#1A2E3F]' : 'text-[#475569]'}
      ${indent ? 'pl-3' : ''}`}
    >
      <span className={`text-sm ${bold ? 'text-[#1A2E3F]' : ''}`}>{label}</span>
      <span className={`text-sm font-700 ${bold ? 'text-[#1A2E3F] text-base' : 'text-[#1A2E3F]'}`}>{value}</span>
    </div>
  );
}

const faqData = [
  {
    q: 'Is D2C more profitable than marketplaces?',
    a: 'D2C can be more profitable than marketplaces when your customer acquisition cost (CAC) is low and repeat purchase rate is high. Marketplaces charge 8–15% commission plus shipping, GST, and closing fees — totalling 15–25% of selling price. D2C\'s biggest cost is marketing (CAC), which can be high for new brands. If marketing cost per order is below the marketplace fee structure, D2C wins. For most new brands, marketplaces are more profitable initially due to built-in traffic.',
  },
  {
    q: 'What marketplace fees reduce profit margin?',
    a: 'Key marketplace fees that reduce margin: (1) Referral/commission fee — 2% to 15% of selling price; (2) Shipping fee — ₹35 to ₹120 per order; (3) Closing fee — ₹0 to ₹25 per order; (4) GST at 18% on all the above; (5) Return and reverse shipping costs. Together these can total 20–30% of selling price for a mid-ticket product.',
  },
  {
    q: 'How does marketing cost affect D2C profit?',
    a: 'Marketing cost per order (also called Customer Acquisition Cost) is the single biggest variable in D2C profitability. If you spend ₹200 on Meta/Google ads to get one order of ₹999, that ₹200 comes directly off your margin. A 15% to 20% CAC-to-revenue ratio is considered healthy for D2C. This calculator lets you enter your per-order marketing cost so you see exactly how it impacts your net margin.',
  },
  {
    q: 'What is RTO and why does it hurt D2C margins?',
    a: 'RTO stands for Return to Origin — when a COD order is undelivered and returned to the seller. The seller bears both forward and reverse shipping costs, typically ₹80–₹120 per RTO event, with no payment collected. RTO rates in India average 20–35% for COD orders in fashion and lifestyle categories. A high RTO rate can make a D2C business structurally unprofitable even with healthy sales volume.',
  },
  {
    q: 'How to reduce RTO rate in D2C?',
    a: 'To reduce RTO: (1) Use IVR verification — call customers before dispatching COD orders; (2) Add a prepaid incentive — offer ₹30–₹50 discount to nudge buyers toward prepaid; (3) Use address intelligence tools to flag low-quality pin codes; (4) Improve product descriptions and images to reduce "not as expected" returns; (5) Add size guides and compatibility notes. Brands that reduce COD share from 70% to 40% typically see RTO drop from 30% to 12–15%.',
  },
  {
    q: 'How to calculate contribution margin?',
    a: 'Contribution Margin = Revenue − Variable Costs. Variable costs include: product cost (COGS), marketplace fees or marketing costs, shipping, payment gateway fees, return and RTO costs, packaging. Contribution Margin % = (Contribution Margin ÷ Revenue) × 100. For a sustainable D2C brand, contribution margin should be above 25% to cover fixed overheads and generate operating profit.',
  },
  {
    q: 'Is it better to sell on Amazon or my own website?',
    a: 'Amazon gives you immediate access to millions of buyers with zero marketing cost but charges 15–25% in total fees. Your own website gives you full margin but requires upfront investment in marketing, tech, and customer acquisition. Most successful Indian brands use both: Amazon for discovery and volume, D2C website for high-margin repeat orders and brand building. This calculator helps you find the margin crossover point for your specific product.',
  },
  {
    q: 'How to decide the right channel mix?',
    a: 'Calculate breakeven marketing cost on D2C: if marketplace total fees = 20% of SP, then D2C is better only if marketing + other costs < 20% of SP. Next, assess your product\'s repeat purchase rate. High repeat categories (supplements, skincare, pet food) benefit more from D2C since the second purchase has near-zero acquisition cost. Low repeat categories (electronics, furniture) tend to favour marketplaces.',
  },
  {
    q: 'What is a healthy net margin for D2C in India?',
    a: 'For D2C brands in India: contribution margin of 25–35% is considered healthy; net margin (after fixed costs) of 8–15% is strong. Marketplace-first brands can target contribution margins of 30–40% since there is no marketing cost, but competition and fees are high. Newer D2C brands often run at 5–10% contribution margin initially while scaling, which is acceptable if LTV (lifetime value) justifies the CAC.',
  },
  {
    q: 'What hidden costs do D2C brands miss?',
    a: 'Common missed D2C costs: (1) Payment gateway fee at 2–3% on every transaction; (2) COD handling charges — ₹25–₹50 per COD order; (3) RTO cost — full two-way shipping loss; (4) Tech costs — Shopify, apps, integrations; (5) Packaging costs per order; (6) Customer service cost; (7) Influencer/content marketing not captured in performance spend. This calculator covers all material per-order costs.',
  },
];

const schemaData = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Marketplace vs D2C Profit Calculator India | EcomGrow',
    description: 'Compare net profit and contribution margin for marketplace selling vs D2C website. Free profit calculator for Indian ecommerce brands.',
    url: 'https://ecomgrow.in/marketplace-comparison-tools/marketplace-vs-d2c-profit-calculator',
    publisher: { '@type': 'Organization', name: 'EcomGrow', url: 'https://ecomgrow.in' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Marketplace vs D2C Profit Calculator',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: 'Free online calculator for Indian ecommerce brands to compare net profit margin between marketplace selling and D2C website selling.',
    url: 'https://ecomgrow.in/marketplace-comparison-tools/marketplace-vs-d2c-profit-calculator',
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

export function MarketplaceVsD2CCalculatorPage() {
  const [common, setCommon] = useState<CommonInputs>(defaultCommon);
  const [marketplace, setMarketplace] = useState<MarketplaceInputs>(defaultMarketplace);
  const [d2c, setD2C] = useState<D2CInputs>(defaultD2C);
  const [results, setResults] = useState<{ marketplace: CalcResult; d2c: CalcResult } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [mpBreakdown, setMpBreakdown] = useState(false);
  const [d2cBreakdown, setD2CBreakdown] = useState(false);
  const [copied, setCopied] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);
  const inputsRef = useRef<HTMLDivElement>(null);

  const validate = useCallback((): boolean => {
    const errs: Record<string, string> = {};
    const sp = parseFloat(common.sellingPrice);
    const cogs = parseFloat(common.productCost);
    if (!common.sellingPrice || isNaN(sp) || sp <= 0) errs.sp = 'Enter a valid selling price greater than 0';
    if (!common.productCost || isNaN(cogs) || cogs < 0) errs.cogs = 'Enter a valid product cost (0 or more)';
    if (!marketplace.commissionPercent || isNaN(parseFloat(marketplace.commissionPercent))) errs.mpComm = 'Required';
    else if (pn(marketplace.commissionPercent) < 0 || pn(marketplace.commissionPercent) > 100) errs.mpComm = 'Must be 0–100';
    if (!marketplace.shippingFee || isNaN(parseFloat(marketplace.shippingFee))) errs.mpShip = 'Required';
    if (!d2c.paymentGatewayPercent || isNaN(parseFloat(d2c.paymentGatewayPercent))) errs.d2cPg = 'Required';
    else if (pn(d2c.paymentGatewayPercent) < 0 || pn(d2c.paymentGatewayPercent) > 100) errs.d2cPg = 'Must be 0–100';
    if (!d2c.shippingCost || isNaN(parseFloat(d2c.shippingCost))) errs.d2cShip = 'Required';
    if (!d2c.marketingCost || isNaN(parseFloat(d2c.marketingCost))) errs.d2cMkt = 'Required';
    if (pn(marketplace.gstPercent) < 0 || pn(marketplace.gstPercent) > 100) errs.mpGst = 'Must be 0–100';
    if (pn(marketplace.returnRate) < 0 || pn(marketplace.returnRate) > 100) errs.mpRet = 'Must be 0–100';
    if (pn(d2c.returnRate) < 0 || pn(d2c.returnRate) > 100) errs.d2cRet = 'Must be 0–100';
    if (pn(d2c.rtoRate) < 0 || pn(d2c.rtoRate) > 100) errs.rto = 'Must be 0–100';
    if (pn(d2c.codPercentShare) < 0 || pn(d2c.codPercentShare) > 100) errs.cod = 'Must be 0–100';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }, [common, marketplace, d2c]);

  const handleCompare = useCallback(() => {
    if (!validate()) return;
    const sp = parseFloat(common.sellingPrice);
    const cogs = parseFloat(common.productCost);
    setResults({
      marketplace: calcMarketplace(sp, cogs, marketplace),
      d2c: calcD2C(sp, cogs, d2c),
    });
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }, [common, marketplace, d2c, validate]);

  const handleReset = () => {
    setCommon(defaultCommon);
    setMarketplace(defaultMarketplace);
    setD2C(defaultD2C);
    setResults(null);
    setErrors({});
    setShowAdvanced(false);
  };

  const loadSample = () => {
    setCommon(SAMPLE.common);
    setMarketplace(SAMPLE.marketplace);
    setD2C(SAMPLE.d2c);
    setResults(null);
    setErrors({});
  };

  const copyResults = () => {
    if (!results) return;
    const text = [
      'Marketplace vs D2C Profit Comparison — EcomGrow',
      `Selling Price: ₹${common.sellingPrice} | Product Cost: ₹${common.productCost}`,
      '',
      'MARKETPLACE',
      `  Net Profit: ${fmt(results.marketplace.netProfit)}`,
      `  Net Margin: ${fmtPct(results.marketplace.netMarginPercent)}`,
      `  Total Cost: ${fmt(results.marketplace.totalCost)}`,
      '',
      'D2C (Your Website)',
      `  Net Profit: ${fmt(results.d2c.netProfit)}`,
      `  Net Margin: ${fmtPct(results.d2c.netMarginPercent)}`,
      `  Total Cost: ${fmt(results.d2c.totalCost)}`,
      '',
      'Calculate yours: https://ecomgrow.in/marketplace-comparison-tools/marketplace-vs-d2c-profit-calculator',
    ].join('\n');
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const shareWhatsApp = () => {
    if (!results) return;
    const winner = results.marketplace.netProfit >= results.d2c.netProfit ? 'Marketplace' : 'D2C';
    const msg = encodeURIComponent(
      `Marketplace vs D2C Profit Comparison\n\nMarketplace: ${fmt(results.marketplace.netProfit)} profit (${fmtPct(results.marketplace.netMarginPercent)} margin)\nD2C: ${fmt(results.d2c.netProfit)} profit (${fmtPct(results.d2c.netMarginPercent)} margin)\n\n${winner} wins for my product!\n\nCalculate yours: https://ecomgrow.in/marketplace-comparison-tools/marketplace-vs-d2c-profit-calculator`
    );
    window.open(`https://wa.me/?text=${msg}`, '_blank', 'noopener');
  };

  const setC = (k: keyof CommonInputs) => (v: string) => setCommon(p => ({ ...p, [k]: v }));
  const setMP = (k: keyof MarketplaceInputs) => (v: string) => setMarketplace(p => ({ ...p, [k]: v }));
  const setD = (k: keyof D2CInputs) => (v: string) => setD2C(p => ({ ...p, [k]: v }));

  const sp = parseFloat(common.sellingPrice) || 0;
  const cogs = parseFloat(common.productCost) || 0;
  const cogsWarning = sp > 0 && cogs >= sp;

  const winner = results
    ? results.marketplace.netProfit > results.d2c.netProfit ? 'marketplace'
      : results.d2c.netProfit > results.marketplace.netProfit ? 'd2c'
      : 'tie'
    : null;

  const profitDiff = results ? Math.abs(results.marketplace.netProfit - results.d2c.netProfit) : 0;
  const marginDiff = results ? Math.abs(results.marketplace.netMarginPercent - results.d2c.netMarginPercent) : 0;

  const pw = (a: number, b: number) => a > b ? 'mp' : b > a ? 'd2c' : 'tie';
  const fw = (a: number, b: number) => a < b ? 'mp' : b < a ? 'd2c' : 'tie';

  const lowerMarginWarning = results && (results.marketplace.netMarginPercent < 15 || results.d2c.netMarginPercent < 15);
  const highRtoWarning = results && results.d2c.rtoImpact > 20;

  return (
    <>
      <SEOHead
        title="Marketplace vs D2C Profit Calculator India"
        description="Compare net profit and margins between marketplace selling and D2C website for Indian ecommerce brands. Free contribution margin calculator."
        canonical="https://ecomgrow.in/marketplace-comparison-tools/marketplace-vs-d2c-profit-calculator"
        keywords="marketplace vs d2c profit calculator, d2c vs marketplace margin, marketplace fees vs d2c costs, d2c contribution margin calculator, ecommerce profit calculator india"
        schema={schemaData}
      />

      <div>
        <section className="bg-gradient-to-br from-[#0B1F33] to-[#0D2A47] py-16 border-b border-white/10">
          <div className="max-w-5xl mx-auto px-6">
            <Breadcrumb
              items={[
                { label: 'Marketplace Comparison Tools', href: '/marketplace-comparison-tools' },
                { label: 'Marketplace vs D2C Calculator', href: '/marketplace-comparison-tools/marketplace-vs-d2c-profit-calculator' },
              ]}
            />
            <h1 className="text-4xl lg:text-5xl font-800 text-white mb-4 leading-tight">
              Marketplace vs D2C Profit Calculator India
            </h1>
            <p className="text-lg text-[#A0B8CC] leading-relaxed mb-3 max-w-3xl">
              Compare your real net profit and contribution margin when selling on a marketplace versus your own D2C website. Enter one product, see both channels side by side.
            </p>
            <p className="text-sm text-[#7A98AE] italic mb-8">
              Sahi channel choose karo — marketplace ya apni website, numbers batayenge.
            </p>
            <button
              onClick={() => inputsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-[#0B1F33] rounded-xl font-700 text-base hover:bg-[#EFF4FA] transition-colors"
            >
              Compare Profit Now
              <ArrowRight size={18} />
            </button>
          </div>
        </section>

        <section className="py-10 bg-[#F8FAFC] border-b border-[#E2E8F0]" ref={inputsRef}>
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
              <div>
                <h2 className="text-2xl font-800 text-[#1A2E3F] mb-1">Enter Your Product Details</h2>
                <p className="text-sm font-500 text-[#64748B]">Fill in the required fields. Advanced costs are hidden by default.</p>
              </div>
              <button
                onClick={loadSample}
                className="text-sm text-[#1A2E3F] font-700 border-b-2 border-dashed border-[#1A2E3F] hover:opacity-60 transition-opacity pb-0.5"
              >
                Use sample values
              </button>
            </div>

            <div className="bg-white rounded-2xl border-2 border-[#E2E8F0] p-6 mb-6 shadow-sm">
              <h3 className="text-xs font-800 text-[#1A2E3F] uppercase tracking-wider mb-4">Common Inputs — Applies to Both Channels</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field
                  label="Selling Price per Order"
                  value={common.sellingPrice}
                  onChange={setC('sellingPrice')}
                  prefix="₹"
                  required
                  helper="Price the customer pays"
                  error={errors.sp}
                />
                <Field
                  label="Product Cost per Order (COGS)"
                  value={common.productCost}
                  onChange={setC('productCost')}
                  prefix="₹"
                  required
                  helper="Manufacturing + landed cost per unit"
                  error={errors.cogs}
                />
              </div>
              {cogsWarning && (
                <div className="mt-4 flex items-start gap-2.5 bg-amber-50 border-2 border-amber-200 rounded-xl px-4 py-3">
                  <AlertCircle size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm font-600 text-amber-800">Product cost is equal to or higher than selling price — you may be in loss even before any channel costs.</p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-2xl border-2 border-[#E2E8F0] overflow-hidden shadow-sm">
                <div className="bg-gradient-to-r from-[#FF6B00]/10 to-[#FF9900]/10 border-b-2 border-[#FF9900]/20 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#FF9900]/20 flex items-center justify-center">
                      <TrendingUp size={16} className="text-[#D97706]" />
                    </div>
                    <div>
                      <h3 className="font-800 text-[#1A2E3F] text-base">Marketplace</h3>
                      <p className="text-xs font-500 text-[#64748B]">Amazon, Flipkart, Meesho etc.</p>
                    </div>
                  </div>
                </div>
                <div className="p-5 space-y-4">
                  <Field
                    label="Commission / Referral Fee"
                    value={marketplace.commissionPercent}
                    onChange={setMP('commissionPercent')}
                    suffix="%"
                    max={100}
                    required
                    helper="Category-based % of selling price"
                    error={errors.mpComm}
                    tooltip="Amazon referral fee is 2–15%, Flipkart 5–12%, Meesho 1–5% depending on category"
                  />
                  <Field
                    label="Shipping Fee per Order"
                    value={marketplace.shippingFee}
                    onChange={setMP('shippingFee')}
                    prefix="₹"
                    required
                    helper="Easy Ship, FBA, or marketplace logistics charge"
                    error={errors.mpShip}
                  />
                  <Field
                    label="Fixed / Closing Fee"
                    value={marketplace.fixedFee}
                    onChange={setMP('fixedFee')}
                    prefix="₹"
                    helper="Category-based fixed fee per order"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Field
                      label="GST on Fees"
                      value={marketplace.gstPercent}
                      onChange={setMP('gstPercent')}
                      suffix="%"
                      max={100}
                      helper="Usually 18%"
                      error={errors.mpGst}
                      tooltip="GST is charged at 18% on all marketplace service fees on top of the base fee"
                    />
                    <Field
                      label="Return Rate"
                      value={marketplace.returnRate}
                      onChange={setMP('returnRate')}
                      suffix="%"
                      max={100}
                      helper="% of orders returned"
                      error={errors.mpRet}
                    />
                  </div>
                  <Field
                    label="Return Cost per Return"
                    value={marketplace.returnCost}
                    onChange={setMP('returnCost')}
                    prefix="₹"
                    helper="Reverse logistics cost per returned order"
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl border-2 border-[#E2E8F0] overflow-hidden shadow-sm">
                <div className="bg-gradient-to-r from-[#0EA5E9]/10 to-[#38BDF8]/10 border-b-2 border-[#0EA5E9]/20 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#0EA5E9]/20 flex items-center justify-center">
                      <TrendingUp size={16} className="text-[#0284C7]" />
                    </div>
                    <div>
                      <h3 className="font-800 text-[#1A2E3F] text-base">D2C (Your Website)</h3>
                      <p className="text-xs font-500 text-[#64748B]">Shopify, WooCommerce, custom store</p>
                    </div>
                  </div>
                </div>
                <div className="p-5 space-y-4">
                  <Field
                    label="Payment Gateway Fee"
                    value={d2c.paymentGatewayPercent}
                    onChange={setD('paymentGatewayPercent')}
                    suffix="%"
                    max={100}
                    required
                    helper="Razorpay/PayU typically charge 2–2.5%"
                    error={errors.d2cPg}
                    tooltip="Payment gateway platforms like Razorpay, Cashfree charge 1.5–3% per transaction on average"
                  />
                  <Field
                    label="Shipping Cost per Order"
                    value={d2c.shippingCost}
                    onChange={setD('shippingCost')}
                    prefix="₹"
                    required
                    helper="Shiprocket, Delhivery, or courier rate"
                    error={errors.d2cShip}
                  />
                  <Field
                    label="Marketing Cost per Order (CAC)"
                    value={d2c.marketingCost}
                    onChange={setD('marketingCost')}
                    prefix="₹"
                    required
                    helper="Total ad spend ÷ total orders in that period"
                    error={errors.d2cMkt}
                    tooltip="Customer Acquisition Cost: divide your total monthly ad spend by total orders to get per-order marketing cost"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Field
                      label="Return Rate"
                      value={d2c.returnRate}
                      onChange={setD('returnRate')}
                      suffix="%"
                      max={100}
                      helper="% of prepaid orders returned"
                      error={errors.d2cRet}
                    />
                    <Field
                      label="Return Cost / Return"
                      value={d2c.returnCost}
                      onChange={setD('returnCost')}
                      prefix="₹"
                      helper="Reverse shipping cost"
                    />
                  </div>

                  <button
                    onClick={() => setShowAdvanced(p => !p)}
                    className="w-full flex items-center justify-between text-sm font-700 text-[#64748B] hover:text-[#1A2E3F] transition-colors py-2 border-t-2 border-[#F1F5F9]"
                  >
                    <span>Advanced options — COD, RTO, Packaging, Tech</span>
                    <ChevronDown size={15} className={`transition-transform duration-200 ${showAdvanced ? 'rotate-180' : ''}`} />
                  </button>
                  {showAdvanced && (
                    <div className="space-y-4 pt-1">
                      <div className="grid grid-cols-2 gap-4">
                        <Field
                          label="COD % of Orders"
                          value={d2c.codPercentShare}
                          onChange={setD('codPercentShare')}
                          suffix="%"
                          max={100}
                          helper="What % of orders are COD"
                          error={errors.cod}
                          tooltip="COD percentage: if 40 out of 100 orders are COD, enter 40"
                        />
                        <Field
                          label="COD Handling Fee"
                          value={d2c.codFee}
                          onChange={setD('codFee')}
                          prefix="₹"
                          helper="Courier COD charge per order"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <Field
                          label="RTO Rate"
                          value={d2c.rtoRate}
                          onChange={setD('rtoRate')}
                          suffix="%"
                          max={100}
                          helper="% of orders returned undelivered"
                          error={errors.rto}
                          tooltip="RTO = Return to Origin. COD orders that are undelivered and returned. Forward + reverse shipping is lost."
                        />
                        <Field
                          label="RTO Cost per RTO"
                          value={d2c.rtoCost}
                          onChange={setD('rtoCost')}
                          prefix="₹"
                          helper="Forward + reverse shipping cost"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <Field
                          label="Packaging Cost"
                          value={d2c.packagingCost}
                          onChange={setD('packagingCost')}
                          prefix="₹"
                          helper="Box, tape, inserts per order"
                        />
                        <Field
                          label="Tech Cost per Order"
                          value={d2c.techCost}
                          onChange={setD('techCost')}
                          prefix="₹"
                          helper="Shopify + apps ÷ monthly orders"
                        />
                      </div>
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
                <p className="text-sm font-700 text-red-700">Please fill in all required fields to compare profit.</p>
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
                  winner === 'marketplace' ? 'bg-[#FFF8EE] border-[#FF9900]/40'
                    : winner === 'd2c' ? 'bg-[#EFF9FF] border-[#0EA5E9]/40'
                    : 'bg-[#F0FFF4] border-emerald-300'
                }`}>
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                      winner === 'marketplace' ? 'bg-[#FF9900]/20'
                        : winner === 'd2c' ? 'bg-[#0EA5E9]/20'
                        : 'bg-emerald-100'
                    }`}>
                      <TrendingUp size={24} className={
                        winner === 'marketplace' ? 'text-[#D97706]'
                          : winner === 'd2c' ? 'text-[#0284C7]'
                          : 'text-emerald-600'
                      } />
                    </div>
                    <div>
                      {winner === 'tie'
                        ? <p className="text-xl font-800 text-[#1A2E3F]">Both channels deliver equal net profit for this product.</p>
                        : <>
                            <p className="text-xl font-800 text-[#1A2E3F] mb-1">
                              {winner === 'marketplace' ? 'Marketplace' : 'D2C (Your Website)'} gives higher net profit for this product.
                            </p>
                            <div className="flex flex-wrap gap-4 mt-2">
                              <div className="bg-white rounded-xl px-4 py-2.5 border border-[#E2E8F0]">
                                <p className="text-xs font-600 text-[#64748B] mb-0.5">Profit Advantage</p>
                                <p className="text-2xl font-800 text-[#1A2E3F]">{fmt(profitDiff)}</p>
                                <p className="text-xs font-500 text-[#94A3B8]">per order</p>
                              </div>
                              <div className="bg-white rounded-xl px-4 py-2.5 border border-[#E2E8F0]">
                                <p className="text-xs font-600 text-[#64748B] mb-0.5">Margin Difference</p>
                                <p className="text-2xl font-800 text-[#1A2E3F]">{fmtPct(marginDiff)}</p>
                                <p className="text-xs font-500 text-[#94A3B8]">higher margin</p>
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
                  {
                    label: 'Marketplace',
                    r: results.marketplace,
                    color: '#FF9900',
                    bg: 'bg-[#FFF8EE]',
                    border: 'border-[#FF9900]/30',
                    isWinner: winner === 'marketplace',
                  },
                  {
                    label: 'D2C Website',
                    r: results.d2c,
                    color: '#0EA5E9',
                    bg: 'bg-[#EFF9FF]',
                    border: 'border-[#0EA5E9]/30',
                    isWinner: winner === 'd2c',
                  },
                ].map((p, i) => (
                  <div key={i} className={`rounded-2xl border-2 ${p.bg} ${p.border} p-5 ${p.isWinner ? 'ring-2 ring-offset-2 ring-emerald-400' : ''}`}>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-3 h-3 rounded-full" style={{ background: p.color }}></span>
                      <span className="font-800 text-[#1A2E3F] text-sm">{p.label}</span>
                      {p.isWinner && <span className="ml-auto text-[10px] font-800 text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full uppercase tracking-wide">Winner</span>}
                    </div>
                    <p className={`text-4xl font-800 mb-1 ${p.r.netProfit >= 0 ? 'text-[#1A2E3F]' : 'text-red-600'}`}>
                      {fmt(p.r.netProfit)}
                    </p>
                    <p className="text-sm font-600 text-[#64748B]">Net Profit per Order</p>
                    <div className="mt-3 pt-3 border-t border-white/60">
                      <p className={`text-2xl font-800 ${p.r.netMarginPercent >= 0 ? 'text-[#1A2E3F]' : 'text-red-600'}`}>
                        {fmtPct(p.r.netMarginPercent)}
                      </p>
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
                          <span className="inline-flex items-center justify-end gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#FF9900] inline-block"></span>Marketplace
                          </span>
                        </th>
                        <th className="py-3.5 px-5 text-right text-xs font-800 text-[#64748B] uppercase tracking-wider">
                          <span className="inline-flex items-center justify-end gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#0EA5E9] inline-block"></span>D2C
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { label: 'Net Profit per Order', mpV: fmt(results.marketplace.netProfit), d2V: fmt(results.d2c.netProfit), winFn: pw, mpN: results.marketplace.netProfit, d2N: results.d2c.netProfit, highlight: true },
                        { label: 'Net Margin %', mpV: fmtPct(results.marketplace.netMarginPercent), d2V: fmtPct(results.d2c.netMarginPercent), winFn: pw, mpN: results.marketplace.netMarginPercent, d2N: results.d2c.netMarginPercent, highlight: false },
                        { label: 'Total Costs', mpV: fmt(results.marketplace.totalCost), d2V: fmt(results.d2c.totalCost), winFn: fw, mpN: results.marketplace.totalCost, d2N: results.d2c.totalCost, highlight: false },
                        { label: 'Commission / Payment Gateway', mpV: fmt(results.marketplace.commissionOrGatewayFee), d2V: fmt(results.d2c.commissionOrGatewayFee), winFn: fw, mpN: results.marketplace.commissionOrGatewayFee, d2N: results.d2c.commissionOrGatewayFee, highlight: false },
                        { label: 'Shipping Cost', mpV: fmt(results.marketplace.shippingImpact), d2V: fmt(results.d2c.shippingImpact), winFn: fw, mpN: results.marketplace.shippingImpact, d2N: results.d2c.shippingImpact, highlight: false },
                        { label: 'Marketing / Fixed Fee', mpV: fmt(results.marketplace.fixedOrMarketingCost), d2V: fmt(results.d2c.fixedOrMarketingCost), winFn: fw, mpN: results.marketplace.fixedOrMarketingCost, d2N: results.d2c.fixedOrMarketingCost, highlight: false },
                        { label: 'Returns Impact', mpV: fmt(results.marketplace.returnImpact), d2V: fmt(results.d2c.returnImpact), winFn: fw, mpN: results.marketplace.returnImpact, d2N: results.d2c.returnImpact, highlight: false },
                        { label: 'RTO Impact', mpV: '—', d2V: fmt(results.d2c.rtoImpact), winFn: null, mpN: 0, d2N: 0, highlight: false },
                        { label: 'COD Impact', mpV: '—', d2V: fmt(results.d2c.codImpact), winFn: null, mpN: 0, d2N: 0, highlight: false },
                        { label: 'GST on Fees', mpV: fmt(results.marketplace.gstOnFees), d2V: '—', winFn: null, mpN: 0, d2N: 0, highlight: false },
                      ].map((row, i) => {
                        const w = row.winFn ? row.winFn(row.mpN, row.d2N) : 'tie';
                        return (
                          <tr key={i} className={row.highlight ? 'bg-[#F0F7FF]' : i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'}>
                            <td className="py-3 px-5 text-sm font-600 text-[#475569] border-b border-[#E2E8F0]">{row.label}</td>
                            <td className={`py-3 px-5 text-sm text-right font-700 border-b border-[#E2E8F0] ${w === 'mp' ? 'text-emerald-600' : 'text-[#1A2E3F]'}`}>
                              {row.mpV}
                              {w === 'mp' && row.mpV !== '—' && <span className="ml-1 text-[9px] bg-emerald-50 text-emerald-600 font-800 px-1.5 py-0.5 rounded">BETTER</span>}
                            </td>
                            <td className={`py-3 px-5 text-sm text-right font-700 border-b border-[#E2E8F0] ${w === 'd2c' ? 'text-emerald-600' : 'text-[#1A2E3F]'}`}>
                              {row.d2V}
                              {w === 'd2c' && row.d2V !== '—' && <span className="ml-1 text-[9px] bg-emerald-50 text-emerald-600 font-800 px-1.5 py-0.5 rounded">BETTER</span>}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {[
                  {
                    label: 'Marketplace Breakdown', color: '#FF9900', isOpen: mpBreakdown,
                    toggle: () => setMpBreakdown(p => !p),
                    rows: [
                      { label: 'Commission Fee', value: fmt(results.marketplace.commissionOrGatewayFee) },
                      { label: 'Shipping Fee', value: fmt(results.marketplace.shippingImpact) },
                      { label: 'Fixed / Closing Fee', value: fmt(results.marketplace.fixedOrMarketingCost) },
                      { label: 'GST on Fees (18%)', value: fmt(results.marketplace.gstOnFees) },
                      { label: 'Return Impact', value: fmt(results.marketplace.returnImpact) },
                      { label: 'Total Cost', value: fmt(results.marketplace.totalCost), bold: true },
                      { label: 'Net Profit', value: fmt(results.marketplace.netProfit), bold: true },
                    ],
                  },
                  {
                    label: 'D2C Breakdown', color: '#0EA5E9', isOpen: d2cBreakdown,
                    toggle: () => setD2CBreakdown(p => !p),
                    rows: [
                      { label: 'Payment Gateway Fee', value: fmt(results.d2c.commissionOrGatewayFee) },
                      { label: 'Shipping Cost', value: fmt(results.d2c.shippingImpact) },
                      { label: 'Marketing Cost (CAC)', value: fmt(results.d2c.fixedOrMarketingCost) },
                      { label: 'COD Expected Cost', value: fmt(results.d2c.codImpact) },
                      { label: 'Return Cost', value: fmt(results.d2c.returnImpact) },
                      { label: 'RTO Cost', value: fmt(results.d2c.rtoImpact) },
                      { label: 'Packaging Cost', value: fmt(results.d2c.packagingCost) },
                      { label: 'Tech Cost', value: fmt(results.d2c.techCost) },
                      { label: 'Total Cost', value: fmt(results.d2c.totalCost), bold: true },
                      { label: 'Net Profit', value: fmt(results.d2c.netProfit), bold: true },
                    ],
                  },
                ].map((p, i) => (
                  <div key={i} className="bg-white rounded-2xl border-2 border-[#E2E8F0] overflow-hidden shadow-sm">
                    <button
                      onClick={p.toggle}
                      className="w-full flex items-center justify-between gap-3 px-5 py-4 hover:bg-[#F8FAFC] transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-3 h-3 rounded-full" style={{ background: p.color }}></span>
                        <span className="font-800 text-[#1A2E3F] text-sm">{p.label}</span>
                      </div>
                      <ChevronDown size={15} className={`text-[#64748B] transition-transform duration-200 ${p.isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {p.isOpen && (
                      <div className="px-5 pb-4">
                        {p.rows.map((row, j) => (
                          <BreakdownRow key={j} label={row.label} value={row.value} bold={row.bold} />
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {(lowerMarginWarning || highRtoWarning) && (
                <div className="mb-6 p-5 bg-amber-50 border-2 border-amber-200 rounded-2xl space-y-2">
                  <p className="text-sm font-800 text-amber-900 uppercase tracking-wide">Action Tips</p>
                  {lowerMarginWarning && (
                    <div className="flex items-start gap-2.5 text-sm font-600 text-amber-800">
                      <Info size={15} className="flex-shrink-0 mt-0.5 text-amber-600" />
                      Margin below 15% on one or both channels — review pricing, shipping fee, and marketing cost inputs.
                    </div>
                  )}
                  {highRtoWarning && (
                    <div className="flex items-start gap-2.5 text-sm font-600 text-amber-800">
                      <Info size={15} className="flex-shrink-0 mt-0.5 text-amber-600" />
                      High RTO impact detected — implement IVR verification and prepaid incentives to reduce COD RTO rate.
                    </div>
                  )}
                </div>
              )}

              <div className="bg-[#F8FAFC] rounded-2xl border-2 border-[#E2E8F0] p-6 mb-6">
                <p className="text-base font-800 text-[#1A2E3F] mb-1.5">Want a free profitability plan?</p>
                <p className="text-sm font-500 text-[#64748B] mb-4">We will review your numbers and share quick actions to improve contribution margin on both channels.</p>
                <a
                  href="/contact"
                  onClick={e => { e.preventDefault(); navigate('/contact'); }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#1A2E3F] text-white rounded-xl font-700 text-sm hover:bg-[#0D2A47] transition-colors"
                >
                  Get Free Plan
                  <ArrowRight size={15} />
                </a>
              </div>

              <div className="flex flex-wrap gap-5 text-sm font-600 text-[#475569]">
                {['Built by EcomGrow ecommerce team', 'Profit-first approach', 'Used by ecommerce brands'].map((t, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle size={15} className="text-emerald-500" />
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="py-14 bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <div className="max-w-5xl mx-auto px-6 space-y-12">
            <div>
              <h2 className="text-2xl font-800 text-[#1A2E3F] mb-3">Marketplace vs D2C — What is the Difference?</h2>
              <p className="text-[#475569] font-500 leading-relaxed mb-4">
                A marketplace like Amazon, Flipkart, or Meesho gives you instant access to millions of buyers. You list your product, pay their fees, and they handle discovery and trust. Your marketing cost is effectively zero — the platform brings the traffic. But in exchange, you pay 15–25% of your selling price in combined fees.
              </p>
              <p className="text-[#475569] font-500 leading-relaxed mb-4">
                A D2C (Direct to Consumer) channel — your own Shopify or WooCommerce store — gives you full control. No platform fees, no commission, no closing fee. But you must generate your own traffic through Meta ads, Google, influencers, and SEO. The primary cost is marketing, not fees.
              </p>
              <p className="text-[#475569] font-500 leading-relaxed">
                The profit difference comes down to one question: is your marketing cost per order higher or lower than the marketplace fee on that same order? This calculator helps you answer that question with your real numbers.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-800 text-[#1A2E3F] mb-3">Marketplace Fees Explained</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-white border-2 border-[#E2E8F0]">
                      <th className="text-left px-4 py-3.5 font-800 text-[#1A2E3F] border border-[#E2E8F0]">Fee Component</th>
                      <th className="text-left px-4 py-3.5 font-800 text-[#1A2E3F] border border-[#E2E8F0]">Typical Range</th>
                      <th className="text-left px-4 py-3.5 font-800 text-[#1A2E3F] border border-[#E2E8F0]">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Referral / Commission', '2% to 15% of SP', 'Varies by category'],
                      ['Shipping / Fulfilment', '₹35 to ₹120 per order', 'Weight and zone based'],
                      ['Closing Fee', '₹0 to ₹25 per order', 'Category specific'],
                      ['GST on Fees', '18% on all above fees', 'Charged on top of base fees'],
                      ['Return Shipping', '₹40 to ₹100 per return', 'Applied at return rate'],
                    ].map(([fee, range, notes], i) => (
                      <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'}>
                        <td className="px-4 py-3 font-700 text-[#1A2E3F] border border-[#E2E8F0]">{fee}</td>
                        <td className="px-4 py-3 font-600 text-[#475569] border border-[#E2E8F0]">{range}</td>
                        <td className="px-4 py-3 text-[#64748B] border border-[#E2E8F0]">{notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-800 text-[#1A2E3F] mb-3">D2C Costs Explained</h2>
              <p className="text-[#475569] font-500 leading-relaxed mb-4">
                D2C has no platform commission, but several unique cost lines that do not exist on marketplaces:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { cost: 'Payment Gateway', desc: 'Razorpay, Cashfree charge 1.5–2.5% per transaction. Adds up at scale.' },
                  { cost: 'Marketing / CAC', desc: 'Your customer acquisition cost. Often ₹100–₹400 per new order. The biggest variable.' },
                  { cost: 'Shipping', desc: 'Third-party couriers via Shiprocket, Delhivery etc. ₹60–₹120 per shipment.' },
                  { cost: 'COD Handling', desc: '₹25–₹50 per COD order from courier. Higher for remote pin codes.' },
                  { cost: 'RTO (Return to Origin)', desc: 'Full two-way shipping lost when COD order is undelivered. 20–35% on COD is common.' },
                  { cost: 'Tech & Platform', desc: 'Shopify subscription + apps divided by monthly order volume = per-order tech cost.' },
                ].map((item, i) => (
                  <div key={i} className="bg-white rounded-xl border-2 border-[#E2E8F0] p-4">
                    <p className="font-800 text-[#1A2E3F] text-sm mb-1">{item.cost}</p>
                    <p className="text-sm font-500 text-[#64748B] leading-snug">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-800 text-[#1A2E3F] mb-3">When Marketplace is Better</h2>
              <ul className="space-y-2">
                {[
                  'Your marketing cost per order is higher than 20% of selling price',
                  'You are a new brand without an existing customer base or email list',
                  'Your product has low repeat purchase rate (one-time buys like electronics or gifting)',
                  'You want to scale volume fast without building paid acquisition infrastructure',
                  'Your product category has low return rates on marketplaces',
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm font-600 text-[#475569] bg-white rounded-xl px-4 py-3 border-2 border-[#E2E8F0]">
                    <CheckCircle size={15} className="text-[#FF9900] flex-shrink-0 mt-0.5" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-800 text-[#1A2E3F] mb-3">When D2C is Better</h2>
              <ul className="space-y-2">
                {[
                  'Your marketing cost per order is below 15% of selling price (strong brand or strong SEO)',
                  'Your product has high repeat purchase rate — supplements, skincare, pet food, consumables',
                  'You want to build first-party customer data and email/WhatsApp lists',
                  'You are selling a premium or branded product where marketplace cheapens the positioning',
                  'Your LTV (lifetime value) is 3x or more than first-order acquisition cost',
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm font-600 text-[#475569] bg-white rounded-xl px-4 py-3 border-2 border-[#E2E8F0]">
                    <CheckCircle size={15} className="text-[#0EA5E9] flex-shrink-0 mt-0.5" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-800 text-[#1A2E3F] mb-3">How to Use This Calculator</h2>
              <ol className="space-y-3">
                {[
                  'Enter your selling price and product cost. These apply to both channels.',
                  'Under Marketplace, enter commission percent for your category and the shipping fee you typically pay.',
                  'Under D2C, enter your payment gateway percent (usually 2%), your courier shipping cost, and your marketing cost per order.',
                  'Optionally open Advanced options to add COD fee, RTO rate, packaging and tech cost for a complete D2C picture.',
                  'Click Compare Profit to see side-by-side results with a winner banner, detailed table, and breakdowns.',
                  'Use Copy Results or Share on WhatsApp to save or discuss the comparison.',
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
              <p className="text-sm font-600 text-[#475569] mb-4">Product: ₹999 selling price, ₹350 COGS. Amazon 8% commission + ₹65 ship vs D2C with ₹80 shipping, ₹120 CAC, 30% COD at ₹35, 8% RTO at ₹90.</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-white border-2 border-[#E2E8F0]">
                      <th className="text-left px-4 py-3.5 font-800 text-[#1A2E3F] border border-[#E2E8F0]">Item</th>
                      <th className="text-right px-4 py-3.5 font-800 text-[#1A2E3F] border border-[#E2E8F0]">
                        <span className="inline-flex items-center justify-end gap-1.5"><span className="w-2 h-2 rounded-full bg-[#FF9900] inline-block"></span>Marketplace</span>
                      </th>
                      <th className="text-right px-4 py-3.5 font-800 text-[#1A2E3F] border border-[#E2E8F0]">
                        <span className="inline-flex items-center justify-end gap-1.5"><span className="w-2 h-2 rounded-full bg-[#0EA5E9] inline-block"></span>D2C</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Selling Price', '₹999', '₹999'],
                      ['Product Cost (COGS)', '₹350', '₹350'],
                      ['Commission / Payment Gateway (8% / 2%)', '₹79.92', '₹19.98'],
                      ['Shipping', '₹65', '₹80'],
                      ['Marketing Cost (CAC)', '—', '₹120'],
                      ['Fixed / Closing Fee', '₹0', '—'],
                      ['GST on Fees (18%)', '₹26.08', '—'],
                      ['COD Expected Cost (30% × ₹35)', '—', '₹10.50'],
                      ['RTO Cost (8% × ₹90)', '—', '₹7.20'],
                      ['Return Impact (8% × ₹80)', '₹6.40', '—'],
                      ['Total Platform / Channel Cost', '₹177.40', '₹237.68'],
                      ['Net Profit', '₹471.60', '₹411.32'],
                      ['Net Margin %', '47.2%', '41.2%'],
                    ].map(([item, mp, d2], i) => (
                      <tr key={i} className={i >= 10 ? 'bg-[#F0FFF4] font-800' : i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'}>
                        <td className="px-4 py-2.5 font-600 text-[#1A2E3F] border border-[#E2E8F0]">{item}</td>
                        <td className="px-4 py-2.5 text-right font-600 text-[#475569] border border-[#E2E8F0]">{mp}</td>
                        <td className="px-4 py-2.5 text-right font-600 text-[#475569] border border-[#E2E8F0]">{d2}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs font-600 text-[#94A3B8]">In this example, Marketplace wins because CAC on D2C is high. But if the brand reduces CAC to ₹60 through SEO and email retargeting, D2C wins at ₹481.52 vs ₹471.60. Channel strategy is dynamic — recalculate as you scale.</p>
            </div>

            <div>
              <h2 className="text-2xl font-800 text-[#1A2E3F] mb-3">Common Mistakes Brands Make</h2>
              <ul className="space-y-3">
                {[
                  'Comparing marketplace vs D2C only on commission rate, ignoring that D2C requires marketing spend to replace that traffic.',
                  'Not accounting for RTO cost in D2C. A 25% RTO at ₹100 per RTO = ₹25 per order average, comparable to a marketplace shipping fee.',
                  'Assuming low GST input credit is enough to offset marketplace fees — ITC reduces the burden but does not eliminate it.',
                  'Forgetting payment gateway fee on D2C. At 2% on ₹1,000 orders, that is ₹20,000 per 1,000 orders — not trivial.',
                  'Treating marketing cost as fixed — as you scale, CAC on D2C usually rises unless organic channels (SEO, email) are built in parallel.',
                ].map((mistake, i) => (
                  <li key={i} className="flex gap-3 text-sm font-600 text-[#475569] leading-relaxed bg-amber-50 rounded-xl px-4 py-3.5 border-2 border-amber-100">
                    <AlertCircle size={15} className="text-amber-600 flex-shrink-0 mt-0.5" />
                    {mistake}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-800 text-[#1A2E3F] mb-3">Tips to Improve Contribution Margin</h2>
              <div className="space-y-3">
                {[
                  { tip: 'Reduce RTO through IVR and prepaid incentives', desc: 'A 10-percentage-point reduction in RTO rate from 30% to 20% on a ₹1,000 product with ₹100 RTO cost saves ₹10 per order. At 5,000 orders per month, that is ₹50,000 monthly margin improvement.' },
                  { tip: 'Build email and WhatsApp retargeting for D2C', desc: 'The second purchase on your D2C website costs near zero in marketing if your retention infrastructure is set up. This is the single most powerful lever to improve D2C contribution margin over time.' },
                  { tip: 'Negotiate courier rates as volume grows', desc: 'Courier rates are negotiable above 500 shipments per day. A ₹15 reduction in per-order shipping cost at 3,000 orders per month saves ₹45,000 monthly.' },
                  { tip: 'Use marketplace for customer acquisition, D2C for retention', desc: 'Many successful brands use Amazon to acquire customers at marketplace economics, then shift repeat buyers to D2C for higher margin reorders. This blended model often produces the best overall unit economics.' },
                  { tip: 'Claim GST ITC on marketplace fees', desc: 'If you are GST registered, the 18% GST charged on marketplace fees is claimable as input tax credit in your GST return. This effectively reduces your net fee by ~15%, improving contribution margin on marketplace orders.' },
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
                  { title: 'Amazon vs Meesho Calculator', href: '/marketplace-comparison-tools/amazon-vs-meesho-profit-calculator' },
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
              Want help building a channel strategy that maximises margin?
            </h2>
            <p className="text-[#A0B8CC] font-500 text-lg mb-8">
              EcomGrow helps ecommerce brands find the right channel mix, reduce costs, and grow contribution margin across marketplace and D2C.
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
