import { useState, useMemo } from 'react';
import { Package, RotateCcw, Copy, Check, AlertTriangle, Info, ChevronDown, Layers } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ } from '../components/FAQ';
import { Link } from '../router';

interface ShipInputs {
  length: number;
  width: number;
  height: number;
  actualWeight: number;
  divisor: number;
  ratePerKg: number;
}

interface ShipResults {
  volume: number;
  volumetricWeight: number;
  chargeableWeight: number;
  billingWeight: number;
  shippingCost: number;
  isVolumetricHigher: boolean;
}

const DIVISOR_OPTIONS = [
  { value: 5000, label: 'Meesho / Standard Courier (5000)' },
  { value: 5000, label: 'Delhivery (5000)' },
  { value: 5000, label: 'Bluedart (5000)' },
  { value: 6000, label: 'Air Cargo (6000)' },
];

const PRESET_SIZES = [
  { label: 'Small Package', l: 20, w: 15, h: 5 },
  { label: 'Medium Package', l: 30, w: 20, h: 10 },
  { label: 'Large Package', l: 40, w: 30, h: 20 },
];

function slabWeight(w: number): number {
  if (w <= 0) return 0;
  if (w <= 0.5) return 0.5;
  if (w <= 1) return 1;
  if (w <= 2) return 2;
  if (w <= 3) return 3;
  if (w <= 5) return 5;
  if (w <= 10) return 10;
  return Math.ceil(w);
}

function compute(inputs: ShipInputs): ShipResults {
  const { length, width, height, actualWeight, divisor, ratePerKg } = inputs;
  const volume = length * width * height;
  const volumetricWeight = divisor > 0 ? volume / divisor : 0;
  const chargeableWeight = Math.max(actualWeight, volumetricWeight);
  const billingWeight = slabWeight(chargeableWeight);
  const shippingCost = ratePerKg > 0 ? billingWeight * ratePerKg : 0;
  const isVolumetricHigher = volumetricWeight > actualWeight;
  return { volume, volumetricWeight, chargeableWeight, billingWeight, shippingCost, isVolumetricHigher };
}

function fmt(n: number, decimals = 3) {
  if (n === 0) return '0';
  return n.toFixed(decimals).replace(/\.?0+$/, '');
}

function NumInput({ label, value, onChange, unit, tooltip, placeholder, step }: {
  label: string; value: number; onChange: (v: number) => void;
  unit?: string; tooltip?: string; placeholder?: string; step?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-600 text-[#374151] mb-1">
        <span className="flex items-center gap-1">
          {label}
          {tooltip && (
            <span className="relative group cursor-help">
              <Info size={13} className="text-[#9CA3AF]" />
              <span className="absolute left-5 top-0 w-52 bg-[#0B1F33] text-white text-xs rounded-lg px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity z-20 pointer-events-none shadow-lg">{tooltip}</span>
            </span>
          )}
        </span>
      </label>
      <div className="relative">
        <input
          type="number"
          min={0}
          step={step ?? '0.1'}
          value={value === 0 ? '' : value}
          placeholder={placeholder ?? '0'}
          onChange={e => onChange(parseFloat(e.target.value) || 0)}
          className="w-full border border-[#D1D5DB] rounded-xl px-3 py-2.5 pr-12 text-sm text-[#0B1F33] focus:outline-none focus:ring-2 focus:ring-[#F43397] focus:border-transparent transition-all bg-white"
        />
        {unit && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#9CA3AF] font-500 pointer-events-none">{unit}</span>
        )}
      </div>
    </div>
  );
}

