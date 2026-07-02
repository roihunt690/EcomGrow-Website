import { useState, useCallback } from 'react';
import { Package, RotateCcw, ChevronDown, ChevronUp, ArrowRight, Lightbulb, Calculator, TrendingDown, AlertCircle, CheckCircle2 } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';

interface Inputs {
  length: string;
  width: string;
  height: string;
  unit: 'cm' | 'inches';
  units: string;
  months: string;
  ratePerCubicFoot: string;
}

interface Results {
  volumePerUnitCubicFeet: number;
  totalVolumeCubicFeet: number;
  monthlyCost: number;
  costPerUnit: number;
  threeMonthCost: number;
  sixMonthCost: number;
}

const DEFAULT_INPUTS: Inputs = {
  length: '',
  width: '',
  height: '',
  unit: 'cm',
  units: '',
  months: '1',
  ratePerCubicFoot: '38',
};

function cmToFeet(cm: number) { return cm / 30.48; }
function inchesToFeet(inches: number) { return inches / 12; }

function compute(inp: Inputs): Results | null {
  const l = parseFloat(inp.length);
  const w = parseFloat(inp.width);
  const h = parseFloat(inp.height);
  const units = parseInt(inp.units, 10);
  const rate = parseFloat(inp.ratePerCubicFoot);

  if (!l || !w || !h || !units || !rate || l <= 0 || w <= 0 || h <= 0 || units <= 0 || rate <= 0) return null;

  const toFeet = inp.unit === 'cm' ? cmToFeet : inchesToFeet;
  const lf = toFeet(l);
  const wf = toFeet(w);
  const hf = toFeet(h);

  const volumePerUnitCubicFeet = lf * wf * hf;
  const totalVolumeCubicFeet = volumePerUnitCubicFeet * units;
  const monthlyCost = totalVolumeCubicFeet * rate;
  const costPerUnit = monthlyCost / units;
  const threeMonthCost = monthlyCost * 3;
  const sixMonthCost = monthlyCost * 6;

  return { volumePerUnitCubicFeet, totalVolumeCubicFeet, monthlyCost, costPerUnit, threeMonthCost, sixMonthCost };
}

function fmtINR(n: number) {
  return '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtVol(n: number) {
  return n.toFixed(4) + ' cu ft';
}

const FAQS = [
  {
    q: 'What is Amazon FBA storage fee?',
    a: 'Amazon FBA storage fee is a monthly charge Amazon collects for storing your inventory in their fulfillment centers. The fee is based on the volume (cubic feet) your products occupy in the warehouse, not the number of units. This means bulkier products cost more to store, even if they are lightweight.',
  },
  {
    q: 'How are Amazon storage fees calculated?',
    a: 'Amazon storage fees are calculated by measuring the volume of your product (Length × Width × Height), converting it to cubic feet, multiplying by the number of units stored, and then multiplying by the monthly storage rate per cubic foot. The formula is: Storage Fee = Total Cubic Feet × Monthly Rate per Cubic Foot.',
  },
  {
    q: 'Does Amazon charge storage fees monthly?',
    a: 'Yes, Amazon charges FBA storage fees monthly. The fee is assessed based on the daily average volume of inventory stored during the month. Amazon India charges storage fees per cubic foot per month, and the rates may vary based on product size tier and the time of year.',
  },
  {
    q: 'What happens if inventory stays too long in Amazon warehouse?',
    a: 'If inventory remains in Amazon fulfillment centers for an extended period (typically over 181 days or 365 days depending on the policy), Amazon may charge aged inventory surcharges or long-term storage fees in addition to regular monthly storage fees. Slow-moving inventory can significantly erode profit margins over time.',
  },
  {
    q: 'How can I reduce Amazon storage costs?',
    a: 'You can reduce Amazon storage costs by optimizing your packaging to reduce product volume, maintaining lean inventory levels through better demand forecasting, improving your sell-through rate with targeted promotions or pricing adjustments, creating removal orders for slow-moving SKUs, and regularly auditing inventory health in your Seller Central account.',
  },
  {
    q: 'Is this calculator accurate for Amazon India?',
    a: 'This calculator uses a standard monthly storage rate per cubic foot which is typical for Amazon India FBA. The default rate of ₹38 per cubic foot per month is a commonly referenced benchmark. However, actual Amazon storage fees may vary based on your product size tier, current Amazon fee schedules, and seasonal fee variations. Always cross-check with your Seller Central account for the most current rates.',
  },
];

