import { ArrowRight, Calculator, Package, TrendingUp, Clock, Store, CheckCircle, AlertCircle, ChevronRight } from 'lucide-react';
import { SEOHead } from '../../../components/SEOHead';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { Link } from '../../../router';

const ACCENT = '#00C851';
const FEATURES = [
  { title: '8–12 Min Delivery', desc: 'Blinkit promises delivery within 10 minutes through its dense dark store network.' },
  { title: '30+ Cities', desc: 'Active in Delhi NCR, Mumbai, Bangalore, Hyderabad, Chennai, Pune, Kolkata and more.' },
  { title: 'Dark Store Model', desc: 'Products are stored in micro-warehouses close to customers for rapid dispatch.' },
  { title: 'Zomato Backed', desc: 'Acquired by Zomato in 2022, leveraging strong logistics and capital base.' },
];

const COMMISSION_TABLE = [
  { category: 'Staples & Packaged Food', range: '15–20%' },
  { category: 'Beverages & Dairy', range: '12–18%' },
  { category: 'Personal Care & Beauty', range: '20–30%' },
  { category: 'Household & Cleaning', range: '15–22%' },
  { category: 'Snacks & Confectionery', range: '18–25%' },
  { category: 'Baby Care', range: '20–28%' },
];

const SELLER_STEPS = [
  'Register as a Blinkit seller via the Blinkit partner portal.',
  'Complete KYC with GST certificate, PAN, and bank details.',
  'Submit product catalogue with images, barcodes, MRP, and weight.',
  'Agree to category-specific commission and listing terms.',
  'Dispatch stock to designated Blinkit dark stores.',
  'Product goes live — orders start flowing within days.',
];

const PROS = [
  'Massive customer base and strong brand recall',
  'High order frequency from repeat customers',
  'Supported by Zomato\'s logistics infrastructure',
  'Growing dark store coverage across tier-1 cities',
  'Strong category demand for FMCG and essentials',
];

const CONS = [
  'Commission rates can significantly reduce margins',
  'Strict inventory and packaging requirements',
  'High competition in popular categories',
  'Requires regular stock replenishment to dark stores',
  'Returns and expiry management is seller\'s responsibility',
];

const FAQS = [
  { q: 'What documents do I need to sell on Blinkit?', a: 'You need a GST registration certificate, PAN card, FSSAI license (for food), bank account details, and trademark certificate (if applicable).' },
  { q: 'What commission does Blinkit charge?', a: 'Blinkit commission varies from 15% to 30% depending on the product category. FMCG and grocery categories typically attract 15–20% commission.' },
  { q: 'How long does Blinkit onboarding take?', a: 'The onboarding process typically takes 2–4 weeks including document verification, product listing approval, and first stock delivery to dark stores.' },
  { q: 'Does Blinkit handle returns?', a: 'Blinkit manages customer returns but the cost and credit policy depends on the return reason and seller agreement. Review the seller policy for exact terms.' },
  { q: 'Is Blinkit profitable for FMCG brands?', a: 'It can be if your product has a margin above 35–40% before platform fees. Use our Blinkit Fee Calculator to check profitability before listing.' },
];

