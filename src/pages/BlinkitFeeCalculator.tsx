import { useState, useMemo } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';

type Category = {
  label: string;
  rate: number;
};

const CATEGORIES: Category[] = [
  { label: 'Grocery and Staples', rate: 5 },
  { label: 'Fruits and Vegetables', rate: 5 },
  { label: 'Dairy and Breakfast', rate: 8 },
  { label: 'Packaged Food and Snacks', rate: 8 },
  { label: 'Beverages', rate: 8 },
  { label: 'Baby Care', rate: 10 },
  { label: 'Health and Wellness', rate: 12 },
  { label: 'Personal Care and Beauty', rate: 15 },
  { label: 'Household Cleaning', rate: 10 },
  { label: 'Home and Kitchen', rate: 15 },
  { label: 'Electronics and Accessories', rate: 10 },
  { label: 'Pet Care', rate: 12 },
  { label: 'Sports and Fitness', rate: 12 },
  { label: 'Premium and Niche Categories', rate: 18 },
];

function fmt(n: number): string {
  return '₹' + Math.abs(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtSigned(n: number): string {
  return (n < 0 ? '−₹' : '₹') + Math.abs(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtPct(n: number): string {
  return n.toFixed(1) + '%';
}

function parseNum(v: string): number {
  const n = parseFloat(v);
  return isNaN(n) || n < 0 ? 0 : n;
}

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Blinkit Seller Fee Calculator 2026 — Complete Fee Breakdown',
  dateModified: '2026-04-14',
  datePublished: '2026-04-14',
  publisher: { '@type': 'Organization', name: 'EcomGrow', url: 'https://ecomgrow.in' },
  url: 'https://ecomgrow.in/calculators/blinkit-seller-fee-calculator',
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is the Blinkit seller commission rate in 2026?',
      acceptedAnswer: { '@type': 'Answer', text: 'Blinkit uses a variable commission model since March 2025. Rates range from 3% to 18% depending on product category and selling price slab. Grocery and FMCG typically attract 5–10%, personal care 10–15%, and premium or niche categories up to 18%. Exact rates are confirmed during seller onboarding with your category manager.' },
    },
    {
      '@type': 'Question',
      name: 'What fees does Blinkit charge sellers?',
      acceptedAnswer: { '@type': 'Answer', text: 'Blinkit charges: Commission (3–18% of selling price), GST on commission (18%), TCS at 1% of selling price, Inwarding fee (₹5 per unit), Storage fee (₹1 per unit per day for first 30 days), Fulfillment fee (₹50 per order), and Return fee (₹50 per return). Total platform deductions can reach 30–35% of selling price.' },
    },
    {
      '@type': 'Question',
      name: 'How is Blinkit commission calculated?',
      acceptedAnswer: { '@type': 'Answer', text: 'Blinkit commission is calculated as a percentage of your selling price excluding GST. Since March 2025 Blinkit uses a variable model where commission rate depends on both the product category and the selling price of the item. GST at 18% is then applied on top of the commission amount.' },
    },
    {
      '@type': 'Question',
      name: 'What is the Blinkit inwarding fee?',
      acceptedAnswer: { '@type': 'Answer', text: 'Blinkit charges an inwarding fee of ₹5 per unit when your inventory is received and processed at their fulfillment center or dark store. This is a one-time per-unit fee covering handling, scanning, and stocking.' },
    },
    {
      '@type': 'Question',
      name: 'What is the Blinkit storage fee?',
      acceptedAnswer: { '@type': 'Answer', text: 'Blinkit charges ₹1 per unit per day or ₹6 per cubic foot per day — whichever is higher — for the first 30 days. From day 31 to 60 the rate increases to ₹1.25 per unit per day. Slow-moving inventory accumulates significant storage costs.' },
    },
    {
      '@type': 'Question',
      name: 'Does Blinkit charge TCS?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes. As an Electronic Commerce Operator, Blinkit deducts TCS (Tax Collected at Source) at 1% of the gross selling price before paying seller settlements. GST-registered sellers can claim this as credit in their tax returns.' },
    },
    {
      '@type': 'Question',
      name: 'What is a good profit margin on Blinkit?',
      acceptedAnswer: { '@type': 'Answer', text: 'A healthy Blinkit profit margin is 20–35% after all deductions. Since total platform fees can reach 30–35% of selling price, sellers should target a gross margin of at least 50–60% on product cost before listing on Blinkit.' },
    },
    {
      '@type': 'Question',
      name: 'How does Blinkit compare to Zepto and Swiggy Instamart for seller fees?',
      acceptedAnswer: { '@type': 'Answer', text: 'Blinkit commission ranges 3–18%, Zepto take rate is 22–23%, and Swiggy Instamart is moving toward 20–22%. Blinkit currently has slightly lower commission rates but all three platforms have additional storage, fulfillment, and operational charges that bring total deductions to 30–35% of selling price.' },
    },
  ],
};

const breadcrumbItems = [
  { label: 'Home', href: '/' },
  { label: 'Calculators', href: '/calculators' },
  { label: 'Blinkit Seller Fee Calculator', href: '/calculators/blinkit-seller-fee-calculator' },
];

