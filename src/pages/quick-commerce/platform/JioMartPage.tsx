import { CheckCircle, AlertCircle, ChevronRight, Clock } from 'lucide-react';
import { SEOHead } from '../../../components/SEOHead';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { Link } from '../../../router';

const ACCENT = '#0EA5E9';

const FEATURES = [
  { title: '30–60 Min', desc: 'JioMart focuses on hyper-local delivery typically within 30–60 minutes.' },
  { title: '200+ Cities', desc: 'Largest geographic coverage among quick commerce platforms, including tier-2 and tier-3 cities.' },
  { title: 'Kirana Network', desc: 'Partners with local kirana stores, enabling a unique community-based fulfillment model.' },
  { title: 'Reliance Backed', desc: 'Powered by Reliance Retail\'s extensive supply chain and physical store network.' },
];

const COMMISSION_TABLE = [
  { category: 'Grocery & Staples', range: '8–14%' },
  { category: 'Fresh Produce', range: '12–18%' },
  { category: 'Dairy & Eggs', range: '8–12%' },
  { category: 'FMCG & Packaged Foods', range: '10–18%' },
  { category: 'Personal Care', range: '14–22%' },
  { category: 'Household Essentials', range: '10–16%' },
];

const SELLER_STEPS = [
  'Register as a JioMart seller via Reliance\'s partner portal.',
  'Submit GST, PAN, FSSAI, and business address documents.',
  'List product catalogue with pricing, categories, and images.',
  'Agree to commission and logistics terms with JioMart team.',
  'Products can be fulfilled via JioMart warehouses or kirana partners.',
  'Go live and start receiving orders across your active zones.',
];

const PROS = [
  'Largest city and pin code coverage in India',
  'Strong reach into tier-2 and tier-3 markets',
  'Reliance\'s massive offline retail ecosystem',
  'Competitive commission rates in grocery and staples',
  'Kirana store model reduces warehouse dependency',
];

const CONS = [
  'Longer delivery windows than pure dark store competitors',
  'Technology experience lags behind Blinkit and Zepto',
  'Inconsistent service quality across tier-2 markets',
  'Less strong in premium and health-conscious categories',
  'Highly competitive pricing in staples reduces seller margins',
];

const FAQS = [
  { q: 'What is JioMart?', a: 'JioMart is Reliance Retail\'s online grocery and hyperlocal delivery platform. It connects customers with nearby Reliance stores and partner kirana shops for delivery of groceries and daily essentials.' },
  { q: 'How do I sell on JioMart?', a: 'Apply through JioMart\'s seller portal. Submit business documents and product catalogue. JioMart onboarding process takes 2–4 weeks depending on category and location.' },
  { q: 'What commission does JioMart charge?', a: 'Commission ranges from 8% to 22% depending on category. Grocery and dairy attract the lowest rates while personal care and specialty products are higher.' },
  { q: 'Does JioMart cover small cities?', a: 'Yes. JioMart has one of the widest geographic footprints among quick commerce platforms, covering 200+ cities including many tier-2 and tier-3 markets.' },
  { q: 'How is JioMart different from Blinkit?', a: 'JioMart focuses on wider geographic coverage and a kirana-store partnership model, while Blinkit uses dark stores for 10-minute delivery in dense metro areas. JioMart has a longer delivery window but much broader reach.' },
];

export function JioMartPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Quick Commerce', href: '/quick-commerce' },
    { label: 'JioMart', href: '/quick-commerce/jiomart' },
  ];

  return (
    <>
      <SEOHead
        title="JioMart Seller Guide India 2026 | Commission, Fees & How to Sell"
        description="Complete guide to selling on JioMart. Learn commission rates, seller onboarding, kirana network model, and how to calculate product profitability before listing."
        canonical="https://ecomgrow.in/quick-commerce/jiomart"
      />

      <div className="min-h-screen bg-[#F8FAFB]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8"><Breadcrumb items={breadcrumbs} /></div>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden">
            <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${ACCENT}, #38BDF8)` }} />
            <div className="p-8 sm:p-10">
              <div className="flex items-start gap-5 flex-wrap">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black shrink-0 bg-[#F0F9FF] text-[#0EA5E9]">J</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap mb-2">
                    <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1F33]">JioMart</h1>
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#F0F9FF] text-[#0369A1]">Kirana Network</span>
                  </div>
                  <p className="text-[#6B7280] text-sm mb-1">Hyperlocal Delivery Platform by Reliance Retail</p>
                  <p className="text-base text-[#374151] leading-relaxed max-w-2xl">
                    JioMart is Reliance Retail's online grocery and hyperlocal delivery platform. It connects customers with Reliance stores and partner kirana shops for delivery of groceries and daily essentials across 200+ Indian cities.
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

          <div className="bg-[#F0F9FF] border border-[#BAE6FD] rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0369A1] mb-1">Coming Soon</p>
              <p className="text-lg font-bold text-[#0B1F33] mb-1">JioMart Fee Calculator</p>
              <p className="text-sm text-[#374151]">Estimate JioMart commission and net profit before listing your product.</p>
            </div>
            <div className="inline-flex items-center gap-2 bg-[#0EA5E9]/15 text-[#0369A1] px-6 py-3 rounded-xl font-bold text-sm"><Clock size={15} /> Coming Soon</div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-5">How to Sell on JioMart</h2>
            <div className="space-y-3">{SELLER_STEPS.map((step, i) => (<div key={i} className="flex items-start gap-3"><span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 text-white" style={{ background: ACCENT }}>{i + 1}</span><p className="text-sm text-[#374151] leading-relaxed">{step}</p></div>))}</div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden">
            <div className="px-6 py-5 border-b border-[#E5E7EB]"><h2 className="text-xl font-bold text-[#0B1F33]">JioMart Commission by Category</h2><p className="text-sm text-[#6B7280] mt-1">Indicative rates only.</p></div>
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
              {[{ name: 'Blinkit', href: '/quick-commerce/blinkit' }, { name: 'Zepto', href: '/quick-commerce/zepto' }, { name: 'Swiggy Instamart', href: '/quick-commerce/swiggy-instamart' }, { name: 'Flipkart Minutes', href: '/quick-commerce/flipkart-minutes' }, { name: 'Amazon Now', href: '/quick-commerce/amazon-now' }].map(({ name, href }) => (
                <Link key={href} href={href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#374151] hover:text-[#0B1F33] bg-white border border-[#E5E7EB] hover:border-[#0B1F33]/20 px-4 py-2 rounded-lg transition-all">{name} <ChevronRight size={13} /></Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