const TIPS = [
  {
    icon: <Package size={18} />,
    title: 'Reduce Packaging Size',
    desc: 'Optimize your product packaging to minimize dimensions. Even a small reduction in size can significantly lower your storage fee across thousands of units.',
  },
  {
    icon: <TrendingDown size={18} />,
    title: 'Avoid Overstocking',
    desc: 'Send only as much inventory as you expect to sell in 30–60 days. Overstocking ties up capital and increases your monthly storage bill.',
  },
  {
    icon: <CheckCircle2 size={18} />,
    title: 'Improve Sell-Through Rate',
    desc: 'Run targeted ads, optimize listings, and use promotions to move inventory faster. A higher sell-through rate means less time in storage.',
  },
  {
    icon: <AlertCircle size={18} />,
    title: 'Remove Slow-Moving Products',
    desc: 'Use Amazon removal orders for SKUs with low velocity. The removal fee is usually cheaper than months of accumulated storage fees.',
  },
];

const RELATED = [
  { title: 'Amazon FBA Calculator', href: '/calculators/amazon-fba-calculator', desc: 'Estimate total FBA fees and net profit per unit.' },
  { title: 'Amazon India Profit Calculator', href: '/calculators/amazon-india-profit-calculator', desc: 'Full profit breakdown after all Amazon India fees.' },
  { title: 'Amazon Volumetric Weight Calculator', href: '/calculators/amazon-volumetric-weight-calculator-india', desc: 'Calculate dimensional weight for Amazon shipments.' },
  { title: 'Break Even ROAS Calculator', href: '/calculators/break-even-roas-calculator', desc: 'Find the minimum ROAS your ad campaigns need.' },
];