function ResultCard({ label, value, unit, sub, highlight, warn, success }: {
  label: string; value: string; unit?: string; sub?: string; highlight?: boolean; warn?: boolean; success?: boolean;
}) {
  const border = highlight
    ? 'border-[#F43397] ring-2 ring-[#F43397]/20'
    : warn
    ? 'border-[#F59E0B] ring-2 ring-[#F59E0B]/20'
    : success
    ? 'border-[#10B981] ring-2 ring-[#10B981]/20'
    : 'border-[#E5E7EB]';
  const color = highlight
    ? 'text-[#be185d]'
    : warn
    ? 'text-[#D97706]'
    : success
    ? 'text-[#047857]'
    : 'text-[#0B1F33]';
  return (
    <div className={`bg-white rounded-2xl border p-5 shadow-sm transition-all ${border}`}>
      <div className="text-xs font-600 text-[#6B7280] uppercase tracking-wider mb-1">{label}</div>
      <div className={`text-2xl font-800 ${color}`}>
        {value}
        {unit && <span className="text-base font-500 ml-1 text-[#9CA3AF]">{unit}</span>}
      </div>
      {sub && <div className="text-xs text-[#9CA3AF] mt-1">{sub}</div>}
    </div>
  );
}

const faqItems = [
  {
    question: 'What is shipping weight in Meesho?',
    answer: 'Shipping weight in Meesho is the weight that Meesho Logistics uses to calculate your shipping charges. It is not simply the physical weight of your product. Meesho compares the actual weight of the package with the volumetric weight — a calculated value based on package dimensions — and charges based on whichever is higher. This chargeable weight is then rounded up to the nearest billing slab to arrive at the final shipping weight used for invoicing.',
  },
  {
    question: 'How is volumetric weight calculated for Meesho shipments?',
    answer: 'Volumetric weight is calculated by multiplying the length, width, and height of your package in centimetres, then dividing by the courier\'s divisor. Most Indian couriers including those used by Meesho Logistics use a divisor of 5000. For example, a package measuring 30 × 20 × 10 cm gives a volume of 6,000 cm³. Divided by 5000, the volumetric weight is 1.2 kg. If your actual product weighs less than 1.2 kg, Meesho will charge you for 1.2 kg.',
  },
  {
    question: 'Why is volumetric weight higher than actual weight for some packages?',
    answer: 'Volumetric weight is higher than actual weight when a package is large relative to how heavy it is. This happens often with clothing, home decor, cushions, toys, and other lightweight products that are packed in medium to large boxes. Because these packages take up significant space in a delivery vehicle while weighing very little, courier companies use volumetric weight to ensure fair pricing for the space occupied. For Meesho sellers, this means even a 200g garment in a 30 × 20 × 10 cm box gets billed at 1.2 kg.',
  },
  {
    question: 'What is courier billing weight and how is it different from chargeable weight?',
    answer: 'Chargeable weight is the higher of actual weight and volumetric weight. Courier billing weight is the chargeable weight rounded up to the next standard shipping slab. Couriers do not bill for exact decimal weights — they use predefined slabs. So a chargeable weight of 4.8 kg gets billed as 5 kg. A chargeable weight of 5.2 kg gets billed as 6 kg. The billing weight is what actually appears on your Meesho courier invoice and is the weight used to calculate your shipping cost.',
  },
  {
    question: 'How do shipping weight slabs work in India?',
    answer: 'Shipping weight slabs are fixed weight breakpoints used by Indian courier companies to standardise billing. Common slabs used across Meesho Logistics, Delhivery, Bluedart, and Shiprocket are: up to 0.5 kg, up to 1 kg, up to 2 kg, up to 3 kg, up to 5 kg, up to 10 kg, and then every 1 kg above 10 kg. If your package\'s chargeable weight falls anywhere within a slab, you are billed for the full slab. For example, 1.1 kg is billed at the 2 kg slab rate, and 9.8 kg is billed at the 10 kg slab rate. Understanding slabs helps sellers choose packaging that avoids unnecessary slab jumps.',
  },
];

