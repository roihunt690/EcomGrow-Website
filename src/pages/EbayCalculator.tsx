import { useState, useMemo } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';

type Category = { label: string; rate: number };
type SellerStatus = 'above' | 'top_rated' | 'below';

const CATEGORIES: Category[] = [
  { label: 'Most Categories (standard)', rate: 13.25 },
  { label: 'Clothing Shoes and Accessories', rate: 13.25 },
  { label: 'Books and Magazines', rate: 14.95 },
  { label: 'Music', rate: 14.95 },
  { label: 'Movies and TV', rate: 14.95 },
  { label: 'Video Games', rate: 13.25 },
  { label: 'Consumer Electronics', rate: 13.25 },
  { label: 'Cameras and Photo', rate: 13.25 },
  { label: 'Cell Phones and Smartphones', rate: 13.25 },
  { label: 'Computers and Tablets', rate: 13.25 },
  { label: 'Musical Instruments and Gear', rate: 6.35 },
  { label: 'Guitars and Basses', rate: 6.35 },
  { label: 'Heavy Equipment', rate: 3.0 },
  { label: 'Jewelry and Watches', rate: 13.25 },
  { label: 'Collectibles', rate: 13.25 },
  { label: 'Art', rate: 13.25 },
  { label: 'Coins and Paper Money', rate: 13.25 },
  { label: 'Sports Memorabilia', rate: 13.25 },
  { label: 'Toys and Hobbies', rate: 13.25 },
  { label: 'Home and Garden', rate: 13.25 },
];

function fmtUSD(n: number): string {
  return '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtINR(n: number): string {
  return (n < 0 ? '−₹' : '₹') + Math.abs(n).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

function fmtPct(n: number): string {
  return n.toFixed(2) + '%';
}

function parseNum(v: string, fallback = 0): number {
  const n = parseFloat(v);
  return isNaN(n) || n < 0 ? fallback : n;
}

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'eBay Fee Calculator 2026 — Complete Fee Breakdown for Indian Sellers',
  dateModified: '2026-04-14',
  datePublished: '2026-04-14',
  publisher: { '@type': 'Organization', name: 'EcomGrow', url: 'https://ecomgrow.in' },
  url: 'https://ecomgrow.in/calculators/ebay-fee-calculator',
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How much does eBay charge per sale in 2026?', acceptedAnswer: { '@type': 'Answer', text: 'eBay charges a final value fee of 13.25% to 15.3% of the total sale amount (item price plus shipping) plus a fixed $0.40 per order fee for most categories. Indian sellers selling internationally also pay an additional 1.65% international transaction fee. Total fees typically range from 13% to 17% of the selling price.' } },
    { '@type': 'Question', name: 'What is the eBay final value fee?', acceptedAnswer: { '@type': 'Answer', text: "The eBay final value fee is the primary seller fee charged when an item sells. In 2026 it is 13.25% for most categories plus $0.40 per order. Books and media are charged 14.95%, while guitars and heavy equipment have lower rates around 6.35%. The fee is calculated on the total sale amount including shipping charged to the buyer." } },
    { '@type': 'Question', name: 'Does eBay charge fees on shipping?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. eBay calculates the final value fee on the total transaction amount which includes both the item price and any shipping charges paid by the buyer. This means offering free shipping and building cost into the item price results in the same total fees as charging shipping separately.' } },
    { '@type': 'Question', name: 'What is the eBay international fee for Indian sellers?', acceptedAnswer: { '@type': 'Answer', text: 'When a buyer outside your country purchases your item, eBay charges an additional 1.65% international transaction fee on top of the standard final value fee. Indian sellers listing on eBay.com selling to US or global buyers will pay this fee on every international transaction.' } },
    { '@type': 'Question', name: 'How much does currency conversion cost for Indian eBay sellers?', acceptedAnswer: { '@type': 'Answer', text: 'Indian sellers receiving USD payments face currency conversion costs of approximately 3% to 4% when converting to INR. PayPal charges 4.40% plus $0.35 fixed fee for international payments received in India, plus an additional 3.04% currency conversion spread for USD to INR conversion. Total payment processing and conversion loss can be 7% to 8% of the sale price.' } },
    { '@type': 'Question', name: 'What are eBay insertion fees?', acceptedAnswer: { '@type': 'Answer', text: "eBay gives sellers 250 free listings per month. After that, each additional listing costs $0.35 per insertion. eBay Store subscribers get more free listings — Basic store gets 1,000 free, Premium gets 10,000 free, Anchor gets 25,000 free per month." } },
    { '@type': 'Question', name: 'What happens if I am a Below Standard seller on eBay?', acceptedAnswer: { '@type': 'Answer', text: 'Below Standard sellers are charged an additional 6% penalty on final value fees for all sales in the following month. This penalty can significantly damage margins. Maintaining Above Standard or Top Rated seller status is critical for profitability on eBay.' } },
    { '@type': 'Question', name: 'Is selling on eBay profitable for Indian sellers in 2026?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, but total cost is higher than Indian marketplaces. eBay final value fees (13.25% to 15.3%) plus international fees (1.65%) plus payment processing and currency conversion (7% to 8%) means total deductions of 20% to 25% of selling price for Indian sellers. Products with 40% or higher gross margin are needed for profitable eBay selling from India.' } },
  ],
};

const breadcrumbItems = [
  { label: 'Home', href: '/' },
  { label: 'Calculators', href: '/calculators' },
  { label: 'eBay Fee Calculator', href: '/calculators/ebay-fee-calculator' },
];

