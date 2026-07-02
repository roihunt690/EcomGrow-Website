import { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';

const CATEGORIES = [
  { label: 'Apparel and Accessories', rate: 15 },
  { label: 'Automotive and Powersports', rate: 12 },
  { label: 'Baby', rate: 15 },
  { label: 'Beauty — items $10 or under', rate: 8 },
  { label: 'Beauty — items over $10', rate: 15 },
  { label: 'Books', rate: 15 },
  { label: 'Camera and Photo', rate: 8 },
  { label: 'Consumer Electronics', rate: 8 },
  { label: 'Electronics Accessories', rate: 15 },
  { label: 'Furniture and Decor', rate: 15 },
  { label: 'Grocery and Gourmet Food', rate: 8 },
  { label: 'Health and Personal Care', rate: 15 },
  { label: 'Home and Garden', rate: 15 },
  { label: 'Jewelry', rate: 20 },
  { label: 'Musical Instruments', rate: 12 },
  { label: 'Office Products', rate: 15 },
  { label: 'Outdoor Power Tools', rate: 12 },
  { label: 'Personal Computers', rate: 6 },
  { label: 'Pet Supplies', rate: 15 },
  { label: 'Software', rate: 15 },
  { label: 'Sports and Outdoors', rate: 15 },
  { label: 'Tires and Wheels', rate: 10 },
  { label: 'Toys and Games', rate: 15 },
  { label: 'Video Games', rate: 8 },
  { label: 'Video Game Consoles', rate: 8 },
  { label: 'Everything Else', rate: 15 },
];

const REFERRAL_TABLE = [
  { category: 'Apparel and Accessories', fee: '15%' },
  { category: 'Automotive and Powersports', fee: '12%' },
  { category: 'Baby', fee: '15%' },
  { category: 'Beauty — items $10 or under', fee: '8%' },
  { category: 'Beauty — items over $10', fee: '15%' },
  { category: 'Books', fee: '15%' },
  { category: 'Camera and Photo', fee: '8%' },
  { category: 'Consumer Electronics', fee: '8%' },
  { category: 'Electronics Accessories', fee: '15%' },
  { category: 'Furniture and Decor', fee: '15%' },
  { category: 'Grocery and Gourmet Food', fee: '8%' },
  { category: 'Health and Personal Care', fee: '15%' },
  { category: 'Home and Garden', fee: '15%' },
  { category: 'Jewelry', fee: '20%' },
  { category: 'Musical Instruments', fee: '12%' },
  { category: 'Office Products', fee: '15%' },
  { category: 'Outdoor Power Tools', fee: '12%' },
  { category: 'Personal Computers', fee: '6%' },
  { category: 'Pet Supplies', fee: '15%' },
  { category: 'Software', fee: '15%' },
  { category: 'Sports and Outdoors', fee: '15%' },
  { category: 'Tires and Wheels', fee: '10%' },
  { category: 'Toys and Games', fee: '15%' },
  { category: 'Video Games', fee: '8%' },
  { category: 'Video Game Consoles', fee: '8%' },
  { category: 'Everything Else', fee: '15%' },
];

const FAQ_ITEMS = [
  {
    question: 'How much does it cost to sell on Walmart Marketplace?',
    answer: 'Walmart charges zero monthly fees and zero setup fees. You only pay a referral fee between 6% and 20% per item sold depending on your product category. WFS fulfillment fees apply only if you use Walmart\'s fulfillment service starting at $3.45 per unit.',
  },
  {
    question: 'What is the Walmart referral fee?',
    answer: 'The Walmart referral fee is a percentage of your total gross sales price — which includes your item price plus any shipping amount charged to the buyer. It ranges from 6% for Personal Computers to 20% for Jewelry with most categories at 15%.',
  },
  {
    question: 'Does Walmart charge a monthly fee to sellers?',
    answer: 'No. Walmart Marketplace charges zero monthly subscription fees. Unlike Amazon which charges $39.99 per month for a Professional Seller account Walmart sellers pay nothing until they make a sale.',
  },
  {
    question: 'What is WFS and how much does it cost?',
    answer: 'WFS stands for Walmart Fulfillment Services. You send inventory to Walmart\'s warehouses and they handle storage picking packing shipping and returns. Fees start at $3.45 per unit for items under 1 lb plus $0.75 per cubic foot per month for storage.',
  },
  {
    question: 'How are Walmart referral fees calculated?',
    answer: 'Referral fees are calculated on your gross sales price — your item price plus the shipping amount you charge the buyer excluding tax. For example if you sell an item for $40 and charge $5 shipping your gross sales is $45 and referral fee is calculated on $45.',
  },
  {
    question: 'Which Walmart category has the lowest seller fee?',
    answer: 'Personal Computers has the lowest referral fee at 6%. Grocery and Gourmet Food Camera and Photo Consumer Electronics and Video Games are also low at 8%. Jewelry is the highest at 20%.',
  },
  {
    question: 'How does Walmart pay sellers?',
    answer: 'Walmart pays sellers every two weeks. Payment periods end every Monday night and sellers typically receive payment the following Wednesday via Payoneer or Hyperwallet linked to their bank account.',
  },
  {
    question: 'Is it cheaper to sell on Walmart than Amazon?',
    answer: 'For most categories yes. Walmart has no monthly fee versus Amazon\'s $39.99 per month. Walmart\'s average referral fee of around 13% is slightly lower than Amazon\'s average of 15%. WFS storage at $0.75 per cubic foot is also cheaper than Amazon FBA storage at $0.87 per cubic foot.',
  },
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Walmart Seller Fees 2026 — Complete Breakdown',
  dateModified: '2026-04-14',
  datePublished: '2026-04-14',
  publisher: {
    '@type': 'Organization',
    name: 'EcomGrow',
    url: 'https://ecomgrow.in',
  },
  url: 'https://ecomgrow.in/calculators/walmart-seller-fee-calculator',
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map(f => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
};

function fmt(n: number) {
  return n.toFixed(2);
}

export function WalmartCalculator() {
  const [sellingPrice, setSellingPrice] = useState<string>('45.00');
  const [shippingCharged, setShippingCharged] = useState<string>('0.00');
  const [productCost, setProductCost] = useState<string>('18.00');
  const [categoryIndex, setCategoryIndex] = useState<number>(7);
  const [wfsFee, setWfsFee] = useState<string>('4.95');
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const results = useMemo(() => {
    const sp = parseFloat(sellingPrice) || 0;
    const sc = parseFloat(shippingCharged) || 0;
    const pc = parseFloat(productCost) || 0;
    const wfs = parseFloat(wfsFee) || 0;
    const rate = CATEGORIES[categoryIndex].rate;

    const grossSales = sp + sc;
    const referralFee = grossSales * (rate / 100);
    const totalFees = referralFee + wfs;
    const netProfit = sp - pc - referralFee - wfs;
    const profitMargin = sp > 0 ? (netProfit / sp) * 100 : 0;

    return { grossSales, referralFee, totalFees, netProfit, profitMargin, rate };
  }, [sellingPrice, shippingCharged, productCost, categoryIndex, wfsFee]);

  const marginColor = results.profitMargin > 20 ? '#22C55E' : results.profitMargin >= 10 ? '#F97316' : '#EF4444';
  const profitColor = results.netProfit >= 0 ? '#22C55E' : '#EF4444';

  const sp = parseFloat(sellingPrice) || 0;
  const cat = CATEGORIES[categoryIndex].label;

  return (
    <>
      <SEOHead
        title="Walmart Seller Fees 2026 — Full Breakdown + Free Calculator | EcomGrow"
        description="Walmart charges $0 monthly fees. Pay only 6%–20% referral fee per sale plus optional WFS from $3.45/unit. Full 2026 fee breakdown by category, real profit examples, and free instant calculator."
        canonical="https://ecomgrow.in/calculators/walmart-seller-fee-calculator"
        keywords="walmart seller fee calculator, walmart referral fee 2026, walmart marketplace fees, walmart wfs fees, walmart profit calculator"
        schema={[articleSchema, faqSchema]}
      />

      {/* HERO */}
      <section className="bg-white py-10 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6">
          <Breadcrumb items={[
            { label: 'Calculators', href: '/calculators' },
            { label: 'Walmart Seller Fee Calculator', href: '/calculators/walmart-seller-fee-calculator' },
          ]} />
          <div className="max-w-3xl mt-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FFF7ED] rounded-full text-xs font-semibold text-[#C2410C] mb-4 border border-[#FED7AA]">
              Free Calculator + 2026 Fee Guide
            </div>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-[#1E293B] mb-6 leading-tight">
              Walmart Seller Fees — Complete 2026 Breakdown
            </h1>
            <div style={{ borderLeft: '4px solid #F97316', background: '#FFF7ED', padding: '20px', borderRadius: '8px' }}>
              <p className="text-[#1E293B] text-sm leading-relaxed mb-3">
                Walmart charges zero monthly fees and zero setup fees. You only pay a referral fee between 6% and 20% per sale depending on your product category. If you use Walmart Fulfillment Services (WFS), additional fees apply from $3.45 per unit. No hidden costs. No subscriptions.
              </p>
              <p className="text-xs text-[#6B7280]">Last updated: April 2026 · By EcomGrow</p>
            </div>
          </div>
        </div>
      </section>

      {/* CALCULATOR */}
      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-[#1E293B] mb-2">Walmart Seller Fee Calculator — Free and Instant</h2>
          <p className="text-[#6B7280] mb-8 leading-relaxed">
            Enter your product details below. See your exact referral fee, total costs, net profit, and margin — updated in real time as you type. No signup required.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Selling Price ($)</label>
                  <input
                    type="number"
                    min={0}
                    step="0.01"
                    value={sellingPrice}
                    placeholder="e.g. 45.00"
                    onChange={e => setSellingPrice(e.target.value)}
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2.5 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Shipping Charged to Buyer ($)</label>
                  <input
                    type="number"
                    min={0}
                    step="0.01"
                    value={shippingCharged}
                    placeholder="e.g. 5.00"
                    onChange={e => setShippingCharged(e.target.value)}
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2.5 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-white"
                  />
                  <p className="text-xs text-[#6B7280] mt-1">Walmart calculates referral fee on item price PLUS shipping charged to buyer</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Your Product Cost ($)</label>
                  <input
                    type="number"
                    min={0}
                    step="0.01"
                    value={productCost}
                    placeholder="e.g. 18.00"
                    onChange={e => setProductCost(e.target.value)}
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2.5 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Product Category</label>
                  <select
                    value={categoryIndex}
                    onChange={e => setCategoryIndex(Number(e.target.value))}
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2.5 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-white appearance-none cursor-pointer"
                  >
                    {CATEGORIES.map((cat, i) => (
                      <option key={i} value={i}>{cat.label} — {cat.rate}%</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">WFS Fulfillment Fee ($) — optional</label>
                  <input
                    type="number"
                    min={0}
                    step="0.01"
                    value={wfsFee}
                    placeholder="e.g. 3.45"
                    onChange={e => setWfsFee(e.target.value)}
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2.5 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-white"
                  />
                  <p className="text-xs text-[#6B7280] mt-1">Enter 0 if you fulfill orders yourself</p>
                </div>

                <button
                  className="w-full py-3 rounded-lg text-white font-bold text-sm transition-opacity hover:opacity-90"
                  style={{ background: '#F97316' }}
                >
                  Calculate My Profit
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white border border-[#E2E8F0] rounded-xl p-5" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                  <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Walmart Referral Fee</p>
                  <p className="text-3xl font-extrabold leading-tight" style={{ color: '#EF4444' }}>${fmt(results.referralFee)}</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">{results.rate}% of gross sales</p>
                </div>
                <div className="bg-white border border-[#E2E8F0] rounded-xl p-5" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                  <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Total Platform Fees</p>
                  <p className="text-3xl font-extrabold leading-tight" style={{ color: '#EF4444' }}>${fmt(results.totalFees)}</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">Referral + WFS</p>
                </div>
                <div className="bg-white border border-[#E2E8F0] rounded-xl p-5" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                  <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Your Net Profit</p>
                  <p className="text-3xl font-extrabold leading-tight" style={{ color: profitColor }}>${fmt(results.netProfit)}</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">After all costs</p>
                </div>
                <div className="bg-white border border-[#E2E8F0] rounded-xl p-5" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                  <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Profit Margin</p>
                  <p className="text-3xl font-extrabold leading-tight" style={{ color: marginColor }}>{fmt(results.profitMargin)}%</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">Of selling price</p>
                </div>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 text-sm text-[#4B5563]" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                On a <strong>${sp.toFixed(2)}</strong> sale in <strong>{cat}</strong>, Walmart charges <strong>${fmt(results.referralFee)}</strong> referral fee ({results.rate}%). Your net profit is <strong style={{ color: profitColor }}>${fmt(results.netProfit)}</strong> — a <strong style={{ color: marginColor }}>{fmt(results.profitMargin)}%</strong> margin.
              </div>

              <div className="rounded-lg p-4 text-white text-sm leading-relaxed" style={{ background: '#F97316', borderRadius: '8px' }}>
                <strong>Important:</strong> Walmart referral fees are calculated on your selling price PLUS shipping charged to the buyer — not on item price alone. Always include shipping in your fee calculation.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEE OVERVIEW */}
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-[#1E293B] mb-3">How Walmart Seller Fees Work in 2026</h2>
          <p className="text-[#6B7280] mb-8 leading-relaxed max-w-3xl">
            Walmart Marketplace has the simplest fee structure of any major ecommerce platform. No monthly subscription. No listing fees. No setup cost. You pay one fee per sale — the referral fee — plus optional WFS costs if you use their fulfillment. That is it.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {[
              { icon: '🏷️', title: 'Referral Fee', text: '6% to 20% of gross sales price per item sold. The exact percentage depends on your product category. This is the only mandatory fee on Walmart Marketplace. Calculated on item price plus shipping charged.' },
              { icon: '📦', title: 'WFS Fulfillment Fee', text: 'Optional. Starting at $3.45 per unit if you use Walmart Fulfillment Services for storage, packing, and shipping. Not required if you self-fulfill orders.' },
              { icon: '🏭', title: 'Storage Fee', text: '$0.75 per cubic foot per month year-round when using WFS storage. Only applies to inventory stored in Walmart fulfillment centers.' },
              { icon: '💳', title: 'Monthly Fee', text: 'Zero. Walmart charges no monthly subscription, no setup fee, and no listing fee. You pay only when you make a sale.' },
            ].map((card, i) => (
              <div key={i} className="bg-white border border-[#E2E8F0] rounded-xl p-5" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                <div className="text-2xl mb-3">{card.icon}</div>
                <p className="font-bold text-[#1E293B] mb-2">{card.title}</p>
                <p className="text-sm text-[#6B7280] leading-relaxed">{card.text}</p>
              </div>
            ))}
          </div>

          <div style={{ borderLeft: '4px solid #F97316', background: '#FFF7ED', padding: '20px', borderRadius: '8px' }}>
            <p className="font-bold text-[#1E293B] mb-2">Walmart vs Amazon — Monthly Cost Comparison</p>
            <div className="text-sm text-[#4B5563] space-y-1">
              <div className="flex justify-between max-w-xs"><span>Walmart Marketplace:</span><span className="font-semibold">$0.00 per month</span></div>
              <div className="flex justify-between max-w-xs"><span>Amazon Professional Seller:</span><span className="font-semibold">$39.99 per month</span></div>
              <div className="flex justify-between max-w-xs border-t border-[#FED7AA] pt-1 mt-1"><span>Your annual saving:</span><span className="font-bold text-[#F97316]">$479.88</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* REFERRAL FEE TABLE */}
      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-[#1E293B] mb-3">Walmart Referral Fees by Category — Full 2026 Table</h2>
          <p className="text-[#6B7280] mb-6 leading-relaxed">
            Referral fees are calculated on total gross sales price — your item price plus any shipping charged to the buyer. Below is the complete 2026 category-wise breakdown.
          </p>
          <div className="overflow-x-auto rounded-xl border border-[#E2E8F0]">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: '#1E293B', color: 'white' }}>
                  <th className="text-left px-5 py-3 font-semibold">Category</th>
                  <th className="text-right px-5 py-3 font-semibold">Referral Fee %</th>
                </tr>
              </thead>
              <tbody>
                {REFERRAL_TABLE.map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }} className="border-b border-[#E2E8F0]">
                    <td className="px-5 py-3 text-[#374151]">{row.category}</td>
                    <td className="px-5 py-3 text-right font-bold text-[#1E293B]">{row.fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#9CA3AF] mt-3">Referral fees are subject to change. Always verify current rates in your Walmart Seller Center statements page before finalizing product pricing.</p>
        </div>
      </section>

      {/* WFS FEES */}
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-[#1E293B] mb-3">Walmart Fulfillment Services (WFS) Fees — 2026</h2>
          <p className="text-[#6B7280] mb-8 leading-relaxed">
            WFS is Walmart's fulfillment program — similar to Amazon FBA. Send inventory to Walmart's warehouses and they handle storage, picking, packing, shipping, and returns.
          </p>

          <h3 className="text-xl font-bold text-[#1E293B] mb-4">WFS Standard Fulfillment Fees</h3>
          <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] mb-8">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: '#1E293B', color: 'white' }}>
                  <th className="text-left px-5 py-3 font-semibold">Unit Weight</th>
                  <th className="text-right px-5 py-3 font-semibold">Fee Per Unit</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { weight: 'Under 1 lb', fee: '$3.45' },
                  { weight: '1 lb to 2 lb', fee: '$4.95' },
                  { weight: '2 lb to 3 lb', fee: '$5.45' },
                  { weight: '3 lb to 20 lb', fee: '$5.45 + $0.40 per lb above 2 lb' },
                  { weight: 'Over 150 lb', fee: '$155.00 + $0.80 per lb above 90 lb' },
                ].map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }} className="border-b border-[#E2E8F0]">
                    <td className="px-5 py-3 text-[#374151]">{row.weight}</td>
                    <td className="px-5 py-3 text-right font-semibold text-[#1E293B]">{row.fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="text-xl font-bold text-[#1E293B] mb-4">WFS Storage Fees</h3>
          <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] mb-8">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: '#1E293B', color: 'white' }}>
                  <th className="text-left px-5 py-3 font-semibold">Period</th>
                  <th className="text-right px-5 py-3 font-semibold">Fee</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { period: 'January to September', fee: '$0.75 per cubic foot per month' },
                  { period: 'October to December', fee: '$0.75 per cubic foot per month' },
                ].map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }} className="border-b border-[#E2E8F0]">
                    <td className="px-5 py-3 text-[#374151]">{row.period}</td>
                    <td className="px-5 py-3 text-right font-semibold text-[#1E293B]">{row.fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="text-xl font-bold text-[#1E293B] mb-4">WFS Additional Fees</h3>
          <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] mb-8">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: '#1E293B', color: 'white' }}>
                  <th className="text-left px-5 py-3 font-semibold">Fee Type</th>
                  <th className="text-right px-5 py-3 font-semibold">Cost</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { type: 'Apparel surcharge', cost: '+$0.50 per unit' },
                  { type: 'Hazardous materials', cost: '+$0.50 per unit' },
                  { type: 'Oversize longest side over 48 inches', cost: '+$3.00 per unit' },
                  { type: 'Return processing', cost: 'Based on item weight' },
                ].map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }} className="border-b border-[#E2E8F0]">
                    <td className="px-5 py-3 text-[#374151]">{row.type}</td>
                    <td className="px-5 py-3 text-right font-semibold text-[#1E293B]">{row.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ borderLeft: '4px solid #22C55E', background: '#F0FDF4', padding: '20px', borderRadius: '8px' }}>
            <p className="font-bold text-[#1E293B] mb-3">2026 Walmart New Seller Savings Program</p>
            <div className="text-sm text-[#374151] space-y-1.5">
              <p>New sellers who go live after February 1, 2026 qualify for:</p>
              <p>→ Up to 75% off referral fees for first 90 days</p>
              <p>→ 25% off WFS fulfillment fees up to $1,500 savings</p>
              <p>→ 50% off storage fees up to $500 savings</p>
              <p>→ $1,000 Walmart Connect advertising credit</p>
              <p className="font-bold mt-2">Total potential value: Up to $75,000 for qualifying sellers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* REAL EXAMPLES */}
      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-[#1E293B] mb-3">Real Profit Examples — See Exactly How Fees Are Calculated</h2>
          <p className="text-[#6B7280] mb-8 leading-relaxed">
            Three real product scenarios so you know exactly what to expect before you price your products on Walmart.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                product: 'Bluetooth Speaker',
                sellingPrice: '$45.00',
                shippingCharged: '$0.00',
                grossSales: '$45.00',
                category: 'Consumer Electronics — 8%',
                referralFee: '$3.60',
                productCost: '$18.00',
                wfsFee: '$4.95',
                netProfit: '$18.45',
                profitMargin: '41.0%',
                badge: 'Healthy Margin',
                badgeColor: '#22C55E',
              },
              {
                product: 'Basic T-Shirt',
                sellingPrice: '$25.00',
                shippingCharged: '$5.00',
                grossSales: '$30.00',
                category: 'Apparel — 15%',
                referralFee: '$4.50',
                productCost: '$8.00',
                wfsFee: '$3.45',
                netProfit: '$9.05',
                profitMargin: '36.2%',
                badge: 'Healthy Margin',
                badgeColor: '#22C55E',
              },
              {
                product: 'Laptop',
                sellingPrice: '$599.00',
                shippingCharged: '$0.00',
                grossSales: '$599.00',
                category: 'Personal Computers — 6%',
                referralFee: '$35.94',
                productCost: '$420.00',
                wfsFee: '$0.00 (self-fulfilled)',
                netProfit: '$143.06',
                profitMargin: '23.9%',
                badge: 'Good Margin',
                badgeColor: '#22C55E',
              },
            ].map((ex, i) => (
              <div key={i} className="bg-white border border-[#E2E8F0] rounded-xl p-5" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                <div className="flex items-center justify-between mb-4">
                  <p className="font-bold text-[#1E293B]">{ex.product}</p>
                  <span className="text-xs font-bold text-white px-2.5 py-1 rounded-full" style={{ background: ex.badgeColor }}>{ex.badge}</span>
                </div>
                <div className="space-y-2 text-sm">
                  {[
                    ['Selling Price', ex.sellingPrice],
                    ['Shipping Charged', ex.shippingCharged],
                    ['Gross Sales', ex.grossSales],
                    ['Category', ex.category],
                    ['Referral Fee', ex.referralFee],
                    ['Product Cost', ex.productCost],
                    ['WFS Fee', ex.wfsFee],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between text-[#6B7280]">
                      <span>{label}</span>
                      <span className="font-medium text-[#374151]">{value}</span>
                    </div>
                  ))}
                  <div className="border-t border-[#E2E8F0] pt-2 flex justify-between font-bold text-[#1E293B]">
                    <span>Net Profit</span>
                    <span style={{ color: '#22C55E' }}>{ex.netProfit}</span>
                  </div>
                  <div className="flex justify-between font-bold text-[#1E293B]">
                    <span>Profit Margin</span>
                    <span style={{ color: '#22C55E' }}>{ex.profitMargin}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WALMART VS AMAZON */}
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-[#1E293B] mb-3">Walmart Seller Fees vs Amazon Seller Fees — 2026</h2>
          <p className="text-[#6B7280] mb-6 leading-relaxed">
            The most common question from sellers expanding to Walmart is whether it is actually cheaper than Amazon. Here is the honest side-by-side comparison.
          </p>

          <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: '#1E293B', color: 'white' }}>
                  <th className="text-left px-5 py-3 font-semibold">Fee Type</th>
                  <th className="text-center px-5 py-3 font-semibold">Walmart</th>
                  <th className="text-center px-5 py-3 font-semibold">Amazon</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { type: 'Monthly Subscription', walmart: '$0', amazon: '$39.99/month' },
                  { type: 'Setup Fee', walmart: '$0', amazon: '$0' },
                  { type: 'Listing Fee', walmart: '$0', amazon: '$0' },
                  { type: 'Referral Fee Range', walmart: '6% to 20%', amazon: '8% to 45%' },
                  { type: 'Average Referral Fee', walmart: '~13%', amazon: '~15%' },
                  { type: 'Lowest Referral Fee', walmart: '6% Personal Computers', amazon: '6% select' },
                  { type: 'Highest Referral Fee', walmart: '20% Jewelry', amazon: '45% Accessories' },
                  { type: 'Fulfillment per unit', walmart: 'From $3.45 WFS', amazon: 'From $3.22 FBA' },
                  { type: 'Storage Jan to Sep', walmart: '$0.75 per cu ft', amazon: '$0.87 per cu ft' },
                ].map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }} className="border-b border-[#E2E8F0]">
                    <td className="px-5 py-3 font-medium text-[#374151]">{row.type}</td>
                    <td className="px-5 py-3 text-center text-[#22C55E] font-semibold">{row.walmart}</td>
                    <td className="px-5 py-3 text-center text-[#6B7280]">{row.amazon}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ borderLeft: '4px solid #F97316', background: '#FFF7ED', padding: '20px', borderRadius: '8px' }}>
            <p className="text-sm text-[#374151] leading-relaxed">
              For most product categories Walmart is cheaper than Amazon especially when you factor in the zero monthly subscription. A seller doing $5,000 per month saves $479.88 per year in subscription fees before counting any referral differences. WFS storage is also 13% cheaper than Amazon FBA per cubic foot.
            </p>
          </div>
        </div>
      </section>

      {/* FEE REDUCTION TIPS */}
      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-[#1E293B] mb-8">5 Ways to Lower Your Walmart Seller Fees</h2>

          <div className="space-y-5">
            {[
              {
                icon: '🎯',
                title: 'Pick the Lowest Applicable Category',
                text: 'Personal Computers at 6% versus Everything Else at 15% is a 9-point difference on every single sale. Understand exactly which contract category Walmart assigns your product — and dispute it if it is wrong via Seller Center.',
              },
              {
                icon: '🚀',
                title: 'Activate the 2026 New Seller Savings Program',
                text: 'If you are a new seller activate this immediately. Up to 75% off referral fees for 90 days dramatically improves margins during launch. This is free money — do not leave it unclaimed.',
              },
              {
                icon: '📦',
                title: 'Calculate WFS vs Self-Fulfillment Per Product',
                text: 'WFS makes sense for lightweight fast-moving items where the Fulfilled by Walmart badge drives enough extra sales to justify the fee. For heavy bulky or slow-moving items self-fulfillment often wins. Run both scenarios in the calculator above before deciding.',
              },
              {
                icon: '🏷️',
                title: 'Build Shipping Into Item Price',
                text: 'Referral fees are charged on item price plus shipping. Offering free shipping and building the cost into your item price gives you better control over your fee base and improves Buy Box eligibility.',
              },
              {
                icon: '💰',
                title: 'Know Your Floor Price Before You Compete',
                text: "Walmart's Buy Box algorithm favors the lowest price. But pricing too low destroys margin. Use the calculator above to find your exact floor price — the minimum selling price where you still make acceptable profit — before competing on price.",
              },
            ].map((tip, i) => (
              <div key={i} className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex gap-5" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                <div className="text-2xl flex-shrink-0 mt-0.5">{tip.icon}</div>
                <div>
                  <p className="font-bold text-[#1E293B] mb-2"><span className="text-[#F97316] mr-2">{i + 1}.</span>{tip.title}</p>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{tip.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-[#1E293B] mb-8">Frequently Asked Questions — Walmart Seller Fees</h2>
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, i) => (
              <div key={i} className="border border-[#E2E8F0] rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-[#F8FAFC] transition-colors"
                >
                  <span className="text-sm font-semibold text-[#1E293B] pr-4">{item.question}</span>
                  <span className="flex-shrink-0 text-[#F97316] transition-transform duration-200" style={{ transform: openFAQ === i ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                    {openFAQ === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </span>
                </button>
                {openFAQ === i && (
                  <div className="px-5 pb-5 bg-white border-t border-[#F3F4F6]">
                    <p className="text-sm text-[#4B5563] leading-relaxed pt-4">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERNAL LINKS */}
      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-extrabold text-[#1E293B] mb-6">Related Calculators and Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: 'Amazon India Profit Calculator',
                text: 'Calculate exact Amazon seller fees and net profit for every product you sell.',
                href: '/calculators/amazon-india-profit-calculator',
              },
              {
                title: 'Flipkart Seller Fee Calculator',
                text: 'See your exact Flipkart fees and profit margins before you list any product.',
                href: '/calculators/flipkart-seller-fee-calculator',
              },
              {
                title: 'Amazon vs Flipkart Profit Calculator',
                text: 'Compare your profit on both platforms side by side in one view.',
                href: '/marketplace-comparison-tools/amazon-vs-flipkart-profit-calculator',
              },
              {
                title: 'Profit Margin Calculator',
                text: 'Calculate gross and net margin for any product on any marketplace instantly.',
                href: '/calculators/profit-margin-calculator',
              },
            ].map((card) => (
              <Link key={card.href} href={card.href} className="group bg-white border border-[#E2E8F0] rounded-xl p-5 flex items-center justify-between hover:shadow-md hover:border-[#F97316]/30 transition-all" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                <div>
                  <p className="font-bold text-[#1E293B] mb-1 group-hover:text-[#F97316] transition-colors">{card.title}</p>
                  <p className="text-sm text-[#6B7280]">{card.text}</p>
                </div>
                <ArrowRight size={18} className="flex-shrink-0 ml-4 text-[#F97316]" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-14 bg-[#1E293B] text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-extrabold mb-4">Need Help Maximizing Profit on Walmart or Any Marketplace?</h2>
          <p className="text-[#94A3B8] leading-relaxed mb-8 max-w-2xl mx-auto">
            EcomGrow helps ecommerce brands with fee analysis profitability audits marketplace strategy and catalog optimization across Walmart Amazon Flipkart Myntra and all major global and Indian platforms.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/contact">
              <button className="px-7 py-3.5 text-white font-bold text-sm rounded-lg hover:opacity-90 transition-opacity" style={{ background: '#F97316', borderRadius: '8px' }}>
                Book a Free Strategy Call
              </button>
            </Link>
            <Link href="/calculators" className="font-semibold text-sm hover:opacity-80 transition-opacity" style={{ color: '#F97316' }}>
              View All Free Calculators →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