export function MeeshoShippingCalculator() {
  const [inputs, setInputs] = useState<ShipInputs>({
    length: 30,
    width: 20,
    height: 10,
    actualWeight: 0.5,
    divisor: 5000,
    ratePerKg: 0,
  });
  const [copied, setCopied] = useState(false);

  const update = <K extends keyof ShipInputs>(key: K, val: ShipInputs[K]) =>
    setInputs(prev => ({ ...prev, [key]: val }));

  const reset = () => setInputs({ length: 0, width: 0, height: 0, actualWeight: 0, divisor: 5000, ratePerKg: 0 });

  const applyPreset = (preset: typeof PRESET_SIZES[0]) =>
    setInputs(prev => ({ ...prev, length: preset.l, width: preset.w, height: preset.h }));

  const results = useMemo(() => compute(inputs), [inputs]);

  const handleCopy = () => {
    const lines = [
      'Meesho Shipping Weight Calculation',
      `Dimensions: ${inputs.length} × ${inputs.width} × ${inputs.height} cm`,
      `Package Volume: ${fmt(results.volume, 0)} cm³`,
      `Divisor: ${inputs.divisor}`,
      `Volumetric Weight: ${fmt(results.volumetricWeight)} kg`,
      `Actual Weight: ${fmt(inputs.actualWeight)} kg`,
      `Chargeable Weight: ${fmt(results.chargeableWeight)} kg`,
      `Courier Billing Weight (Slab): ${fmt(results.billingWeight)} kg`,
    ];
    if (inputs.ratePerKg > 0) lines.push(`Estimated Shipping Cost: ₹${fmt(results.shippingCost, 2)}`);
    navigator.clipboard.writeText(lines.join('\n')).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const breadcrumbItems = [
    { label: 'Calculators', href: '/calculators' },
    { label: 'Meesho Shipping Weight Calculator', href: '/calculators/meesho-shipping-weight-calculator' },
  ];

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <>
      <Helmet>
        <title>Meesho Shipping Weight Calculator Tool</title>
        <meta name="description" content="Calculate Meesho shipping weight using dimensions. Find volumetric weight, chargeable weight, slab billing weight & estimate courier cost instantly." />
        <meta name="keywords" content="meesho shipping weight calculator, meesho volumetric weight calculator, meesho chargeable weight, meesho billing slab weight, meesho shipping cost calculator india, meesho logistics fee calculator, meesho weight slab 2026" />
        <link rel="canonical" href="https://ecomgrow.in/calculators/meesho-shipping-weight-calculator" />
        <meta property="og:title" content="Meesho Shipping Weight Calculator Tool" />
        <meta property="og:description" content="Calculate Meesho shipping weight using dimensions. Find volumetric weight, chargeable weight, slab billing weight & estimate courier cost instantly." />
        <meta property="og:url" content="https://ecomgrow.in/calculators/meesho-shipping-weight-calculator" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Meesho Shipping Weight Calculator Tool" />
        <meta name="twitter:description" content="Calculate Meesho shipping weight using dimensions. Find volumetric weight, chargeable weight, slab billing weight & estimate courier cost instantly." />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'Meesho Shipping Weight Calculator',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          description: 'Calculate Meesho volumetric weight, chargeable weight, and courier billing slab for shipping cost estimation.',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
          url: 'https://ecomgrow.in/calculators/meesho-shipping-weight-calculator',
        })}</script>
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
      </Helmet>

      <div className="bg-[#F9FAFB] min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Breadcrumb items={breadcrumbItems} />

          <div className="mt-4 mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#F43397]/10 flex items-center justify-center flex-shrink-0">
                <Package size={20} className="text-[#F43397]" />
              </div>
              <h1 className="text-3xl md:text-4xl font-800 text-[#0B1F33]">Meesho Shipping Weight Calculator</h1>
            </div>
            <p className="text-[#4B5563] max-w-2xl leading-relaxed">
              Use this Meesho shipping weight calculator to estimate product weight and shipping charges. Enter product details to calculate accurate shipping weight — including volumetric weight, chargeable weight, and billing slab.
            </p>
            <p className="text-sm text-[#9CA3AF] mt-2">Used by Indian ecommerce sellers to estimate shipping weight quickly.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-2 space-y-5">

              <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-5">
                <h2 className="text-base font-700 text-[#0B1F33] mb-3">Quick Package Fill</h2>
                <div className="flex flex-col gap-2">
                  {PRESET_SIZES.map(p => (
                    <button
                      key={p.label}
                      onClick={() => applyPreset(p)}
                      className="flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#F3F4F6] hover:bg-[#FCE7F3] text-sm transition-all text-left group"
                    >
                      <span className="font-600 text-[#374151] group-hover:text-[#be185d]">{p.label}</span>
                      <span className="text-[#9CA3AF] text-xs">{p.l} × {p.w} × {p.h} cm</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-5">
                <h2 className="text-base font-700 text-[#0B1F33] mb-4">Package Dimensions</h2>
                <div className="space-y-4">
                  <NumInput label="Length" value={inputs.length} onChange={v => update('length', v)} unit="cm" step="0.1" />
                  <NumInput label="Width" value={inputs.width} onChange={v => update('width', v)} unit="cm" step="0.1" />
                  <NumInput label="Height" value={inputs.height} onChange={v => update('height', v)} unit="cm" step="0.1" />
                  <NumInput
                    label="Actual Weight (optional)"
                    value={inputs.actualWeight}
                    onChange={v => update('actualWeight', v)}
                    unit="kg"
                    step="0.01"
                    tooltip="Physical weight of the package. If not entered, chargeable weight equals volumetric weight."
                    placeholder="e.g. 0.5"
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-5">
                <h2 className="text-base font-700 text-[#0B1F33] mb-4">Courier Settings</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-600 text-[#374151] mb-1">
                      <span className="flex items-center gap-1">
                        Courier / Divisor
                        <span className="relative group cursor-help">
                          <Info size={13} className="text-[#9CA3AF]" />
                          <span className="absolute left-5 top-0 w-64 bg-[#0B1F33] text-white text-xs rounded-lg px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity z-20 pointer-events-none shadow-lg">Most Indian couriers including Meesho Logistics use 5000. Air cargo uses 6000. Higher divisor = lower volumetric weight.</span>
                        </span>
                      </span>
                    </label>
                    <div className="relative">
                      <select
                        value={inputs.divisor}
                        onChange={e => update('divisor', parseInt(e.target.value))}
                        className="w-full border border-[#D1D5DB] rounded-xl px-3 py-2.5 text-sm text-[#0B1F33] focus:outline-none focus:ring-2 focus:ring-[#F43397] appearance-none bg-white pr-9"
                      >
                        {DIVISOR_OPTIONS.map((o, i) => (
                          <option key={i} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                      <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] pointer-events-none" />
                    </div>
                  </div>

                  <NumInput
                    label="Shipping Cost per kg (₹) — optional"
                    value={inputs.ratePerKg}
                    onChange={v => update('ratePerKg', v)}
                    unit="₹/kg"
                    step="1"
                    tooltip="Enter your courier's per-kg rate to estimate total shipping cost based on billing weight slab"
                    placeholder="e.g. 45"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={reset}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#D1D5DB] text-sm font-600 text-[#6B7280] hover:bg-[#F3F4F6] transition-all"
                >
                  <RotateCcw size={14} /> Reset
                </button>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#D1D5DB] text-sm font-600 text-[#374151] hover:bg-[#F3F4F6] transition-all"
                >
                  {copied ? <><Check size={14} className="text-[#16A34A]" /> Copied</> : <><Copy size={14} /> Copy Results</>}
                </button>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-5">
              {results.isVolumetricHigher && inputs.actualWeight > 0 && (
                <div className="flex items-start gap-3 bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl px-5 py-4">
                  <AlertTriangle size={18} className="text-[#D97706] mt-0.5 shrink-0" />
                  <p className="text-sm text-[#92400E] font-500">
                    Your package is bulky. Courier may charge based on volumetric weight, not actual weight.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <ResultCard
                  label="Actual Weight"
                  value={fmt(inputs.actualWeight)}
                  unit="kg"
                  sub="Physical weight"
                />
                <ResultCard
                  label="Volumetric Weight"
                  value={fmt(results.volumetricWeight)}
                  unit="kg"
                  sub="Dimensional weight"
                  warn={results.isVolumetricHigher && inputs.actualWeight > 0}
                />
                <ResultCard
                  label="Chargeable Weight"
                  value={fmt(results.chargeableWeight)}
                  unit="kg"
                  sub={results.isVolumetricHigher ? 'Based on volumetric' : 'Based on actual'}
                  highlight
                />
                <ResultCard
                  label="Package Volume"
                  value={fmt(results.volume, 0)}
                  unit="cm³"
                  sub={`${inputs.length} × ${inputs.width} × ${inputs.height}`}
                />
              </div>

              <div className="bg-white rounded-2xl border border-[#10B981] ring-2 ring-[#10B981]/20 p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <Layers size={16} className="text-[#047857]" />
                  <span className="text-xs font-700 text-[#047857] uppercase tracking-wider">Courier Billing Weight (Slab Weight)</span>
                </div>
                <div className="text-3xl font-800 text-[#047857]">
                  {fmt(results.billingWeight)} <span className="text-base font-500 text-[#9CA3AF]">kg</span>
                </div>
                <div className="flex items-start gap-2 mt-3 bg-[#F0FDF4] rounded-xl px-3 py-2.5">
                  <Info size={13} className="text-[#16A34A] mt-0.5 shrink-0" />
                  <p className="text-xs text-[#15803D]">
                    Courier companies charge shipping using weight slabs. Billing weight is rounded up to the next slab.
                  </p>
                </div>
              </div>

              {inputs.ratePerKg > 0 && (
                <div className="bg-[#ECFDF5] border border-[#6EE7B7] rounded-2xl p-5">
                  <div className="text-xs font-600 text-[#065F46] uppercase tracking-wider mb-1">Estimated Shipping Cost</div>
                  <div className="text-3xl font-800 text-[#047857]">₹{fmt(results.shippingCost, 2)}</div>
                  <div className="text-xs text-[#059669] mt-1">{fmt(results.billingWeight)} kg (billing slab) × ₹{inputs.ratePerKg}/kg</div>
                </div>
              )}

              <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Package size={16} className="text-[#F43397]" />
                  <h3 className="text-sm font-700 text-[#0B1F33]">Calculation Breakdown</h3>
                </div>
                <div className="space-y-0 text-sm">
                  <div className="flex justify-between py-2.5 border-b border-[#F3F4F6]">
                    <span className="text-[#6B7280]">Package Volume</span>
                    <span className="font-600 text-[#0B1F33] font-mono text-right">{inputs.length} × {inputs.width} × {inputs.height} = {fmt(results.volume, 0)} cm³</span>
                  </div>
                  <div className="flex justify-between py-2.5 border-b border-[#F3F4F6]">
                    <span className="text-[#6B7280]">Volumetric Weight</span>
                    <span className="font-600 text-[#0B1F33] font-mono text-right">{fmt(results.volume, 0)} ÷ {inputs.divisor} = {fmt(results.volumetricWeight)} kg</span>
                  </div>
                  <div className="flex justify-between py-2.5 border-b border-[#F3F4F6]">
                    <span className="text-[#6B7280]">Actual Weight</span>
                    <span className="font-600 text-[#0B1F33]">{fmt(inputs.actualWeight)} kg</span>
                  </div>
                  <div className="flex justify-between py-2.5 border-b border-[#F3F4F6]">
                    <span className="text-[#6B7280]">Chargeable Weight</span>
                    <span className="font-700 text-[#be185d] text-right">max({fmt(results.volumetricWeight)}, {fmt(inputs.actualWeight)}) = {fmt(results.chargeableWeight)} kg</span>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <span className="text-[#6B7280]">Billing Weight (Slab)</span>
                    <span className="font-700 text-[#047857]">Rounded up → {fmt(results.billingWeight)} kg</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#FFF0F8] border border-[#FBCFE8] rounded-2xl p-5">
                <h3 className="text-sm font-700 text-[#9D174D] mb-3">Example Calculation</h3>
                <div className="text-sm space-y-1.5">
                  <div className="text-[#374151]">Package: 40 × 30 × 20 cm, Actual Weight: 2 kg</div>
                  <div className="font-mono text-[#be185d] font-600">40 × 30 × 20 ÷ 5000 = 4.8 kg volumetric</div>
                  <div className="font-mono text-[#374151] font-600">Chargeable = max(4.8, 2) = 4.8 kg</div>
                  <div className="font-mono text-[#047857] font-600">Courier billing slab → 5 kg</div>
                  <div className="text-xs text-[#6B7280] mt-1">Courier invoices for 5 kg, not 4.8 kg. Small overshoot of the 5 kg slab costs a full extra kg.</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 space-y-10 max-w-3xl">

            <section>
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">How to Use the Meesho Shipping Weight Calculator</h2>
              <div className="space-y-3">
                {[
                  { step: 1, title: 'Enter product weight or dimensions', desc: 'Type your package length, width, and height in centimetres, plus the actual physical weight in kilograms.' },
                  { step: 2, title: 'Add packaging details', desc: 'Select your courier or divisor setting. Use the preset package sizes to fill dimensions quickly.' },
                  { step: 3, title: 'Calculate total shipping weight', desc: 'The calculator compares actual weight with volumetric weight and shows the chargeable weight automatically.' },
                  { step: 4, title: 'View final result', desc: 'See the courier billing slab weight and an optional shipping cost estimate based on your per-kg rate.' },
                ].map(item => (
                  <div key={item.step} className="flex items-start gap-4 rounded-2xl border border-[#E5E7EB] px-5 py-4 bg-white">
                    <div className="w-8 h-8 bg-[#0B1F33] text-white rounded-full flex items-center justify-center font-800 text-sm shrink-0 mt-0.5">
                      {item.step}
                    </div>
                    <div>
                      <p className="font-700 text-[#0B1F33] text-sm mb-0.5">{item.title}</p>
                      <p className="text-sm text-[#6B7280] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">What is Volumetric Weight?</h2>
              <p className="text-[#4B5563] leading-relaxed">
                Volumetric weight is a shipping calculation that tells you how much space your package occupies relative to its physical weight. Meesho Logistics and their courier partners — including Delhivery and Bluedart — use this number to make sure they are compensated fairly for the space your shipment takes inside a delivery vehicle.
              </p>
              <p className="text-[#4B5563] leading-relaxed mt-3">
                A small, dense product like a metal item typically has a higher actual weight than volumetric weight. But clothing, home decor, and other bulky-light products often have a volumetric weight that far exceeds their actual weight. In those cases, you pay shipping based on the volumetric number — which can be 3 to 5 times the actual weight for poorly packed items.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Volumetric Weight Formula</h2>
              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 mb-4 shadow-sm">
                <div className="text-center">
                  <div className="text-sm text-[#6B7280] mb-2">Formula</div>
                  <div className="text-xl font-800 text-[#0B1F33] font-mono">Volumetric Weight = (L × W × H) ÷ Divisor</div>
                  <div className="text-sm text-[#9CA3AF] mt-2">Dimensions in centimetres — result in kilograms</div>
                </div>
              </div>
              <p className="text-[#4B5563] leading-relaxed">
                Meesho Logistics and most Indian courier partners use a divisor of 5000. This means a box measuring 30 × 20 × 10 cm has a volume of 6,000 cm³ and a volumetric weight of 1.2 kg. If your product weighs only 300 grams, Meesho will bill you for 1.2 kg.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Actual Weight vs Volumetric Weight</h2>
              <p className="text-[#4B5563] leading-relaxed">
                Meesho's logistics system compares your actual product weight with the calculated volumetric weight, then charges based on whichever is higher. This combined number is called the chargeable weight.
              </p>
              <p className="text-[#4B5563] leading-relaxed mt-3">
                For Meesho sellers, this matters enormously because Meesho's buyer base is price-sensitive, meaning your selling price is already compressed. Any surprise in shipping cost that you have not accounted for eats directly into your margin. Running this calculator before finalising your packaging saves you from discovering the problem after hundreds of shipments have gone out.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Courier Billing Weight and Weight Slabs</h2>
              <p className="text-[#4B5563] leading-relaxed">
                After chargeable weight is determined, couriers round it up to the next standard billing slab. They do not charge for the exact decimal weight. Common Indian shipping slabs are 0.5 kg, 1 kg, 2 kg, 3 kg, 5 kg, 10 kg, and then every whole kg above 10 kg.
              </p>
              <p className="text-[#4B5563] leading-relaxed mt-3">
                This means a chargeable weight of 4.8 kg is billed as 5 kg. A weight of 5.1 kg jumps to 6 kg. Even a tiny overshoot of a slab boundary adds a full extra slab worth of cost. For sellers dispatching large volumes, optimising package dimensions to stay just under a slab threshold is one of the fastest ways to reduce per-order logistics spend.
              </p>
              <div className="mt-4 bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-sm">
                <div className="grid grid-cols-2 text-xs font-700 text-[#374151] uppercase tracking-wider bg-[#F3F4F6] px-4 py-2.5">
                  <span>Chargeable Weight</span>
                  <span>Billed Slab</span>
                </div>
                {[
                  ['Up to 0.5 kg', '0.5 kg'],
                  ['0.51 – 1 kg', '1 kg'],
                  ['1.01 – 2 kg', '2 kg'],
                  ['2.01 – 3 kg', '3 kg'],
                  ['3.01 – 5 kg', '5 kg'],
                  ['5.01 – 10 kg', '10 kg'],
                  ['Above 10 kg', 'Next whole kg'],
                ].map(([range, slab], i) => (
                  <div key={i} className={`grid grid-cols-2 px-4 py-2.5 text-sm ${i % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]'}`}>
                    <span className="text-[#6B7280]">{range}</span>
                    <span className="font-600 text-[#047857]">{slab}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Tips to Reduce Shipping Cost on Meesho</h2>
              <ul className="space-y-3 text-[#4B5563]">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#F43397] shrink-0" />
                  <span><strong className="text-[#0B1F33]">Use the smallest box that fits safely.</strong> Every unnecessary centimetre in any dimension adds directly to volumetric weight. Most fashion items can be rolled or folded into a much smaller box than sellers typically use.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#F43397] shrink-0" />
                  <span><strong className="text-[#0B1F33]">Avoid excessive packaging material.</strong> Bubble wrap and foam padding increase box size. Use poly mailers or form-fitting packaging for garments, jewellery, and accessories instead of rigid boxes where the product allows it.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#F43397] shrink-0" />
                  <span><strong className="text-[#0B1F33]">Check billing slab before finalising packaging.</strong> If your current package dimensions put you at 5.1 kg, a minor reduction in box size can drop you back under 5 kg — saving one full slab worth of cost on every order.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#F43397] shrink-0" />
                  <span><strong className="text-[#0B1F33]">Model your shipping cost before listing.</strong> Enter your exact box dimensions and actual product weight in this calculator to confirm the billing slab and estimated cost before you set your selling price on Meesho.</span>
                </li>
              </ul>
            </section>
          </div>

          <div className="mt-12">
            <h2 className="text-2xl font-800 text-[#0B1F33] mb-6">Frequently Asked Questions</h2>
            <FAQ items={faqItems} />
          </div>

          <div className="mt-12 bg-white rounded-2xl border border-[#E5E7EB] p-6 shadow-sm">
            <h2 className="text-xl font-700 text-[#0B1F33] mb-4">More Seller Tools</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Amazon Volumetric Weight', href: '/calculators/amazon-volumetric-weight-calculator-india' },
                { label: 'Flipkart Calculator', href: '/calculators/flipkart-seller-fee-calculator' },
                { label: 'Amazon India Profit', href: '/calculators/amazon-india-profit-calculator' },
                { label: 'Meesho Profit', href: '/calculators/meesho-profit-calculator' },
              ].map(c => (
                <Link
                  key={c.href}
                  href={c.href}
                  className="block text-center px-3 py-3 bg-[#F9FAFB] hover:bg-[#FCE7F3] border border-[#E5E7EB] rounded-xl text-sm font-600 text-[#be185d] hover:text-[#9D174D] transition-all"
                >
                  {c.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