export function AmazonStorageFeeCalculator() {
  const [inputs, setInputs] = useState<Inputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<Results | null>(null);
  const [calculated, setCalculated] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const set = useCallback((field: keyof Inputs, value: string) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleCalculate = () => {
    const r = compute(inputs);
    setResults(r);
    setCalculated(true);
  };

  const handleReset = () => {
    setInputs(DEFAULT_INPUTS);
    setResults(null);
    setCalculated(false);
  };

  const inputBase = 'w-full border border-[#E5E7EB] rounded-lg px-4 py-3 text-sm text-[#0B1F33] bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8] transition-colors placeholder-[#9CA3AF]';

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Amazon Storage Fee Calculator India',
    description: 'Estimate Amazon FBA storage fees based on product dimensions, units stored, and storage duration.',
    url: 'https://ecomgrow.in/calculators/amazon-storage-fee-calculator-india',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
  };

  return (
    <>
      <SEOHead
        title="Amazon Storage Fee Calculator India | Estimate FBA Storage Cost"
        description="Estimate Amazon FBA storage fees instantly using our Amazon Storage Fee Calculator India. Calculate monthly storage cost, per unit storage fee, and inventory holding cost for Amazon sellers."
        canonical="https://ecomgrow.in/calculators/amazon-storage-fee-calculator-india"
        keywords="amazon storage fee calculator india, amazon fba storage fee, amazon inventory storage cost, amazon monthly storage fee, fba storage calculator india, amazon storage cost per cubic foot"
        schema={[pageSchema, faqSchema]}
      />

      <section className="bg-[#F8FAFC] py-10 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6">
          <Breadcrumb items={[
            { label: 'Calculators', href: '/calculators' },
            { label: 'Amazon Storage Fee Calculator India', href: '/calculators/amazon-storage-fee-calculator-india' },
          ]} />
          <div className="max-w-3xl mt-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#EFF6FF] rounded-full text-xs font-600 text-[#1D4ED8] mb-4">
              <Package size={13} />
              Amazon FBA Tools
            </div>
            <h1 className="text-4xl lg:text-5xl font-800 text-[#0B1F33] mb-4 leading-tight">
              Amazon Storage Fee Calculator India
            </h1>
            <p className="text-lg text-[#4B5563] leading-relaxed max-w-2xl mb-6">
              Estimate Amazon FBA storage cost based on product dimensions, units stored, and storage duration. Understand how inventory size impacts your storage expenses.
            </p>
            <div className="flex flex-wrap gap-4">
              {['Built for Amazon sellers', 'Easy to understand results', 'Useful for FBA inventory planning'].map(t => (
                <div key={t} className="flex items-center gap-2 text-sm text-[#374151]">
                  <span className="w-5 h-5 rounded-full bg-[#DCFCE7] flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={12} className="text-[#16A34A]" />
                  </span>
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

            <div className="lg:col-span-3">
              <div className="bg-white border border-[#E5E7EB] rounded-2xl shadow-sm overflow-hidden">
                <div className="px-7 py-5 border-b border-[#F3F4F6] bg-[#F8FAFC]">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] flex items-center justify-center text-[#1D4ED8]">
                      <Calculator size={18} />
                    </div>
                    <div>
                      <h2 className="text-base font-700 text-[#0B1F33]">Storage Fee Calculator</h2>
                      <p className="text-xs text-[#6B7280]">Enter product dimensions and inventory details</p>
                    </div>
                  </div>
                </div>

                <div className="px-7 py-6 space-y-5">
                  <div>
                    <label className="block text-sm font-600 text-[#374151] mb-2">
                      Product Dimensions
                      <span className="ml-1.5 text-xs font-400 text-[#9CA3AF]">(Length × Width × Height)</span>
                    </label>
                    <div className="grid grid-cols-4 gap-3">
                      <input
                        type="number"
                        min="0"
                        placeholder="Length"
                        value={inputs.length}
                        onChange={e => set('length', e.target.value)}
                        className={inputBase}
                      />
                      <input
                        type="number"
                        min="0"
                        placeholder="Width"
                        value={inputs.width}
                        onChange={e => set('width', e.target.value)}
                        className={inputBase}
                      />
                      <input
                        type="number"
                        min="0"
                        placeholder="Height"
                        value={inputs.height}
                        onChange={e => set('height', e.target.value)}
                        className={inputBase}
                      />
                      <select
                        value={inputs.unit}
                        onChange={e => set('unit', e.target.value as 'cm' | 'inches')}
                        className={inputBase}
                      >
                        <option value="cm">cm</option>
                        <option value="inches">inches</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-600 text-[#374151] mb-2">Number of Units Stored</label>
                      <input
                        type="number"
                        min="1"
                        placeholder="e.g. 100"
                        value={inputs.units}
                        onChange={e => set('units', e.target.value)}
                        className={inputBase}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-600 text-[#374151] mb-2">Months in Storage</label>
                      <input
                        type="number"
                        min="1"
                        max="24"
                        placeholder="e.g. 1"
                        value={inputs.months}
                        onChange={e => set('months', e.target.value)}
                        className={inputBase}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-600 text-[#374151] mb-1">
                      Storage Rate per Cubic Foot per Month
                      <span className="ml-1.5 text-xs font-400 text-[#9CA3AF]">(₹)</span>
                    </label>
                    <p className="text-xs text-[#6B7280] mb-2">Default is ₹38/cu ft/month — typical Amazon India FBA rate. Edit to match your current rate.</p>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={inputs.ratePerCubicFoot}
                      onChange={e => set('ratePerCubicFoot', e.target.value)}
                      className={inputBase}
                    />
                  </div>

                  <div className="flex gap-3 pt-1">
                    <button
                      onClick={handleCalculate}
                      className="flex-1 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-700 py-3 px-6 rounded-lg text-sm transition-colors"
                    >
                      Calculate Storage Fee
                    </button>
                    <button
                      onClick={handleReset}
                      className="flex items-center gap-2 px-4 py-3 border border-[#E5E7EB] rounded-lg text-sm font-600 text-[#6B7280] hover:border-[#D1D5DB] hover:text-[#374151] transition-colors"
                    >
                      <RotateCcw size={15} />
                      Reset
                    </button>
                  </div>
                </div>
              </div>

              {calculated && !results && (
                <div className="mt-4 p-4 bg-[#FEF2F2] border border-[#FECACA] rounded-xl flex items-start gap-3">
                  <AlertCircle size={16} className="text-[#DC2626] flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-[#DC2626]">Please fill in all fields with valid positive numbers to calculate storage fees.</p>
                </div>
              )}

              {results && (
                <div className="mt-6 space-y-4">
                  <h3 className="text-lg font-700 text-[#0B1F33]">Your Storage Fee Estimate</h3>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div className="col-span-2 sm:col-span-1 bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-5">
                      <p className="text-xs font-600 text-[#1D4ED8] uppercase tracking-wide mb-1">Monthly Storage Cost</p>
                      <p className="text-2xl font-800 text-[#1D4ED8]">{fmtINR(results.monthlyCost)}</p>
                    </div>
                    <div className="bg-white border border-[#E5E7EB] rounded-xl p-5">
                      <p className="text-xs font-600 text-[#6B7280] uppercase tracking-wide mb-1">Cost per Unit</p>
                      <p className="text-xl font-800 text-[#0B1F33]">{fmtINR(results.costPerUnit)}</p>
                    </div>
                    <div className="bg-white border border-[#E5E7EB] rounded-xl p-5">
                      <p className="text-xs font-600 text-[#6B7280] uppercase tracking-wide mb-1">Total Volume</p>
                      <p className="text-xl font-800 text-[#0B1F33]">{fmtVol(results.totalVolumeCubicFeet)}</p>
                    </div>
                    <div className="bg-white border border-[#E5E7EB] rounded-xl p-5">
                      <p className="text-xs font-600 text-[#6B7280] uppercase tracking-wide mb-1">3-Month Cost</p>
                      <p className="text-xl font-800 text-[#0B1F33]">{fmtINR(results.threeMonthCost)}</p>
                    </div>
                    <div className="bg-white border border-[#E5E7EB] rounded-xl p-5">
                      <p className="text-xs font-600 text-[#6B7280] uppercase tracking-wide mb-1">6-Month Cost</p>
                      <p className="text-xl font-800 text-[#0B1F33]">{fmtINR(results.sixMonthCost)}</p>
                    </div>
                    <div className="bg-white border border-[#E5E7EB] rounded-xl p-5">
                      <p className="text-xs font-600 text-[#6B7280] uppercase tracking-wide mb-1">Volume per Unit</p>
                      <p className="text-xl font-800 text-[#0B1F33]">{fmtVol(results.volumePerUnitCubicFeet)}</p>
                    </div>
                  </div>

                  <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl p-5">
                    <div className="flex items-start gap-3">
                      <Lightbulb size={16} className="text-[#16A34A] flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-600 text-[#15803D] mb-1">Interpretation</p>
                        <p className="text-sm text-[#374151] leading-relaxed">
                          Your estimated monthly Amazon storage cost is <strong>{fmtINR(results.monthlyCost)}</strong> for {inputs.units} units.
                          Each unit is costing approximately <strong>{fmtINR(results.costPerUnit)}</strong> per month to store in the warehouse.
                        </p>
                        {results.sixMonthCost > results.monthlyCost * 2 && (
                          <p className="text-sm text-[#374151] leading-relaxed mt-2">
                            If your inventory remains unsold for 6 months, your total storage cost will reach <strong>{fmtINR(results.sixMonthCost)}</strong>. This can significantly reduce your profit margin — consider improving sell-through rate or removing slow-moving stock.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-2 space-y-5">
              <div className="bg-[#F8FAFC] border border-[#E5E7EB] rounded-2xl p-6">
                <h3 className="text-sm font-700 text-[#0B1F33] mb-4 flex items-center gap-2">
                  <Calculator size={15} className="text-[#1D4ED8]" />
                  Example Calculation
                </h3>
                <div className="space-y-3">
                  <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                    <p className="text-xs font-700 text-[#6B7280] uppercase tracking-wide mb-2">Product</p>
                    <p className="text-sm text-[#374151]">40 cm × 30 cm × 20 cm box</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                      <p className="text-xs font-700 text-[#6B7280] uppercase tracking-wide mb-1">Units Stored</p>
                      <p className="text-sm font-700 text-[#0B1F33]">100 units</p>
                    </div>
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                      <p className="text-xs font-700 text-[#6B7280] uppercase tracking-wide mb-1">Storage Rate</p>
                      <p className="text-sm font-700 text-[#0B1F33]">₹38/cu ft</p>
                    </div>
                  </div>
                  <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg p-4">
                    <p className="text-xs font-700 text-[#1D4ED8] uppercase tracking-wide mb-1">Est. Monthly Cost</p>
                    <p className="text-lg font-800 text-[#1D4ED8]">≈ ₹1,480</p>
                    <p className="text-xs text-[#3B82F6] mt-1">0.387 cu ft/unit × 100 × ₹38</p>
                  </div>
                  <p className="text-xs text-[#6B7280] leading-relaxed">
                    This example helps sellers understand how Amazon storage fees scale with product size and inventory volume.
                  </p>
                </div>
              </div>

              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6">
                <h3 className="text-sm font-700 text-[#0B1F33] mb-3 flex items-center gap-2">
                  <Package size={15} className="text-[#1D4ED8]" />
                  Storage Fee Formula
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="bg-[#F8FAFC] rounded-lg p-3 font-mono text-xs text-[#374151]">
                    Volume/unit = L × W × H (in ft³)
                  </div>
                  <div className="bg-[#F8FAFC] rounded-lg p-3 font-mono text-xs text-[#374151]">
                    Total volume = Volume/unit × Units
                  </div>
                  <div className="bg-[#EFF6FF] rounded-lg p-3 font-mono text-xs text-[#1D4ED8] font-700">
                    Storage fee = Total ft³ × Rate/ft³
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F8FAFC] border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-8">
            <h2 className="text-2xl font-800 text-[#0B1F33] mb-2">How to Reduce Amazon Storage Fees</h2>
            <p className="text-[#6B7280] text-sm">Practical strategies to lower your monthly storage bill and protect your margins.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TIPS.map((tip, i) => (
              <div key={i} className="bg-white border border-[#E5E7EB] rounded-xl p-6">
                <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] flex items-center justify-center text-[#1D4ED8] mb-4">
                  {tip.icon}
                </div>
                <h3 className="text-sm font-700 text-[#0B1F33] mb-2">{tip.title}</h3>
                <p className="text-xs text-[#6B7280] leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <article className="prose-sm max-w-none">
            <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">What is Amazon Storage Fee?</h2>
            <p className="text-[#4B5563] leading-relaxed mb-6">
              Amazon charges storage fees for inventory stored in their fulfillment centers as part of the FBA (Fulfilled by Amazon) program. The fee is based on the physical space your products occupy inside the warehouse, measured in cubic feet. It is not based on the weight or the number of units alone — the volume of each product is what determines your storage cost. This means sellers with large, bulky products pay significantly more in storage fees compared to sellers with compact, lightweight items of the same value.
            </p>

            <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">How Amazon Storage Fees Are Calculated</h2>
            <p className="text-[#4B5563] leading-relaxed mb-6">
              Amazon storage fees depend on three key factors: the physical dimensions of your product (Length, Width, Height), the total number of units stored in the fulfillment center, and the duration of storage. Amazon measures your product's volume in cubic feet and charges a monthly fee per cubic foot based on the current rate schedule. Fees are assessed monthly and are based on the daily average volume of inventory stored during each calendar month. Products that occupy more cubic footage cost proportionally more to store.
            </p>

            <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">Amazon Storage Fee Formula</h2>
            <div className="bg-[#F8FAFC] border border-[#E5E7EB] rounded-xl p-6 mb-6">
              <div className="space-y-2 font-mono text-sm text-[#374151]">
                <p>Volume per unit = Length (ft) × Width (ft) × Height (ft)</p>
                <p>Total volume = Unit volume × Number of units stored</p>
                <p className="font-700 text-[#1D4ED8]">Storage fee = Total cubic feet × Monthly rate per cubic foot</p>
              </div>
              <p className="text-xs text-[#6B7280] mt-3">To convert cm to feet: divide by 30.48. To convert inches to feet: divide by 12.</p>
            </div>

            <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">Why Sellers Should Calculate Storage Fees</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              Storage fees are one of the most overlooked costs in FBA selling. Many Amazon sellers focus heavily on referral fees and fulfillment fees but underestimate how much storage costs can accumulate — especially during slow sales periods or when inventory turnover is low. For products with tight margins, even a few months of slow movement can turn a profitable product into a loss-making SKU when storage fees are properly accounted for.
            </p>
            <p className="text-[#4B5563] leading-relaxed mb-6">
              Accurate storage fee calculation is essential for inventory planning, pricing decisions, and profitability modeling. Sellers who understand their true storage cost per unit can make smarter decisions about how much inventory to send to FBA warehouses, when to run promotions to clear stock, and which products are worth continuing to sell. Our Amazon Storage Fee Calculator India makes it simple to model these costs before you commit inventory to the warehouse.
            </p>
          </article>
        </div>
      </section>

      <section className="py-14 bg-[#F8FAFC] border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-8">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div key={i} className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <span className="text-sm font-700 text-[#0B1F33] pr-4">{faq.q}</span>
                  {openFaq === i
                    ? <ChevronUp size={16} className="text-[#6B7280] flex-shrink-0" />
                    : <ChevronDown size={16} className="text-[#6B7280] flex-shrink-0" />}
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 border-t border-[#F3F4F6]">
                    <p className="text-sm text-[#4B5563] leading-relaxed pt-4">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-2">Useful Amazon Seller Calculators</h2>
          <p className="text-[#6B7280] text-sm mb-8">More tools to help you understand your Amazon FBA economics.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {RELATED.map(r => (
              <Link key={r.href} href={r.href} className="group block">
                <div className="h-full bg-white border border-[#E5E7EB] rounded-xl p-5 hover:shadow-md hover:border-[#BFDBFE] transition-all duration-200">
                  <h3 className="text-sm font-700 text-[#0B1F33] mb-2 group-hover:text-[#1D4ED8] transition-colors">{r.title}</h3>
                  <p className="text-xs text-[#6B7280] leading-relaxed mb-4">{r.desc}</p>
                  <div className="flex items-center gap-1.5 text-xs font-600 text-[#1D4ED8]">
                    Open Calculator
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0B1F33]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-800 text-white mb-4">Need Help Improving Amazon Profitability?</h2>
          <p className="text-[#8CA9C0] leading-relaxed mb-8 max-w-xl mx-auto">
            Get a free EcomGrow audit to identify hidden storage costs, profit leaks, and inventory issues holding back your Amazon business.
          </p>
          <Link href="/contact">
            <button className="px-8 py-3.5 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-700 rounded-lg text-sm transition-colors">
              Talk to EcomGrow
            </button>
          </Link>
        </div>
      </section>
    </>
  );
}
