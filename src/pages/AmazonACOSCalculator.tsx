import { useState, useMemo, useCallback } from 'react';
import {
  Target, RotateCcw, TrendingUp, TrendingDown, Minus, Copy, Check,
  ChevronDown, ChevronUp, ArrowRight, AlertCircle, CheckCircle, Info, Zap
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';

interface Inputs {
  adSpend: string;
  adRevenue: string;
  breakEvenACoS: string;
}

interface Results {
  acos: number;
  roas: number;
  profitStatus: 'profitable' | 'breakeven' | 'loss' | null;
  acosGap: number | null;
}

const EMPTY: Inputs = { adSpend: '', adRevenue: '', breakEvenACoS: '' };
const SAMPLE: Inputs = { adSpend: '2000', adRevenue: '10000', breakEvenACoS: '28' };

function parseVal(v: string): number {
  const n = parseFloat(v.replace(/,/g, ''));
  return isNaN(n) || n < 0 ? 0 : n;
}

function compute(inp: Inputs): Results | null {
  const spend = parseVal(inp.adSpend);
  const revenue = parseVal(inp.adRevenue);
  if (revenue <= 0 || spend <= 0) return null;

  const acos = (spend / revenue) * 100;
  const roas = revenue / spend;
  const be = parseVal(inp.breakEvenACoS);

  let profitStatus: Results['profitStatus'] = null;
  let acosGap: number | null = null;

  if (be > 0) {
    acosGap = be - acos;
    if (acos < be) profitStatus = 'profitable';
    else if (Math.abs(acos - be) < 0.5) profitStatus = 'breakeven';
    else profitStatus = 'loss';
  }

  return { acos, roas, profitStatus, acosGap };
}

type AcosLevel = 'healthy' | 'watch' | 'risk';

function acosLevel(acos: number): AcosLevel {
  if (acos <= 20) return 'healthy';
  if (acos <= 35) return 'watch';
  return 'risk';
}

const LEVEL_CONFIG: Record<AcosLevel, {
  label: string; detail: string;
  bg: string; text: string; border: string; bar: string; icon: React.ReactNode;
}> = {
  healthy: {
    label: 'Healthy',
    detail: 'Your ACoS is in a strong range. Campaigns are running efficiently.',
    bg: 'bg-[#F0FDF4]', text: 'text-[#16A34A]', border: 'border-[#16A34A]/20', bar: 'bg-[#16A34A]',
    icon: <CheckCircle size={16} />,
  },
  watch: {
    label: 'Watch Closely',
    detail: 'Your ACoS is acceptable but worth monitoring. Look for optimisation opportunities.',
    bg: 'bg-[#FFFBEB]', text: 'text-[#D97706]', border: 'border-[#D97706]/20', bar: 'bg-[#D97706]',
    icon: <Info size={16} />,
  },
  risk: {
    label: 'Loss Risk',
    detail: 'Your ACoS is high. Ad spend may be eating into profits. Review bids and targeting.',
    bg: 'bg-[#FEF2F2]', text: 'text-[#DC2626]', border: 'border-[#DC2626]/20', bar: 'bg-[#DC2626]',
    icon: <AlertCircle size={16} />,
  },
};

const PROFIT_CONFIG = {
  profitable: {
    label: 'Profitable', icon: <TrendingUp size={15} />,
    bg: 'bg-[#F0FDF4]', text: 'text-[#16A34A]', border: 'border-[#16A34A]/20',
  },
  breakeven: {
    label: 'Break Even', icon: <Minus size={15} />,
    bg: 'bg-[#FFFBEB]', text: 'text-[#D97706]', border: 'border-[#D97706]/20',
  },
  loss: {
    label: 'Losing Money', icon: <TrendingDown size={15} />,
    bg: 'bg-[#FEF2F2]', text: 'text-[#DC2626]', border: 'border-[#DC2626]/20',
  },
};

function fmt2(n: number) { return n.toFixed(2); }
function fmtPct(n: number) { return n.toFixed(1) + '%'; }

function InputField({
  label, helper, value, onChange, placeholder, prefix = '₹'
}: {
  label: string; helper: string; value: string;
  onChange: (v: string) => void; placeholder: string; prefix?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-[#0B1F33]">{label}</label>
      <div className="relative">
        {prefix && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280] font-medium text-sm select-none">
            {prefix}
          </span>
        )}
        <input
          type="number"
          min="0"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full border border-[#E5E7EB] rounded-xl bg-white text-[#0B1F33] font-medium text-sm
            focus:outline-none focus:ring-2 focus:ring-[#0B1F33]/10 focus:border-[#0B1F33]
            transition-all placeholder:text-[#9CA3AF]
            ${prefix ? 'pl-8 pr-4 py-3.5' : 'px-4 py-3.5'}`}
        />
      </div>
      <p className="text-xs text-[#9CA3AF] leading-relaxed">{helper}</p>
    </div>
  );
}

const FAQ_DATA = [
  {
    q: 'What is Amazon ACoS?',
    a: 'ACoS stands for Advertising Cost of Sales. It shows what percentage of ad-generated revenue was spent on advertising. For example, if you spend ₹1000 and earn ₹5000 from ads, your ACoS is 20%.',
  },
  {
    q: 'How do I calculate Amazon ACoS?',
    a: 'Use this formula: ACoS = (Ad Spend ÷ Ad Revenue) × 100. Divide your total ad spend by total ad revenue and multiply by 100 to get your ACoS percentage.',
  },
  {
    q: 'What is a good ACoS for Amazon ads?',
    a: 'There is no universal "good" number. It depends on your product margin. A common benchmark is 15–25% for established products. For new product launches, a higher ACoS of 30–50% can be acceptable while building sales history.',
  },
  {
    q: 'What is the difference between ACoS and ROAS?',
    a: 'ACoS shows the percentage of revenue spent on ads. ROAS shows how many rupees you earn for every rupee spent. They are inverse metrics. A lower ACoS and a higher ROAS both indicate more efficient ads.',
  },
  {
    q: 'Why is my Amazon ACoS so high?',
    a: 'High ACoS usually means your bids are too high, your targeting is too broad, or your listing conversion rate is low. Check your keywords, bids, and product listing quality.',
  },
  {
    q: 'How can I reduce my Amazon ACoS?',
    a: 'Pause underperforming keywords, lower bids on high-ACoS targets, improve your listing quality score, use negative keywords, and focus your budget on best-converting search terms.',
  },
  {
    q: 'Is lower ACoS always better?',
    a: 'Not always. During product launch, a higher ACoS helps you gain reviews and ranking. Once established, reducing ACoS improves profitability. The goal is to find the right ACoS for your stage and margin.',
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

export function AmazonACOSCalculator() {
  const [inputs, setInputs] = useState<Inputs>(EMPTY);
  const [calculated, setCalculated] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const setField = useCallback((field: keyof Inputs) => (v: string) => {
    setInputs(prev => ({ ...prev, [field]: v }));
    setCalculated(false);
    setError('');
  }, []);

  const results = useMemo(() => calculated ? compute(inputs) : null, [inputs, calculated]);

  const handleCalculate = () => {
    const spend = parseVal(inputs.adSpend);
    const revenue = parseVal(inputs.adRevenue);
    if (!inputs.adSpend || !inputs.adRevenue) {
      setError('Please enter both Ad Spend and Ad Revenue.');
      return;
    }
    if (revenue <= 0) {
      setError('Ad Revenue must be greater than zero.');
      return;
    }
    if (spend <= 0) {
      setError('Ad Spend must be greater than zero.');
      return;
    }
    setError('');
    setCalculated(true);
  };

  const handleReset = () => {
    setInputs(EMPTY);
    setCalculated(false);
    setError('');
    setCopied(false);
  };

  const handleSample = () => {
    setInputs(SAMPLE);
    setCalculated(false);
    setError('');
  };

  const handleCopy = () => {
    if (!results) return;
    const be = parseVal(inputs.breakEvenACoS);
    const lines = [
      `Amazon ACoS: ${fmtPct(results.acos)}`,
      `ROAS: ${fmt2(results.roas)}x`,
      be > 0 ? `Break Even ACoS: ${fmtPct(be)}` : null,
      results.profitStatus ? `Status: ${PROFIT_CONFIG[results.profitStatus].label}` : null,
    ].filter(Boolean).join('\n');
    navigator.clipboard.writeText(lines).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const level = results ? acosLevel(results.acos) : null;
  const levelCfg = level ? LEVEL_CONFIG[level] : null;

  return (
    <>
      <SEOHead
        title="Amazon ACoS Calculator Free for Sellers"
        description="Use this free Amazon ACoS Calculator to calculate advertising cost of sales, understand PPC efficiency, and improve Amazon ad profitability."
        canonical="https://ecomgrow.in/calculators/amazon-acos-calculator"
      />

      <div className="min-h-screen bg-[#F9FAFB]">
        <div className="bg-white border-b border-[#E5E7EB]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
            <Breadcrumb items={[
              { label: 'Home', href: '/' },
              { label: 'Calculators', href: '/calculators' },
              { label: 'Amazon ACoS Calculator' },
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
              Amazon ACoS Calculator
            </h1>
            <p className="text-base text-[#4B5563] max-w-2xl leading-relaxed">
              The Amazon ACoS Calculator helps sellers measure how much they are spending on ads compared to the sales those ads generate. It is one of the most important metrics in Amazon PPC because it helps you understand if your campaigns are efficient or wasting money.
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

            {/* Calculator Card */}
            <div className="lg:col-span-3 bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">
              <div className="px-6 py-5 border-b border-[#F3F4F6] flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-[#0B1F33]">Enter Your Ad Data</h2>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">Fill in the fields below to calculate instantly</p>
                </div>
                <button
                  onClick={handleSample}
                  className="text-xs font-semibold text-[#0B1F33] bg-[#F3F4F6] hover:bg-[#E5E7EB] px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <Zap size={12} />
                  Try Sample
                </button>
              </div>

              <div className="px-6 py-6 flex flex-col gap-5">
                <InputField
                  label="Ad Spend"
                  helper="Total amount spent on Amazon ads in this period"
                  value={inputs.adSpend}
                  onChange={setField('adSpend')}
                  placeholder="5000"
                />
                <InputField
                  label="Ad Revenue"
                  helper="Total sales generated from those ads"
                  value={inputs.adRevenue}
                  onChange={setField('adRevenue')}
                  placeholder="25000"
                />

                <div className="border-t border-dashed border-[#E5E7EB] pt-4">
                  <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">Optional — Profit Insight</p>
                  <InputField
                    label="Break Even ACoS"
                    helper="Enter your safe ACoS limit to see if ads are profitable. Leave blank to skip."
                    value={inputs.breakEvenACoS}
                    onChange={setField('breakEvenACoS')}
                    placeholder="28"
                    prefix="%"
                  />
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
                    Calculate ACoS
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
              {!results ? (
                <div className="bg-white rounded-2xl border border-[#E5E7EB] p-8 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-[#F3F4F6] flex items-center justify-center mx-auto mb-4">
                    <Target size={24} className="text-[#9CA3AF]" />
                  </div>
                  <p className="text-sm font-semibold text-[#0B1F33] mb-1">Results appear here</p>
                  <p className="text-xs text-[#9CA3AF]">Enter your ad data and click Calculate</p>
                </div>
              ) : (
                <>
                  {/* Main Result */}
                  <div className={`rounded-2xl border p-6 ${levelCfg?.bg} ${levelCfg?.border}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-1">Your ACoS</p>
                        <p className={`text-5xl font-black ${levelCfg?.text}`}>{fmt2(results.acos)}%</p>
                      </div>
                      <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${levelCfg?.bg} ${levelCfg?.text} border ${levelCfg?.border}`}>
                        {levelCfg?.icon}
                        {levelCfg?.label}
                      </div>
                    </div>
                    <div className="w-full bg-white/60 rounded-full h-1.5 mb-3">
                      <div
                        className={`h-1.5 rounded-full transition-all ${levelCfg?.bar}`}
                        style={{ width: `${Math.min(results.acos, 100)}%` }}
                      />
                    </div>
                    <p className={`text-xs leading-relaxed ${levelCfg?.text}`}>{levelCfg?.detail}</p>
                  </div>

                  {/* ROAS */}
                  <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-1">ROAS</p>
                        <p className="text-3xl font-black text-[#0B1F33]">{fmt2(results.roas)}x</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-[#9CA3AF]">Return on ad spend</p>
                        <p className="text-sm font-semibold text-[#0B1F33] mt-1">
                          ₹{fmt2(results.roas)} earned per ₹1 spent
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Profitability Status */}
                  {results.profitStatus && (
                    <div className={`rounded-2xl border p-5 ${PROFIT_CONFIG[results.profitStatus].bg} ${PROFIT_CONFIG[results.profitStatus].border}`}>
                      <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-2">vs Break Even ACoS</p>
                      <div className={`flex items-center gap-2 ${PROFIT_CONFIG[results.profitStatus].text}`}>
                        {PROFIT_CONFIG[results.profitStatus].icon}
                        <span className="font-bold text-base">{PROFIT_CONFIG[results.profitStatus].label}</span>
                      </div>
                      {results.acosGap !== null && (
                        <p className={`text-xs mt-2 ${PROFIT_CONFIG[results.profitStatus].text}`}>
                          {results.acosGap > 0
                            ? `${fmt2(Math.abs(results.acosGap))}% below break even — you have room to scale.`
                            : results.acosGap < 0
                            ? `${fmt2(Math.abs(results.acosGap))}% above break even — ad spend exceeds safe limit.`
                            : 'You are exactly at break even.'}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Copy Button */}
                  <button
                    onClick={handleCopy}
                    className="flex items-center justify-center gap-2 w-full py-3 border border-[#E5E7EB] rounded-xl text-sm font-semibold text-[#4B5563] hover:bg-[#F9FAFB] transition-colors"
                  >
                    {copied ? <Check size={15} className="text-[#16A34A]" /> : <Copy size={15} />}
                    {copied ? 'Copied!' : 'Copy Results'}
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Content Sections */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-12">

              {/* What is ACoS */}
              <section id="what-is-acos">
                <h2 className="text-2xl font-bold text-[#0B1F33] mb-4">What is Amazon ACoS?</h2>
                <p className="text-[#4B5563] leading-relaxed mb-4">
                  ACoS stands for <strong>Advertising Cost of Sales</strong>. It shows what percentage of your ad-generated revenue was spent on advertising.
                </p>
                <p className="text-[#4B5563] leading-relaxed mb-4">
                  It is the primary metric Amazon sellers use to judge PPC efficiency. A lower ACoS usually means your ads are spending less to earn more.
                </p>
                <div className="bg-[#F0F9FF] border border-[#BAE6FD] rounded-xl p-5">
                  <p className="text-sm font-semibold text-[#0369A1] mb-1">Simple Example</p>
                  <p className="text-sm text-[#0369A1]">
                    If you spend <strong>₹1,000</strong> on ads and generate <strong>₹5,000</strong> in ad sales, your ACoS is <strong>20%</strong>. That means you spent 20 paise to earn every rupee from ads.
                  </p>
                </div>
              </section>

              {/* How to Use */}
              <section id="how-to-use">
                <h2 className="text-2xl font-bold text-[#0B1F33] mb-4">How to Use the Amazon ACoS Calculator</h2>
                <p className="text-[#4B5563] leading-relaxed mb-4">Follow these simple steps:</p>
                <ol className="space-y-3">
                  {[
                    'Enter your total Amazon ad spend for the period',
                    'Enter the revenue generated specifically from those ads',
                    'Click Calculate to see your ACoS and ROAS instantly',
                    'Optionally enter your Break Even ACoS to check profitability',
                    'Use the Copy Results button to save and share your results',
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#0B1F33] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                      <span className="text-sm text-[#4B5563] leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Formula */}
              <section id="formula">
                <h2 className="text-2xl font-bold text-[#0B1F33] mb-4">Amazon ACoS Formula Explained</h2>
                <p className="text-[#4B5563] leading-relaxed mb-4">
                  The ACoS formula is straightforward. Here is how it works:
                </p>
                <div className="bg-[#0B1F33] rounded-xl p-5 mb-5">
                  <p className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">ACoS Formula</p>
                  <p className="text-white font-mono text-lg font-bold">ACoS = (Ad Spend ÷ Ad Revenue) × 100</p>
                </div>
                <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-5 mb-4">
                  <p className="text-sm font-semibold text-[#0B1F33] mb-2">Example Calculation</p>
                  <ul className="space-y-1.5 text-sm text-[#4B5563]">
                    <li>Ad Spend = <strong>₹2,000</strong></li>
                    <li>Ad Revenue = <strong>₹10,000</strong></li>
                    <li>ACoS = (2000 ÷ 10000) × 100 = <strong>20%</strong></li>
                  </ul>
                </div>
                <p className="text-[#4B5563] leading-relaxed mb-4">
                  ROAS (Return on Ad Spend) is the inverse metric. It shows how much revenue you earn for every rupee spent on ads.
                </p>
                <div className="bg-[#0B1F33] rounded-xl p-5 mb-4">
                  <p className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">ROAS Formula</p>
                  <p className="text-white font-mono text-lg font-bold">ROAS = Ad Revenue ÷ Ad Spend</p>
                </div>
                <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-5">
                  <p className="text-sm font-semibold text-[#0B1F33] mb-2">Same Example</p>
                  <ul className="space-y-1.5 text-sm text-[#4B5563]">
                    <li>ROAS = 10000 ÷ 2000 = <strong>5x</strong></li>
                    <li>Every ₹1 spent on ads earned <strong>₹5 in revenue</strong></li>
                  </ul>
                </div>
              </section>

              {/* Why ACoS Matters */}
              <section id="why-acos-matters">
                <h2 className="text-2xl font-bold text-[#0B1F33] mb-4">Why Amazon ACoS Matters</h2>
                <p className="text-[#4B5563] leading-relaxed mb-4">
                  ACoS is one of the most critical numbers in your Amazon PPC dashboard. Here is why every seller should track it:
                </p>
                <ul className="space-y-2.5">
                  {[
                    'Helps control how much you spend on PPC relative to returns',
                    'Shows which campaigns and keywords are efficient',
                    'Lets you compare ad performance across different products',
                    'Prevents overspending on low-converting ads',
                    'Supports smarter scaling decisions on winning campaigns',
                    'Directly connects to your overall product profitability',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle size={15} className="text-[#16A34A] mt-0.5 shrink-0" />
                      <span className="text-sm text-[#4B5563]">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Good ACoS */}
              <section id="good-acos">
                <h2 className="text-2xl font-bold text-[#0B1F33] mb-4">What is a Good Amazon ACoS?</h2>
                <p className="text-[#4B5563] leading-relaxed mb-4">
                  There is no single perfect ACoS. It depends on your situation.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
                  {[
                    { label: 'Healthy', range: 'Below 20%', color: 'bg-[#F0FDF4] border-[#16A34A]/20 text-[#16A34A]' },
                    { label: 'Watch Closely', range: '20% – 35%', color: 'bg-[#FFFBEB] border-[#D97706]/20 text-[#D97706]' },
                    { label: 'Loss Risk', range: 'Above 35%', color: 'bg-[#FEF2F2] border-[#DC2626]/20 text-[#DC2626]' },
                  ].map(b => (
                    <div key={b.label} className={`rounded-xl border p-4 text-center ${b.color}`}>
                      <p className="font-bold text-sm">{b.label}</p>
                      <p className="text-xs mt-1 font-mono">{b.range}</p>
                    </div>
                  ))}
                </div>
                <p className="text-[#4B5563] leading-relaxed mb-3">Key factors that affect your ideal ACoS:</p>
                <ul className="space-y-2">
                  {[
                    'Profit margin — higher margin means you can sustain a higher ACoS',
                    'Product launch stage — expect higher ACoS while building reviews',
                    'Category competition — more competitive niches often have higher ACoS',
                    'Business goal — growth vs profitability changes the acceptable range',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[#4B5563]">
                      <ArrowRight size={14} className="text-[#9CA3AF] mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Common Mistakes */}
              <section id="mistakes">
                <h2 className="text-2xl font-bold text-[#0B1F33] mb-4">Common Amazon ACoS Mistakes</h2>
                <ul className="space-y-2.5">
                  {[
                    'Judging ACoS without knowing your profit margin',
                    'Ignoring break even ACoS when setting targets',
                    'Chasing very low ACoS and missing growth opportunities',
                    'Using total sales numbers instead of ad-attributed sales',
                    'Not checking ACoS at the campaign or keyword level',
                    'Confusing ACoS with ROAS — they tell different stories',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <AlertCircle size={15} className="text-[#DC2626] mt-0.5 shrink-0" />
                      <span className="text-sm text-[#4B5563]">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Examples */}
              <section id="examples">
                <h2 className="text-2xl font-bold text-[#0B1F33] mb-5">Example ACoS Calculations</h2>
                <div className="space-y-4">
                  {[
                    {
                      n: 1, spend: '₹1,000', rev: '₹5,000', acos: '20%', roas: '5x',
                      level: 'Healthy',
                      levelClass: 'bg-[#F0FDF4] text-[#16A34A] border-[#16A34A]/20',
                      insight: 'Strong efficiency. Every rupee spent brought in 5x in sales.',
                    },
                    {
                      n: 2, spend: '₹3,000', rev: '₹12,000', acos: '25%', roas: '4x',
                      level: 'Watch Closely',
                      levelClass: 'bg-[#FFFBEB] text-[#D97706] border-[#D97706]/20',
                      insight: 'Acceptable for most products but worth monitoring bids.',
                    },
                    {
                      n: 3, spend: '₹5,000', rev: '₹10,000', acos: '50%', roas: '2x',
                      level: 'Loss Risk',
                      levelClass: 'bg-[#FEF2F2] text-[#DC2626] border-[#DC2626]/20',
                      insight: 'Half of ad revenue goes back to ads. Immediate review needed.',
                    },
                  ].map(ex => (
                    <div key={ex.n} className="bg-white border border-[#E5E7EB] rounded-xl p-5">
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-sm font-bold text-[#0B1F33]">Example {ex.n}</p>
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${ex.levelClass}`}>{ex.level}</span>
                      </div>
                      <div className="grid grid-cols-4 gap-3 mb-3 text-center">
                        {[
                          { l: 'Ad Spend', v: ex.spend },
                          { l: 'Ad Revenue', v: ex.rev },
                          { l: 'ACoS', v: ex.acos },
                          { l: 'ROAS', v: ex.roas },
                        ].map(d => (
                          <div key={d.l} className="bg-[#F9FAFB] rounded-lg p-2.5">
                            <p className="text-xs text-[#9CA3AF] mb-1">{d.l}</p>
                            <p className="text-sm font-bold text-[#0B1F33]">{d.v}</p>
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-[#6B7280]">{ex.insight}</p>
                    </div>
                  ))}
                </div>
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

              {/* Conclusion */}
              <section id="conclusion">
                <div className="bg-[#0B1F33] rounded-2xl p-7 text-white">
                  <h2 className="text-xl font-bold mb-3">Make Every Rupee Count on Amazon</h2>
                  <p className="text-white/80 text-sm leading-relaxed mb-4">
                    The Amazon ACoS Calculator helps sellers quickly measure ad efficiency and make smarter PPC decisions. When used together with break even ACoS and profit data, it becomes much easier to understand whether your campaigns are truly helping your business grow.
                  </p>
                  <p className="text-white/80 text-sm leading-relaxed mb-5">
                    Use this Amazon ACoS Calculator now to check your ad efficiency and make better Amazon PPC decisions.
                  </p>
                  <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="inline-flex items-center gap-2 bg-white text-[#0B1F33] font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-[#F3F4F6] transition-colors"
                  >
                    Calculate My ACoS
                    <ArrowRight size={14} />
                  </button>
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Related Tools */}
              <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5">
                <p className="text-xs font-bold text-[#9CA3AF] uppercase tracking-wider mb-4">Related Tools</p>
                <div className="space-y-1">
                  {[
                    { label: 'Break Even ACoS Calculator', href: '/calculators/amazon-break-even-acos-calculator' },
                    { label: 'Amazon FBA Calculator', href: '/calculators/amazon-fba-calculator' },
                    { label: 'Amazon India Profit Calculator', href: '/calculators/amazon-india-profit-calculator' },
                    { label: 'Amazon Storage Fee Calculator', href: '/calculators/amazon-storage-fee-calculator-india' },
                    { label: 'Break Even ROAS Calculator', href: '/calculators/break-even-roas-calculator' },
                    { label: 'Profit Margin Calculator', href: '/calculators/profit-margin-calculator' },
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

              {/* PPC Guide Link */}
              <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5">
                <p className="text-xs font-bold text-[#9CA3AF] uppercase tracking-wider mb-4">Learn More</p>
                <div className="space-y-1">
                  {[
                    { label: 'Amazon PPC Strategy Guide 2026', href: '/blog/amazon-ppc-strategy-india-2026' },
                    { label: 'How to Reduce ACoS on Amazon', href: '/guide/how-to-reduce-acos-amazon' },
                    { label: 'Amazon TACoS Explained', href: '/guide/amazon-tacos-explained' },
                    { label: 'Amazon FBA Fees & Profit Guide', href: '/guide/amazon-fba-fees-and-profit-guide' },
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

              {/* Quick Reference Card */}
              <div className="bg-[#F9FAFB] rounded-2xl border border-[#E5E7EB] p-5">
                <p className="text-xs font-bold text-[#9CA3AF] uppercase tracking-wider mb-3">Quick Reference</p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#6B7280]">ACoS Formula</span>
                    <span className="font-mono font-bold text-[#0B1F33]">(Spend ÷ Rev) × 100</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#6B7280]">ROAS Formula</span>
                    <span className="font-mono font-bold text-[#0B1F33]">Revenue ÷ Spend</span>
                  </div>
                  <div className="border-t border-[#E5E7EB] pt-2 mt-2 space-y-1.5">
                    {[
                      { l: 'Healthy ACoS', v: '< 20%', c: 'text-[#16A34A]' },
                      { l: 'Watch Closely', v: '20–35%', c: 'text-[#D97706]' },
                      { l: 'Loss Risk', v: '> 35%', c: 'text-[#DC2626]' },
                    ].map(r => (
                      <div key={r.l} className="flex justify-between items-center text-xs">
                        <span className="text-[#6B7280]">{r.l}</span>
                        <span className={`font-bold ${r.c}`}>{r.v}</span>
                      </div>
                    ))}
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
