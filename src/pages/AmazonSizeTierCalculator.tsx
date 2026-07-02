import { useState, useCallback } from 'react';
import {
  Package, RotateCcw, ArrowRight, AlertCircle, CheckCircle, Info,
  ChevronDown, ChevronUp, Zap, Ruler, Weight
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';

type DimUnit = 'cm' | 'in';
type WeightUnit = 'g' | 'kg' | 'lb';

interface Inputs {
  length: string;
  width: string;
  height: string;
  weight: string;
  dimUnit: DimUnit;
  weightUnit: WeightUnit;
}

const EMPTY: Inputs = { length: '', width: '', height: '', weight: '', dimUnit: 'cm', weightUnit: 'g' };
const SAMPLE: Inputs = { length: '30', width: '20', height: '5', weight: '400', dimUnit: 'cm', weightUnit: 'g' };

function toCm(val: number, unit: DimUnit): number {
  return unit === 'in' ? val * 2.54 : val;
}

function toGrams(val: number, unit: WeightUnit): number {
  if (unit === 'kg') return val * 1000;
  if (unit === 'lb') return val * 453.592;
  return val;
}

function parseNum(v: string): number {
  const n = parseFloat(v);
  return isNaN(n) || n <= 0 ? 0 : n;
}

type SizeTier =
  | 'Small Standard'
  | 'Large Standard'
  | 'Small Oversize'
  | 'Medium Oversize'
  | 'Large Oversize'
  | 'Special Oversize';

interface TierInfo {
  tier: SizeTier;
  color: string;
  bg: string;
  border: string;
  text: string;
  icon: React.ReactNode;
  insight: string;
  feeNote: string;
}

const TIER_MAP: Record<SizeTier, TierInfo> = {
  'Small Standard': {
    tier: 'Small Standard',
    color: 'text-[#16A34A]', bg: 'bg-[#F0FDF4]', border: 'border-[#16A34A]/20', text: 'text-[#16A34A]',
    icon: <CheckCircle size={16} />,
    insight: 'Great news — this product likely qualifies for the lowest FBA fee tier.',
    feeNote: 'Small standard products typically have the lowest fulfillment fees on Amazon, making margins easier to manage.',
  },
  'Large Standard': {
    tier: 'Large Standard',
    color: 'text-[#0369A1]', bg: 'bg-[#F0F9FF]', border: 'border-[#0369A1]/20', text: 'text-[#0369A1]',
    icon: <Info size={16} />,
    insight: 'This product falls within the large standard size range.',
    feeNote: 'Large standard products have moderate FBA fees. Small packaging optimizations may reduce costs.',
  },
  'Small Oversize': {
    tier: 'Small Oversize',
    color: 'text-[#D97706]', bg: 'bg-[#FFFBEB]', border: 'border-[#D97706]/20', text: 'text-[#D97706]',
    icon: <AlertCircle size={16} />,
    insight: 'This product enters the oversize category — fulfillment costs increase.',
    feeNote: 'Small oversize products have higher FBA and storage fees. Review packaging to see if dimensions can be reduced.',
  },
  'Medium Oversize': {
    tier: 'Medium Oversize',
    color: 'text-[#EA580C]', bg: 'bg-[#FFF7ED]', border: 'border-[#EA580C]/20', text: 'text-[#EA580C]',
    icon: <AlertCircle size={16} />,
    insight: 'Medium oversize products carry significantly higher fulfillment fees.',
    feeNote: 'FBA fees in this tier are considerably higher. Factor these costs carefully into your pricing strategy.',
  },
  'Large Oversize': {
    tier: 'Large Oversize',
    color: 'text-[#DC2626]', bg: 'bg-[#FEF2F2]', border: 'border-[#DC2626]/20', text: 'text-[#DC2626]',
    icon: <AlertCircle size={16} />,
    insight: 'Large oversize products have high fulfillment and storage costs.',
    feeNote: 'These products require special handling. FBA fees are substantially higher and monthly storage fees increase.',
  },
  'Special Oversize': {
    tier: 'Special Oversize',
    color: 'text-[#7F1D1D]', bg: 'bg-[#FEF2F2]', border: 'border-[#991B1B]/30', text: 'text-[#991B1B]',
    icon: <AlertCircle size={16} />,
    insight: 'Special oversize is the highest cost tier — requires careful margin analysis.',
    feeNote: 'Amazon charges the highest fulfillment and storage fees in this tier. Consider whether FBA is the right fulfilment option.',
  },
};

function estimateTier(
  longestCm: number, medianCm: number, shortestCm: number, weightG: number
): SizeTier {
  const weightKg = weightG / 1000;
  const girth = 2 * (medianCm + shortestCm);
  const lengthPlusGirth = longestCm + girth;

  if (longestCm > 175 || medianCm > 100 || shortestCm > 100 || weightKg > 31.5 || lengthPlusGirth > 330) {
    return 'Special Oversize';
  }
  if (longestCm > 90 || medianCm > 60 || shortestCm > 60 || weightKg > 22.5) {
    return 'Large Oversize';
  }
  if (longestCm > 60 || medianCm > 46 || shortestCm > 46 || weightKg > 11.3) {
    return 'Medium Oversize';
  }
  if (longestCm > 46 || medianCm > 35.5 || shortestCm > 35.5 || weightKg > 9) {
    return 'Small Oversize';
  }
  if (longestCm > 33 || medianCm > 22.8 || shortestCm > 8.9 || weightKg > 0.9) {
    return 'Large Standard';
  }
  return 'Small Standard';
}

interface CalcResult {
  tier: SizeTier;
  longest: number;
  median: number;
  shortest: number;
  weightG: number;
  longestIn: number; medianIn: number; shortestIn: number;
}

function compute(inp: Inputs): CalcResult | null {
  const l = parseNum(inp.length);
  const w = parseNum(inp.width);
  const h = parseNum(inp.height);
  const wt = parseNum(inp.weight);
  if (!l || !w || !h || !wt) return null;

  const dims = [toCm(l, inp.dimUnit), toCm(w, inp.dimUnit), toCm(h, inp.dimUnit)].sort((a, b) => b - a);
  const [longest, median, shortest] = dims;
  const weightG = toGrams(wt, inp.weightUnit);

  return {
    tier: estimateTier(longest, median, shortest, weightG),
    longest, median, shortest,
    weightG,
    longestIn: longest / 2.54, medianIn: median / 2.54, shortestIn: shortest / 2.54,
  };
}

function fmt1(n: number) { return n.toFixed(1); }
function fmtW(g: number) {
  if (g >= 1000) return `${(g / 1000).toFixed(2)} kg`;
  return `${g.toFixed(0)} g`;
}

function InputField({
  label, helper, value, onChange, placeholder,
}: {
  label: string; helper: string; value: string; onChange: (v: string) => void; placeholder: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-[#0B1F33]">{label}</label>
      <input
        type="number"
        min="0"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-[#E5E7EB] rounded-xl bg-white text-[#0B1F33] font-medium text-sm
          px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#0B1F33]/10 focus:border-[#0B1F33]
          transition-all placeholder:text-[#9CA3AF]"
      />
      <p className="text-xs text-[#9CA3AF] leading-relaxed">{helper}</p>
    </div>
  );
}

function UnitSelect<T extends string>({
  label, value, onChange, options,
}: {
  label: string; value: T; onChange: (v: T) => void; options: { value: T; label: string }[];
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-[#0B1F33]">{label}</label>
      <select
        value={value}
        onChange={e => onChange(e.target.value as T)}
        className="w-full border border-[#E5E7EB] rounded-xl bg-white text-[#0B1F33] font-medium text-sm
          px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#0B1F33]/10 focus:border-[#0B1F33] transition-all"
      >
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

const SIZE_TIER_TABLE: { tier: SizeTier; longest: string; median: string; shortest: string; weight: string }[] = [
  { tier: 'Small Standard', longest: '≤ 33 cm', median: '≤ 22.8 cm', shortest: '≤ 8.9 cm', weight: '≤ 900 g' },
  { tier: 'Large Standard', longest: '≤ 46 cm', median: '≤ 35.5 cm', shortest: '≤ 35.5 cm', weight: '≤ 9 kg' },
  { tier: 'Small Oversize', longest: '≤ 60 cm', median: '≤ 46 cm', shortest: '≤ 46 cm', weight: '≤ 11.3 kg' },
  { tier: 'Medium Oversize', longest: '≤ 90 cm', median: '≤ 60 cm', shortest: '≤ 60 cm', weight: '≤ 22.5 kg' },
  { tier: 'Large Oversize', longest: '≤ 175 cm', median: '≤ 100 cm', shortest: '≤ 100 cm', weight: '≤ 31.5 kg' },
  { tier: 'Special Oversize', longest: '> 175 cm', median: '> 100 cm', shortest: '> 100 cm', weight: '> 31.5 kg' },
];

const FAQ_DATA = [
  {
    q: 'What is Amazon size tier?',
    a: 'Amazon size tier is a classification Amazon uses to categorize products based on their package dimensions and weight. It directly determines the FBA fulfillment fee and storage fee applied to each unit.',
  },
  {
    q: 'How do I calculate Amazon size tier?',
    a: 'Measure your fully packaged product — length, width, and height. Sort the three dimensions from longest to shortest and note the total weight. Then compare against Amazon\'s size tier thresholds to find which category your product falls into.',
  },
  {
    q: 'Why does Amazon size tier affect FBA fees?',
    a: 'Amazon charges fulfillment fees based on how much space and handling effort a product requires. Larger and heavier products cost more to pick, pack, and ship, so they are placed in higher fee tiers.',
  },
  {
    q: 'Can packaging size change my Amazon fees?',
    a: 'Yes. Reducing your packaging dimensions — even by a few centimetres — can move your product to a lower size tier and reduce your FBA fees per unit, directly improving your profit margin.',
  },
  {
    q: 'What is the difference between standard size and oversize products?',
    a: 'Standard size products are smaller, lighter, and cheaper to fulfil through FBA. Oversize products exceed the standard size thresholds and attract higher FBA fees, more expensive storage rates, and sometimes special handling charges.',
  },
  {
    q: 'Is the Amazon Size Tier Calculator exact or estimated?',
    a: 'This tool provides an estimate based on publicly available Amazon size tier guidelines. Amazon may apply additional checks including dimensional weight and product-specific rules. Always verify with Amazon Seller Central before making final pricing decisions.',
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

export function AmazonSizeTierCalculator() {
  const [inputs, setInputs] = useState<Inputs>(EMPTY);
  const [result, setResult] = useState<CalcResult | null>(null);
  const [error, setError] = useState('');

  const setField = useCallback((field: keyof Inputs) => (v: string) => {
    setInputs(prev => ({ ...prev, [field]: v }));
    setResult(null);
    setError('');
  }, []);

  const handleCalculate = () => {
    const l = parseNum(inputs.length);
    const w = parseNum(inputs.width);
    const h = parseNum(inputs.height);
    const wt = parseNum(inputs.weight);

    if (!inputs.length || !inputs.width || !inputs.height || !inputs.weight) {
      setError('Please fill in all four fields — length, width, height, and weight.');
      return;
    }
    if (!l || !w || !h || !wt) {
      setError('All values must be greater than zero.');
      return;
    }
    setError('');
    setResult(compute(inputs));
  };

  const handleReset = () => {
    setInputs(EMPTY);
    setResult(null);
    setError('');
  };

  const handleSample = () => {
    setInputs(SAMPLE);
    setResult(null);
    setError('');
  };

  const tierInfo = result ? TIER_MAP[result.tier] : null;

  return (
    <>
      <SEOHead
        title="Amazon Size Tier Calculator for Amazon Sellers"
        description="Use this free Amazon Size Tier Calculator to estimate your product size tier using package dimensions and weight and understand how it may affect FBA fees and storage costs."
        canonical="https://ecomgrow.in/calculators/amazon-size-tier-calculator"
        keywords="amazon size tier calculator, amazon fba size tier, amazon product size tier, amazon standard size, amazon oversize calculator"
      />

      <div className="min-h-screen bg-[#F9FAFB]">
        <div className="bg-white border-b border-[#E5E7EB]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
            <Breadcrumb items={[
              { label: 'Home', href: '/' },
              { label: 'Calculators', href: '/calculators' },
              { label: 'Amazon Size Tier Calculator' },
            ]} />
          </div>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#0B1F33] flex items-center justify-center shrink-0">
                <Package size={20} className="text-white" />
              </div>
              <span className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">Free Tool</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1F33] mb-3 leading-tight">
              Amazon Size Tier Calculator
            </h1>
            <p className="text-base text-[#4B5563] max-w-2xl leading-relaxed">
              The Amazon Size Tier Calculator helps sellers estimate the size tier of their product using package dimensions and weight. Amazon uses size tiers to decide fulfillment fees and storage costs. If a product moves into a larger size tier, the selling cost can increase significantly — use this tool to check before sending inventory to Amazon.
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

            {/* Calculator */}
            <div className="lg:col-span-3 bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">
              <div className="px-6 py-5 border-b border-[#F3F4F6] flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-[#0B1F33]">Enter Package Details</h2>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">Measure the final packed product including packaging</p>
                </div>
                <button
                  onClick={handleSample}
                  className="text-xs font-semibold text-[#0B1F33] bg-[#F3F4F6] hover:bg-[#E5E7EB] px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <Zap size={12} />
                  Try Sample
                </button>
              </div>

              <div className="px-6 py-6 space-y-5">
                <div className="flex items-center gap-2 mb-1">
                  <Ruler size={14} className="text-[#9CA3AF]" />
                  <span className="text-xs font-bold text-[#9CA3AF] uppercase tracking-wider">Dimensions</span>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <InputField label="Length" helper="Longest side" value={inputs.length} onChange={setField('length')} placeholder="30" />
                  <InputField label="Width" helper="Middle side" value={inputs.width} onChange={setField('width')} placeholder="20" />
                  <InputField label="Height" helper="Shortest side" value={inputs.height} onChange={setField('height')} placeholder="5" />
                </div>

                <UnitSelect<DimUnit>
                  label="Dimension Unit"
                  value={inputs.dimUnit}
                  onChange={v => setField('dimUnit')(v)}
                  options={[
                    { value: 'cm', label: 'Centimetres (cm)' },
                    { value: 'in', label: 'Inches (in)' },
                  ]}
                />

                <div className="border-t border-dashed border-[#E5E7EB] pt-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Weight size={14} className="text-[#9CA3AF]" />
                    <span className="text-xs font-bold text-[#9CA3AF] uppercase tracking-wider">Weight</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <InputField label="Package Weight" helper="Include packaging weight" value={inputs.weight} onChange={setField('weight')} placeholder="400" />
                    <UnitSelect<WeightUnit>
                      label="Weight Unit"
                      value={inputs.weightUnit}
                      onChange={v => setField('weightUnit')(v)}
                      options={[
                        { value: 'g', label: 'Grams (g)' },
                        { value: 'kg', label: 'Kilograms (kg)' },
                        { value: 'lb', label: 'Pounds (lb)' },
                      ]}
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
                    Calculate Size Tier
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

            {/* Results */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              {!result ? (
                <div className="bg-white rounded-2xl border border-[#E5E7EB] p-8 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-[#F3F4F6] flex items-center justify-center mx-auto mb-4">
                    <Package size={24} className="text-[#9CA3AF]" />
                  </div>
                  <p className="text-sm font-semibold text-[#0B1F33] mb-1">Results appear here</p>
                  <p className="text-xs text-[#9CA3AF]">Enter package details and click Calculate</p>
                </div>
              ) : (
                <>
                  {/* Tier Result */}
                  <div className={`rounded-2xl border p-6 ${tierInfo?.bg} ${tierInfo?.border}`}>
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`flex items-center gap-1.5 text-xs font-bold ${tierInfo?.text}`}>
                        {tierInfo?.icon}
                        Estimated Size Tier
                      </span>
                    </div>
                    <p className={`text-2xl font-black mb-1 ${tierInfo?.text}`}>{result.tier}</p>
                    <p className={`text-xs leading-relaxed ${tierInfo?.text} opacity-90`}>{tierInfo?.insight}</p>
                  </div>

                  {/* Sorted Dimensions */}
                  <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5">
                    <p className="text-xs font-bold text-[#9CA3AF] uppercase tracking-wider mb-3">Sorted Dimensions (cm)</p>
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      {[
                        { l: 'Longest', v: result.longest, s: result.longestIn },
                        { l: 'Median', v: result.median, s: result.medianIn },
                        { l: 'Shortest', v: result.shortest, s: result.shortestIn },
                      ].map(d => (
                        <div key={d.l} className="bg-[#F9FAFB] rounded-lg p-2.5 text-center">
                          <p className="text-xs text-[#9CA3AF] mb-1">{d.l}</p>
                          <p className="text-sm font-bold text-[#0B1F33]">{fmt1(d.v)} cm</p>
                          <p className="text-xs text-[#9CA3AF]">{fmt1(d.s)} in</p>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between bg-[#F9FAFB] rounded-lg px-3 py-2.5">
                      <span className="text-xs text-[#6B7280] font-medium">Weight used</span>
                      <span className="text-sm font-bold text-[#0B1F33]">{fmtW(result.weightG)}</span>
                    </div>
                  </div>

                  {/* Fee Note */}
                  <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5">
                    <p className="text-xs font-bold text-[#9CA3AF] uppercase tracking-wider mb-2">Fee Insight</p>
                    <p className="text-sm text-[#4B5563] leading-relaxed">{tierInfo?.feeNote}</p>
                  </div>

                  {/* Disclaimer */}
                  <div className="flex items-start gap-2 px-4 py-3 bg-[#FFFBEB] border border-[#D97706]/20 rounded-xl">
                    <Info size={14} className="text-[#D97706] shrink-0 mt-0.5" />
                    <p className="text-xs text-[#92400E] leading-relaxed">
                      This is an estimate based on standard Amazon size tier guidelines. Verify your tier in Amazon Seller Central before making inventory or pricing decisions.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-12">

              {/* What is Size Tier */}
              <section id="what-is-size-tier">
                <h2 className="text-2xl font-bold text-[#0B1F33] mb-4">What is Amazon Size Tier?</h2>
                <p className="text-[#4B5563] leading-relaxed mb-4">
                  Amazon size tier is how Amazon categorizes your product based on its packaged dimensions and weight. Each tier comes with its own FBA fulfillment fee and storage fee structure.
                </p>
                <p className="text-[#4B5563] leading-relaxed mb-4">
                  Amazon checks three things: the longest side, the median side (middle dimension), and the shortest side — plus the total package weight.
                </p>
                <ul className="space-y-2.5 mb-5">
                  {[
                    'FBA fulfillment fees — paid per unit shipped to the buyer',
                    'Monthly storage fees — paid per cubic foot stored',
                    'Shipping handling costs — larger tiers cost more to handle',
                    'Overall profit margin — higher tiers reduce margin',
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
                <h2 className="text-2xl font-bold text-[#0B1F33] mb-4">How to Use the Amazon Size Tier Calculator</h2>
                <p className="text-[#4B5563] leading-relaxed mb-4">Follow these simple steps to get your size tier estimate:</p>
                <ol className="space-y-3 mb-4">
                  {[
                    'Measure the length, width, and height of your fully packaged product',
                    'Enter each dimension in the calculator',
                    'Select the correct unit — centimetres or inches',
                    'Enter the total package weight including all packaging materials',
                    'Select the weight unit — grams, kg, or pounds',
                    'Click Calculate Size Tier',
                    'View your estimated size tier and sorted dimensions instantly',
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#0B1F33] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                      <span className="text-sm text-[#4B5563] leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
                <div className="bg-[#FFFBEB] border border-[#D97706]/20 rounded-xl p-4">
                  <p className="text-sm font-semibold text-[#92400E] mb-1">Important Tip</p>
                  <p className="text-sm text-[#92400E]">Always measure the final packaged product — not the bare item. Amazon measures the package that arrives at the fulfillment center.</p>
                </div>
              </section>

              {/* Tier Rules */}
              <section id="size-tier-rules">
                <h2 className="text-2xl font-bold text-[#0B1F33] mb-4">Amazon Size Tier Rules Explained</h2>
                <p className="text-[#4B5563] leading-relaxed mb-5">
                  Amazon sorts your three dimensions from longest to shortest. The calculator does this automatically. It then compares each dimension and weight against the tier thresholds below.
                </p>
                <div className="overflow-x-auto rounded-xl border border-[#E5E7EB]">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-[#0B1F33] text-white">
                        <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider">Size Tier</th>
                        <th className="text-right px-3 py-3 font-semibold text-xs uppercase tracking-wider">Longest</th>
                        <th className="text-right px-3 py-3 font-semibold text-xs uppercase tracking-wider">Median</th>
                        <th className="text-right px-3 py-3 font-semibold text-xs uppercase tracking-wider">Shortest</th>
                        <th className="text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider">Weight</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SIZE_TIER_TABLE.map((row, i) => (
                        <tr key={row.tier} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]'}>
                          <td className="px-4 py-3 font-semibold text-[#0B1F33]">{row.tier}</td>
                          <td className="px-3 py-3 text-right text-[#4B5563] font-mono text-xs">{row.longest}</td>
                          <td className="px-3 py-3 text-right text-[#4B5563] font-mono text-xs">{row.median}</td>
                          <td className="px-3 py-3 text-right text-[#4B5563] font-mono text-xs">{row.shortest}</td>
                          <td className="px-4 py-3 text-right text-[#4B5563] font-mono text-xs">{row.weight}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-[#9CA3AF] mt-3">Thresholds shown are approximate guidelines. Amazon may apply additional checks.</p>
              </section>

              {/* Examples */}
              <section id="examples">
                <h2 className="text-2xl font-bold text-[#0B1F33] mb-5">Example Size Tier Calculations</h2>
                <div className="space-y-4">
                  {[
                    {
                      n: 1,
                      dims: '20 × 15 × 3 cm', weight: '250 g',
                      tier: 'Small Standard' as SizeTier,
                      insight: 'Compact and lightweight — qualifies for the lowest FBA fee tier.',
                    },
                    {
                      n: 2,
                      dims: '40 × 25 × 10 cm', weight: '900 g',
                      tier: 'Large Standard' as SizeTier,
                      insight: 'Within standard size range but at the upper end — review packaging.',
                    },
                    {
                      n: 3,
                      dims: '70 × 45 × 30 cm', weight: '4 kg',
                      tier: 'Medium Oversize' as SizeTier,
                      insight: 'Oversize product — higher FBA fees apply. Consider packaging optimisation.',
                    },
                  ].map(ex => {
                    const cfg = TIER_MAP[ex.tier];
                    return (
                      <div key={ex.n} className="bg-white border border-[#E5E7EB] rounded-xl p-5">
                        <div className="flex items-center justify-between mb-3">
                          <p className="text-sm font-bold text-[#0B1F33]">Example {ex.n}</p>
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${cfg.bg} ${cfg.text} ${cfg.border}`}>{ex.tier}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-3 mb-3">
                          <div className="bg-[#F9FAFB] rounded-lg p-2.5">
                            <p className="text-xs text-[#9CA3AF] mb-1">Dimensions</p>
                            <p className="text-sm font-bold text-[#0B1F33]">{ex.dims}</p>
                          </div>
                          <div className="bg-[#F9FAFB] rounded-lg p-2.5">
                            <p className="text-xs text-[#9CA3AF] mb-1">Weight</p>
                            <p className="text-sm font-bold text-[#0B1F33]">{ex.weight}</p>
                          </div>
                        </div>
                        <p className="text-xs text-[#6B7280]">{ex.insight}</p>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Why It Matters */}
              <section id="why-size-tier-matters">
                <h2 className="text-2xl font-bold text-[#0B1F33] mb-4">Why Amazon Size Tier Matters for Sellers</h2>
                <p className="text-[#4B5563] leading-relaxed mb-4">
                  Size tier is not just a classification — it directly affects how much profit you keep from every sale.
                </p>
                <ul className="space-y-2.5 mb-5">
                  {[
                    'Estimate your FBA fees accurately before pricing your product',
                    'Improve profit margins by reducing unnecessary packaging',
                    'Choose between FBA and self-fulfilment based on real cost data',
                    'Compare sourcing options with accurate cost projections',
                    'Avoid surprise fee increases when products ship from Amazon',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle size={14} className="text-[#16A34A] mt-0.5 shrink-0" />
                      <span className="text-sm text-[#4B5563]">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-[#4B5563] leading-relaxed">
                  Even small packaging changes — trimming a few centimetres or reducing padding — can move your product into a lower tier and save meaningful money at scale.
                </p>
              </section>

              {/* Common Mistakes */}
              <section id="common-mistakes">
                <h2 className="text-2xl font-bold text-[#0B1F33] mb-4">Common Mistakes While Checking Amazon Size Tier</h2>
                <ul className="space-y-2.5">
                  {[
                    'Measuring the bare product instead of the final packaged unit',
                    'Using the wrong unit — entering centimetres when inches is selected',
                    'Forgetting to include packaging weight in the total weight',
                    'Not rechecking dimensions after changing to a new supplier or box',
                    'Assuming Amazon tier thresholds never change — they update periodically',
                    'Relying on product dimensions from the manufacturer without measuring yourself',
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
                  {FAQ_DATA.map((faq, i) => (
                    <FAQItem key={i} q={faq.q} a={faq.a} />
                  ))}
                </div>
              </section>

              {/* Conclusion + CTA */}
              <section id="conclusion">
                <div className="bg-[#0B1F33] rounded-2xl p-7 text-white">
                  <h2 className="text-xl font-bold mb-3">Know Your Size Tier Before You Send Stock</h2>
                  <p className="text-white/80 text-sm leading-relaxed mb-4">
                    The Amazon Size Tier Calculator helps sellers quickly estimate how Amazon may classify their product based on dimensions and weight. Understanding your size tier early can help reduce FBA fees, improve margins, and avoid costly packaging mistakes.
                  </p>
                  <p className="text-white/80 text-sm leading-relaxed mb-5">
                    Use this Amazon Size Tier Calculator now to estimate your product size tier before sending inventory to Amazon.
                  </p>
                  <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="inline-flex items-center gap-2 bg-white text-[#0B1F33] font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-[#F3F4F6] transition-colors"
                  >
                    Calculate My Size Tier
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
                    { label: 'Amazon FBA Calculator', href: '/calculators/amazon-fba-calculator' },
                    { label: 'Amazon Volumetric Weight Calculator', href: '/calculators/amazon-volumetric-weight-calculator-india' },
                    { label: 'Amazon India Profit Calculator', href: '/calculators/amazon-india-profit-calculator' },
                    { label: 'Amazon Storage Fee Calculator', href: '/calculators/amazon-storage-fee-calculator-india' },
                    { label: 'Amazon Break Even ACoS Calculator', href: '/calculators/amazon-break-even-acos-calculator' },
                    { label: 'Amazon ACoS Calculator', href: '/calculators/amazon-acos-calculator' },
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
                <p className="text-xs font-bold text-[#9CA3AF] uppercase tracking-wider mb-4">Learn More</p>
                <div className="space-y-1">
                  {[
                    { label: 'Amazon FBA Fees & Profit Guide', href: '/guide/amazon-fba-fees-and-profit-guide' },
                    { label: 'Amazon PPC Strategy Guide', href: '/blog/amazon-ppc-strategy-india-2026' },
                    { label: 'How to Reduce ACoS', href: '/guide/how-to-reduce-acos-amazon' },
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

              <div className="bg-[#F9FAFB] rounded-2xl border border-[#E5E7EB] p-5">
                <p className="text-xs font-bold text-[#9CA3AF] uppercase tracking-wider mb-3">Size Tier Quick Guide</p>
                <div className="space-y-2">
                  {SIZE_TIER_TABLE.map(row => {
                    const cfg = TIER_MAP[row.tier];
                    return (
                      <div key={row.tier} className={`flex items-center gap-2 px-2.5 py-2 rounded-lg border text-xs font-semibold ${cfg.bg} ${cfg.text} ${cfg.border}`}>
                        <span className="shrink-0">{cfg.icon}</span>
                        <span>{row.tier}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
