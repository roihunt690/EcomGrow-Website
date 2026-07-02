import { CheckCircle, AlertCircle, ChevronRight, Clock } from 'lucide-react';
import { SEOHead } from '../../../components/SEOHead';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { Link } from '../../../router';

const ACCENT = '#F59E0B';

const FEATURES = [
  { title: '2–4 Hour Delivery', desc: 'Amazon Now focuses on same-day and rapid delivery rather than pure 10-minute model.' },
  { title: 'Prime Integration', desc: 'Amazon Prime customers get priority access to Now deliveries and faster service.' },
  { title: 'Global Backing', desc: 'Leverages Amazon\'s world-class logistics, warehousing, and seller infrastructure.' },
  { title: 'Wide SKUs', desc: 'Household essentials, personal care, electronics, books, and grocery all in one place.' },
];

const COMMISSION_TABLE = [
  { category: 'Grocery & Staples', range: '8–15%' },
  { category: 'Personal Care', range: '12–20%' },
  { category: 'Household Essentials', range: '10–18%' },
  { category: 'Electronics & Accessories', range: '6–12%' },
  { category: 'Books & Stationery', range: '8–15%' },
  { category: 'Health & Wellness', range: '12–18%' },
];

const SELLER_STEPS = [
  'Register as an Amazon India seller via Seller Central.',
  'Complete KYC with GST, PAN, bank details, and address proof.',
  'List products with Fulfilled by Amazon (FBA) for faster delivery eligibility.',
  'Enroll in Amazon Now program through account settings or seller manager.',
  'Ensure inventory is stocked in relevant Amazon fulfillment centers.',
  'Monitor orders and performance via Seller Central dashboard.',
];

const PROS = [
  'Trusted global brand with very high customer confidence',
  'Access to Amazon Prime subscriber base',
  'Proven logistics and fulfillment infrastructure',
  'Lower commission rates in many categories',
  'Strong seller support tools and analytics',
];

const CONS = [
  'Longer delivery window compared to Blinkit or Zepto',
  'Limited quick commerce expansion compared to competitors',
  'High competition from established sellers on the platform',
  'FBA storage fees can add to overall costs',
  'Limited coverage for sub-30-minute delivery slots',
];

const FAQS = [
  { q: 'What is Amazon Now?', a: 'Amazon Now is Amazon India\'s rapid delivery service offering household essentials, groceries, and products within 2–4 hours, with select pin codes getting sub-2 hour delivery.' },
  { q: 'How do I sell on Amazon Now?', a: 'You must first be an Amazon India seller. Enroll in FBA and opt into the Amazon Now program. Products stored in eligible fulfillment centers qualify for rapid delivery.' },
  { q: 'What is Amazon\'s commission rate?', a: 'Amazon commission varies from 6% to 20% depending on category. Electronics typically attract 6–12% while personal care and FMCG can be 12–20%.' },
  { q: 'Does Amazon Now compete with Blinkit?', a: 'Amazon Now targets a similar segment but with a 2–4 hour window rather than 10 minutes. It serves customers who want reliable same-day delivery rather than ultra-fast delivery.' },
  { q: 'Is Amazon Now available in my city?', a: 'Amazon Now is currently active in select metro and tier-1 cities. Coverage is expanding but still limited compared to Blinkit and Zepto\'s dark store density.' },
];

