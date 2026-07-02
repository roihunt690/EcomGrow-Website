import { CheckCircle, AlertCircle, ChevronRight, Clock } from 'lucide-react';
import { SEOHead } from '../../../components/SEOHead';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { Link } from '../../../router';

const ACCENT = '#2563EB';

const FEATURES = [
  { title: '10–30 Min', desc: 'Flipkart Minutes targets 10–30 minute delivery for essentials and electronics.' },
  { title: '15+ Cities', desc: 'Available in major metro areas including Delhi, Mumbai, Bengaluru, Hyderabad, and Chennai.' },
  { title: 'Walmart Backed', desc: 'Supported by Walmart\'s global supply chain expertise and Flipkart\'s India scale.' },
  { title: 'Electronics First', desc: 'Strong focus on consumer electronics, accessories, and appliances alongside FMCG.' },
];

const COMMISSION_TABLE = [
  { category: 'Consumer Electronics', range: '6–12%' },
  { category: 'Mobile Accessories', range: '10–18%' },
  { category: 'FMCG & Grocery', range: '12–20%' },
  { category: 'Personal Care', range: '15–22%' },
  { category: 'Home Appliances', range: '8–15%' },
  { category: 'Stationery & Office', range: '10–16%' },
];

const SELLER_STEPS = [
  'Existing Flipkart sellers can opt into the Minutes program.',
  'New sellers register on Flipkart Seller Hub and apply for Minutes onboarding.',
  'Submit product catalogue with pricing, GST details, and barcodes.',
  'Ensure products meet quick delivery packaging standards.',
  'Inventory allocated to Flipkart\'s express fulfillment nodes.',
  'Go live after category team review and stock verification.',
];

const PROS = [
  'Leverages Flipkart\'s existing seller ecosystem',
  'Strong demand for electronics and accessories',
  'Competitive commission rates for electronics categories',
  'Integration with Flipkart\'s existing seller account',
  'Walmart\'s global logistics expertise',
];

const CONS = [
  'Limited city coverage compared to Blinkit and Zepto',
  'Highly competitive in electronics category',
  'Quick delivery packaging requirements add to costs',
  'Returns can be complex for electronics products',
  'Less established in FMCG compared to other platforms',
];

const FAQS = [
  { q: 'What is Flipkart Minutes?', a: 'Flipkart Minutes is Flipkart\'s quick commerce service that delivers essential products within 10–30 minutes. It focuses on electronics, accessories, FMCG, and daily essentials.' },
  { q: 'Who can sell on Flipkart Minutes?', a: 'Existing Flipkart sellers can enroll in the Minutes program. New sellers must first register on Flipkart Seller Hub and then apply for quick commerce onboarding.' },
  { q: 'What categories are allowed on Flipkart Minutes?', a: 'Flipkart Minutes supports consumer electronics, mobile accessories, FMCG, personal care, home appliances, and stationery. Food products require FSSAI compliance.' },
  { q: 'What commission does Flipkart Minutes charge?', a: 'Commission ranges from 6% to 22% depending on category. Electronics typically attract lower commissions while personal care and FMCG can be higher.' },
  { q: 'How is Flipkart Minutes different from Flipkart regular?', a: 'Flipkart Minutes is a quick commerce service with 10–30 minute delivery, while regular Flipkart offers next-day or multi-day delivery. Minutes requires separate inventory allocation at express fulfillment nodes.' },
];

export function FlipkartMinutesPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Quick Commerce', href: '/quick-commerce' },
    { label: 'Flipkart Minutes', href: '/quick-commerce/flipkart-minutes' },
  ];

  return (
    <>
      <SEOHead
        title="Flipkart Minutes Seller Guide India 2026 | Commission & How to Sell"
        description="Complete guide to selling on Flipkart Minutes. Learn commission rates, seller onboarding, category focus, and how to calculate product profitability."
        canonical="https://ecomgrow.in/quick-commerce/flipkart-minutes"
      />

      <div className="min-h-screen bg-[#F8FAFB]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb items={breadcrumbs} />
        </div>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden">
            <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${ACCENT}, #3B82F6)` }} />
            <div className="p-8 sm:p-10">
              <div className="flex items-start gap-5 flex-wrap">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black shrink-0 bg-[#EFF6FF] text-[#2563EB]">F</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap mb-2">
                    <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1F33]">Flipkart Minutes</h1>
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EFF6FF] text-[#1D4ED8]">Electronics Focus</span>
                  </div>
                  <p className="text-[#6B7280] text-sm mb-1">Quick Commerce Platform by Flipkart</p>
                  <p className="text-base text-[#374151] leading-relaxed max-w-2xl">
                    Flipkart Minutes is Flipkart's rapid delivery service delivering electronics, accessories, FMCG, and daily essentials within 10–30 minutes. Backed by Walmart, it leverages Flipkart's established seller network and fulfillment infrastructure.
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

          <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1D4ED8] mb-1">Coming Soon</p>
              <p className="text-lg font-bold text-[#0B1F33] mb-1">Flipkart Minutes Fee Calculator</p>
              <p className="text-sm text-[#374151]">Estimate Flipkart Minutes commission and net profit before listing your product.</p>
            </div>
            <div className="inline-flex items-center gap-2 bg-[#2563EB]/15 text-[#1D4ED8] px-6 py-3 rounded-xl font-bold text-sm"><Clock size={15} /> Coming Soon</div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-5">How to Sell on Flipkart Minutes</h2>
            <div className="space-y-3">
              {SELLER_STEPS.map((step, i) => (<div key={i} className="flex items-start gap-3"><span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 text-white" style={{ background: ACCENT }}>{i + 1}</span><p className="text-sm text-[#374151] leading-relaxed">{step}</p></div>))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden">
            <div className="px-6 py-5 border-b border-[#E5E7EB]"><h2 className="text-xl font-bold text-[#0B1F33]">Flipkart Minutes Commission by Category</h2><p className="text-sm text-[#6B7280] mt-1">Indicative rates only.</p></div>
            <table className="w-full text-sm">
              <thead><tr className="bg-[#F8FAFB]"><th className="text-left px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#6B7280]">Category</th><th className="text-left px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#6B7280]">Commission Range</th></tr></thead>
              <tbody>{COMMISSION_TABLE.map(({ category, range }) => (<tr key={category} className="border-t border-[#F3F4F6] hover:bg-[#F8FAFB] transition-colors"><td className="px-6 py-3.5 text-[#374151]">{category}</td><td className="px-6 py-3.5 font-bold text-[#0B1F33]">{range}</td></tr>))}</tbody>
            </table>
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
              {[{ name: 'Blinkit', href: '/quick-commerce/blinkit' }, { name: 'Zepto', href: '/quick-commerce/zepto' }, { name: 'Swiggy Instamart', href: '/quick-commerce/swiggy-instamart' }, { name: 'Amazon Now', href: '/quick-commerce/amazon-now' }, { name: 'JioMart', href: '/quick-commerce/jiomart' }].map(({ name, href }) => (
                <Link key={href} href={href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#374151] hover:text-[#0B1F33] bg-white border border-[#E5E7EB] hover:border-[#0B1F33]/20 px-4 py-2 rounded-lg transition-all">{name} <ChevronRight size={13} /></Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
