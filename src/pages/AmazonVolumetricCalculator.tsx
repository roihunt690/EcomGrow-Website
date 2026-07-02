import { useState, useMemo } from 'react';
import { Package, RotateCcw, Copy, Check, AlertTriangle, Info, ChevronDown, Layers } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ } from '../components/FAQ';
import { Link } from '../router';

interface VolInputs {
  length: number;
  width: number;
  height: number;
  actualWeight: number;
  divisor: number;
  ratePerKg: number;
}

interface VolResults {
  volume: number;
  volumetricWeight: number;
  chargeableWeight: number;
  billingWeight: number;
  shippingCost: number;
  isVolumetricHigher: boolean;
}

const DIVISOR_OPTIONS = [
  { value: 5000, label: 'Amazon / Shiprocket (5000)' },
  { value: 5000, label: 'Delhivery (5000)' },
  { value: 5000, label: 'Bluedart (5000)' },
  { value: 6000, label: 'Air Cargo (6000)' },
];

const PRESET_SIZES = [
  { label: 'Small Parcel', l: 30, w: 20, h: 10 },
  { label: 'Medium Parcel', l: 40, w: 30, h: 20 },
  { label: 'Large Parcel', l: 60, w: 40, h: 30 },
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

function compute(inputs: VolInputs): VolResults {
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
          className="w-full border border-[#D1D5DB] rounded-xl px-3 py-2.5 pr-12 text-sm text-[#0B1F33] focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all bg-white"
        />
        {unit && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#9CA3AF] font-500 pointer-events-none">{unit}</span>
        )}
      </div>
    </div>
  );
}

function ResultCard({ label, value, unit, sub, highlight, alert, info }: {
  label: string; value: string; unit?: string; sub?: string; highlight?: boolean; alert?: boolean; info?: boolean;
}) {
  return (
    <div className={`bg-white rounded-2xl border p-5 shadow-sm transition-all ${highlight ? 'border-[#1D4ED8] ring-2 ring-[#1D4ED8]/20' : alert ? 'border-[#F59E0B] ring-2 ring-[#F59E0B]/20' : info ? 'border-[#10B981] ring-2 ring-[#10B981]/20' : 'border-[#E5E7EB]'}`}>
      <div className="text-xs font-600 text-[#6B7280] uppercase tracking-wider mb-1">{label}</div>
      <div className={`text-2xl font-800 ${highlight ? 'text-[#1D4ED8]' : alert ? 'text-[#D97706]' : info ? 'text-[#047857]' : 'text-[#0B1F33]'}`}>
        {value}
        {unit && <span className="text-base font-500 ml-1 text-[#9CA3AF]">{unit}</span>}
      </div>
      {sub && <div className="text-xs text-[#9CA3AF] mt-1">{sub}</div>}
    </div>
  );
}

const faqItems = [
  {
    question: 'What is volumetric weight in shipping?',
    answer: 'Volumetric weight (also called dimensional weight or DIM weight) is a pricing method used by courier companies where the cost is based on how much space a package occupies rather than its actual physical weight. If a package is large but light — like a box of styrofoam balls — the courier charges based on the space it takes up, not how heavy it is.',
  },
  {
    question: 'How do courier companies calculate dimensional weight?',
    answer: 'Couriers calculate dimensional weight by multiplying the length, width, and height of the package (in centimetres) and then dividing by a standard divisor. Most Indian courier companies like Amazon Logistics, Shiprocket, Delhivery, and Bluedart use a divisor of 5000. Air cargo typically uses 6000. The resulting number is the volumetric weight in kilograms.',
  },
  {
    question: 'What is the volumetric weight formula?',
    answer: 'The formula is: Volumetric Weight (kg) = (Length × Width × Height) ÷ Divisor. For example, a package measuring 40 cm × 30 cm × 20 cm: Volume = 40 × 30 × 20 = 24,000 cm³. Volumetric Weight = 24,000 ÷ 5,000 = 4.8 kg.',
  },
  {
    question: 'Why is volumetric weight sometimes higher than actual weight?',
    answer: 'Couriers charge based on whichever is higher — actual weight or volumetric weight. If your package has low-density contents (foam, clothing, hollow items), it can occupy a large amount of space on the delivery truck while weighing very little. Since space on a vehicle is limited, couriers introduced volumetric pricing to ensure they are compensated fairly for the space your shipment occupies.',
  },
  {
    question: 'What divisor is used by courier companies in India?',
    answer: 'Most major Indian courier companies use a divisor of 5000 for surface and express shipments. This includes Amazon Logistics, Shiprocket, Delhivery, and Bluedart. Air freight couriers typically use 6000 as the divisor. Always confirm the divisor with your specific courier partner as rates can change periodically.',
  },
  {
    question: 'What is courier billing weight?',
    answer: 'Courier billing weight is the final weight used to calculate your shipping invoice. After determining the chargeable weight (whichever is higher between actual and volumetric), couriers round it up to the next predefined weight slab. For example, if your chargeable weight is 4.8 kg, the courier bills you for 5 kg. If it is 5.1 kg, you are billed for 6 kg. This slab system is standard practice among Indian courier companies.',
  },
  {
    question: 'How do weight slabs work in shipping?',
    answer: 'Weight slabs are fixed breakpoints used by courier companies to simplify billing. Instead of charging for the exact decimal weight, they round up to the nearest slab. Common Indian courier slabs are: 0.5 kg, 1 kg, 2 kg, 3 kg, 5 kg, 10 kg, and then every whole kg above 10 kg. So a shipment weighing 1.1 kg gets billed at the 2 kg slab, and one weighing 9.5 kg gets billed at the 10 kg slab. Understanding slabs helps sellers price their products accurately and avoid surprises on courier invoices.',
  },
];