const faqItems = [
  {
    q: 'What is the Blinkit seller commission rate in 2026?',
    a: 'Blinkit uses a variable commission model since March 2025. Rates range from 3% to 18% depending on product category and selling price slab. Grocery typically attracts 5–10%, personal care 10–15%, and premium categories up to 18%. Exact rates confirmed during seller onboarding.',
  },
  {
    q: 'What fees does Blinkit charge sellers?',
    a: 'Blinkit charges 7 fees: Commission (3–18%), GST on commission (18%), TCS (1%), Inwarding fee (₹5 per unit), Storage fee (₹1 per unit per day), Fulfillment fee (₹50 per order), and Return fee (₹50 per return). Total deductions can reach 30–35% of selling price.',
  },
  {
    q: 'How is Blinkit commission calculated?',
    a: 'Commission is calculated as a percentage of your selling price excluding GST. Since March 2025 Blinkit uses variable rates — commission percentage depends on both product category and selling price of the item. 18% GST is then added on top of commission.',
  },
  {
    q: 'What is the Blinkit inwarding fee?',
    a: '₹5 per unit when your inventory arrives at a Blinkit fulfillment center or dark store. One-time per unit covering receiving, scanning, quality check, and stocking operations.',
  },
  {
    q: 'What is the Blinkit storage fee?',
    a: '₹1 per unit per day for first 30 days, ₹1.25 per unit per day for days 31–60, and ₹2 per unit per day beyond 60 days. Only send 30-day stock to avoid expensive extended storage charges.',
  },
  {
    q: 'Does Blinkit charge TCS?',
    a: 'Yes. As an Electronic Commerce Operator Blinkit deducts 1% TCS on gross selling price before settlement. GST-registered sellers claim this as credit in their tax returns via Form 26AS.',
  },
  {
    q: 'What is a good profit margin on Blinkit?',
    a: '20–35% net margin is healthy on Blinkit. Since total deductions can reach 30–35%, target a gross product margin of at least 50–60% before listing. Products priced below ₹300 often struggle to generate positive margins after fulfillment fees.',
  },
  {
    q: 'How does Blinkit compare to Zepto and Swiggy Instamart for seller fees?',
    a: 'Blinkit commission ranges 3–18%, Zepto take rate is 22–23%, and Swiggy Instamart is moving toward 20–22%. All three platforms have additional storage, fulfillment, and operational charges bringing total deductions to 30–35% of selling price.',
  },
];

function getStorageFee(days: number): number {
  if (days <= 0) return 0;
  if (days <= 30) return days * 1;
  if (days <= 60) return 30 * 1 + (days - 30) * 1.25;
  return 30 * 1 + 30 * 1.25 + (days - 60) * 2;
}

