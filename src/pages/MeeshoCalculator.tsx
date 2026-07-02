import { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';

type Zone = 'Local' | 'Regional' | 'National';

const SHIPPING_RATES: Record<string, Record<Zone, number>> = {
  'under500': { Local: 40, Regional: 50, National: 60 },
  '500to1000': { Local: 50, Regional: 60, National: 70 },
  '1000to2000': { Local: 60, Regional: 70, National: 80 },
  'above2000': { Local: 70, Regional: 80, National: 90 },
};

function getShippingCharge(weightGrams: number, zone: Zone): number {
  if (weightGrams < 500) return SHIPPING_RATES['under500'][zone];
  if (weightGrams < 1000) return SHIPPING_RATES['500to1000'][zone];
  if (weightGrams < 2000) return SHIPPING_RATES['1000to2000'][zone];
  return SHIPPING_RATES['above2000'][zone];
}

const FAQ_ITEMS = [
  {
    question: 'What is the Meesho commission rate in 2026?',
    answer: 'Meesho charges 0% commission on all product categories in 2026. However sellers still pay shipping charges, GST on shipping, and RTO reverse charges which can reduce net profit by 15 to 30 percent depending on return rate.',
  },
  {
    question: 'How to calculate profit on Meesho?',
    answer: 'Net Profit = Selling Price minus Product Cost minus Packaging minus Shipping Charges minus GST on Shipping minus RTO Charges minus Ad Spend. Use the EcomGrow Meesho profit calculator above to calculate this instantly without any math.',
  },
  {
    question: 'What are Meesho shipping charges in 2026?',
    answer: 'Meesho shipping charges range from ₹40 to ₹90 per forward order based on product weight slab and delivery zone. Charges are calculated on dead weight or volumetric weight whichever is higher.',
  },
  {
    question: 'What is RTO in Meesho and how does it affect profit?',
    answer: 'RTO means Return to Origin — when a buyer refuses delivery or is unavailable. Meesho does not charge forward shipping on RTO orders but charges reverse logistics. At 20% RTO rate your effective per-order cost increases significantly.',
  },
  {
    question: 'Is Meesho really free to sell on?',
    answer: 'Meesho charges 0% commission but selling is not completely free. Sellers pay shipping per order, 18% GST on shipping fees, and RTO reverse logistics charges on returned orders. These can reduce margins by 15 to 30 percent.',
  },
  {
    question: 'What GST is charged on Meesho orders?',
    answer: 'Meesho deducts 18% GST on the shipping fee before paying your settlement amount. GST-registered sellers can claim this back as Input Tax Credit effectively reducing net shipping cost to zero.',
  },
  {
    question: 'What is a good profit margin on Meesho?',
    answer: 'A healthy Meesho profit margin is 25 to 40 percent. Fashion and lifestyle sellers target 30 percent or above to absorb RTO costs. A margin below 20 percent is risky if your RTO rate exceeds 10 percent.',
  },
  {
    question: 'How does the Meesho seller calculator work?',
    answer: 'Enter your selling price, product cost, packaging, weight, delivery zone, GST rate, and RTO percentage. The calculator instantly shows commission (always ₹0), shipping deduction, GST deduction, RTO impact, net profit, and profit margin.',
  },
];


const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Meesho Price Calculator 2026 — Seller Calculator and Commission Guide',
  dateModified: '2026-04-14',
  datePublished: '2026-04-14',
  publisher: {
    '@type': 'Organization',
    name: 'EcomGrow',
    url: 'https://ecomgrow.in',
  },
  url: 'https://ecomgrow.in/calculators/meesho-profit-calculator',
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

export function MeeshoCalculator() {
  const [sellingPrice, setSellingPrice] = useState<string>('450');
  const [productCost, setProductCost] = useState<string>('220');
  const [weightGrams, setWeightGrams] = useState<string>('400');
  const [zone, setZone] = useState<Zone>('National');
  const [gstRate, setGstRate] = useState<string>('5');
  const [rtoRate, setRtoRate] = useState<string>('15');
  const [adSpend, setAdSpend] = useState<string>('0');
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const results = useMemo(() => {
    const sp = parseFloat(sellingPrice) || 0;
    const pc = parseFloat(productCost) || 0;
    const wg = parseFloat(weightGrams) || 0;
    const rto = parseFloat(rtoRate) || 0;
    const ads = parseFloat(adSpend) || 0;

    const shippingCharge = getShippingCharge(wg, zone);
    const gstOnShipping = shippingCharge * 0.18;
    const netShippingCost = shippingCharge + gstOnShipping;
    const rtoCostPerOrder = (rto / 100) * netShippingCost;
    const netProfit = sp - pc - netShippingCost - rtoCostPerOrder - ads;
    const profitMargin = sp > 0 ? (netProfit / sp) * 100 : 0;

    return { shippingCharge, gstOnShipping, netShippingCost, rtoCostPerOrder, netProfit, profitMargin };
  }, [sellingPrice, productCost, weightGrams, zone, rtoRate, adSpend]);

  const marginColor =
    results.profitMargin > 25 ? '#22C55E' : results.profitMargin >= 15 ? '#F97316' : '#EF4444';
  const profitColor = results.netProfit >= 0 ? '#22C55E' : '#EF4444';

  const sp = parseFloat(sellingPrice) || 0;

  return (
    <>
      <SEOHead
        title="Meesho Price Calculator — Commission, Fees & Profit 2026 | EcomGrow"
        description="Find your exact Meesho profit in seconds. Calculate meesho commission, seller fees & shipping charges. Free Meesho price calculator trusted by 20,000+ sellers. Try now!"
        ogTitle="Meesho Price Calculator — Commission, Fees & Profit 2026 | EcomGrow"
        ogDescription="Find your exact Meesho profit in seconds. Calculate meesho commission, seller fees & shipping charges. Free Meesho price calculator trusted by 20,000+ sellers. Try now!"
        canonical="https://ecomgrow.in/calculators/meesho-profit-calculator"
        keywords="meesho price calculator, meesho seller calculator, meesho commission calculator, meesho profit calculator, meesho shipping charges 2026, meesho rto calculator"
        schema={[articleSchema, faqSchema]}
      />

      {/* HERO */}
      <section className="bg-white py-10 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6">
          <Breadcrumb items={[
            { label: 'Calculators', href: '/calculators' },
            { label: 'Meesho Profit Calculator', href: '/calculators/meesho-profit-calculator' },
          ]} />
          <div className="max-w-3xl mt-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FFF7ED] rounded-full text-xs font-semibold text-[#C2410C] mb-4 border border-[#FED7AA]">
              Free Tool · Updated April 2026
            </div>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-[#1E293B] mb-6 leading-tight">
              Meesho Price Calculator — Calculate Your Exact Profit
            </h1>
            <div style={{ borderLeft: '4px solid #F97316', background: '#FFF7ED', padding: '20px', borderRadius: '8px' }}>
              <p className="text-[#1E293B] text-sm leading-relaxed mb-3">
                Enter your product details below. The Meesho seller calculator shows your commission, shipping deduction, GST, RTO impact, and exact net profit — updated instantly as you type. No login required.
              </p>
              <p className="text-xs text-[#6B7280]">Last updated: April 2026 · By EcomGrow · Free · No Signup</p>
            </div>
          </div>
        </div>
      </section>

      {/* CALCULATOR */}
      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-[#1E293B] mb-2">Meesho Price Calculator — Calculate Your Exact Profit</h2>
          <p className="text-[#6B7280] mb-8 leading-relaxed">
            Enter your product details below. The Meesho seller calculator shows your commission, shipping deduction, GST, RTO impact, and exact net profit — updated instantly as you type. No login required.
          </p>


          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Selling Price (₹)</label>
                  <input
                    type="number" min={0} step="1"
                    value={sellingPrice} placeholder="e.g. 450"
                    onChange={e => setSellingPrice(e.target.value)}
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2.5 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-white"
                  />
                  <p className="text-xs text-[#6B7280] mt-1">The price you list on Meesho</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Product Cost + Packaging (₹)</label>
                  <input
                    type="number" min={0} step="1"
                    value={productCost} placeholder="e.g. 200"
                    onChange={e => setProductCost(e.target.value)}
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2.5 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-white"
                  />
                  <p className="text-xs text-[#6B7280] mt-1">Your cost price including packaging material</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Product Weight (grams)</label>
                  <input
                    type="number" min={0} step="1"
                    value={weightGrams} placeholder="e.g. 300"
                    onChange={e => setWeightGrams(e.target.value)}
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2.5 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-white"
                  />
                  <p className="text-xs text-[#6B7280] mt-1">Used to calculate Meesho shipping charge</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Delivery Zone</label>
                  <select
                    value={zone}
                    onChange={e => setZone(e.target.value as Zone)}
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2.5 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-white appearance-none cursor-pointer"
                  >
                    <option value="Local">Local (same city) — lower shipping</option>
                    <option value="Regional">Regional (same state) — medium shipping</option>
                    <option value="National">National (different state) — higher shipping</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">GST Rate on Product (%)</label>
                  <select
                    value={gstRate}
                    onChange={e => setGstRate(e.target.value)}
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2.5 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-white appearance-none cursor-pointer"
                  >
                    <option value="0">0%</option>
                    <option value="5">5%</option>
                    <option value="12">12%</option>
                    <option value="18">18%</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">RTO Rate (%)</label>
                  <input
                    type="number" min={0} max={100} step="1"
                    value={rtoRate} placeholder="e.g. 15"
                    onChange={e => setRtoRate(e.target.value)}
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2.5 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-white"
                  />
                  <p className="text-xs text-[#6B7280] mt-1">% of orders returned undelivered. Industry average is 15–25% on Meesho</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1.5">Ad Spend per Order (₹) — optional</label>
                  <input
                    type="number" min={0} step="1"
                    value={adSpend} placeholder="e.g. 10"
                    onChange={e => setAdSpend(e.target.value)}
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2.5 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-white"
                  />
                  <p className="text-xs text-[#6B7280] mt-1">Enter 0 if you do not run Meesho ads</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white border border-[#E2E8F0] rounded-xl p-5" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                  <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Meesho Commission</p>
                  <p className="text-3xl font-extrabold leading-tight" style={{ color: '#22C55E' }}>₹0.00</p>
                  <span className="inline-block mt-1 text-xs font-bold text-white px-2 py-0.5 rounded-full" style={{ background: '#22C55E' }}>0% Commission ✓</span>
                </div>
                <div className="bg-white border border-[#E2E8F0] rounded-xl p-5" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                  <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Shipping Charge</p>
                  <p className="text-3xl font-extrabold leading-tight" style={{ color: '#EF4444' }}>₹{fmt(results.shippingCharge)}</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">{zone} zone</p>
                </div>
                <div className="bg-white border border-[#E2E8F0] rounded-xl p-5" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                  <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">GST on Shipping</p>
                  <p className="text-3xl font-extrabold leading-tight" style={{ color: '#F97316' }}>₹{fmt(results.gstOnShipping)}</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">Claimable as ITC if GST registered</p>
                </div>
                <div className="bg-white border border-[#E2E8F0] rounded-xl p-5" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                  <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">RTO Impact per Order</p>
                  <p className="text-3xl font-extrabold leading-tight" style={{ color: '#EF4444' }}>₹{fmt(results.rtoCostPerOrder)}</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">At {rtoRate || 0}% RTO rate</p>
                </div>
                <div className="bg-white border border-[#E2E8F0] rounded-xl p-5" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                  <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Net Profit per Order</p>
                  <p className="text-3xl font-extrabold leading-tight" style={{ color: profitColor }}>₹{fmt(results.netProfit)}</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">After all costs</p>
                </div>
                <div className="bg-white border border-[#E2E8F0] rounded-xl p-5" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                  <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Profit Margin</p>
                  <p className="text-3xl font-extrabold leading-tight" style={{ color: marginColor }}>{fmt(results.profitMargin)}%</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">Of selling price</p>
                </div>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 text-sm text-[#4B5563]" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                On a <strong>₹{sp.toFixed(0)}</strong> Meesho order, your commission is <strong style={{ color: '#22C55E' }}>₹0 (0%)</strong>. After shipping (<strong>₹{fmt(results.shippingCharge)}</strong>), GST (<strong>₹{fmt(results.gstOnShipping)}</strong>), and RTO impact (<strong>₹{fmt(results.rtoCostPerOrder)}</strong>), your net profit is <strong style={{ color: profitColor }}>₹{fmt(results.netProfit)}</strong> — a <strong style={{ color: marginColor }}>{fmt(results.profitMargin)}%</strong> margin.
              </div>

              <div className="rounded-lg p-4 text-white text-sm leading-relaxed" style={{ background: '#F97316', borderRadius: '8px' }}>
                <strong>RTO is the biggest profit killer on Meesho — not commission.</strong> At 20% RTO rate a product with 30% gross margin can drop to 18% net margin. Always calculate RTO impact before pricing your product.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW MEESHO FEES WORK */}
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-[#1E293B] mb-3">How Meesho Seller Fees Work in 2026 — Complete Breakdown</h2>
          <p className="text-[#6B7280] mb-8 leading-relaxed max-w-3xl">
            Meesho is India's only major marketplace charging 0% commission. But zero commission does not mean zero cost, every order has shipping, GST, and potential RTO costs that can reduce your margin by 15 to 30 percent. Here is everything you need to know before you list your first product.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {[
              { icon: '🏷️', title: 'Commission — 0%', text: 'Meesho charges zero commission on all product categories in 2026. This is the biggest advantage over Amazon (5–18%) and Flipkart (5–23%). Your entire selling price minus costs and logistics is your profit.' },
              { icon: '🚚', title: 'Shipping Charges — ₹40 to ₹90', text: 'Meesho charges shipping per order based on product weight slab and delivery zone. Charges range from ₹40 for light local orders to ₹90 for heavy national shipments. This is the primary cost for Meesho sellers.' },
              { icon: '📋', title: 'GST on Shipping — 18%', text: 'Meesho deducts 18% GST on the shipping fee before paying your settlement. GST-registered sellers can claim this back as Input Tax Credit effectively reducing net shipping cost. Non-GST sellers absorb this as a direct cost.' },
              { icon: '↩️', title: 'RTO Charges — Variable', text: 'When a buyer refuses delivery, Meesho charges reverse logistics. Industry average RTO on Meesho is 15 to 25 percent. At 20% RTO rate, reverse logistics alone can add ₹8 to ₹15 per order to your effective cost.' },
            ].map((card, i) => (
              <div key={i} className="bg-white border border-[#E2E8F0] rounded-xl p-5" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)', borderRadius: '12px' }}>
                <div className="text-2xl mb-3">{card.icon}</div>
                <p className="font-bold text-[#1E293B] mb-2">{card.title}</p>
                <p className="text-sm text-[#6B7280] leading-relaxed">{card.text}</p>
              </div>
            ))}
          </div>

          <div style={{ borderLeft: '4px solid #EF4444', background: '#FEF2F2', padding: '20px', borderRadius: '8px' }}>
            <p className="font-bold text-[#1E293B] mb-3">The Real Cost of Selling on Meesho</p>
            <div className="text-sm text-[#374151] space-y-1">
              <div className="flex justify-between max-w-sm"><span>0% Commission:</span><span className="font-semibold text-[#22C55E]">₹0</span></div>
              <div className="flex justify-between max-w-sm"><span>Shipping per order:</span><span className="font-semibold">₹40 to ₹90</span></div>
              <div className="flex justify-between max-w-sm"><span>GST on shipping:</span><span className="font-semibold">18% of shipping fee</span></div>
              <div className="flex justify-between max-w-sm"><span>RTO reverse logistics:</span><span className="font-semibold">₹10 to ₹18 per affected order</span></div>
              <div className="flex justify-between max-w-sm"><span>Ad spend (optional):</span><span className="font-semibold">Variable</span></div>
              <div className="flex justify-between max-w-sm border-t border-[#FECACA] pt-1 mt-1"><span>Total hidden cost:</span><span className="font-bold text-[#EF4444]">15% to 30% of selling price</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* SHIPPING CHARGES TABLE */}
      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-[#1E293B] mb-3">Meesho Shipping Charges 2026 — Weight and Zone Breakdown</h2>
          <p className="text-[#6B7280] mb-6 leading-relaxed">
            Meesho calculates shipping on dead weight or volumetric weight — whichever is higher. Here are the exact charges by weight slab and delivery zone.
          </p>


          <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: '#1E293B', color: 'white' }}>
                  <th className="text-left px-5 py-3 font-semibold">Weight Slab</th>
                  <th className="text-center px-5 py-3 font-semibold">Local</th>
                  <th className="text-center px-5 py-3 font-semibold">Regional</th>
                  <th className="text-center px-5 py-3 font-semibold">National</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { slab: 'Under 500g', local: '₹40', regional: '₹50', national: '₹60' },
                  { slab: '500g to 1kg', local: '₹50', regional: '₹60', national: '₹70' },
                  { slab: '1kg to 2kg', local: '₹60', regional: '₹70', national: '₹80' },
                  { slab: 'Above 2kg', local: '₹70', regional: '₹80', national: '₹90' },
                ].map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }} className="border-b border-[#E2E8F0]">
                    <td className="px-5 py-3 font-medium text-[#374151]">{row.slab}</td>
                    <td className="px-5 py-3 text-center font-semibold text-[#1E293B]">{row.local}</td>
                    <td className="px-5 py-3 text-center font-semibold text-[#1E293B]">{row.regional}</td>
                    <td className="px-5 py-3 text-center font-semibold text-[#1E293B]">{row.national}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-[#9CA3AF] mb-6">
            Meesho calculates on whichever is higher between dead weight and volumetric weight. Volumetric formula: L × B × H (cm) ÷ 5000
          </p>

          <div style={{ borderLeft: '4px solid #F97316', background: '#FFF7ED', padding: '20px', borderRadius: '8px' }}>
            <p className="text-sm text-[#374151] leading-relaxed">
              <strong>18% GST is deducted from your settlement on the shipping fee.</strong> Example: On a ₹60 national shipping charge, Meesho deducts ₹10.80 as GST. GST-registered sellers claim this as ITC.
            </p>
          </div>
        </div>
      </section>

      {/* COMMISSION EXPLAINED */}
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-[#1E293B] mb-3">Meesho Commission Calculator — Is It Really 0%?</h2>
          <p className="text-[#6B7280] mb-6 leading-relaxed">
            Yes, Meesho commission 0% across all categories in 2026. This makes it unique among all major Indian marketplaces. Here is how it compares.
          </p>

          <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: '#1E293B', color: 'white' }}>
                  <th className="text-left px-5 py-3 font-semibold">Platform</th>
                  <th className="text-center px-5 py-3 font-semibold">Commission Rate</th>
                  <th className="text-center px-5 py-3 font-semibold">Monthly Fee</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { platform: 'Meesho', commission: '0%', monthly: '₹0', highlight: true },
                  { platform: 'Amazon India', commission: '5% to 18%', monthly: '₹0' },
                  { platform: 'Flipkart', commission: '5% to 23%', monthly: '₹0' },
                  { platform: 'Myntra', commission: '15% to 25%', monthly: '₹0' },
                  { platform: 'Blinkit', commission: '10% to 15%', monthly: '₹0' },
                ].map((row, i) => (
                  <tr key={i} style={{ background: row.highlight ? '#F0FDF4' : i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }} className="border-b border-[#E2E8F0]">
                    <td className="px-5 py-3 font-medium text-[#374151]">{row.platform}</td>
                    <td className="px-5 py-3 text-center font-bold" style={{ color: row.highlight ? '#22C55E' : '#1E293B' }}>{row.commission}</td>
                    <td className="px-5 py-3 text-center text-[#6B7280]">{row.monthly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ borderLeft: '4px solid #22C55E', background: '#F0FDF4', padding: '20px', borderRadius: '8px' }}>
            <p className="font-bold text-[#1E293B] mb-2">So What Does Meesho Actually Charge?</p>
            <div className="text-sm text-[#374151] space-y-1">
              <p>Since commission is 0%, Meesho earns from:</p>
              <p>→ Shipping charges paid by seller per order</p>
              <p>→ 18% GST on those shipping charges</p>
              <p>→ Optional advertising (Meesho Ads)</p>
              <p className="mt-2 text-[#6B7280]">This is why understanding shipping and RTO costs is more critical on Meesho than on any other platform.</p>
            </div>
          </div>
        </div>
      </section>

      {/* RTO SECTION */}
      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-[#1E293B] mb-3">RTO on Meesho — How Much Is It Costing You?</h2>
          <p className="text-[#6B7280] mb-8 leading-relaxed">
            RTO (Return to Origin) is the biggest hidden profit killer for Meesho sellers. Most sellers calculate profit assuming all orders are delivered. They are wrong.
          </p>


          <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] mb-8">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: '#1E293B', color: 'white' }}>
                  <th className="text-left px-5 py-3 font-semibold">Scenario</th>
                  <th className="text-center px-5 py-3 font-semibold">RTO Rate</th>
                  <th className="text-center px-5 py-3 font-semibold">Orders per Month</th>
                  <th className="text-center px-5 py-3 font-semibold">Net Profit Impact</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { scenario: 'Low RTO', rate: '10%', orders: '100 orders', impact: '−₹500 to −₹800' },
                  { scenario: 'Medium RTO', rate: '20%', orders: '100 orders', impact: '−₹1,000 to −₹1,500' },
                  { scenario: 'High RTO', rate: '30%', orders: '100 orders', impact: '−₹1,500 to −₹2,500' },
                ].map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }} className="border-b border-[#E2E8F0]">
                    <td className="px-5 py-3 font-medium text-[#374151]">{row.scenario}</td>
                    <td className="px-5 py-3 text-center text-[#EF4444] font-semibold">{row.rate}</td>
                    <td className="px-5 py-3 text-center text-[#6B7280]">{row.orders}</td>
                    <td className="px-5 py-3 text-center font-semibold text-[#EF4444]">{row.impact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-4">
            {[
              { icon: '📸', tip: 'Use accurate multi-angle product photos', text: 'Incorrect product expectations = high RTO. Show actual size, colour, and material clearly.' },
              { icon: '📏', tip: 'Write exact size and specification details', text: 'For apparel especially — vague sizing means returns. Add a size chart to every listing.' },
              { icon: '💰', tip: 'Price competitively but not suspiciously low', text: 'Extremely low prices attract COD orders from impulse buyers who never intended to accept delivery.' },
              { icon: '⭐', tip: 'Maintain a high seller rating', text: 'Meesho gives delivery priority to high-rated sellers. Higher priority = higher delivery success = lower RTO.' },
            ].map((tip, i) => (

              <div key={i} className="bg-white border border-[#E2E8F0] rounded-xl p-5 flex gap-4" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                <div className="text-xl flex-shrink-0">{tip.icon}</div>
                <div>
                  <p className="font-bold text-[#1E293B] mb-1">{i + 1}. {tip.tip}</p>
                  <p className="text-sm text-[#6B7280]">{tip.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REAL EXAMPLES */}
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-[#1E293B] mb-3">Real Profit Examples — Meesho Seller Calculator in Action</h2>
          <p className="text-[#6B7280] mb-8 leading-relaxed">
            Three real product scenarios showing exactly how profit works on Meesho after all deductions.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                product: 'Cotton Kurti',
                sellingPrice: '₹450',
                productCost: '₹220',
                weight: '400g | National',
                shippingCharge: '₹60',
                gstOnShipping: '₹10.80',
                commission: '₹0',
                rtoImpact: '₹10.62 (15%)',
                adSpend: '₹0',
                netProfit: '₹148.58',
                profitMargin: '33.0%',
                badge: 'Healthy Margin',
                badgeColor: '#22C55E',
              },
              {
                product: 'Phone Case',
                sellingPrice: '₹199',
                productCost: '₹80',
                weight: '200g | Regional',
                shippingCharge: '₹50',
                gstOnShipping: '₹9.00',
                commission: '₹0',
                rtoImpact: '₹11.80 (20%)',
                adSpend: '₹8',
                netProfit: '₹40.20',
                profitMargin: '20.2%',
                badge: 'Acceptable Margin',
                badgeColor: '#F97316',
              },
              {
                product: 'Artificial Jewellery Set',
                sellingPrice: '₹299',
                productCost: '₹140',
                weight: '350g | National',
                shippingCharge: '₹60',
                gstOnShipping: '₹10.80',
                commission: '₹0',
                rtoImpact: '₹17.70 (25%)',
                adSpend: '₹15',
                netProfit: '₹55.50',
                profitMargin: '18.6%',
                badge: 'Low Margin — review RTO',
                badgeColor: '#EF4444',
              },
            ].map((ex, i) => (
              <div key={i} className="bg-white border border-[#E2E8F0] rounded-xl p-5" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                <div className="flex items-center justify-between mb-4">
                  <p className="font-bold text-[#1E293B]">{ex.product}</p>
                  <span className="text-xs font-bold text-white px-2 py-1 rounded-full" style={{ background: ex.badgeColor }}>{ex.badge}</span>
                </div>
                <div className="space-y-2 text-sm">
                  {[
                    ['Selling Price', ex.sellingPrice],
                    ['Product Cost + Packaging', ex.productCost],
                    ['Weight / Zone', ex.weight],
                    ['Shipping Charge', ex.shippingCharge],
                    ['GST on Shipping (18%)', ex.gstOnShipping],
                    ['Meesho Commission (0%)', ex.commission],
                    ['RTO Impact', ex.rtoImpact],
                    ['Ad Spend', ex.adSpend],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between text-[#6B7280]">
                      <span>{label}</span>
                      <span className="font-medium text-[#374151]">{value}</span>
                    </div>
                  ))}
                  <div className="border-t border-[#E2E8F0] pt-2 flex justify-between font-bold text-[#1E293B]">
                    <span>Net Profit</span>
                    <span style={{ color: ex.badgeColor }}>{ex.netProfit}</span>
                  </div>
                  <div className="flex justify-between font-bold text-[#1E293B]">
                    <span>Profit Margin</span>
                    <span style={{ color: ex.badgeColor }}>{ex.profitMargin}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIPS TO INCREASE PROFIT */}
      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-[#1E293B] mb-8">5 Ways to Increase Your Meesho Profit Margin</h2>

          <div className="space-y-5">
            {[
              {
                icon: '📦',
                title: 'Reduce Packaging Weight — Every Gram Costs You',
                text: 'Meesho charges by weight slab. Moving from 520g to 490g packaging drops you to a lower slab, saving ₹10 to ₹20 per order. At 100 orders per month that is ₹1,000 to ₹2,000 saved.',
              },
              {
                icon: '🏷️',
                title: 'Price in ₹49 Increments — Psychology Works',
                text: '₹449 vs ₹450, buyers convert better on ₹X49 pricing. But more importantly a ₹30 to ₹50 price increase can improve margin by 15 to 25% with minimal drop in order volume on Meesho.',
              },
              {
                icon: '📋',
                title: 'Register for GST and Claim ITC',
                text: 'If you are not GST registered you are losing 18% of your shipping cost permanently. At ₹60 shipping per order that is ₹10.80 per order you can never recover. 100 orders = ₹1,080 lost per month.',
              },
              {
                icon: '📉',
                title: 'Control Ad Spend with Weekly ROAS Check',
                text: 'Meesho ads can drive volume but kill margin. Keep ad spend below 5 to 8% of gross revenue. If ROAS drops below 4x, pause the ad and fix your listing first.',
              },
              {
                icon: '↩️',
                title: 'Track RTO by Product — Remove High-Return SKUs',
                text: 'Some products have 40%+ RTO on Meesho. One bad SKU can wipe the profit of 10 good ones. Check RTO rate by product in your Meesho seller dashboard every week and delist anything above 30% RTO.',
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
          <h2 className="text-3xl font-extrabold text-[#1E293B] mb-8">Frequently Asked Questions — Meesho Price Calculator</h2>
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
          <h2 className="text-2xl font-extrabold text-[#1E293B] mb-6">Related Calculators</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: 'Amazon vs Meesho Profit Calculator',
                text: 'Compare your profit on Amazon and Meesho side by side for any product.',
                href: '/marketplace-comparison-tools/amazon-vs-meesho-profit-calculator',
              },
              {
                title: 'Amazon India Profit Calculator',
                text: 'Calculate exact Amazon fees and net profit including referral fees and FBA costs.',
                href: '/calculators/amazon-india-profit-calculator',
              },
              {
                title: 'Flipkart Seller Fee Calculator',
                text: 'See your exact Flipkart margins before listing any product.',
                href: '/calculators/flipkart-seller-fee-calculator',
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
          <h2 className="text-3xl font-extrabold mb-4">Selling on Meesho? Get Expert Help to Scale Profitably.</h2>
          <p className="text-[#94A3B8] leading-relaxed mb-8 max-w-2xl mx-auto">
            EcomGrow helps Meesho sellers with pricing strategy, fee analysis, catalog optimization, and full marketplace growth across Meesho, Amazon, Flipkart, and all major Indian platforms.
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
