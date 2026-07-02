import { useState, useMemo } from 'react';
import { TrendingUp, TrendingDown, Copy, Check, Info, ChevronDown } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ } from '../components/FAQ';
import { Link } from '../router';

interface EtsyInputs {
  currency: 'USD' | 'INR';
  exchangeRate: number;
  salePrice: number;
  shippingCharged: number;
  productCost: number;
  shippingCost: number;
  quantity: number;
  discountType: 'none' | 'amount' | 'percent';
  discountValue: number;
  adType: 'none' | 'etsy_ads' | 'offsite_12' | 'offsite_15';
  adsAmount: number;
  paymentMethod: 'etsy_payments' | 'paypal' | 'custom';
  paymentPercent: number;
  paymentFixed: number;
}

interface EtsyResults {
  effectivePrice: number;
  orderValue: number;
  revenue: number;
  listingFee: number;
  transactionFee: number;
  paymentFee: number;
  advertisingFee: number;
  totalFees: number;
  totalCost: number;
  netProfit: number;
  profitMargin: number;
  recommendedPrice: number;
}

function computeResults(inputs: EtsyInputs): EtsyResults {
  const {
    salePrice, shippingCharged, productCost, shippingCost,
    quantity, discountType, discountValue, adType, adsAmount,
    paymentMethod, paymentPercent, paymentFixed,
  } = inputs;

  let discountAmount = 0;
  if (discountType === 'amount') discountAmount = discountValue;
  else if (discountType === 'percent') discountAmount = salePrice * (discountValue / 100);

  const effectivePrice = Math.max(0, salePrice - discountAmount);
  const orderValue = effectivePrice + shippingCharged;
  const revenue = orderValue * quantity;

  const listingFee = 0.20 * quantity;
  const transactionFee = orderValue * 0.065 * quantity;

  let pPercent = paymentPercent / 100;
  let pFixed = paymentFixed;
  if (paymentMethod === 'etsy_payments') { pPercent = 0.03; pFixed = 0.25; }
  else if (paymentMethod === 'paypal') { pPercent = 0.029; pFixed = 0.30; }
  const paymentFee = (revenue * pPercent + pFixed * quantity);

  let advertisingFee = 0;
  if (adType === 'etsy_ads') advertisingFee = adsAmount;
  else if (adType === 'offsite_12') advertisingFee = revenue * 0.12;
  else if (adType === 'offsite_15') advertisingFee = revenue * 0.15;

  const totalFees = listingFee + transactionFee + paymentFee + advertisingFee;
  const totalCost = (productCost + shippingCost) * quantity;
  const netProfit = revenue - totalFees - totalCost;
  const profitMargin = revenue > 0 ? (netProfit / revenue) * 100 : 0;

  const targetMargin = 0.30;
  const feeRate = totalFees / (revenue || 1);
  const minRevenue = totalCost / (1 - targetMargin - feeRate);
  const recommendedPrice = minRevenue / quantity - shippingCharged;

  return {
    effectivePrice, orderValue, revenue,
    listingFee, transactionFee, paymentFee, advertisingFee,
    totalFees, totalCost, netProfit, profitMargin,
    recommendedPrice: Math.max(0, recommendedPrice),
  };
}

function fmt(value: number, currency: 'USD' | 'INR', exchangeRate: number) {
  if (currency === 'INR') {
    return `₹${(value * exchangeRate).toFixed(2)}`;
  }
  return `$${value.toFixed(2)}`;
}

function fmtMargin(value: number) {
  return `${value.toFixed(1)}%`;
}