export function AmazonVolumetricCalculator() {
  const [inputs, setInputs] = useState<VolInputs>({
    length: 40,
    width: 30,
    height: 20,
    actualWeight: 1,
    divisor: 5000,
    ratePerKg: 0,
  });
  const [copied, setCopied] = useState(false);

  const update = <K extends keyof VolInputs>(key: K, val: VolInputs[K]) =>
    setInputs(prev => ({ ...prev, [key]: val }));

  const reset = () => setInputs({ length: 0, width: 0, height: 0, actualWeight: 0, divisor: 5000, ratePerKg: 0 });

  const applyPreset = (preset: typeof PRESET_SIZES[0]) =>
    setInputs(prev => ({ ...prev, length: preset.l, width: preset.w, height: preset.h }));

  const results = useMemo(() => compute(inputs), [inputs]);

  const handleCopy = () => {
    const lines = [
      'Volumetric Weight Calculation',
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
    { label: 'Amazon Volumetric Weight Calculator', href: '/calculators/amazon-volumetric-weight-calculator-india' },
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
      <SEOHead
        title="Amazon Volumetric Weight Calculator India 2026 – Dimensional & Chargeable Weight"
        description="Free volumetric weight calculator for Indian ecommerce sellers. Calculate dimensional weight, chargeable weight, and courier billing weight slabs for Amazon, Shiprocket, Delhivery, and Bluedart shipments."
        canonical="https://ecomgrow.in/calculators/amazon-volumetric-weight-calculator-india"
        keywords="amazon volumetric weight calculator india, dimensional weight calculator india, chargeable weight calculator, shiprocket volumetric weight, delhivery weight calculator, bluedart dimensional weight, ecommerce shipping weight calculator india, courier billing weight calculator"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Amazon Volumetric Weight Calculator India',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            description: 'Calculate dimensional weight and chargeable weight for Amazon and courier shipments in India.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
            url: 'https://ecomgrow.in/calculators/amazon-volumetric-weight-calculator-india',
          },
          schemaData,
        ]}
      />

      <div className="bg-[#F9FAFB] min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Breadcrumb items={breadcrumbItems} />

          <div className="mt-4 mb-8">
            <h1 className="text-3xl md:text-4xl font-800 text-[#0B1F33] mb-3">Amazon Volumetric Weight Calculator</h1>
            <p className="text-[#4B5563] max-w-2xl leading-relaxed">
              Calculate dimensional shipping weight using package dimensions. This tool helps ecommerce sellers estimate shipping weight, courier billing weight, and actual shipping cost used by Amazon logistics and Indian courier partners.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-2 space-y-5">

              <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-5">
                <h2 className="text-base font-700 text-[#0B1F33] mb-3">Quick Fill — Common Sizes</h2>
                <div className="flex flex-col gap-2">
                  {PRESET_SIZES.map(p => (
                    <button
                      key={p.label}
                      onClick={() => applyPreset(p)}
                      className="flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#F3F4F6] hover:bg-[#E5E7EB] text-sm transition-all text-left"
                    >
                      <span className="font-600 text-[#374151]">{p.label}</span>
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
                    tooltip="Physical weight of the package. If left as 0, chargeable weight defaults to volumetric weight."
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
                          <span className="absolute left-5 top-0 w-60 bg-[#0B1F33] text-white text-xs rounded-lg px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity z-20 pointer-events-none shadow-lg">Most Indian couriers use 5000. Air cargo uses 6000. Higher divisor = lower volumetric weight.</span>
                        </span>
                      </span>
                    </label>
                    <div className="relative">
                      <select
                        value={inputs.divisor}
                        onChange={e => update('divisor', parseInt(e.target.value))}
                        className="w-full border border-[#D1D5DB] rounded-xl px-3 py-2.5 text-sm text-[#0B1F33] focus:outline-none focus:ring-2 focus:ring-[#3B82F6] appearance-none bg-white pr-9"
                      >
                        {DIVISOR_OPTIONS.map((o, i) => (
                          <option key={i} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                      <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] pointer-events-none" />
                    </div>
                  </div>

                  <NumInput
                    label="Shipping Rate per kg (₹) — optional"
                    value={inputs.ratePerKg}
                    onChange={v => update('ratePerKg', v)}
                    unit="₹/kg"
                    step="1"
                    tooltip="Enter your courier's per-kg rate to get an estimated shipping cost based on billing weight slab"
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
                    Your package is bulky. Courier will charge based on volumetric weight, not actual weight.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <ResultCard
                  label="Volumetric Weight"
                  value={fmt(results.volumetricWeight)}
                  unit="kg"
                  sub="Dimensional weight"
                />
                <ResultCard
                  label="Actual Weight"
                  value={fmt(inputs.actualWeight)}
                  unit="kg"
                  sub="Physical weight"
                />
                <ResultCard
                  label="Chargeable Weight"
                  value={fmt(results.chargeableWeight)}
                  unit="kg"
                  sub={results.isVolumetricHigher ? 'Based on volumetric' : 'Based on actual'}
                  highlight
                  alert={results.isVolumetricHigher}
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
                    Most courier partners charge shipping using weight slabs. Billing weight is rounded up to the next slab.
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
                  <Package size={16} className="text-[#3B82F6]" />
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
                    <span className="font-700 text-[#1D4ED8] text-right">max({fmt(results.volumetricWeight)}, {fmt(inputs.actualWeight)}) = {fmt(results.chargeableWeight)} kg</span>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <span className="text-[#6B7280]">Billing Weight (Slab)</span>
                    <span className="font-700 text-[#047857]">Rounded up → {fmt(results.billingWeight)} kg</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-5">
                <h3 className="text-sm font-700 text-[#1E40AF] mb-3">Example Calculation</h3>
                <div className="text-sm text-[#3B82F6] space-y-1">
                  <div>Length = 40 cm, Width = 30 cm, Height = 20 cm</div>
                  <div className="font-mono text-[#1D4ED8] font-600">40 × 30 × 20 ÷ 5000 = <span className="text-[#1E40AF]">4.8 kg</span> volumetric</div>
                  <div className="font-mono text-[#047857] font-600">Billing slab → <span>5 kg</span></div>
                  <div className="text-xs text-[#6B7280] mt-2">4.8 kg chargeable rounds up to the 5 kg slab. Courier invoices ₹ for 5 kg, not 4.8 kg.</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 space-y-10 max-w-3xl">
            <section>
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">What is Volumetric Weight?</h2>
              <p className="text-[#4B5563] leading-relaxed">
                Volumetric weight is a calculation used by courier companies to price shipments based on the space they occupy rather than their physical weight. A large, lightweight package — like a box of bubble wrap or a set of pillows — takes up significant space in a delivery vehicle or warehouse even though it weighs very little. To account for this, couriers calculate a "dimensional weight" and charge whichever is higher: the actual weight or the volumetric weight.
              </p>
              <p className="text-[#4B5563] leading-relaxed mt-3">
                For Indian ecommerce sellers shipping through Amazon, Shiprocket, or direct courier integrations, understanding volumetric weight is essential to avoid unexpected shipping charges and price products correctly.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Volumetric Weight Formula</h2>
              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 mb-4 shadow-sm">
                <div className="text-center">
                  <div className="text-sm text-[#6B7280] mb-2">Formula</div>
                  <div className="text-xl font-800 text-[#0B1F33] font-mono">Volumetric Weight = (L × W × H) ÷ Divisor</div>
                  <div className="text-sm text-[#9CA3AF] mt-2">Dimensions in centimetres, result in kilograms</div>
                </div>
              </div>
              <p className="text-[#4B5563] leading-relaxed">
                The divisor is a standard number set by each courier. Most Indian courier companies including Amazon Logistics, Shiprocket, Delhivery, and Bluedart use a divisor of 5000 for domestic surface shipments. Air cargo uses 6000. A higher divisor means the calculated volumetric weight will be lower, which generally favours sellers shipping larger, lighter items.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Actual Weight vs Volumetric Weight</h2>
              <p className="text-[#4B5563] leading-relaxed">
                Courier companies compare both weights and charge based on the higher one. This is called the chargeable weight. If your package weighs 1 kg physically but has a volumetric weight of 3 kg, you will be billed for 3 kg. Conversely, if you have a compact, heavy product — like a metal tool or a book — your actual weight will likely be higher, and that is what gets billed.
              </p>
              <p className="text-[#4B5563] leading-relaxed mt-3">
                Sellers who do not account for this often receive unexpected invoices from their courier partners. Using this calculator before dispatching orders helps you plan shipping costs accurately and set appropriate selling prices.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Courier Billing Weight and Weight Slabs</h2>
              <p className="text-[#4B5563] leading-relaxed">
                Once the chargeable weight is determined, couriers do not bill you for the exact decimal amount. Instead, they round up to the next fixed weight slab. Common Indian courier slabs are 0.5 kg, 1 kg, 2 kg, 3 kg, 5 kg, 10 kg, and then every 1 kg above 10 kg.
              </p>
              <p className="text-[#4B5563] leading-relaxed mt-3">
                This means a chargeable weight of 4.8 kg is billed as 5 kg. A weight of 5.1 kg moves to the next whole kg, so you are billed for 6 kg. Even a small overshoot past a slab boundary adds a full slab of cost. For sellers dispatching thousands of shipments per month, understanding where your packages fall relative to slab boundaries can lead to meaningful savings if you tighten your packaging dimensions.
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
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Why Volumetric Weight Matters for Ecommerce Sellers</h2>
              <p className="text-[#4B5563] leading-relaxed">
                For ecommerce sellers, shipping costs are a significant part of the total cost structure. Many product categories — fashion, home decor, toys, cushions, garments — tend to be lightweight but packaged in medium-to-large boxes. If you are shipping a kurta in a 30 × 25 × 10 cm box, the volumetric weight is 1.5 kg even if the garment weighs only 300 grams. That means you are billed for 5× the actual weight.
              </p>
              <p className="text-[#4B5563] leading-relaxed mt-3">
                Over thousands of orders, the difference compounds significantly. Sellers who optimize their packaging dimensions save meaningful amounts on logistics each month.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Tips to Reduce Shipping Cost</h2>
              <ul className="space-y-3 text-[#4B5563]">
                <li className="flex items-start gap-2">
                  <span className="mt-1 w-2 h-2 rounded-full bg-[#3B82F6] shrink-0" />
                  <span><strong className="text-[#0B1F33]">Use compact packaging.</strong> Always choose the smallest box that safely fits your product. Oversized boxes add cost without adding value.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 w-2 h-2 rounded-full bg-[#3B82F6] shrink-0" />
                  <span><strong className="text-[#0B1F33]">Avoid unnecessary void fill.</strong> Excessive bubble wrap or foam padding increases box dimensions. Use form-fitting inserts instead.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 w-2 h-2 rounded-full bg-[#3B82F6] shrink-0" />
                  <span><strong className="text-[#0B1F33]">Stay under slab thresholds.</strong> If your package chargeable weight is 5.1 kg, try reducing dimensions to bring it under 5 kg. Even 100 grams saved can drop you to a lower billing slab across thousands of orders.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 w-2 h-2 rounded-full bg-[#3B82F6] shrink-0" />
                  <span><strong className="text-[#0B1F33]">Compare courier rates.</strong> Different couriers may have different base rates per kg. Use the shipping rate field in this calculator to compare estimated costs across couriers.</span>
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
                { label: 'Amazon India Profit', href: '/calculators/amazon-india-profit-calculator' },
                { label: 'Etsy Fee Calculator', href: '/calculators/etsy-fee-calculator' },
                { label: 'eBay Fee Calculator', href: '/calculators/ebay-fee-calculator' },
                { label: 'Flipkart Calculator', href: '/calculators/flipkart-seller-fee-calculator' },
              ].map(c => (
                <Link
                  key={c.href}
                  href={c.href}
                  className="block text-center px-3 py-3 bg-[#F9FAFB] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-xl text-sm font-600 text-[#1D4ED8] hover:text-[#1E40AF] transition-all"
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