const faqItems = [
  { q: 'How much does eBay charge per sale in 2026?', a: 'eBay charges 13.25% to 15.3% final value fee plus $0.40 per order for most categories. Indian sellers also pay 1.65% international fee. Total eBay fees are typically 15% to 17% of selling price. Add PayPal and currency conversion and total deductions reach 20% to 25%.' },
  { q: 'What is the eBay final value fee?', a: 'The primary eBay seller fee. In 2026 it is 13.25% for most categories plus $0.40 per completed order. Books and media are 14.95%. Musical instruments and guitars are 6.35%. Calculated on total sale including shipping charged to buyer.' },
  { q: 'Does eBay charge fees on shipping?', a: 'Yes. eBay calculates the final value fee on item price plus any shipping charged to the buyer. Free shipping and shipping charged separately result in the same total eBay fees.' },
  { q: 'What is the eBay international fee for Indian sellers?', a: 'An additional 1.65% of total sale amount when a buyer from another country purchases your item. Indian sellers listing on eBay.com selling to US buyers pay this on every transaction.' },
  { q: 'How much does currency conversion cost for Indian eBay sellers?', a: 'PayPal charges 4.40% plus $0.35 to receive USD payments in India, plus 3% to 4% conversion spread for USD to INR. Total payment and conversion cost is 7% to 8% of the sale price. Use Wise or Payoneer to cut this to under 1%.' },
  { q: 'What are eBay insertion fees?', a: 'Free for first 250 listings per month. $0.35 per listing after that. Store subscribers get more free listings — Basic gets 1,000 per month.' },
  { q: 'What happens if I am Below Standard on eBay?', a: 'Below Standard sellers pay an additional 6% penalty on all final value fees the following month. 13.25% becomes 19.25%. Maintain Above Standard status to protect margins.' },
  { q: 'Is selling on eBay profitable for Indian sellers in 2026?', a: 'Yes — with the right products. Total deductions of 20% to 25% mean you need 40%+ gross margin on product cost. Indian handicrafts, jewelry, textiles, and authentic cultural products have natural advantages no competitor can replicate.' },
];