function ProfitBadge({ margin }: { margin: number }) {
  if (margin >= 30) {
    return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-600 bg-[#DCFCE7] text-[#166534]"><TrendingUp size={14} /> Profitable Product</span>;
  }
  if (margin >= 15) {
    return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-600 bg-[#FEF9C3] text-[#854D0E]"><TrendingUp size={14} /> Average Margin</span>;
  }
  return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-600 bg-[#FEE2E2] text-[#991B1B]"><TrendingDown size={14} /> Low Margin</span>;
}

function ResultCard({ label, value, sub, highlight, positive }: { label: string; value: string; sub?: string; highlight?: boolean; positive?: boolean }) {
  const border = positive === true ? 'border-l-4 border-l-[#16A34A]' : positive === false ? 'border-l-4 border-l-[#DC2626]' : '';
  return (
    <div className={`bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-5 ${border} ${highlight ? 'ring-2 ring-[#F97316]' : ''}`}>
      <div className="text-sm text-[#6B7280] mb-1">{label}</div>
      <div className={`text-2xl font-800 ${positive === true ? 'text-[#16A34A]' : positive === false ? 'text-[#DC2626]' : 'text-[#0B1F33]'}`}>{value}</div>
      {sub && <div className="text-xs text-[#9CA3AF] mt-1">{sub}</div>}
    </div>
  );
}

function FeeBar({ label, value, total, color }: { label: string; value: number; total: number; color: string }) {
  const pct = total > 0 ? Math.max(0, Math.min(100, (value / total) * 100)) : 0;
  return (
    <div className="mb-3">
      <div className="flex justify-between text-sm mb-1">
        <span className="text-[#374151]">{label}</span>
        <span className="font-600 text-[#0B1F33]">{pct.toFixed(1)}%</span>
      </div>
      <div className="w-full bg-[#F3F4F6] rounded-full h-2">
        <div className="h-2 rounded-full transition-all duration-500" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}

function InputField({ label, value, onChange, min, step, tooltip, prefix }: { label: string; value: number; onChange: (v: number) => void; min?: number; step?: string; tooltip?: string; prefix?: string }) {
  return (
    <div>
      <label className="block text-sm font-600 text-[#374151] mb-1 flex items-center gap-1">
        {label}
        {tooltip && (
          <span className="relative group cursor-help">
            <Info size={13} className="text-[#9CA3AF]" />
            <span className="absolute left-5 top-0 w-52 bg-[#0B1F33] text-white text-xs rounded-lg px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">{tooltip}</span>
          </span>
        )}
      </label>
      <div className="relative">
        {prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280] text-sm font-500">{prefix}</span>}
        <input
          type="number"
          min={min ?? 0}
          step={step ?? '0.01'}
          value={value}
          onChange={e => onChange(parseFloat(e.target.value) || 0)}
          className={`w-full border border-[#D1D5DB] rounded-xl py-2.5 text-sm text-[#0B1F33] focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all ${prefix ? 'pl-7 pr-3' : 'px-3'}`}
        />
      </div>
    </div>
  );
}

function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return (
    <div>
      <label className="block text-sm font-600 text-[#374151] mb-1">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full border border-[#D1D5DB] rounded-xl px-3 py-2.5 text-sm text-[#0B1F33] focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent appearance-none transition-all bg-white"
        >
          {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] pointer-events-none" />
      </div>
    </div>
  );
}

const faqItems = [
  {
    question: 'What fees does Etsy charge sellers?',
    answer: 'Etsy charges four main types of fees: a $0.20 listing fee per item, a 6.5% transaction fee on the total order value (price + shipping), a payment processing fee (3% + $0.25 for Etsy Payments), and optional advertising fees. All fees are in USD unless noted.'
  },
  {
    question: 'How much does Etsy take per sale?',
    answer: 'On a typical $50 sale with $5 shipping using Etsy Payments, Etsy takes approximately: $0.20 listing fee + $3.58 transaction fee (6.5% of $55) + $1.75 payment fee (3% + $0.25) = roughly $5.53 or about 10% of the sale. This does not include advertising costs or your product and shipping costs.'
  },
  {
    question: 'Does Etsy charge fees on shipping?',
    answer: 'Yes. The Etsy 6.5% transaction fee applies to the total order value, which includes the shipping amount you charge the buyer. If you charge $5 for shipping, Etsy takes $0.33 from that amount as a transaction fee. This is why many sellers factor shipping into their product price or use calculated shipping.'
  },
  {
    question: 'What are Etsy listing fees?',
    answer: 'Etsy charges $0.20 per listing when you publish or renew a listing. Listings expire after four months and must be renewed (manually or automatically) at $0.20 each time. If you sell a quantity greater than one from a single listing, you pay $0.20 for each item sold as a renewal fee.'
  },
  {
    question: 'What are Etsy advertising fees?',
    answer: 'Etsy offers two advertising programs. Etsy Ads is an optional on-platform PPC program where you set a daily budget — you pay per click. Offsite Ads is a program where Etsy promotes your products on Google, Facebook, Instagram, and Pinterest. If a sale results from an offsite ad, Etsy charges 15% of the order value (or 12% for shops that made over $10,000 in the previous 365 days).'
  },
  {
    question: 'How can Etsy sellers estimate profit?',
    answer: 'To estimate profit, subtract all costs and fees from your revenue. Revenue = (sale price after discount + shipping charged) × quantity. Then deduct listing fees, transaction fees, payment processing fees, advertising fees, product cost (COGS), and your actual shipping cost. This calculator handles all that math instantly. Aim for a net margin above 30% for a sustainable Etsy business.'
  },
];

export function EtsyCalculator() {
  const [inputs, setInputs] = useState<EtsyInputs>({
    currency: 'USD',
    exchangeRate: 93,
    salePrice: 35,
    shippingCharged: 5,
    productCost: 10,
    shippingCost: 4,
    quantity: 1,
    discountType: 'none',
    discountValue: 0,
    adType: 'none',
    adsAmount: 0,
    paymentMethod: 'etsy_payments',
    paymentPercent: 3,
    paymentFixed: 0.25,
  });

  const [copied, setCopied] = useState(false);

  const update = <K extends keyof EtsyInputs>(key: K, value: EtsyInputs[K]) =>
    setInputs(prev => ({ ...prev, [key]: value }));

  const results = useMemo(() => computeResults(inputs), [inputs]);

  const { currency, exchangeRate } = inputs;
  const f = (v: number) => fmt(v, currency, exchangeRate);

  const handlePaymentMethodChange = (method: string) => {
    const m = method as EtsyInputs['paymentMethod'];
    const defaults: Record<string, { paymentPercent: number; paymentFixed: number }> = {
      etsy_payments: { paymentPercent: 3, paymentFixed: 0.25 },
      paypal: { paymentPercent: 2.9, paymentFixed: 0.30 },
      custom: { paymentPercent: inputs.paymentPercent, paymentFixed: inputs.paymentFixed },
    };
    setInputs(prev => ({ ...prev, paymentMethod: m, ...defaults[method] }));
  };

  const handleCopy = () => {
    const text = [
      `Etsy Fee Calculation`,
      `Currency: ${currency}${currency === 'INR' ? ` (Rate: ${exchangeRate})` : ''}`,
      `Sale Price: ${f(inputs.salePrice)}`,
      `Quantity: ${inputs.quantity}`,
      `---`,
      `Revenue: ${f(results.revenue)}`,
      `Total Fees: ${f(results.totalFees)}`,
      `  Listing Fee: ${f(results.listingFee)}`,
      `  Transaction Fee: ${f(results.transactionFee)}`,
      `  Payment Fee: ${f(results.paymentFee)}`,
      `  Advertising Fee: ${f(results.advertisingFee)}`,
      `Total Cost: ${f(results.totalCost)}`,
      `Net Profit: ${f(results.netProfit)}`,
      `Profit Margin: ${fmtMargin(results.profitMargin)}`,
    ].join('\n');
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const pieTotal = results.netProfit > 0
    ? results.netProfit + results.totalFees
    : results.totalFees || 1;

  const breadcrumbItems = [
    { label: 'Calculators', href: '/calculators' },
    { label: 'Etsy Fee Calculator', href: '/calculators/etsy-fee-calculator' },
  ];

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <Helmet>
        <title>Etsy Fee Calculator 2026 – Seller Profit Tool</title>
        <meta name="description" content="Free Etsy Fee Calculator to estimate listing fees, transaction fees, payment charges & real profit. Calculate margins instantly before listing products." />
        <meta name="keywords" content="etsy fee calculator, etsy seller fee calculator 2026, etsy transaction fee calculator, etsy listing fee calculator, etsy profit calculator, etsy payment processing fee, etsy selling fees india, etsy margin calculator" />
        <link rel="canonical" href="https://ecomgrow.in/calculators/etsy-fee-calculator" />
        <meta property="og:title" content="Etsy Fee Calculator 2026 – Seller Profit Tool" />
        <meta property="og:description" content="Free Etsy Fee Calculator to estimate listing fees, transaction fees, payment charges & real profit. Calculate margins instantly before listing products." />
        <meta property="og:url" content="https://ecomgrow.in/calculators/etsy-fee-calculator" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Etsy Fee Calculator 2026 – Seller Profit Tool" />
        <meta name="twitter:description" content="Free Etsy Fee Calculator to estimate listing fees, transaction fees, payment charges & real profit. Calculate margins instantly before listing products." />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'Etsy Fee Calculator',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          description: 'Calculate Etsy seller fees including listing fee, 6.5% transaction fee, payment processing, and advertising costs with instant profit breakdown.',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          url: 'https://ecomgrow.in/calculators/etsy-fee-calculator',
        })}</script>
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
      </Helmet>

      <div className="bg-[#F9FAFB] min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Breadcrumb items={breadcrumbItems} />

          <div className="mt-4 mb-8">
            <h1 className="text-3xl md:text-4xl font-800 text-[#0B1F33] mb-3">Etsy Fee Calculator</h1>
            <p className="text-[#4B5563] max-w-2xl leading-relaxed">
              Use this Etsy fee calculator to estimate your selling fees and profit. Enter product price, shipping, and costs to calculate your net earnings instantly — no sign-up required.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-2 space-y-5">

              <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-5">
                <h2 className="text-base font-700 text-[#0B1F33] mb-4">Currency Settings</h2>
                <div className="flex gap-2 mb-4">
                  {(['USD', 'INR'] as const).map(c => (
                    <button
                      key={c}
                      onClick={() => update('currency', c)}
                      className={`flex-1 py-2.5 rounded-xl text-sm font-700 transition-all ${inputs.currency === c ? 'bg-[#F97316] text-white shadow-sm' : 'bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]'}`}
                    >
                      {c === 'USD' ? '$ USD' : '₹ INR'}
                    </button>
                  ))}
                </div>
                {inputs.currency === 'INR' && (
                  <InputField
                    label="Exchange Rate (INR per USD)"
                    value={inputs.exchangeRate}
                    onChange={v => update('exchangeRate', v)}
                    min={1}
                    step="0.01"
                    tooltip="Current USD to INR conversion rate. Edit to match today's rate."
                    prefix="₹"
                  />
                )}
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-5">
                <h2 className="text-base font-700 text-[#0B1F33] mb-4">Product Details</h2>
                <div className="space-y-4">
                  <InputField label="Sale Price" value={inputs.salePrice} onChange={v => update('salePrice', v)} prefix="$" tooltip="Your listed item price in USD" />
                  <InputField label="Shipping Charged to Customer" value={inputs.shippingCharged} onChange={v => update('shippingCharged', v)} prefix="$" tooltip="Shipping amount the buyer pays" />
                  <InputField label="Product Cost (COGS)" value={inputs.productCost} onChange={v => update('productCost', v)} prefix="$" tooltip="Your cost to produce or purchase the item" />
                  <InputField label="Shipping Cost to You" value={inputs.shippingCost} onChange={v => update('shippingCost', v)} prefix="$" tooltip="What you actually pay to ship the item" />
                  <InputField label="Quantity" value={inputs.quantity} onChange={v => update('quantity', Math.max(1, Math.round(v)))} min={1} step="1" tooltip="Number of units sold" />
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-5">
                <h2 className="text-base font-700 text-[#0B1F33] mb-4">Discount</h2>
                <SelectField
                  label="Discount Type"
                  value={inputs.discountType}
                  onChange={v => update('discountType', v as EtsyInputs['discountType'])}
                  options={[
                    { value: 'none', label: 'No Discount' },
                    { value: 'amount', label: 'Fixed Amount ($)' },
                    { value: 'percent', label: 'Percentage (%)' },
                  ]}
                />
                {inputs.discountType !== 'none' && (
                  <div className="mt-3">
                    <InputField
                      label={inputs.discountType === 'amount' ? 'Discount Amount ($)' : 'Discount Percent (%)'}
                      value={inputs.discountValue}
                      onChange={v => update('discountValue', v)}
                      prefix={inputs.discountType === 'amount' ? '$' : undefined}
                      step="0.01"
                    />
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-5">
                <h2 className="text-base font-700 text-[#0B1F33] mb-4">Advertising</h2>
                <SelectField
                  label="Ad Type"
                  value={inputs.adType}
                  onChange={v => update('adType', v as EtsyInputs['adType'])}
                  options={[
                    { value: 'none', label: 'None' },
                    { value: 'etsy_ads', label: 'Etsy Ads (Manual Amount)' },
                    { value: 'offsite_12', label: 'Offsite Ads – 12%' },
                    { value: 'offsite_15', label: 'Offsite Ads – 15%' },
                  ]}
                />
                {inputs.adType === 'etsy_ads' && (
                  <div className="mt-3">
                    <InputField label="Ads Spend ($)" value={inputs.adsAmount} onChange={v => update('adsAmount', v)} prefix="$" tooltip="Total Etsy Ads spend for this product" />
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-5">
                <h2 className="text-base font-700 text-[#0B1F33] mb-4">Payment Processing</h2>
                <SelectField
                  label="Payment Method"
                  value={inputs.paymentMethod}
                  onChange={handlePaymentMethodChange}
                  options={[
                    { value: 'etsy_payments', label: 'Etsy Payments (3% + $0.25)' },
                    { value: 'paypal', label: 'PayPal (2.9% + $0.30)' },
                    { value: 'custom', label: 'Custom' },
                  ]}
                />
                {inputs.paymentMethod === 'custom' && (
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <InputField label="Percent (%)" value={inputs.paymentPercent} onChange={v => update('paymentPercent', v)} step="0.01" />
                    <InputField label="Fixed Fee ($)" value={inputs.paymentFixed} onChange={v => update('paymentFixed', v)} prefix="$" step="0.01" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-3 space-y-5">

              <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-700 text-[#0B1F33]">Results</h2>
                  <div className="flex items-center gap-3">
                    <ProfitBadge margin={results.profitMargin} />
                    <button
                      onClick={handleCopy}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-600 bg-[#F3F4F6] text-[#374151] hover:bg-[#E5E7EB] transition-all"
                    >
                      {copied ? <><Check size={14} className="text-[#16A34A]" /> Copied</> : <><Copy size={14} /> Copy Results</>}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
                  <ResultCard
                    label="Net Profit"
                    value={f(results.netProfit)}
                    positive={results.netProfit >= 0}
                    highlight
                  />
                  <ResultCard
                    label="Profit Margin"
                    value={fmtMargin(results.profitMargin)}
                    positive={results.profitMargin >= 15}
                  />
                  <ResultCard label="Total Revenue" value={f(results.revenue)} />
                  <ResultCard label="Total Fees" value={f(results.totalFees)} positive={false} />
                  <ResultCard label="Total Cost" value={f(results.totalCost)} positive={false} />
                  <ResultCard
                    label="Suggested Price"
                    value={f(results.recommendedPrice)}
                    sub="For 30% margin"
                  />
                </div>

                <h3 className="text-sm font-700 text-[#0B1F33] mb-3">Fee Breakdown</h3>
                <div className="bg-[#F9FAFB] rounded-xl p-4 space-y-0 divide-y divide-[#E5E7EB]">
                  {[
                    { label: 'Listing Fee', value: results.listingFee },
                    { label: 'Transaction Fee (6.5%)', value: results.transactionFee },
                    { label: 'Payment Processing Fee', value: results.paymentFee },
                    { label: 'Advertising Fee', value: results.advertisingFee },
                  ].map(row => (
                    <div key={row.label} className="flex justify-between items-center py-2.5">
                      <span className="text-sm text-[#6B7280]">{row.label}</span>
                      <span className="text-sm font-600 text-[#B91C1C]">−{f(row.value)}</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-sm font-700 text-[#0B1F33]">Total Fees</span>
                    <span className="text-sm font-700 text-[#B91C1C]">−{f(results.totalFees)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-5">
                <h3 className="text-sm font-700 text-[#0B1F33] mb-4">Fee Distribution</h3>
                {results.netProfit > 0 && (
                  <FeeBar label="Profit" value={results.netProfit} total={pieTotal} color="#16A34A" />
                )}
                <FeeBar label="Listing Fee" value={results.listingFee} total={pieTotal} color="#F97316" />
                <FeeBar label="Transaction Fee" value={results.transactionFee} total={pieTotal} color="#EF4444" />
                <FeeBar label="Payment Fee" value={results.paymentFee} total={pieTotal} color="#F59E0B" />
                {results.advertisingFee > 0 && (
                  <FeeBar label="Advertising Fee" value={results.advertisingFee} total={pieTotal} color="#6366F1" />
                )}
                <div className="mt-3 pt-3 border-t border-[#E5E7EB] flex justify-between text-sm">
                  <span className="text-[#6B7280]">Effective Fee Rate</span>
                  <span className="font-700 text-[#0B1F33]">{results.revenue > 0 ? ((results.totalFees / results.revenue) * 100).toFixed(1) : '0.0'}%</span>
                </div>
              </div>

              <div className="bg-[#FFF7ED] border border-[#FED7AA] rounded-2xl p-5">
                <h3 className="text-sm font-700 text-[#9A3412] mb-1">Recommended Selling Price</h3>
                <div className="text-2xl font-800 text-[#C2410C] mb-1">{f(results.recommendedPrice)}</div>
                <p className="text-xs text-[#92400E]">Minimum price needed to achieve a 30% profit margin at your current cost and fee structure.</p>
              </div>
            </div>
          </div>

          <div className="mt-12 space-y-10 max-w-3xl">

            <section>
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">How to Use the Etsy Fee Calculator</h2>
              <div className="space-y-3">
                {[
                  { step: 1, title: 'Enter product price', desc: 'Type your listed item price in USD plus the shipping amount you charge the buyer.' },
                  { step: 2, title: 'Add your costs', desc: 'Enter your product cost (COGS) and your actual shipping cost to fulfil the order.' },
                  { step: 3, title: 'Include Etsy fees', desc: 'Choose your payment method and any advertising program — Etsy Ads or Offsite Ads — to include those fees.' },
                  { step: 4, title: 'View net profit', desc: 'Results update instantly showing listing fee, transaction fee, payment fee, total deductions, and net profit.' },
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
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">How to Calculate Etsy Fees</h2>
              <p className="text-[#4B5563] leading-relaxed">
                To calculate your Etsy fees and profit, enter your sale price, the shipping amount you charge buyers, your product cost, and your actual shipping cost. Select your payment method and any advertising programs you use. The calculator instantly shows your listing fee, transaction fee, payment processing fee, and net profit after all deductions. Adjust any field and results update in real time.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Understanding Etsy Seller Fees</h2>
              <p className="text-[#4B5563] leading-relaxed mb-3">
                Etsy charges sellers in four ways. The listing fee is a flat charge each time you publish or renew a product. The transaction fee is a percentage of the total order value including shipping. The payment processing fee covers the cost of handling card payments securely. Advertising fees are optional but can significantly impact your margins if you use Etsy Ads or Offsite Ads.
              </p>
              <p className="text-[#4B5563] leading-relaxed">
                Understanding each fee type helps you price your products correctly and identify where your costs can be reduced. Many Etsy sellers underestimate total fees and either underprice or set unrealistic margin expectations.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-700 text-[#0B1F33] mb-2">Etsy Listing Fee</h2>
              <p className="text-[#4B5563] leading-relaxed">
                Every time you create or renew a listing on Etsy, you pay a $0.20 listing fee. Listings are active for four months. After that, Etsy automatically renews them for another $0.20 unless you disable auto-renewal. When you sell a quantity greater than one from a single listing, Etsy charges an additional $0.20 renewal fee for each unit sold beyond the first. For sellers with high sales volume, these listing renewal fees add up across hundreds or thousands of transactions.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-700 text-[#0B1F33] mb-2">Etsy Transaction Fee</h2>
              <p className="text-[#4B5563] leading-relaxed">
                Etsy charges a 6.5% transaction fee on the total order value. This includes both the item price and the shipping amount charged to the buyer. For example, if you sell an item for $40 and charge $5 shipping, Etsy takes 6.5% of $45, which is $2.93. This means sellers who charge for shipping are still paying Etsy a cut of that shipping revenue. It is worth factoring this into your pricing or considering free shipping strategies.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-700 text-[#0B1F33] mb-2">Etsy Payment Processing Fee</h2>
              <p className="text-[#4B5563] leading-relaxed">
                When you use Etsy Payments (the default payment system), Etsy charges 3% of the order value plus a $0.25 fixed fee per transaction. PayPal charges 2.9% plus $0.30 per transaction. These fees are deducted from your payout and vary by country. For sellers with low average order values, the fixed portion of the payment fee can represent a disproportionately large percentage of revenue. Bundling items or encouraging larger orders helps reduce the effective payment fee rate.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-700 text-[#0B1F33] mb-2">Etsy Advertising Fees</h2>
              <p className="text-[#4B5563] leading-relaxed mb-3">
                Etsy offers two advertising products. Etsy Ads is an optional on-platform advertising program. You set a daily budget, and Etsy shows your listings in search results and across Etsy. You pay per click, and there is no guaranteed return on spend. It works best for listings with good conversion rates and competitive pricing.
              </p>
              <p className="text-[#4B5563] leading-relaxed">
                Offsite Ads is a program where Etsy advertises your products on external platforms like Google Shopping, Facebook, and Instagram. If a buyer clicks one of these ads and purchases within 30 days, Etsy charges 15% of the order value as an advertising fee. Sellers who made over $10,000 in the past year qualify for a reduced 12% rate. Offsite Ads can drive significant sales volume but the fee is substantial and must be built into your pricing.
              </p>
            </section>
          </div>

          <div className="mt-12">
            <h2 className="text-2xl font-800 text-[#0B1F33] mb-6">Frequently Asked Questions</h2>
            <FAQ items={faqItems} />
          </div>

          <div className="mt-12 bg-white rounded-2xl border border-[#E5E7EB] p-6 shadow-sm">
            <h2 className="text-xl font-700 text-[#0B1F33] mb-4">More Marketplace Fee Calculators</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Amazon India', href: '/calculators/amazon-india-profit-calculator' },
                { label: 'Amazon Global', href: '/calculators/amazon-global-calculator' },
                { label: 'Flipkart', href: '/calculators/flipkart-seller-fee-calculator' },
                { label: 'Meesho', href: '/calculators/meesho-profit-calculator' },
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