export function AmazonNowPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Quick Commerce', href: '/quick-commerce' },
    { label: 'Amazon Now', href: '/quick-commerce/amazon-now' },
  ];

  return (
    <>
      <SEOHead
        title="Amazon Now Seller Guide India 2026 | Commission & How to Sell"
        description="Complete guide to selling on Amazon Now. Learn Amazon rapid delivery fees, seller onboarding, and how to calculate profit before listing products."
        canonical="https://ecomgrow.in/quick-commerce/amazon-now"
      />

      <div className="min-h-screen bg-[#F8FAFB]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8"><Breadcrumb items={breadcrumbs} /></div>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden">
            <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${ACCENT}, #FBBF24)` }} />
            <div className="p-8 sm:p-10">
              <div className="flex items-start gap-5 flex-wrap">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black shrink-0 bg-[#FFFBEB] text-[#F59E0B]">A</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap mb-2">
                    <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1F33]">Amazon Now</h1>
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FFFBEB] text-[#B45309]">Prime Backed</span>
                  </div>
                  <p className="text-[#6B7280] text-sm mb-1">Rapid Delivery Platform by Amazon India</p>
                  <p className="text-base text-[#374151] leading-relaxed max-w-2xl">
                    Amazon Now is Amazon India's rapid delivery service for household essentials, groceries, and personal care products. Backed by Amazon's world-class logistics and integrated with Prime membership benefits.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pb-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map(({ title, desc }) => (<div key={title} className="bg-white rounded-xl border border-[#E5E7EB] p-5"><div className="w-2 h-2 rounded-full mb-3" style={{ background: ACCENT }} /><p className="text-sm font-bold text-[#0B1F33] mb-1">{title}</p><p className="text-xs text-[#6B7280] leading-relaxed">{desc}</p></div>))}
          </div>

          <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B45309] mb-1">Coming Soon</p>
              <p className="text-lg font-bold text-[#0B1F33] mb-1">Amazon Now Fee Calculator</p>
              <p className="text-sm text-[#374151]">Estimate Amazon rapid delivery fees and profit before listing your product.</p>
            </div>
            <div className="inline-flex items-center gap-2 bg-[#F59E0B]/15 text-[#B45309] px-6 py-3 rounded-xl font-bold text-sm"><Clock size={15} /> Coming Soon</div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-5">How to Sell on Amazon Now</h2>
            <div className="space-y-3">{SELLER_STEPS.map((step, i) => (<div key={i} className="flex items-start gap-3"><span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 text-white" style={{ background: ACCENT }}>{i + 1}</span><p className="text-sm text-[#374151] leading-relaxed">{step}</p></div>))}</div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden">
            <div className="px-6 py-5 border-b border-[#E5E7EB]"><h2 className="text-xl font-bold text-[#0B1F33]">Amazon Now Commission by Category</h2><p className="text-sm text-[#6B7280] mt-1">Indicative rates only.</p></div>
            <table className="w-full text-sm"><thead><tr className="bg-[#F8FAFB]"><th className="text-left px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#6B7280]">Category</th><th className="text-left px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#6B7280]">Commission Range</th></tr></thead><tbody>{COMMISSION_TABLE.map(({ category, range }) => (<tr key={category} className="border-t border-[#F3F4F6] hover:bg-[#F8FAFB] transition-colors"><td className="px-6 py-3.5 text-[#374151]">{category}</td><td className="px-6 py-3.5 font-bold text-[#0B1F33]">{range}</td></tr>))}</tbody></table>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6"><h3 className="text-base font-bold text-[#0B1F33] mb-4 flex items-center gap-2"><CheckCircle size={16} className="text-[#00C851]" /> Advantages</h3><ul className="space-y-2.5">{PROS.map((p) => (<li key={p} className="flex items-start gap-2.5 text-sm text-[#374151]"><span className="w-1.5 h-1.5 rounded-full bg-[#00C851] shrink-0 mt-1.5" />{p}</li>))}</ul></div>
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6"><h3 className="text-base font-bold text-[#0B1F33] mb-4 flex items-center gap-2"><AlertCircle size={16} className="text-[#EF4444]" /> Challenges</h3><ul className="space-y-2.5">{CONS.map((c) => (<li key={c} className="flex items-start gap-2.5 text-sm text-[#374151]"><span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0 mt-1.5" />{c}</li>))}</ul></div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-6">Frequently Asked Questions</h2>
            <div className="space-y-5">{FAQS.map(({ q, a }, i) => (<div key={i} className="border-b border-[#F3F4F6] last:border-0 pb-5 last:pb-0"><p className="text-sm font-bold text-[#0B1F33] mb-2">{q}</p><p className="text-sm text-[#6B7280] leading-relaxed">{a}</p></div>))}</div>
          </div>

          <div className="bg-[#F8FAFB] rounded-2xl border border-[#E5E7EB] p-6">
            <h3 className="text-base font-bold text-[#0B1F33] mb-4">Explore More Quick Commerce Platforms</h3>
            <div className="flex flex-wrap gap-3">
              {[{ name: 'Blinkit', href: '/quick-commerce/blinkit' }, { name: 'Zepto', href: '/quick-commerce/zepto' }, { name: 'Swiggy Instamart', href: '/quick-commerce/swiggy-instamart' }, { name: 'Flipkart Minutes', href: '/quick-commerce/flipkart-minutes' }, { name: 'JioMart', href: '/quick-commerce/jiomart' }].map(({ name, href }) => (
                <Link key={href} href={href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#374151] hover:text-[#0B1F33] bg-white border border-[#E5E7EB] hover:border-[#0B1F33]/20 px-4 py-2 rounded-lg transition-all">{name} <ChevronRight size={13} /></Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
