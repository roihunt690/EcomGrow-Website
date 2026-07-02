import { useState, useMemo, useCallback } from 'react';
import { Receipt, RotateCcw, Copy, Check, ArrowRight, Info } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';

type Mode = 'add' | 'remove';

const GST_RATES = [0, 5, 12, 18, 28] as const;

interface Results {
  basePrice: number;
  gstAmount: number;
  finalPrice: number;
}

function compute(price: number, rate: number, mode: Mode): Results {
  if (price <= 0 || rate < 0) return { basePrice: 0, gstAmount: 0, finalPrice: 0 };
  if (mode === 'add') {
    const gstAmount = price * (rate / 100);
    return { basePrice: price, gstAmount, finalPrice: price + gstAmount };
  } else {
    const basePrice = price / (1 + rate / 100);
    const gstAmount = price - basePrice;
    return { basePrice, gstAmount, finalPrice: price };
  }
}

function fmt(n: number) {
  return n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

const QUICK_EXAMPLES = [
  { price: 1000, rate: 18, label: '₹1,000 + 18% GST' },
  { price: 2000, rate: 12, label: '₹2,000 + 12% GST' },
  { price: 500, rate: 5, label: '₹500 + 5% GST' },
];

const GST_RATES_TABLE = [
  { category: 'Clothing & Apparel (≤₹1000)', rate: '5%' },
  { category: 'Clothing & Apparel (>₹1000)', rate: '12%' },
  { category: 'Footwear (≤₹1000)', rate: '5%' },
  { category: 'Footwear (>₹1000)', rate: '18%' },
  { category: 'Cosmetics & Beauty Products', rate: '18%' },
  { category: 'Electronics & Gadgets', rate: '18%' },
  { category: 'Mobile Phones', rate: '12%' },
  { category: 'Books & Printed Materials', rate: '0%' },
  { category: 'Packaged Food & Snacks', rate: '5–12%' },
  { category: 'Kitchen Appliances', rate: '18%' },
  { category: 'Luxury Goods & Watches', rate: '28%' },
  { category: 'Aerated Drinks', rate: '28%' },
];

const FAQ_ITEMS = [
  {
    question: 'What is GST in ecommerce?',
    answer: 'GST (Goods and Services Tax) is India\'s unified indirect tax applied to the sale of goods and services. For ecommerce sellers, GST is collected from the buyer at the point of sale and then deposited with the government. Marketplaces like Amazon, Flipkart, and Meesho collect GST on behalf of registered sellers under the Tax Collection at Source (TCS) mechanism.',
  },
  {
    question: 'How do I calculate GST on a product price?',
    answer: 'To calculate GST on a base price (exclusive), multiply the price by the GST rate percentage. For example: ₹1,000 product at 18% GST — GST Amount = ₹1,000 × 18% = ₹180. Final Price = ₹1,000 + ₹180 = ₹1,180. Use the "Add GST" mode in this calculator to compute this instantly.',
  },
  {
    question: 'How do I remove GST from a price?',
    answer: 'To remove GST from a GST-inclusive price, divide the price by (1 + GST Rate). For example: ₹1,180 inclusive of 18% GST — Base Price = ₹1,180 ÷ 1.18 = ₹1,000. GST Amount = ₹1,180 − ₹1,000 = ₹180. Use the "Remove GST" mode in this calculator to compute this.',
  },
  {
    question: 'What are the common GST rates for ecommerce products in India?',
    answer: 'Common GST rates for ecommerce: 0% on books, 5% on basic food items and low-value clothing, 12% on mobile phones and some apparel, 18% on electronics, cosmetics, kitchen appliances, and most consumer goods, 28% on luxury goods and aerated beverages. Always verify the correct HSN code for your specific product as rates can vary within broad categories.',
  },
];

export function GSTCalculator() {
  const [price, setPrice] = useState<number>(1000);
  const [rate, setRate] = useState<number>(18);
  const [mode, setMode] = useState<Mode>('add');
  const [copied, setCopied] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const results = useMemo(() => compute(price, rate, mode), [price, rate, mode]);

  const handleReset = useCallback(() => {
    setPrice(1000);
    setRate(18);
    setMode('add');
  }, []);

  const handleCopy = useCallback(() => {
    const text = [
      `GST Calculator Result`,
      `Mode: ${mode === 'add' ? 'Add GST' : 'Remove GST'}`,
      `Input Price: ₹${fmt(price)}`,
      `GST Rate: ${rate}%`,
      `Base Price: ₹${fmt(results.basePrice)}`,
      `GST Amount: ₹${fmt(results.gstAmount)}`,
      `Final Price (Incl. GST): ₹${fmt(results.finalPrice)}`,
    ].join('\n');
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [price, rate, mode, results]);

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map(f => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <>
      <SEOHead
        title="GST Calculator for Ecommerce India 2026 – Calculate GST Inclusive & Exclusive Price"
        description="Free GST calculator for Indian ecommerce sellers. Calculate GST amount, GST inclusive price, and GST exclusive base price instantly. Supports 0%, 5%, 12%, 18%, and 28% GST rates. Add or remove GST in one click."
        canonical="https://ecomgrow.in/calculators/gst-calculator-india"
        keywords="gst calculator india, gst calculator ecommerce, gst inclusive exclusive calculator, remove gst calculator, add gst calculator, gst amount calculator india, gst rate calculator 2026, calculate gst on product price india"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'GST Calculator for Ecommerce India',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            description: 'Free GST calculator for Indian ecommerce sellers. Calculate GST amount, GST inclusive price, and GST exclusive base price instantly.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
            url: 'https://ecomgrow.in/calculators/gst-calculator-india',
          },
          schemaData,
        ]}
      />

      <section className="bg-[#F8FAFC] py-10 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6">
          <Breadcrumb items={[
            { label: 'Calculators', href: '/calculators' },
            { label: 'GST Calculator', href: '/calculators/gst-calculator-india' },
          ]} />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#ECFDF5] rounded-full text-xs font-semibold text-[#065F46] mb-4">
              <Receipt size={13} />
              Free Tool · 2026 Updated
            </div>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-[#0B1F33] mb-4 leading-tight">
              GST Calculator for Ecommerce
            </h1>
            <p className="text-lg text-[#4B5563] leading-relaxed max-w-2xl">
              Calculate GST amount, GST inclusive price, and GST exclusive price instantly. Built for Indian ecommerce sellers on Amazon, Flipkart, Meesho, and D2C websites.
            </p>
            <p className="mt-3 text-sm text-[#6B7280]">
              Used by Indian ecommerce sellers to calculate GST quickly and price products correctly.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-sm">
                <h2 className="text-base font-bold text-[#0B1F33] mb-5">Calculator Inputs</h2>

                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                      Price (₹)
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#6B7280] pointer-events-none font-medium">₹</span>
                      <input
                        type="number"
                        min={0}
                        step="1"
                        value={price === 0 ? '' : price}
                        placeholder="1000"
                        onChange={e => setPrice(parseFloat(e.target.value) || 0)}
                        className="w-full border border-[#D1D5DB] rounded-xl pl-7 pr-3 py-2.5 text-sm text-[#0B1F33] focus:outline-none focus:ring-2 focus:ring-[#059669] focus:border-transparent transition-all bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#374151] mb-1.5">
                      GST Rate
                    </label>
                    <select
                      value={rate}
                      onChange={e => setRate(Number(e.target.value))}
                      className="w-full border border-[#D1D5DB] rounded-xl px-3 py-2.5 text-sm text-[#0B1F33] focus:outline-none focus:ring-2 focus:ring-[#059669] focus:border-transparent transition-all bg-white appearance-none cursor-pointer"
                    >
                      {GST_RATES.map(r => (
                        <option key={r} value={r}>{r}%</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#374151] mb-2">
                      Mode
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {([['add', 'Add GST', 'Exclusive → Inclusive'], ['remove', 'Remove GST', 'Inclusive → Exclusive']] as const).map(([val, label, sub]) => (
                        <button
                          key={val}
                          onClick={() => setMode(val)}
                          className={`flex flex-col items-start px-3 py-3 rounded-xl border-2 text-left transition-all ${
                            mode === val
                              ? 'border-[#059669] bg-[#ECFDF5]'
                              : 'border-[#E5E7EB] bg-white hover:border-[#D1FAE5]'
                          }`}
                        >
                          <span className={`text-sm font-bold leading-tight ${mode === val ? 'text-[#065F46]' : 'text-[#374151]'}`}>{label}</span>
                          <span className="text-[11px] text-[#9CA3AF] mt-0.5">{sub}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={handleCopy}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#D1D5DB] text-sm font-semibold text-[#374151] hover:bg-[#F9FAFB] transition-colors"
                  >
                    {copied ? <Check size={15} className="text-[#059669]" /> : <Copy size={15} />}
                    {copied ? 'Copied!' : 'Copy Result'}
                  </button>
                  <button
                    onClick={handleReset}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#D1D5DB] text-sm font-semibold text-[#374151] hover:bg-[#F9FAFB] transition-colors"
                  >
                    <RotateCcw size={15} />
                    Reset
                  </button>
                </div>
              </div>

              <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-2xl p-5">
                <p className="text-xs font-bold text-[#15803D] uppercase tracking-wide mb-3">Quick Examples</p>
                <div className="space-y-2">
                  {QUICK_EXAMPLES.map((ex, i) => {
                    const r = compute(ex.price, ex.rate, 'add');
                    return (
                      <button
                        key={i}
                        onClick={() => { setPrice(ex.price); setRate(ex.rate); setMode('add'); }}
                        className="w-full flex items-center justify-between bg-white border border-[#D1FAE5] rounded-xl px-4 py-2.5 hover:border-[#059669] transition-colors group"
                      >
                        <span className="text-sm text-[#374151] font-medium">{ex.label}</span>
                        <span className="text-sm font-bold text-[#065F46]">→ ₹{r.finalPrice.toLocaleString('en-IN')}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-sm">
                  <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1">Base Price</p>
                  <p className="text-3xl font-extrabold text-[#0B1F33] leading-tight">₹{fmt(results.basePrice)}</p>
                  <p className="text-xs text-[#9CA3AF] mt-1.5">Price before GST</p>
                </div>
                <div className="bg-[#FEF3C7] border border-[#FDE68A] rounded-2xl p-5">
                  <p className="text-xs font-semibold text-[#92400E] uppercase tracking-wide mb-1">GST Amount</p>
                  <p className="text-3xl font-extrabold text-[#92400E] leading-tight">₹{fmt(results.gstAmount)}</p>
                  <p className="text-xs text-[#B45309] mt-1.5">Tax @ {rate}%</p>
                </div>
              </div>

              <div className="bg-[#ECFDF5] border border-[#6EE7B7] rounded-2xl p-6">
                <p className="text-xs font-semibold text-[#065F46] uppercase tracking-wide mb-1">Final Price Including GST</p>
                <p className="text-4xl font-extrabold text-[#065F46] leading-tight">₹{fmt(results.finalPrice)}</p>
                <p className="text-xs text-[#059669] mt-1.5">What the buyer pays</p>
              </div>

              <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <Info size={16} className="text-[#2563EB] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-[#1D4ED8] mb-1">Net Revenue After GST</p>
                    <p className="text-2xl font-extrabold text-[#1D4ED8]">₹{fmt(results.basePrice)}</p>
                    <p className="text-xs text-[#3B82F6] mt-1.5 leading-relaxed">
                      GST is collected from the buyer and paid to the government. Your actual revenue is the base price — the amount before adding GST.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5">
                <p className="text-xs font-bold text-[#374151] uppercase tracking-wide mb-4">Calculation Breakdown</p>
                <div className="space-y-3">
                  {mode === 'add' ? (
                    <>
                      <div className="flex justify-between text-sm">
                        <span className="text-[#6B7280]">Your Price (Base)</span>
                        <span className="font-semibold text-[#0B1F33]">₹{fmt(results.basePrice)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-[#6B7280]">GST @ {rate}% on Base</span>
                        <span className="font-semibold text-[#D97706]">+ ₹{fmt(results.gstAmount)}</span>
                      </div>
                      <div className="border-t border-[#F3F4F6] pt-3 flex justify-between text-sm font-bold">
                        <span className="text-[#0B1F33]">Final Price (Buyer Pays)</span>
                        <span className="text-[#059669]">₹{fmt(results.finalPrice)}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-between text-sm">
                        <span className="text-[#6B7280]">GST-Inclusive Price</span>
                        <span className="font-semibold text-[#0B1F33]">₹{fmt(results.finalPrice)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-[#6B7280]">GST @ {rate}% (removed)</span>
                        <span className="font-semibold text-[#D97706]">− ₹{fmt(results.gstAmount)}</span>
                      </div>
                      <div className="border-t border-[#F3F4F6] pt-3 flex justify-between text-sm font-bold">
                        <span className="text-[#0B1F33]">Base Price (Excl. GST)</span>
                        <span className="text-[#059669]">₹{fmt(results.basePrice)}</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F8FAFC] border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-4">GST Inclusive vs GST Exclusive</h2>
              <p className="text-[#4B5563] text-sm leading-relaxed mb-4">
                <strong>GST Exclusive price</strong> is the base price of a product before adding tax. This is the price you typically set as the selling price when creating a listing. GST is added on top to arrive at the final buyer price.
              </p>
              <p className="text-[#4B5563] text-sm leading-relaxed">
                <strong>GST Inclusive price</strong> is the total price the buyer pays, which already includes the GST component. If you know the final price and want to find out how much was tax, you use the "Remove GST" mode — dividing by (1 + GST rate) to extract the base amount.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-4">GST Formula</h2>
              <div className="space-y-3">
                <div className="bg-white border border-[#E5E7EB] rounded-xl p-4">
                  <p className="text-xs font-bold text-[#6B7280] uppercase tracking-wide mb-2">Add GST (Exclusive → Inclusive)</p>
                  <p className="text-sm font-mono text-[#0B1F33]">GST Amount = Price × GST Rate</p>
                  <p className="text-sm font-mono text-[#0B1F33] mt-1">Final Price = Price + GST Amount</p>
                </div>
                <div className="bg-white border border-[#E5E7EB] rounded-xl p-4">
                  <p className="text-xs font-bold text-[#6B7280] uppercase tracking-wide mb-2">Remove GST (Inclusive → Exclusive)</p>
                  <p className="text-sm font-mono text-[#0B1F33]">Base Price = Price ÷ (1 + GST Rate)</p>
                  <p className="text-sm font-mono text-[#0B1F33] mt-1">GST Amount = Price − Base Price</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-2">Common GST Rates for Ecommerce Products</h2>
          <p className="text-sm text-[#6B7280] mb-6">Reference guide for Indian ecommerce sellers. Always verify using the official HSN code for your specific product.</p>
          <div className="overflow-x-auto rounded-2xl border border-[#E5E7EB]">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E5E7EB]">
                  <th className="text-left px-5 py-3 text-xs font-bold text-[#374151] uppercase tracking-wide">Product Category</th>
                  <th className="text-right px-5 py-3 text-xs font-bold text-[#374151] uppercase tracking-wide">GST Rate</th>
                </tr>
              </thead>
              <tbody>
                {GST_RATES_TABLE.map((row, i) => (
                  <tr key={i} className={`border-b border-[#F3F4F6] ${i % 2 === 0 ? 'bg-white' : 'bg-[#FAFAFA]'}`}>
                    <td className="px-5 py-3 text-[#374151]">{row.category}</td>
                    <td className="px-5 py-3 text-right font-bold text-[#059669]">{row.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F8FAFC] border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-4">GST for Ecommerce Sellers</h2>
              <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
                Every Indian ecommerce seller selling through Amazon, Flipkart, Meesho, or their own D2C website is required to register for GST if their annual turnover exceeds ₹40 lakhs (₹20 lakhs for services). Marketplaces collect GST at the point of sale under the Tax Collected at Source (TCS) framework.
              </p>
              <p className="text-[#4B5563] text-sm leading-relaxed">
                The GST rate you charge depends on the HSN (Harmonised System of Nomenclature) code of your product. Incorrect GST rates can result in compliance issues during GST return filing. Use this calculator to quickly verify the GST component in any quoted price.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-4">GST Impact on Profit</h2>
              <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
                GST does not directly reduce your profit if you are GST-registered — the tax you collect from buyers is paid to the government, and the tax you pay on business inputs (purchases, logistics, packaging) is available as Input Tax Credit (ITC).
              </p>
              <p className="text-[#4B5563] text-sm leading-relaxed">
                Your actual revenue is the <strong>base price</strong> (the price excluding GST). When pricing products, always calculate your margin on the base price, not the final price including GST. A product listed at ₹1,180 with 18% GST only gives you ₹1,000 in revenue — GST of ₹180 belongs to the government.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-extrabold text-[#0B1F33] mb-6">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, i) => (
              <div key={i} className="border border-[#E5E7EB] rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-[#F9FAFB] transition-colors"
                >
                  <span className="text-sm font-semibold text-[#0B1F33] pr-4">{item.question}</span>
                  <span className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${openFAQ === i ? 'border-[#059669] bg-[#ECFDF5]' : 'border-[#D1D5DB]'}`}>
                    <span className={`text-xs font-bold transition-colors ${openFAQ === i ? 'text-[#059669]' : 'text-[#9CA3AF]'}`}>{openFAQ === i ? '−' : '+'}</span>
                  </span>
                </button>
                {openFAQ === i && (
                  <div className="px-5 pb-4 bg-white border-t border-[#F3F4F6]">
                    <p className="text-sm text-[#4B5563] leading-relaxed pt-3">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F8FAFC] border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-xl font-extrabold text-[#0B1F33] mb-2">Other Ecommerce Tools</h2>
          <p className="text-sm text-[#6B7280] mb-6">Calculate fees, profit margins, and shipping costs for all major Indian and global marketplaces.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: 'Amazon India Profit Calculator', desc: 'Referral fees, FBA, closing fees & GST', href: '/calculators/amazon-india-profit-calculator' },
              { label: 'Break Even ROAS Calculator', desc: 'Find minimum ROAS before ads turn profitable', href: '/calculators/break-even-roas-calculator' },
              { label: 'Amazon Volumetric Weight Calculator', desc: 'Dimensional weight & chargeable weight', href: '/calculators/amazon-volumetric-weight-calculator-india' },
              { label: 'Meesho Shipping Weight Calculator', desc: 'Meesho billing slab & shipping cost estimate', href: '/calculators/meesho-shipping-weight-calculator' },
            ].map(item => (
              <Link key={item.href} href={item.href} className="group flex items-center justify-between bg-white border border-[#E5E7EB] rounded-xl px-5 py-4 hover:shadow-md hover:border-[#D1D5DB] transition-all">
                <div>
                  <p className="text-sm font-bold text-[#0B1F33] group-hover:text-[#059669] transition-colors">{item.label}</p>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">{item.desc}</p>
                </div>
                <ArrowRight size={15} className="text-[#9CA3AF] group-hover:text-[#059669] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