export function BlinkitFeeCalculator() {
  const [sellingPrice, setSellingPrice] = useState('');
  const [productCost, setProductCost] = useState('');
  const [categoryIdx, setCategoryIdx] = useState(6);
  const [unitsSold, setUnitsSold] = useState('');
  const [unitsInwarded, setUnitsInwarded] = useState('');
  const [storageDays, setStorageDays] = useState('15');
  const [adSpend, setAdSpend] = useState('0');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const results = useMemo(() => {
    const sp = parseNum(sellingPrice);
    const pc = parseNum(productCost);
    const rate = CATEGORIES[categoryIdx].rate / 100;
    const days = parseNum(storageDays);
    const ad = parseNum(adSpend);
    const units = parseNum(unitsSold);
    const inwarded = parseNum(unitsInwarded) || units;

    const commission = sp * rate;
    const gstOnCommission = commission * 0.18;
    const tcs = sp * 0.01;
    const inwardingFee = inwarded > 0 && units > 0 ? (inwarded / units) * 5 : 5;
    const storageFee = getStorageFee(days);
    const fulfillmentFee = 50;
    const totalFees = commission + gstOnCommission + tcs + inwardingFee + storageFee + fulfillmentFee + ad;
    const netProfit = sp - pc - totalFees;
    const profitMargin = sp > 0 ? (netProfit / sp) * 100 : 0;
    const effectiveFeeRate = sp > 0 ? (totalFees / sp) * 100 : 0;

    const monthlyRevenue = sp * units;
    const monthlyFees = totalFees * units;
    const monthlyProfit = netProfit * units;

    return { commission, gstOnCommission, tcs, inwardingFee, storageFee, fulfillmentFee, totalFees, netProfit, profitMargin, effectiveFeeRate, monthlyRevenue, monthlyFees, monthlyProfit };
  }, [sellingPrice, productCost, categoryIdx, unitsSold, unitsInwarded, storageDays, adSpend]);

  const sp = parseNum(sellingPrice);
  const hasInputs = sp > 0;

  return (
    <>
      <SEOHead
        title="Blinkit Seller Fee Calculator 2026 — Commission, Storage, Fulfillment & Net Profit | EcomGrow"
        description="Free Blinkit seller fee calculator for India. Calculate Blinkit commission (3–18%), GST on commission, TCS, inwarding fee, storage, fulfillment, and exact net profit per order. Updated April 2026."
        canonical="https://ecomgrow.in/calculators/blinkit-seller-fee-calculator"
        schema={[articleSchema, faqSchema]}
      />

      <div className="min-h-screen bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb items={breadcrumbItems} />

          {/* SECTION 1: HERO */}
          <section className="mt-8 mb-10">
            <div className="inline-flex items-center gap-2 bg-[#FFF7ED] border border-[#FDBA74] text-[#C2410C] text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
              Free Tool · Updated April 2026
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#1E293B] leading-tight mb-5">
              Blinkit Seller Fee Calculator — Commission, Storage, Fulfillment &amp; Net Profit (2026)
            </h1>
            <div style={{ borderLeft: '4px solid #F97316', background: '#FFF7ED', padding: '20px', borderRadius: '8px' }} className="mb-4">
              <p className="text-sm text-[#1E293B] leading-relaxed mb-3">
                Blinkit charges commission between 3% and 18% per sale depending on your product category and selling price — using a variable model since March 2025. On top of commission, sellers pay 18% GST on commission, 1% TCS, ₹5 inwarding fee per unit, ₹50 fulfillment fee per order, and storage charges for warehouse inventory. Total deductions can reach 30–35% of your selling price.
                Use this free calculator to find your exact net profit before listing any product on Blinkit.
              </p>
              <p className="text-xs text-[#64748B]">Last updated: April 2026 · By EcomGrow · Free · No Signup</p>
            </div>
          </section>

          {/* SECTION 2: CALCULATOR */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold text-[#1E293B] mb-2">Blinkit Seller Fee Calculator — All Fees, Instant Results</h2>
            <p className="text-sm text-[#64748B] mb-6 leading-relaxed">
              India's most complete Blinkit fee calculator. Enter your product details and see every deduction — commission, GST, TCS, inwarding, storage, fulfillment — and your exact net profit per order. Updated for Blinkit's 2026 variable commission model. No login required.
            </p>

            <div className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E2E8F0] p-6 sm:p-8 mb-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1">Selling Price (₹)</label>
                  <input
                    type="number" min="0" value={sellingPrice} onChange={e => setSellingPrice(e.target.value)}
                    placeholder="e.g. 599"
                    className="w-full border border-[#E2E8F0] rounded-lg px-4 py-3 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316]"
                  />
                  <p className="text-xs text-[#94A3B8] mt-1">Price listed on Blinkit excluding GST</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1">Your Product Cost (₹)</label>
                  <input
                    type="number" min="0" value={productCost} onChange={e => setProductCost(e.target.value)}
                    placeholder="e.g. 280"
                    className="w-full border border-[#E2E8F0] rounded-lg px-4 py-3 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316]"
                  />
                  <p className="text-xs text-[#94A3B8] mt-1">Your cost price including packaging</p>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1">Product Category</label>
                  <div className="relative">
                    <select
                      value={categoryIdx}
                      onChange={e => setCategoryIdx(Number(e.target.value))}
                      className="w-full border border-[#E2E8F0] rounded-lg px-4 py-3 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316] appearance-none bg-white"
                    >
                      {CATEGORIES.map((c, i) => (
                        <option key={i} value={i}>{c.label} — {c.rate}%</option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1">Units Sold Per Month</label>
                  <input
                    type="number" min="0" value={unitsSold} onChange={e => setUnitsSold(e.target.value)}
                    placeholder="e.g. 200"
                    className="w-full border border-[#E2E8F0] rounded-lg px-4 py-3 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316]"
                  />
                  <p className="text-xs text-[#94A3B8] mt-1">Used to calculate total monthly profit</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1">Units Inwarded Per Month (₹5 per unit)</label>
                  <input
                    type="number" min="0" value={unitsInwarded} onChange={e => setUnitsInwarded(e.target.value)}
                    placeholder="e.g. 200"
                    className="w-full border border-[#E2E8F0] rounded-lg px-4 py-3 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316]"
                  />
                  <p className="text-xs text-[#94A3B8] mt-1">Units sent to Blinkit warehouse per month</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1">Average Storage Days per Unit</label>
                  <input
                    type="number" min="0" value={storageDays} onChange={e => setStorageDays(e.target.value)}
                    placeholder="e.g. 15"
                    className="w-full border border-[#E2E8F0] rounded-lg px-4 py-3 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316]"
                  />
                  <p className="text-xs text-[#94A3B8] mt-1">Average days inventory sits in Blinkit warehouse before selling</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1">Ad Spend per Order (₹) — optional</label>
                  <input
                    type="number" min="0" value={adSpend} onChange={e => setAdSpend(e.target.value)}
                    placeholder="e.g. 20"
                    className="w-full border border-[#E2E8F0] rounded-lg px-4 py-3 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316]"
                  />
                  <p className="text-xs text-[#94A3B8] mt-1">Blinkit promoted listing spend per order</p>
                </div>
              </div>

              <button
                className="w-full bg-[#F97316] hover:bg-[#EA6A0A] text-white font-bold py-3.5 rounded-lg text-sm transition-colors"
              >
                Calculate My Blinkit Profit
              </button>
            </div>

            {hasInputs && (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4">
                  <ResultCard label="Commission" value={`${fmt(results.commission)} (${CATEGORIES[categoryIdx].rate}%)`} color="#EF4444" />
                  <ResultCard label="GST on Commission" value={fmt(results.gstOnCommission)} color="#EF4444" />
                  <ResultCard label="TCS Deducted" value={fmt(results.tcs)} subLabel="Claimable in tax returns" color="#F97316" />
                  <ResultCard label="Fulfillment + Storage" value={fmt(results.fulfillmentFee + results.storageFee)} color="#EF4444" />
                  <ResultCard
                    label="Net Profit per Order"
                    value={fmtSigned(results.netProfit)}
                    color={results.netProfit >= 0 ? '#22C55E' : '#EF4444'}
                  />
                  <ResultCard
                    label="Profit Margin"
                    value={fmtPct(results.profitMargin)}
                    color={results.profitMargin >= 25 ? '#22C55E' : results.profitMargin >= 15 ? '#F97316' : '#EF4444'}
                  />
                </div>

                <div style={{ background: '#1E293B', borderRadius: '12px', padding: '20px' }} className="text-white mb-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                      <p className="text-xs text-[#94A3B8] mb-1">Monthly Revenue</p>
                      <p className="text-lg font-bold">{fmt(results.monthlyRevenue)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#94A3B8] mb-1">Monthly Total Fees</p>
                      <p className="text-lg font-bold text-[#F87171]">{fmt(results.monthlyFees)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#94A3B8] mb-1">Monthly Net Profit</p>
                      <p className={`text-lg font-bold ${results.monthlyProfit >= 0 ? 'text-[#4ADE80]' : 'text-[#F87171]'}`}>{fmtSigned(results.monthlyProfit)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#94A3B8] mb-1">Effective Fee Rate</p>
                      <p className="text-lg font-bold text-[#FCD34D]">{fmtPct(results.effectiveFeeRate)}</p>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-[#475569] mb-4 leading-relaxed">
                  On a {fmt(parseNum(sellingPrice))} Blinkit order in {CATEGORIES[categoryIdx].label}, total platform deductions are {fmt(results.totalFees)} ({fmtPct(results.effectiveFeeRate)} of selling price). Your net profit is {fmtSigned(results.netProfit)} — a {fmtPct(results.profitMargin)} margin.
                </p>

                <div style={{ background: '#F97316', borderRadius: '8px', padding: '16px' }} className="text-white">
                  <p className="text-sm font-medium leading-relaxed">
                    Blinkit's total take rate including commission, GST, TCS, fulfillment, and storage can reach 30–35% of your selling price. Always target a gross margin of 50–60% on product cost before listing on Blinkit to ensure a healthy net profit after all deductions.
                  </p>
                </div>
              </>
            )}
          </section>

          {/* SECTION 3: HOW BLINKIT FEES WORK */}
          <section className="mb-14 bg-[#F8FAFC] rounded-[12px] p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1E293B] mb-3">Blinkit Seller Fees 2026 — Complete Breakdown</h2>
            <p className="text-sm text-[#475569] leading-relaxed mb-8">
              Blinkit operates India's fastest growing quick commerce network with over 1,000 dark stores and 20–30 million monthly active users. But selling on Blinkit comes with a complex fee structure that many sellers underestimate. Unlike Amazon or Flipkart, Blinkit has 7 distinct charges that stack on every order. Here is every fee explained.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
                { emoji: '🏷️', title: 'Platform Commission', amount: '3% to 18% per order', text: 'Variable rate based on product category and selling price. Since March 2025 Blinkit moved from fixed to variable commission — rates differ by price slab within the same category. Confirmed during seller onboarding with your category manager.' },
                { emoji: '📋', title: 'GST on Commission', amount: '18% of commission', text: '18% GST is applied on top of the platform commission before your settlement is calculated. Example: On a ₹100 commission, Blinkit deducts ₹18 additional as GST, making effective cost ₹118.' },
                { emoji: '🏛️', title: 'TCS — Tax Collected at Source', amount: '1% of selling price', text: 'As an Electronic Commerce Operator, Blinkit deducts 1% TCS on your gross selling price per the Income Tax Act Section 194-O. GST-registered sellers can claim this as credit in their tax return.' },
                { emoji: '📦', title: 'Inwarding Fee', amount: '₹5 per unit', text: 'One-time fee per unit when your inventory arrives at a Blinkit fulfillment center or dark store. Covers receiving, scanning, quality check, and stocking. High-volume sellers should factor this into per-unit cost calculation.' },
                { emoji: '🏭', title: 'Storage Fee', amount: '₹1 per unit per day (0–30 days)', text: 'Charged daily on inventory sitting in Blinkit warehouses. 0–30 days: ₹1 per unit per day. 31–60 days: ₹1.25 per unit per day. Above 60 days: ₹2 per unit per day. Slow-moving SKUs become expensive quickly.' },
                { emoji: '🚚', title: 'Fulfillment Fee', amount: '₹50 per order', text: 'Covers last-mile delivery from Blinkit dark store to the customer. Charged per completed order. On a ₹150 product this alone is 33% of selling price — which is why Blinkit works best for higher-value or fast-moving products.' },
                { emoji: '↩️', title: 'Return Fee', amount: '₹50 per return', text: 'Charged when a customer returns a product due to damage, incorrect item, or quality issues. In grocery and FMCG returns are rare but do occur. Factor into pricing for health and personal care categories where return rates are higher.' },
              ].map((fee) => (
                <div key={fee.title} className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{fee.emoji}</span>
                    <div>
                      <p className="font-bold text-[#1E293B] text-sm">{fee.title}</p>
                      <p className="text-[#F97316] text-xs font-semibold">{fee.amount}</p>
                    </div>
                  </div>
                  <p className="text-xs text-[#475569] leading-relaxed">{fee.text}</p>
                </div>
              ))}
            </div>

            <div style={{ borderLeft: '4px solid #EF4444', background: '#FEF2F2', padding: '20px', borderRadius: '8px' }}>
              <p className="font-bold text-[#1E293B] mb-3">The Real Total Cost of Selling on Blinkit</p>
              <div className="space-y-1.5 text-sm">
                {[
                  ['Commission (10% example)', '₹60 on ₹600 sale'],
                  ['GST on Commission (18%)', '₹10.80'],
                  ['TCS (1%)', '₹6.00'],
                  ['Inwarding Fee', '₹5.00 per unit'],
                  ['Storage (15 days)', '₹15.00 per unit'],
                  ['Fulfillment Fee', '₹50.00 per order'],
                  ['Total Deductions', '₹146.80'],
                  ['Effective Deduction Rate', '24.5% of selling price'],
                  ['Product Cost', '₹280.00'],
                  ['Net Profit', '₹173.20 — 28.9% margin'],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between gap-4">
                    <span className="text-[#475569]">{label}</span>
                    <span className="font-semibold text-[#1E293B] text-right">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 4: COMMISSION TABLE */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold text-[#1E293B] mb-3">Blinkit Commission Rates by Category — 2026</h2>
            <p className="text-sm text-[#475569] leading-relaxed mb-5">
              Since March 2025 Blinkit uses a variable commission model. Rates below are indicative ranges confirmed by seller onboarding data and industry sources. Exact rates for your brand are confirmed by your Blinkit category manager during onboarding.
            </p>
            <div className="overflow-x-auto rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] mb-5">
              <table className="w-full text-sm border-collapse min-w-[500px]">
                <thead>
                  <tr style={{ background: '#1E293B', color: 'white' }}>
                    <th className="text-left px-4 py-3 font-semibold">Category</th>
                    <th className="text-left px-4 py-3 font-semibold">Commission Range</th>
                    <th className="text-left px-4 py-3 font-semibold">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Grocery and Staples', '5%–8%', 'High volume, low margin'],
                    ['Fruits and Vegetables', '3%–5%', 'Perishable, lowest rates'],
                    ['Dairy and Breakfast', '5%–8%', 'Fast moving category'],
                    ['Packaged Food and Snacks', '8%–10%', 'High velocity SKUs'],
                    ['Beverages', '8%–10%', 'Volume dependent'],
                    ['Baby Care', '10%–12%', 'Moderate commission'],
                    ['Health and Wellness', '10%–15%', 'Category growing fast'],
                    ['Personal Care and Beauty', '12%–15%', 'Mid-high commission'],
                    ['Household Cleaning', '8%–12%', 'FMCG standard'],
                    ['Home and Kitchen', '12%–15%', 'Higher value items'],
                    ['Electronics and Accessories', '10%–12%', 'Category expanding'],
                    ['Pet Care', '10%–12%', 'Growing category'],
                    ['Sports and Fitness', '12%–15%', 'Niche, higher rates'],
                    ['Premium and Niche', '15%–18%', 'Maximum commission'],
                  ].map(([cat, range, notes], i) => (
                    <tr key={cat} style={{ background: i % 2 === 0 ? 'white' : '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
                      <td className="px-4 py-3 font-medium text-[#1E293B]">{cat}</td>
                      <td className="px-4 py-3 text-[#F97316] font-semibold">{range}</td>
                      <td className="px-4 py-3 text-[#64748B]">{notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ borderLeft: '4px solid #F97316', background: '#FFF7ED', padding: '16px', borderRadius: '8px' }}>
              <p className="text-sm text-[#1E293B] leading-relaxed">
                <strong>Important:</strong> Blinkit commission rates are negotiable for high-volume sellers and established brands. Sellers with strong sales history and fast-moving SKUs can negotiate reduced rates with their category manager. Always confirm exact rates during onboarding — do not use indicative percentages for final pricing decisions.
              </p>
            </div>
          </section>

          {/* SECTION 5: STORAGE FEE TABLE */}
          <section className="mb-14 bg-[#F8FAFC] rounded-[12px] p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1E293B] mb-3">Blinkit Storage Fees — Know Before You Stock</h2>
            <p className="text-sm text-[#475569] leading-relaxed mb-5">
              Storage fees are the most underestimated cost on Blinkit. Slow-moving inventory compounds daily. Here is the complete breakdown — and what it costs in real money.
            </p>
            <div className="overflow-x-auto rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] mb-5">
              <table className="w-full text-sm border-collapse min-w-[400px]">
                <thead>
                  <tr style={{ background: '#1E293B', color: 'white' }}>
                    <th className="text-left px-4 py-3 font-semibold">Storage Period</th>
                    <th className="text-left px-4 py-3 font-semibold">Rate</th>
                    <th className="text-left px-4 py-3 font-semibold">Example: 100 units, 1 month</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['0 to 30 days', '₹1 per unit per day', '₹3,000'],
                    ['31 to 60 days', '₹1.25 per unit per day', '₹3,750'],
                    ['Above 60 days', '₹2 per unit per day', '₹6,000+'],
                  ].map(([period, rate, eg], i) => (
                    <tr key={period} style={{ background: i % 2 === 0 ? 'white' : '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
                      <td className="px-4 py-3 font-medium text-[#1E293B]">{period}</td>
                      <td className="px-4 py-3 text-[#F97316] font-semibold">{rate}</td>
                      <td className="px-4 py-3 text-[#475569]">{eg}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ borderLeft: '4px solid #EF4444', background: '#FEF2F2', padding: '16px', borderRadius: '8px' }} className="mb-6">
              <p className="font-bold text-[#1E293B] mb-2">Storage Cost Alert</p>
              <p className="text-sm text-[#475569] leading-relaxed">
                100 units sitting unsold for 45 days costs: First 30 days: ₹3,000 (₹1 × 100 × 30). Next 15 days: ₹1,875 (₹1.25 × 100 × 15). Total storage cost: ₹4,875. This is before commission, fulfillment, or TCS. Only send to Blinkit what you can sell within 30 days.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { emoji: '📊', title: 'Calculate sell-through rate before inwarding', text: 'Only send 30-day worth of stock. Track which SKUs move fast and stock those more aggressively.' },
                { emoji: '🏷️', title: 'Run promotions before day 30', text: 'If stock is not moving by day 25 — run a Blinkit promotion to clear it before the higher rate kicks in.' },
                { emoji: '🔄', title: 'Request inventory removal early', text: 'Removal costs ₹100–₹500 per request — still cheaper than paying ₹2 per unit per day storage after day 60.' },
              ].map(tip => (
                <div key={tip.title} className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-4">
                  <div className="text-2xl mb-2">{tip.emoji}</div>
                  <p className="font-semibold text-[#1E293B] text-sm mb-1">{tip.title}</p>
                  <p className="text-xs text-[#475569] leading-relaxed">{tip.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 6: COMPARISON TABLE */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold text-[#1E293B] mb-3">Blinkit vs Zepto vs Swiggy Instamart — Fee Comparison</h2>
            <p className="text-sm text-[#475569] leading-relaxed mb-5">
              Sellers expanding to quick commerce often compare all three platforms. Here is the honest fee comparison based on 2026 data.
            </p>
            <div className="overflow-x-auto rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] mb-5">
              <table className="w-full text-sm border-collapse min-w-[500px]">
                <thead>
                  <tr style={{ background: '#1E293B', color: 'white' }}>
                    <th className="text-left px-4 py-3 font-semibold">Fee Type</th>
                    <th className="text-left px-4 py-3 font-semibold">Blinkit</th>
                    <th className="text-left px-4 py-3 font-semibold">Zepto</th>
                    <th className="text-left px-4 py-3 font-semibold">Swiggy Instamart</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Commission Range', '3%–18%', '15%–23%', '15%–22%'],
                    ['GST on Commission', '18%', '18%', '18%'],
                    ['TCS', '1%', '1%', '1%'],
                    ['Fulfillment Fee', '₹50/order', 'Variable', 'Variable'],
                    ['Inwarding Fee', '₹5/unit', 'Variable', 'Variable'],
                    ['Storage Fee', '₹1/unit/day', 'Variable', 'Variable'],
                    ['Monthly Fee', '₹0', '₹0', '₹0'],
                    ['Dark Stores (2026)', '1,000+', '700+', '705+'],
                  ].map(([label, b, z, s], i) => (
                    <tr key={label} style={{ background: i % 2 === 0 ? 'white' : '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
                      <td className="px-4 py-3 font-medium text-[#1E293B]">{label}</td>
                      <td className="px-4 py-3 text-[#22C55E] font-semibold">{b}</td>
                      <td className="px-4 py-3 text-[#475569]">{z}</td>
                      <td className="px-4 py-3 text-[#475569]">{s}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ borderLeft: '4px solid #F97316', background: '#FFF7ED', padding: '16px', borderRadius: '8px' }}>
              <p className="text-sm text-[#1E293B] leading-relaxed">
                <strong>Verdict:</strong> Blinkit currently has the most transparent fee structure among the three platforms and the widest dark store network. However Zepto and Instamart are aggressively expanding and raising commission rates. For new sellers Blinkit's 1,000+ dark store reach and established logistics make it the strongest starting point in quick commerce in 2026.
              </p>
            </div>
          </section>

          {/* SECTION 7: REAL EXAMPLES */}
          <section className="mb-14 bg-[#F8FAFC] rounded-[12px] p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1E293B] mb-3">Real Seller Examples — Blinkit Fee Calculator in Action</h2>
            <p className="text-sm text-[#475569] leading-relaxed mb-6">
              Three real product scenarios with full fee breakdown so you know exactly what to expect before pricing.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
              {[
                {
                  title: 'Protein Supplement 500g',
                  badge: 'Strong Margin',
                  badgeColor: '#22C55E',
                  rows: [
                    ['Selling Price', '₹899'],
                    ['Product Cost', '₹380'],
                    ['Category', 'Health and Wellness — 12%'],
                    ['Commission', '₹107.88'],
                    ['GST on Commission', '₹19.42'],
                    ['TCS (1%)', '₹8.99'],
                    ['Inwarding Fee', '₹5.00'],
                    ['Storage (15 days)', '₹15.00'],
                    ['Fulfillment Fee', '₹50.00'],
                    ['Ad Spend', '₹20.00'],
                    ['Total Deductions', '₹226.29'],
                    ['Net Profit', '₹292.71'],
                    ['Profit Margin', '32.6%'],
                  ],
                },
                {
                  title: 'Face Wash 100ml',
                  badge: 'LOSS — Do Not List at This Price',
                  badgeColor: '#EF4444',
                  rows: [
                    ['Selling Price', '₹199'],
                    ['Product Cost', '₹85'],
                    ['Category', 'Personal Care — 15%'],
                    ['Commission', '₹29.85'],
                    ['GST on Commission', '₹5.37'],
                    ['TCS (1%)', '₹1.99'],
                    ['Inwarding Fee', '₹5.00'],
                    ['Storage (20 days)', '₹20.00'],
                    ['Fulfillment Fee', '₹50.00'],
                    ['Ad Spend', '₹10.00'],
                    ['Total Deductions', '₹122.21'],
                    ['Net Profit', '−₹8.21'],
                    ['Profit Margin', '−4.1%'],
                  ],
                },
                {
                  title: 'Organic Oats 1kg',
                  badge: 'Healthy Margin',
                  badgeColor: '#22C55E',
                  rows: [
                    ['Selling Price', '₹349'],
                    ['Product Cost', '₹140'],
                    ['Category', 'Packaged Food — 8%'],
                    ['Commission', '₹27.92'],
                    ['GST on Commission', '₹5.03'],
                    ['TCS (1%)', '₹3.49'],
                    ['Inwarding Fee', '₹5.00'],
                    ['Storage (10 days)', '₹10.00'],
                    ['Fulfillment Fee', '₹50.00'],
                    ['Ad Spend', '₹0'],
                    ['Total Deductions', '₹101.44'],
                    ['Net Profit', '₹107.56'],
                    ['Profit Margin', '30.8%'],
                  ],
                },
              ].map(ex => (
                <div key={ex.title} className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-5">
                  <p className="font-bold text-[#1E293B] mb-3">{ex.title}</p>
                  <div className="space-y-1.5 mb-4">
                    {ex.rows.map(([label, val]) => (
                      <div key={label} className="flex justify-between gap-2 text-xs">
                        <span className="text-[#64748B]">{label}</span>
                        <span className="font-semibold text-[#1E293B] text-right">{val}</span>
                      </div>
                    ))}
                  </div>
                  <span className="inline-block text-xs font-bold px-3 py-1 rounded-full text-white" style={{ background: ex.badgeColor }}>
                    {ex.badge}
                  </span>
                </div>
              ))}
            </div>
            <div style={{ borderLeft: '4px solid #EF4444', background: '#FEF2F2', padding: '16px', borderRadius: '8px' }}>
              <p className="font-bold text-[#1E293B] mb-1">The ₹199 Face Wash Problem</p>
              <p className="text-sm text-[#475569] leading-relaxed">
                Low-priced products are a profit trap on Blinkit. The ₹50 fulfillment fee alone is 25% of a ₹199 selling price. On Blinkit products should ideally be priced above ₹400 to absorb fulfillment costs without destroying margins. Always run the calculator before listing any product below ₹300.
              </p>
            </div>
          </section>

          {/* SECTION 8: TIPS */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold text-[#1E293B] mb-6">6 Ways to Maximize Your Blinkit Seller Profit</h2>
            <div className="space-y-4">
              {[
                { n: 1, emoji: '💰', title: 'Price Above ₹400 — The Fulfillment Fee Floor', text: 'The ₹50 fulfillment fee is fixed per order regardless of selling price. On a ₹150 product it is 33% of revenue. On a ₹600 product it is just 8.3%. Price your products strategically above ₹400 where fulfillment becomes a manageable percentage.' },
                { n: 2, emoji: '📦', title: 'Never Hold Inventory Beyond 30 Days', text: 'After day 30 storage costs jump 25%. Run promotions by day 25 if stock is not moving. The cost of promotions is always lower than extended storage fees compounding daily on slow-moving inventory.' },
                { n: 3, emoji: '📊', title: 'Calculate Break-Even Price Before Listing', text: 'Use the calculator above. Work backwards from your desired profit margin to your minimum selling price. If that price is uncompetitive on Blinkit — do not list the product. It is that simple.' },
                { n: 4, emoji: '🤝', title: 'Negotiate Commission for Volume SKUs', text: "Blinkit's commission rates are not fixed for all sellers. High-volume sellers with fast-moving SKUs can negotiate 2–5% lower commission with their category manager. Even 2% reduction on ₹50 lakh monthly GMV is ₹1 lakh saved every month." },
                { n: 5, emoji: '🎯', title: 'Focus on High-Value Products First', text: 'Products priced ₹500–₹1,500 have the best unit economics on Blinkit. The fixed costs (₹5 inwarding, ₹50 fulfillment) hurt less at higher price points. Build your Blinkit catalog around high-value SKUs before adding low-margin everyday items.' },
                { n: 6, emoji: '📢', title: 'Run Ads Only on Products Already Profitable', text: 'Never run Blinkit ads on products that are barely breaking even without ads. Ads should amplify profitable products — not try to save unprofitable ones. Calculate margin without ads first. If it is above 25% — then invest in ads.' },
              ].map(tip => (
                <div key={tip.n} className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E2E8F0] p-5 flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#FFF7ED] rounded-full flex items-center justify-center text-[#F97316] font-bold text-sm">
                    {tip.n}
                  </div>
                  <div>
                    <p className="font-bold text-[#1E293B] mb-1 text-sm">{tip.emoji} {tip.title}</p>
                    <p className="text-sm text-[#475569] leading-relaxed">{tip.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 9: FAQ */}
          <section className="mb-14 bg-[#F8FAFC] rounded-[12px] p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1E293B] mb-6">Frequently Asked Questions — Blinkit Seller Fees</h2>
            <div className="space-y-2">
              {faqItems.map((item, i) => (
                <div key={i} className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] overflow-hidden">
                  <button
                    className="w-full flex justify-between items-center px-5 py-4 text-left"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="font-semibold text-[#1E293B] text-sm pr-4">{item.q}</span>
                    <ChevronDown
                      size={18}
                      className="flex-shrink-0 text-[#94A3B8] transition-transform duration-200"
                      style={{ transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0deg)' }}
                    />
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-4">
                      <p className="text-sm text-[#475569] leading-relaxed">{item.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 10: INTERNAL LINKS */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold text-[#1E293B] mb-6">Related Calculators and Guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Blinkit Seller Onboarding Guide', text: 'Complete step-by-step guide to register and go live on Blinkit in 2026.', href: '/guides/blinkit-onboarding-agency' },
                { title: 'Amazon India Profit Calculator', text: 'Calculate exact Amazon fees and net profit for every product before listing.', href: '/calculators/amazon-india-profit-calculator' },
                { title: 'Meesho Profit Calculator', text: 'Calculate Meesho commission, shipping, GST, and RTO impact per order.', href: '/calculators/meesho-profit-calculator' },
                { title: 'Profit Margin Calculator', text: 'Calculate gross and net margin for any product on any marketplace.', href: '/calculators/profit-margin-calculator' },
              ].map(card => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="flex items-start justify-between gap-3 bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E2E8F0] hover:border-[#F97316]/40 transition-all p-5 group"
                >
                  <div>
                    <p className="font-bold text-[#1E293B] text-sm mb-1 group-hover:text-[#F97316] transition-colors">{card.title}</p>
                    <p className="text-xs text-[#64748B] leading-relaxed">{card.text}</p>
                  </div>
                  <ArrowRight size={18} className="flex-shrink-0 text-[#F97316] mt-0.5" />
                </Link>
              ))}
            </div>
          </section>

          {/* SECTION 11: BOTTOM CTA */}
          <section className="bg-[#1E293B] rounded-[12px] p-8 text-center mb-10">
            <h2 className="text-2xl font-bold text-white mb-3">Selling on Blinkit? Get Expert Help to Launch and Scale Profitably.</h2>
            <p className="text-sm text-[#94A3B8] leading-relaxed mb-6 max-w-2xl mx-auto">
              EcomGrow helps brands with Blinkit seller onboarding, fee analysis, catalog setup, dark store strategy, and full quick commerce growth across Blinkit, Zepto, Swiggy Instamart, and all major Indian marketplaces.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <Link
                href="/contact"
                className="inline-block bg-[#F97316] hover:bg-[#EA6A0A] text-white font-bold px-7 py-3.5 rounded-lg text-sm transition-colors"
              >
                Book a Free Strategy Call
              </Link>
              <Link
                href="/calculators"
                className="text-sm font-semibold text-[#F97316] hover:text-[#EA6A0A] transition-colors"
              >
                View All Free Calculators →
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

interface ResultCardProps {
  label: string;
  value: string;
  color: string;
  subLabel?: string;
}

function ResultCard({ label, value, color, subLabel }: ResultCardProps) {
  return (
    <div className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E2E8F0] p-4">
      <p className="text-xs text-[#64748B] font-medium mb-1">{label}</p>
      <p className="text-lg font-bold" style={{ color }}>{value}</p>
      {subLabel && <p className="text-xs text-[#94A3B8] mt-0.5">{subLabel}</p>}
    </div>
  );
}