export function BlinkitPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Quick Commerce', href: '/quick-commerce' },
    { label: 'Blinkit', href: '/quick-commerce/blinkit' },
  ];

  return (
    <>
      <SEOHead
        title="Blinkit Seller Guide India 2026 | Commission, Fees & How to Sell"
        description="Complete guide to selling on Blinkit. Learn Blinkit commission rates, onboarding process, dark store model, and use our free Blinkit Fee Calculator to check profitability."
        canonical="https://ecomgrow.in/quick-commerce/blinkit"
      />

      <div className="min-h-screen bg-[#F8FAFB]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb items={breadcrumbs} />
        </div>

        {/* Hero */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden">
            <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${ACCENT}, #00A843)` }} />
            <div className="p-8 sm:p-10">
              <div className="flex items-start gap-5 flex-wrap">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black shrink-0" style={{ background: '#ECFDF5', color: ACCENT }}>B</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap mb-2">
                    <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1F33]">Blinkit</h1>
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#ECFDF5] text-[#065F46]">Market Leader</span>
                  </div>
                  <p className="text-[#6B7280] text-sm mb-1">Quick Commerce Platform by Zomato</p>
                  <p className="text-base text-[#374151] leading-relaxed max-w-2xl">
                    Blinkit is India's largest quick commerce platform delivering groceries, FMCG, personal care, and household essentials in under 10 minutes. Backed by Zomato, it operates a dense network of dark stores across 30+ Indian cities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pb-16">

          {/* Feature tiles */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map(({ title, desc }) => (
              <div key={title} className="bg-white rounded-xl border border-[#E5E7EB] p-5">
                <div className="w-2 h-2 rounded-full mb-3" style={{ background: ACCENT }} />
                <p className="text-sm font-bold text-[#0B1F33] mb-1">{title}</p>
                <p className="text-xs text-[#6B7280] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          {/* Calculator CTA */}
          <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#065F46] mb-1">Free Tool</p>
              <p className="text-lg font-bold text-[#0B1F33] mb-1">Blinkit Fee Calculator</p>
              <p className="text-sm text-[#374151]">Estimate commission, GST, and net profit before listing your product on Blinkit.</p>
            </div>
            <Link
              href="/calculators/blinkit-seller-fee-calculator"
              className="inline-flex items-center gap-2 bg-[#00C851] hover:bg-[#00A843] text-white px-6 py-3 rounded-xl font-bold text-sm transition-colors shrink-0"
            >
              <Calculator size={15} /> Open Calculator
            </Link>
          </div>

          {/* How to sell */}
          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-5">How to Sell on Blinkit</h2>
            <div className="space-y-3">
              {SELLER_STEPS.map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 text-white" style={{ background: ACCENT }}>
                    {i + 1}
                  </span>
                  <p className="text-sm text-[#374151] leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Commission Table */}
          <div className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden">
            <div className="px-6 py-5 border-b border-[#E5E7EB]">
              <h2 className="text-xl font-bold text-[#0B1F33]">Blinkit Commission by Category</h2>
              <p className="text-sm text-[#6B7280] mt-1">Indicative commission rates. Exact rates depend on seller agreement.</p>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F8FAFB]">
                  <th className="text-left px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#6B7280]">Category</th>
                  <th className="text-left px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#6B7280]">Commission Range</th>
                </tr>
              </thead>
              <tbody>
                {COMMISSION_TABLE.map(({ category, range }, i) => (
                  <tr key={category} className={`border-t border-[#F3F4F6] hover:bg-[#F8FAFB] transition-colors`}>
                    <td className="px-6 py-3.5 text-[#374151]">{category}</td>
                    <td className="px-6 py-3.5 font-bold text-[#0B1F33]">{range}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pros and Cons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6">
              <h3 className="text-base font-bold text-[#0B1F33] mb-4 flex items-center gap-2">
                <CheckCircle size={16} className="text-[#00C851]" /> Advantages
              </h3>
              <ul className="space-y-2.5">
                {PROS.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-[#374151]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00C851] shrink-0 mt-1.5" />{p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6">
              <h3 className="text-base font-bold text-[#0B1F33] mb-4 flex items-center gap-2">
                <AlertCircle size={16} className="text-[#EF4444]" /> Challenges
              </h3>
              <ul className="space-y-2.5">
                {CONS.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 text-sm text-[#374151]">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0 mt-1.5" />{c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* FAQs */}
          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-6">Frequently Asked Questions</h2>
            <div className="space-y-5">
              {FAQS.map(({ q, a }, i) => (
                <div key={i} className="border-b border-[#F3F4F6] last:border-0 pb-5 last:pb-0">
                  <p className="text-sm font-bold text-[#0B1F33] mb-2">{q}</p>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Related */}
          <div className="bg-[#F8FAFB] rounded-2xl border border-[#E5E7EB] p-6">
            <h3 className="text-base font-bold text-[#0B1F33] mb-4">Explore More Quick Commerce Platforms</h3>
            <div className="flex flex-wrap gap-3">
              {[
                { name: 'Zepto', href: '/quick-commerce/zepto' },
                { name: 'Swiggy Instamart', href: '/quick-commerce/swiggy-instamart' },
                { name: 'Flipkart Minutes', href: '/quick-commerce/flipkart-minutes' },
                { name: 'Amazon Now', href: '/quick-commerce/amazon-now' },
                { name: 'JioMart', href: '/quick-commerce/jiomart' },
              ].map(({ name, href }) => (
                <Link key={href} href={href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#374151] hover:text-[#0B1F33] bg-white border border-[#E5E7EB] hover:border-[#0B1F33]/20 px-4 py-2 rounded-lg transition-all">
                  {name} <ChevronRight size={13} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