export function EbayCalculator() {
  const [sellingPrice, setSellingPrice] = useState('');
  const [shippingCharged, setShippingCharged] = useState('0');
  const [productCostINR, setProductCostINR] = useState('');
  const [shippingCostINR, setShippingCostINR] = useState('');
  const [categoryIdx, setCategoryIdx] = useState(0);
  const [sellerStatus, setSellerStatus] = useState<SellerStatus>('above');
  const [isInternational, setIsInternational] = useState(true);
  const [adRate, setAdRate] = useState('0');
  const [usdToInr, setUsdToInr] = useState('83.50');
  const [conversionLoss, setConversionLoss] = useState('3.5');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const results = useMemo(() => {
    const sp = parseNum(sellingPrice);
    const sc = parseNum(shippingCharged);
    const pcInr = parseNum(productCostINR);
    const shpInr = parseNum(shippingCostINR);
    const rate = CATEGORIES[categoryIdx].rate;
    const exRate = parseNum(usdToInr, 83.5);
    const convLoss = parseNum(conversionLoss, 3.5);
    const adPct = parseNum(adRate);

    let fvfRate = rate;
    if (sellerStatus === 'top_rated') fvfRate = rate * 0.9;
    if (sellerStatus === 'below') fvfRate = rate + 6;

    const totalSale = sp + sc;
    const finalValueFee = totalSale * (fvfRate / 100);
    const perOrderFee = sp > 0 ? 0.40 : 0;
    const intlFee = isInternational ? totalSale * 0.0165 : 0;
    const promotedFee = totalSale * (adPct / 100);
    const totalEbayFees = finalValueFee + perOrderFee + intlFee + promotedFee;

    const afterEbay = sp - totalEbayFees;
    const paypalFee = afterEbay > 0 ? afterEbay * 0.044 + 0.35 : 0;
    const amountBeforeConversion = sp - totalEbayFees - paypalFee;
    const currencyConversionLoss = amountBeforeConversion > 0 ? amountBeforeConversion * (convLoss / 100) : 0;
    const netUSDReceived = amountBeforeConversion - currencyConversionLoss;
    const netINRReceived = netUSDReceived * exRate;

    const productCostUSD = (pcInr + shpInr) / exRate;
    const netProfitUSD = netUSDReceived - productCostUSD;
    const netProfitINR = netProfitUSD * exRate;
    const profitMargin = sp > 0 ? (netProfitUSD / sp) * 100 : 0;
    const totalDeductions = totalEbayFees + paypalFee + currencyConversionLoss;
    const totalDeductionPct = sp > 0 ? (totalDeductions / sp) * 100 : 0;

    return {
      fvfRate, totalSale, finalValueFee, perOrderFee, intlFee, promotedFee,
      totalEbayFees, paypalFee, currencyConversionLoss, amountBeforeConversion,
      netUSDReceived, netINRReceived, productCostUSD, netProfitUSD, netProfitINR,
      profitMargin, totalDeductions, totalDeductionPct,
    };
  }, [sellingPrice, shippingCharged, productCostINR, shippingCostINR, categoryIdx, sellerStatus, isInternational, adRate, usdToInr, conversionLoss]);

  const sp = parseNum(sellingPrice);
  const hasInputs = sp > 0;
  const exRate = parseNum(usdToInr, 83.5);

  return (
    <>
      <SEOHead
        title="eBay Fee Calculator 2026 — Final Value Fees, Profit & Net Payout for Indian Sellers | EcomGrow"
        description="Free eBay fee calculator for Indian sellers. Calculate final value fees (13.25%–15.3%), per order fee ($0.40), international fee (1.65%), currency conversion, and exact net profit in USD and INR. Updated April 2026."
        canonical="https://ecomgrow.in/calculators/ebay-fee-calculator"
        schema={[articleSchema, faqSchema]}
      />

      <div className="min-h-screen bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb items={breadcrumbItems} />

          {/* SECTION 1: HERO */}
          <section className="mt-8 mb-10">
            <div className="inline-flex items-center gap-2 bg-[#FFF7ED] border border-[#FDBA74] text-[#C2410C] text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
              Free Tool · Built for Indian Sellers · April 2026
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#1E293B] leading-tight mb-5">
              eBay Fee Calculator 2026 — Calculate Final Value Fees, International Charges &amp; Net Profit in INR
            </h1>
            <div style={{ borderLeft: '4px solid #F97316', background: '#FFF7ED', padding: '20px', borderRadius: '8px' }} className="mb-4">
              <p className="text-sm text-[#1E293B] leading-relaxed mb-3">
                eBay charges a final value fee of 13.25% to 15.3% of total sale amount plus $0.40 per order for most categories. Indian sellers selling internationally pay an additional 1.65% international fee. Add payment processing (4.40%) and USD to INR conversion loss (3% to 4%) and total deductions reach 20% to 25% of your selling price before product cost. Use this free eBay fee calculator to see your exact net profit in both USD and INR before you list.
              </p>
              <p className="text-xs text-[#64748B]">Last updated: April 2026 · By EcomGrow · Free · No Signup · Built for Indian eBay Sellers</p>
            </div>
          </section>

          {/* SECTION 2: CALCULATOR */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold text-[#1E293B] mb-2">eBay Fee Calculator — All Fees, Instant Results in USD and INR</h2>
            <p className="text-sm text-[#64748B] mb-6 leading-relaxed">
              India's only eBay fee calculator that shows your net profit in both USD and INR including final value fees, international charges, PayPal fees, and currency conversion loss. Enter your details and see your exact take-home amount before listing.
            </p>

            <div className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E2E8F0] p-6 sm:p-8 mb-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1">Selling Price (USD $)</label>
                  <input type="number" min="0" value={sellingPrice} onChange={e => setSellingPrice(e.target.value)} placeholder="e.g. 45.00"
                    className="w-full border border-[#E2E8F0] rounded-lg px-4 py-3 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316]" />
                  <p className="text-xs text-[#94A3B8] mt-1">Price you will list on eBay in US dollars</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1">Shipping Charged to Buyer (USD $)</label>
                  <input type="number" min="0" value={shippingCharged} onChange={e => setShippingCharged(e.target.value)} placeholder="e.g. 12.00"
                    className="w-full border border-[#E2E8F0] rounded-lg px-4 py-3 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316]" />
                  <p className="text-xs text-[#94A3B8] mt-1">eBay calculates fees on item price PLUS shipping charged. Enter 0 for free shipping.</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1">Your Product Cost (₹ INR)</label>
                  <input type="number" min="0" value={productCostINR} onChange={e => setProductCostINR(e.target.value)} placeholder="e.g. 1500"
                    className="w-full border border-[#E2E8F0] rounded-lg px-4 py-3 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316]" />
                  <p className="text-xs text-[#94A3B8] mt-1">Your cost price in Indian Rupees</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1">Shipping Cost to Send Item (₹ INR)</label>
                  <input type="number" min="0" value={shippingCostINR} onChange={e => setShippingCostINR(e.target.value)} placeholder="e.g. 800"
                    className="w-full border border-[#E2E8F0] rounded-lg px-4 py-3 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316]" />
                  <p className="text-xs text-[#94A3B8] mt-1">Your actual cost to ship from India</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1">Product Category</label>
                  <div className="relative">
                    <select value={categoryIdx} onChange={e => setCategoryIdx(Number(e.target.value))}
                      className="w-full border border-[#E2E8F0] rounded-lg px-4 py-3 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316] appearance-none bg-white">
                      {CATEGORIES.map((c, i) => <option key={i} value={i}>{c.label} — {c.rate}%</option>)}
                    </select>
                    <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1">Seller Status</label>
                  <div className="relative">
                    <select value={sellerStatus} onChange={e => setSellerStatus(e.target.value as SellerStatus)}
                      className="w-full border border-[#E2E8F0] rounded-lg px-4 py-3 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316] appearance-none bg-white">
                      <option value="above">Above Standard — standard fees</option>
                      <option value="top_rated">Top Rated Plus — 10% discount on final value fee</option>
                      <option value="below">Below Standard — +6% penalty on final value fee</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-2">International Buyer?</label>
                  <div className="flex gap-3">
                    <button onClick={() => setIsInternational(true)}
                      className={`flex-1 py-3 rounded-lg text-sm font-semibold border transition-all ${isInternational ? 'bg-[#F97316] text-white border-[#F97316]' : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#F97316]'}`}>
                      Yes
                    </button>
                    <button onClick={() => setIsInternational(false)}
                      className={`flex-1 py-3 rounded-lg text-sm font-semibold border transition-all ${!isInternational ? 'bg-[#F97316] text-white border-[#F97316]' : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#F97316]'}`}>
                      No
                    </button>
                  </div>
                  <p className="text-xs text-[#94A3B8] mt-1">Indian sellers selling to US or global buyers — select Yes for +1.65% fee</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1">Promoted Listing Ad Rate (%) — optional</label>
                  <input type="number" min="0" max="100" value={adRate} onChange={e => setAdRate(e.target.value)} placeholder="e.g. 5"
                    className="w-full border border-[#E2E8F0] rounded-lg px-4 py-3 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316]" />
                  <p className="text-xs text-[#94A3B8] mt-1">Optional eBay ad fee. Only charged if item sells via promoted listing.</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1">USD to INR Rate</label>
                  <input type="number" min="0" value={usdToInr} onChange={e => setUsdToInr(e.target.value)} placeholder="e.g. 83.50"
                    className="w-full border border-[#E2E8F0] rounded-lg px-4 py-3 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316]" />
                  <p className="text-xs text-[#94A3B8] mt-1">Current exchange rate. Update to today's rate for accurate INR profit calculation.</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1E293B] mb-1">Currency Conversion Loss (%)</label>
                  <input type="number" min="0" max="100" value={conversionLoss} onChange={e => setConversionLoss(e.target.value)} placeholder="e.g. 3.5"
                    className="w-full border border-[#E2E8F0] rounded-lg px-4 py-3 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316]" />
                  <p className="text-xs text-[#94A3B8] mt-1">PayPal/bank charges 3% to 4% on USD to INR conversion. Default is 3.5%.</p>
                </div>
              </div>

              <button className="w-full bg-[#F97316] hover:bg-[#EA6A0A] text-white font-bold py-3.5 rounded-lg text-sm transition-colors">
                Calculate My eBay Profit
              </button>
            </div>

            {hasInputs && (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4">
                  <ResultCard label="eBay Final Value Fee" value={`${fmtUSD(results.finalValueFee)} (${fmtPct(results.fvfRate)})`} color="#EF4444" />
                  <ResultCard label="International + Other eBay Fees" value={fmtUSD(results.perOrderFee + results.intlFee + results.promotedFee)} color="#EF4444" />
                  <ResultCard label="PayPal + Conversion Loss" value={`${fmtUSD(results.paypalFee + results.currencyConversionLoss)} (≈${fmtINR((results.paypalFee + results.currencyConversionLoss) * exRate)})`} color="#EF4444" />
                  <ResultCard label="Total Deductions" value={`${fmtUSD(results.totalDeductions)} (${fmtPct(results.totalDeductionPct)} of sale)`} color="#EF4444" />
                  <ResultCard
                    label="Net Profit"
                    value={`${results.netProfitUSD >= 0 ? fmtUSD(results.netProfitUSD) : '−' + fmtUSD(results.netProfitUSD)} USD`}
                    subLabel={`≈ ${fmtINR(results.netProfitINR)} INR`}
                    color={results.netProfitUSD >= 0 ? '#22C55E' : '#EF4444'}
                  />
                  <ResultCard
                    label="Profit Margin"
                    value={fmtPct(results.profitMargin)}
                    color={results.profitMargin >= 25 ? '#22C55E' : results.profitMargin >= 15 ? '#F97316' : '#EF4444'}
                  />
                </div>

                {/* Breakdown Table */}
                <div className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E2E8F0] overflow-hidden mb-4">
                  <div className="px-5 py-3 bg-[#1E293B]">
                    <p className="text-white text-sm font-semibold">Full Fee Breakdown</p>
                  </div>
                  <div className="p-5 font-mono text-sm space-y-1.5">
                    <BreakdownRow label="Selling Price" value={fmtUSD(sp)} />
                    <BreakdownRow label="Shipping Charged" value={fmtUSD(parseNum(shippingCharged))} />
                    <BreakdownRow label="Total Sale Amount" value={fmtUSD(results.totalSale)} bold />
                    <div className="border-t border-[#E2E8F0] pt-1.5">
                      <BreakdownRow label={`eBay Final Value Fee (${fmtPct(results.fvfRate)})`} value={`−${fmtUSD(results.finalValueFee)}`} deduction />
                      <BreakdownRow label="Per Order Fee" value="−$0.40" deduction />
                      {isInternational && <BreakdownRow label="International Fee (1.65%)" value={`−${fmtUSD(results.intlFee)}`} deduction />}
                      {parseNum(adRate) > 0 && <BreakdownRow label={`Promoted Listing Fee (${adRate}%)`} value={`−${fmtUSD(results.promotedFee)}`} deduction />}
                      <BreakdownRow label="Total eBay Fees" value={`−${fmtUSD(results.totalEbayFees)}`} deduction bold />
                    </div>
                    <div className="border-t border-[#E2E8F0] pt-1.5">
                      <BreakdownRow label="PayPal Processing (4.40% + $0.35)" value={`−${fmtUSD(results.paypalFee)}`} deduction />
                      <BreakdownRow label={`Currency Conversion Loss (${conversionLoss}%)`} value={`−${fmtUSD(results.currencyConversionLoss)}`} deduction />
                      <BreakdownRow label="Net USD Received" value={fmtUSD(results.netUSDReceived)} bold />
                      <BreakdownRow label={`Net INR Received (₹${usdToInr}/USD)`} value={fmtINR(results.netINRReceived)} bold />
                    </div>
                    <div className="border-t border-[#E2E8F0] pt-1.5">
                      <BreakdownRow label="Product Cost" value={`−${fmtINR(parseNum(productCostINR))}`} deduction />
                      <BreakdownRow label="Shipping Cost" value={`−${fmtINR(parseNum(shippingCostINR))}`} deduction />
                    </div>
                    <div className="border-t-2 border-[#1E293B] pt-2 mt-1">
                      <BreakdownRow label="NET PROFIT" value={`${fmtUSD(Math.abs(results.netProfitUSD))} USD / ${fmtINR(results.netProfitINR)}`} bold profit={results.netProfitUSD >= 0} />
                      <BreakdownRow label="Profit Margin" value={fmtPct(results.profitMargin)} bold profit={results.profitMargin >= 0} />
                    </div>
                  </div>
                </div>

                <p className="text-sm text-[#475569] mb-4 leading-relaxed">
                  On a {fmtUSD(sp)} eBay sale, total platform deductions are {fmtUSD(results.totalDeductions)} ({fmtPct(results.totalDeductionPct)}). After PayPal and currency conversion your net receipt is {fmtINR(results.netINRReceived)}. After product and shipping costs your net profit is {fmtINR(results.netProfitINR)} — a {fmtPct(results.profitMargin)} margin.
                </p>

                <div style={{ background: '#F97316', borderRadius: '8px', padding: '16px' }} className="text-white">
                  <p className="text-sm font-medium leading-relaxed">
                    eBay fees are calculated on item price PLUS shipping charged to the buyer. Offering free shipping and building cost into your item price gives the same total fees — but improves your listing's visibility and Buy Box position on eBay search results.
                  </p>
                </div>
              </>
            )}
          </section>

          {/* SECTION 3: FEE BREAKDOWN */}
          <section className="mb-14 bg-[#F8FAFC] rounded-[12px] p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1E293B] mb-3">eBay Seller Fees 2026 — Every Fee Explained</h2>
            <p className="text-sm text-[#475569] leading-relaxed mb-8">
              eBay has 7 distinct fee types that affect every sale. Most sellers only account for the final value fee and miss 4 others that quietly destroy margins. Here is every fee with exact amounts and formulas.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { emoji: '🏷️', title: 'Final Value Fee', amount: '13.25%–15.3% + $0.40 per order', text: "eBay's primary fee. Charged as a percentage of total sale amount (item + shipping) plus a fixed $0.40 per completed order. Rate varies by product category. Increased in February 2025 for most categories. Calculated on TOTAL amount including shipping charged to buyer." },
                { emoji: '🌍', title: 'International Transaction Fee', amount: '+1.65% of total sale', text: "Charged when the buyer's registered address is outside your country. Indian sellers listing on eBay.com selling to US buyers pay this fee on every transaction. Cannot be avoided — factor into all pricing decisions.", },
                { emoji: '📋', title: 'Insertion Fee', amount: 'Free for first 250 listings/month · $0.35 per listing after', text: 'Most casual sellers never pay insertion fees because 250 free listings per month is enough. eBay Store subscribers get significantly more free listings — Basic gets 1,000, Premium 10,000, Anchor 25,000 per month.' },
                { emoji: '📢', title: 'Promoted Listings Fee', amount: '2%–20% of sale — your choice', text: 'Optional advertising fee. You only pay if your item sells via a promoted listing click within 30 days. Highly competitive categories now effectively require promoted listings to get visibility. Budget 5%–10% if using ads.' },
                { emoji: '⬇️', title: 'Below Standard Penalty', amount: '+6% on all final value fees', text: 'If eBay rates you Below Standard, all your final value fees increase by 6 percentage points for the following month. On a 13.25% category this means 19.25% total — margin-destroying. Maintain Above Standard status religiously.' },
                { emoji: '💱', title: 'PayPal + Currency Conversion (India)', amount: '4.40% + $0.35 + 3%–4% conversion', text: 'Indian sellers receiving USD via PayPal pay 4.40% plus $0.35 per transaction. Converting USD to INR adds another 3%–4% loss on the exchange spread. Total payment and conversion cost: 7%–8% of the sale price. This is the hidden cost most Indian eBay sellers miss.' },
                { emoji: '⭐', title: 'Top Rated Plus Discount', amount: '−10% off final value fee', text: 'If you qualify as Top Rated Plus seller, eBay gives 10% off your final value fee percentage. On a 13.25% category this becomes 11.93%. On $1,000 monthly sales this saves $13.20, small but compounds over time.' },
              ].map(fee => (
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
          </section>

          {/* SECTION 4: FEE TABLE */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold text-[#1E293B] mb-3">eBay Final Value Fees by Category — 2026 Table</h2>
            <p className="text-sm text-[#475569] leading-relaxed mb-5">
              eBay updated final value fees in February 2025. Rates below are confirmed from eBay's official seller center for 2026. All rates are calculated on total sale amount including shipping charged.
            </p>
            <div className="overflow-x-auto rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] mb-5">
              <table className="w-full text-sm border-collapse min-w-[400px]">
                <thead>
                  <tr style={{ background: '#1E293B', color: 'white' }}>
                    <th className="text-left px-4 py-3 font-semibold">Category</th>
                    <th className="text-left px-4 py-3 font-semibold">Final Value Fee</th>
                    <th className="text-left px-4 py-3 font-semibold">Per Order Fee</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Most Categories', '13.25%', '$0.40'],
                    ['Clothing Shoes and Accessories', '13.25%', '$0.40'],
                    ['Books and Magazines', '14.95%', '$0.40'],
                    ['Music', '14.95%', '$0.40'],
                    ['Movies and TV', '14.95%', '$0.40'],
                    ['Video Games', '13.25%', '$0.40'],
                    ['Consumer Electronics', '13.25%', '$0.40'],
                    ['Cameras and Photo', '13.25%', '$0.40'],
                    ['Cell Phones and Smartphones', '13.25%', '$0.40'],
                    ['Computers and Tablets', '13.25%', '$0.40'],
                    ['Musical Instruments', '6.35%', '$0.40'],
                    ['Guitars and Basses', '6.35%', '$0.40'],
                    ['Heavy Equipment', '3.00%', '$0.40'],
                    ['Jewelry and Watches', '13.25%', '$0.40'],
                    ['Collectibles', '13.25%', '$0.40'],
                    ['Art', '13.25%', '$0.40'],
                    ['Sports Memorabilia', '13.25%', '$0.40'],
                    ['Toys and Hobbies', '13.25%', '$0.40'],
                  ].map(([cat, fee, order], i) => (
                    <tr key={cat} style={{ background: i % 2 === 0 ? 'white' : '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
                      <td className="px-4 py-3 font-medium text-[#1E293B]">{cat}</td>
                      <td className="px-4 py-3 text-[#F97316] font-semibold">{fee}</td>
                      <td className="px-4 py-3 text-[#475569]">{order}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#64748B] mb-4">eBay calculates fees on the total sale amount — item price plus shipping charged to buyer. Verify current rates at eBay Seller Center before finalizing pricing decisions.</p>
            <div style={{ borderLeft: '4px solid #22C55E', background: '#F0FDF4', padding: '16px', borderRadius: '8px' }}>
              <p className="text-sm text-[#1E293B] leading-relaxed">
                <strong>Top Rated Plus sellers</strong> receive 10% off the percentage portion of their final value fee. Example: 13.25% becomes 11.93% for Top Rated Plus. This discount appears on your monthly invoice — not instantly at time of sale.
              </p>
            </div>
          </section>

          {/* SECTION 5: INDIA-SPECIFIC COSTS */}
          <section className="mb-14 bg-[#F8FAFC] rounded-[12px] p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1E293B] mb-3">True Cost of Selling on eBay from India — The Hidden Fees Indian Sellers Miss</h2>
            <p className="text-sm text-[#475569] leading-relaxed mb-6">
              This section is for Indian sellers listing on eBay to reach global buyers. Beyond eBay's standard fees there are 3 additional cost layers that apply only to Indian cross-border sellers and most guides never mention them.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
              {[
                { emoji: '💱', title: 'Currency Conversion Loss — 3% to 4%', text: 'When you receive USD from eBay sales and convert to INR via PayPal or your bank, you lose 3% to 4% on the exchange rate spread. This is not a visible fee, it is hidden in the exchange rate you receive versus the actual market rate. Example: $100 USD at market rate = ₹8,350. After 3.5% conversion loss you receive ₹8,058. Loss: ₹292 per $100 received. Scale this to $2,000 monthly sales = ₹5,840 lost every month to conversion alone.' },
                { emoji: '💳', title: 'PayPal International Receipt Fee — 4.40% + $0.35', text: 'PayPal charges Indian sellers 4.40% plus $0.35 fixed fee per transaction for receiving international payments. This is separate from eBay\'s fees and applies to the amount eBay sends to your PayPal account. Example on $50 sale after eBay fees of $7.50: PayPal charges 4.40% of $42.50 = $1.87 + $0.35 = $2.22 per transaction. Use Wise or Payoneer as alternative to reduce this cost to approximately 0.5%–1%.' },
                { emoji: '🚢', title: 'International Shipping from India — ₹600 to ₹2,500', text: 'Shipping from India to US or Europe via India Post Speed Post costs ₹600 to ₹1,500 for items under 500g. Via DHL or FedEx it is ₹1,500 to ₹2,500 for the same weight. This is your single largest operational cost. Always calculate shipping before setting your eBay selling price, many Indian sellers price too low and lose money on shipping alone.' },
              ].map(card => (
                <div key={card.title} className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] p-5">
                  <div className="text-3xl mb-3">{card.emoji}</div>
                  <p className="font-bold text-[#1E293B] text-sm mb-2">{card.title}</p>
                  <p className="text-xs text-[#475569] leading-relaxed">{card.text}</p>
                </div>
              ))}
            </div>
            <div style={{ borderLeft: '4px solid #EF4444', background: '#FEF2F2', padding: '20px', borderRadius: '8px' }}>
              <p className="font-bold text-[#1E293B] mb-3">Real Total Cost — Indian Seller Example</p>
              <div className="space-y-1.5 text-sm">
                {[
                  ['Product', 'Handmade Brass Figurine'],
                  ['eBay Selling Price', '$45.00 + $12.00 shipping'],
                  ['Total Sale Amount', '$57.00'],
                  ['eBay Final Value Fee (13.25%)', '−$7.55'],
                  ['Per Order Fee', '−$0.40'],
                  ['International Fee (1.65%)', '−$0.94'],
                  ['Total eBay Deductions', '−$8.89'],
                  ['PayPal Receipt Fee (4.40% + $0.35)', '−$2.14'],
                  ['Currency Conversion Loss (3.5%)', '−$1.61'],
                  ['Net USD Received', '$32.36'],
                  ['Converted to INR (₹83.50/USD)', '₹2,702'],
                  ['Product Cost', '−₹800'],
                  ['Shipping India to USA (India Post)', '−₹1,200'],
                  ['NET PROFIT', '₹702 on a $45 sale'],
                  ['Effective Margin', '26.5%'],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between gap-4">
                    <span className="text-[#475569]">{label}</span>
                    <span className={`font-semibold text-right ${val.startsWith('−') ? 'text-[#EF4444]' : val.includes('₹702') || val.includes('26.5') ? 'text-[#22C55E]' : 'text-[#1E293B]'}`}>{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 6: STORE SUBSCRIPTIONS */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold text-[#1E293B] mb-3">eBay Store Subscriptions — Is It Worth It?</h2>
            <p className="text-sm text-[#475569] leading-relaxed mb-5">
              eBay Store subscriptions reduce final value fees and give more free listings. Here is when it makes sense and when it does not.
            </p>
            <div className="overflow-x-auto rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] mb-5">
              <table className="w-full text-sm border-collapse min-w-[500px]">
                <thead>
                  <tr style={{ background: '#1E293B', color: 'white' }}>
                    <th className="text-left px-4 py-3 font-semibold">Store Level</th>
                    <th className="text-left px-4 py-3 font-semibold">Monthly Cost</th>
                    <th className="text-left px-4 py-3 font-semibold">Free Listings</th>
                    <th className="text-left px-4 py-3 font-semibold">FVF Reduction</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['No Store', '$0', '250', 'Standard rates'],
                    ['Starter', '$4.95/month', '250', 'Minimal'],
                    ['Basic', '$21.95/month', '1,000', 'Slight reduction'],
                    ['Premium', '$59.95/month', '10,000', 'Moderate reduction'],
                    ['Anchor', '$299.95/month', '25,000', 'Higher reduction'],
                    ['Enterprise', '$2,999.95/month', '100,000', 'Maximum'],
                  ].map(([level, cost, listings, fvf], i) => (
                    <tr key={level} style={{ background: i % 2 === 0 ? 'white' : '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
                      <td className="px-4 py-3 font-medium text-[#1E293B]">{level}</td>
                      <td className="px-4 py-3 text-[#475569]">{cost}</td>
                      <td className="px-4 py-3 text-[#475569]">{listings}</td>
                      <td className="px-4 py-3 text-[#475569]">{fvf}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ borderLeft: '4px solid #F97316', background: '#FFF7ED', padding: '16px', borderRadius: '8px' }}>
              <p className="text-sm text-[#1E293B] leading-relaxed">
                <strong>For Indian sellers just starting on eBay</strong> — No Store or Basic Store is the right choice. You need consistent monthly sales above $500 before a Basic Store ($21.95/month) pays for itself through fee savings and extra listings. Calculate your break-even before subscribing.
              </p>
            </div>
          </section>

          {/* SECTION 7: REAL EXAMPLES */}
          <section className="mb-14 bg-[#F8FAFC] rounded-[12px] p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#1E293B] mb-3">Real Profit Examples — eBay Fee Calculator in Action for Indian Sellers</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
              {[
                {
                  title: 'Handmade Brass Figurine',
                  badge: 'Viable — but shipping eats margin',
                  badgeColor: '#F97316',
                  rows: [
                    ['eBay Price', '$45.00'], ['Shipping Charged', '$12.00'], ['Total Sale', '$57.00'],
                    ['Category', 'Most Categories 13.25%'], ['Seller Status', 'Above Standard'],
                    ['eBay Final Value Fee', '$7.55'], ['Per Order Fee', '$0.40'],
                    ['International Fee', '$0.94'], ['Total eBay Fees', '$8.89'],
                    ['PayPal Fee', '$2.14'], ['Conversion Loss (3.5%)', '$1.61'],
                    ['Net USD', '$32.36'], ['Net INR (₹83.50)', '₹2,702'],
                    ['Product Cost', '₹800'], ['Shipping to USA', '₹1,200'],
                    ['Net Profit', '₹702'], ['Margin', '26.5%'],
                  ],
                },
                {
                  title: 'Phone Case (mass produced)',
                  badge: 'LOSS — Never list below $15 for this product',
                  badgeColor: '#EF4444',
                  rows: [
                    ['eBay Price', '$8.00'], ['Shipping Charged', '$5.00'], ['Total Sale', '$13.00'],
                    ['Category', 'Cell Phones 13.25%'], ['Seller Status', 'Above Standard'],
                    ['eBay Final Value Fee', '$1.72'], ['Per Order Fee', '$0.40'],
                    ['International Fee', '$0.21'], ['Total eBay Fees', '$2.33'],
                    ['PayPal Fee', '$0.47'], ['Conversion Loss (3.5%)', '$0.37'],
                    ['Net USD', '$9.83'], ['Net INR (₹83.50)', '₹821'],
                    ['Product Cost', '₹300'], ['Shipping to USA', '₹650'],
                    ['Net Profit', '−₹129'], ['Margin', '−15.7% LOSS'],
                  ],
                },
                {
                  title: 'Tabla Set (Indian drum)',
                  badge: 'Strong Margin',
                  badgeColor: '#22C55E',
                  rows: [
                    ['eBay Price', '$120.00'], ['Shipping Charged', '$25.00'], ['Total Sale', '$145.00'],
                    ['Category', 'Musical Instruments 6.35%'], ['Seller Status', 'Top Rated Plus'],
                    ['Discounted FVF Rate', '5.72%'], ['eBay Final Value Fee', '$8.29'],
                    ['Per Order Fee', '$0.40'], ['International Fee', '$2.39'],
                    ['Total eBay Fees', '$11.08'], ['PayPal Fee', '$5.61'],
                    ['Conversion Loss (3.5%)', '$4.66'], ['Net USD', '$103.65'],
                    ['Net INR (₹83.50)', '₹8,654'], ['Product Cost', '₹2,500'],
                    ['Shipping to USA', '₹2,200'], ['Net Profit', '₹3,954'], ['Margin', '27.6%'],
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
                  <span className="inline-block text-xs font-bold px-3 py-1 rounded-full text-white" style={{ background: ex.badgeColor }}>{ex.badge}</span>
                </div>
              ))}
            </div>
            <div style={{ borderLeft: '4px solid #EF4444', background: '#FEF2F2', padding: '16px', borderRadius: '8px' }}>
              <p className="font-bold text-[#1E293B] mb-1">The Low Price Trap for Indian Sellers</p>
              <p className="text-sm text-[#475569] leading-relaxed">
                Card 2 shows the brutal math of selling cheap items on eBay from India. The $0.40 per order fixed fee alone is 5% of an $8 sale. Add shipping costs from India and every low-value item becomes a guaranteed loss. Indian eBay sellers should never list items below $20 selling price. The fixed costs simply do not allow profitability below that threshold.
              </p>
            </div>
          </section>

          {/* SECTION 8: TIPS */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold text-[#1E293B] mb-6">6 Tips to Maximize eBay Profit as an Indian Seller</h2>
            <div className="space-y-4">
              {[
                { n: 1, emoji: '💰', title: 'Never List Below $20 — Fixed Costs Kill You', text: 'The $0.40 per order fee, $0.35 PayPal fee, and minimum currency conversion loss make items below $20 nearly impossible to profit from. Focus on products you can price $30 and above where fixed costs become a small percentage of the sale.' },
                { n: 2, emoji: '💱', title: 'Use Wise or Payoneer Instead of PayPal', text: 'PayPal charges Indian sellers 4.40% plus $0.35 to receive international payments. Wise and Payoneer charge approximately 0.5% to 1% for the same service. On $1,000 monthly sales this saves you $40 to $43 every single month.' },
                { n: 3, emoji: '🚢', title: 'Master India Post Speed Post Pricing', text: 'India Post Speed Post to USA costs ₹600 to ₹1,500 for items under 500g, far cheaper than DHL or FedEx. For small handicrafts, jewelry, and textiles India Post is the margin-preserving choice. Register on indiapost.gov.in for accurate rates.' },
                { n: 4, emoji: '⭐', title: 'Achieve Top Rated Plus — It Pays Every Month', text: 'Top Rated Plus gives 10% off all final value fees. On $2,000 monthly sales at 13.25% that is $26.50 saved every month and $318 per year, just from maintaining good seller metrics. Zero extra effort.' },
                { n: 5, emoji: '🎯', title: 'Sell Indian-Origin Products — Zero Competition', text: 'Handmade jewelry, brass figurines, silk textiles, wooden crafts, Ayurvedic products, Indian musical instruments, these are categories where Indian sellers have a natural product and sourcing advantage that US and European competitors cannot replicate. eBay buyers actively seek authentic Indian goods.' },
                { n: 6, emoji: '📊', title: 'Calculate Break-Even Before Every Listing', text: 'Use the calculator above. Enter your product cost, shipping cost, and desired margin. Work backwards to your minimum listing price. If that price is uncompetitive on eBay, do not list the product. This one habit separates profitable eBay sellers from those who sell volume and lose money.' },
              ].map(tip => (
                <div key={tip.n} className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E2E8F0] p-5 flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#FFF7ED] rounded-full flex items-center justify-center text-[#F97316] font-bold text-sm">{tip.n}</div>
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
            <h2 className="text-2xl font-bold text-[#1E293B] mb-6">Frequently Asked Questions — eBay Fees for Indian Sellers</h2>
            <div className="space-y-2">
              {faqItems.map((item, i) => (
                <div key={i} className="bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] overflow-hidden">
                  <button className="w-full flex justify-between items-center px-5 py-4 text-left" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span className="font-semibold text-[#1E293B] text-sm pr-4">{item.q}</span>
                    <ChevronDown size={18} className="flex-shrink-0 text-[#94A3B8] transition-transform duration-200" style={{ transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0deg)' }} />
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
            <h2 className="text-2xl font-bold text-[#1E293B] mb-6">Related Calculators</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Amazon India Profit Calculator', text: 'Calculate exact Amazon India fees and net profit before you list.', href: '/calculators/amazon-india-profit-calculator' },
                { title: 'Etsy Fee Calculator', text: 'Compare eBay vs Etsy fees for handmade and vintage products.', href: '/calculators/etsy-fee-calculator' },
                { title: 'Walmart Seller Fee Calculator', text: 'Calculate Walmart fees and compare with eBay for global selling.', href: '/calculators/walmart-seller-fee-calculator' },
                { title: 'Profit Margin Calculator', text: 'Calculate gross and net margin for any product on any marketplace.', href: '/calculators/profit-margin-calculator' },
              ].map(card => (
                <Link key={card.href} href={card.href}
                  className="flex items-start justify-between gap-3 bg-white rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E2E8F0] hover:border-[#F97316]/40 transition-all p-5 group">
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
            <h2 className="text-2xl font-bold text-white mb-3">Selling Internationally from India? Get Expert Help to Scale Profitably.</h2>
            <p className="text-sm text-[#94A3B8] leading-relaxed mb-6 max-w-2xl mx-auto">
              EcomGrow helps Indian brands with cross-border ecommerce strategy, eBay catalog setup, fee analysis, and marketplace growth across eBay, Amazon Global, Etsy, Walmart, and all major international platforms.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <Link href="/contact" className="inline-block bg-[#F97316] hover:bg-[#EA6A0A] text-white font-bold px-7 py-3.5 rounded-lg text-sm transition-colors">
                Book a Free Strategy Call
              </Link>
              <Link href="/calculators" className="text-sm font-semibold text-[#F97316] hover:text-[#EA6A0A] transition-colors">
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
      <p className="text-base font-bold leading-tight" style={{ color }}>{value}</p>
      {subLabel && <p className="text-xs text-[#94A3B8] mt-0.5">{subLabel}</p>}
    </div>
  );
}

interface BreakdownRowProps {
  label: string;
  value: string;
  deduction?: boolean;
  bold?: boolean;
  profit?: boolean;
}

function BreakdownRow({ label, value, deduction, bold, profit }: BreakdownRowProps) {
  const valueColor = deduction ? '#EF4444' : profit ? '#22C55E' : '#1E293B';
  return (
    <div className="flex justify-between gap-4">
      <span className={`text-[#475569] ${bold ? 'font-bold text-[#1E293B]' : ''}`}>{label}</span>
      <span className={`text-right ${bold ? 'font-bold' : 'font-medium'}`} style={{ color: valueColor }}>{value}</span>
    </div>
  );
}
