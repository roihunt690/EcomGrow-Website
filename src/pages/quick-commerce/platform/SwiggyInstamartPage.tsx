import { Calculator, CheckCircle, AlertCircle, ChevronRight, Clock } from 'lucide-react';
import { SEOHead } from '../../../components/SEOHead';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { Link } from '../../../router';

const ACCENT = '#F97316';

const FEATURES = [
  { title: '10–15 Min', desc: 'Swiggy Instamart delivers in 10–15 minutes using its extensive logistics network.' },
  { title: '25+ Cities', desc: 'Available across Bengaluru, Mumbai, Delhi, Hyderabad, Chennai, Pune, and more.' },
  { title: 'Swiggy Network', desc: 'Leverages Swiggy\'s 300,000+ delivery partner fleet for rapid order fulfillment.' },
  { title: 'Wide Categories', desc: 'From groceries and fresh produce to electronics accessories and home essentials.' },
];

const COMMISSION_TABLE = [
  { category: 'Grocery & Staples', range: '12–18%' },
  { category: 'Fresh Produce', range: '15–22%' },
  { category: 'Dairy & Eggs', range: '10–16%' },
  { category: 'Personal Care', range: '18–25%' },
  { category: 'Beverages & Snacks', range: '15–20%' },
  { category: 'Household Essentials', range: '14–20%' },
];

const SELLER_STEPS = [
  'Register through Swiggy Instamart\'s partner onboarding portal.',
  'Submit GST certificate, PAN, FSSAI license, and bank details.',
  'List your product catalogue with pricing, weight, and images.',
  'Agree to category commission and return policy terms.',
  'Send inventory to Swiggy\'s designated fulfillment centers.',
  'Products reviewed and go live within 1–2 weeks post approval.',
];

const PROS = [
  'Massive logistics infrastructure via Swiggy delivery fleet',
  'Strong customer loyalty and high app engagement',
  'Broad city coverage across India',
  'Attractive for fresh produce and daily essentials categories',
  'Integrated with Swiggy\'s established food delivery ecosystem',
];

const CONS = [
  'High competition from Blinkit and Zepto in most cities',
  'Commission structure can vary significantly by category',
  'Freshness standards for food products are strict',
  'Inventory wastage risk for perishable goods',
  'Marketing spend required to improve product visibility',
];

const FAQS = [
  { q: 'How do I list products on Swiggy Instamart?', a: 'Register as a Swiggy Instamart partner via their seller portal. Submit business documents, product details, and agree to commission terms. Onboarding typically takes 2–4 weeks.' },
  { q: 'What is Swiggy Instamart\'s commission rate?', a: 'Commission ranges from 10% to 25% depending on category. Fresh produce and dairy tend to have lower rates while personal care and beverages attract higher commissions.' },
  { q: 'Can I sell fresh produce on Swiggy Instamart?', a: 'Yes. Swiggy Instamart has a strong focus on fresh fruits, vegetables, dairy, and bakery items. FSSAI license is mandatory for food products.' },
  { q: 'How does Swiggy Instamart handle returns?', a: 'Swiggy Instamart handles customer-facing returns and issues. Seller liability depends on the reason for return and the agreed seller policy terms.' },
  { q: 'Is Swiggy Instamart profitable for FMCG brands?', a: 'It can be with the right pricing strategy. Products with more than 35% gross margin before fees tend to be profitable. Use our quick commerce calculators to estimate margins.' },
];

export function SwiggyInstamartPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Quick Commerce', href: '/quick-commerce' },
    { label: 'Swiggy Instamart', href: '/quick-commerce/swiggy-instamart' },
  ];

  return (
    <>
      <SEOHead
        title="Swiggy Instamart Seller Guide India 2026 | Commission & How to Sell"
        description="Complete guide to selling on Swiggy Instamart. Learn commission rates, onboarding process, and how to calculate profitability before listing your products."
        canonical="https://ecomgrow.in/quick-commerce/swiggy-instamart"
      />

      <div className="min-h-screen bg-[#F8FAFB]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb items={breadcrumbs} />
        </div>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden">
            <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${ACCENT}, #FB923C)` }} />
            <div className="p-8 sm:p-10">
              <div className="flex items-start gap-5 flex-wrap">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black shrink-0 bg-[#FFF7ED] text-[#F97316]">S</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap mb-2">
                    <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1F33]">Swiggy Instamart</h1>
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FFF7ED] text-[#C2410C]">Wide Reach</span>
                  </div>
                  <p className="text-[#6B7280] text-sm mb-1">Quick Commerce Platform by Swiggy</p>
                  <p className="text-base text-[#374151] leading-relaxed max-w-2xl">
                    Swiggy Instamart is the quick commerce vertical from Swiggy, India's leading food delivery platform. It delivers groceries, fresh produce, and household essentials in 10–15 minutes, leveraging Swiggy's vast delivery network.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pb-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map(({ title, desc }) => (
              <div key={title} className="bg-white rounded-xl border border-[#E5E7EB] p-5">
                <div className="w-2 h-2 rounded-full mb-3" style={{ background: ACCENT }} />
                <p className="text-sm font-bold text-[#0B1F33] mb-1">{title}</p>
                <p className="text-xs text-[#6B7280] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#FFF7ED] border border-[#FED7AA] rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C2410C] mb-1">Coming Soon</p>
              <p className="text-lg font-bold text-[#0B1F33] mb-1">Swiggy Instamart Fee Calculator</p>
              <p className="text-sm text-[#374151]">Estimate Swiggy Instamart commission, GST, and net profit before listing.</p>
            </div>
            <div className="inline-flex items-center gap-2 bg-[#F97316]/15 text-[#C2410C] px-6 py-3 rounded-xl font-bold text-sm">
              <Clock size={15} /> Coming Soon
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-5">How to Sell on Swiggy Instamart</h2>
            <div className="space-y-3">
              {SELLER_STEPS.map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 text-white" style={{ background: ACCENT }}>{i + 1}</span>
                  <p className="text-sm text-[#374151] leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden">
            <div className="px-6 py-5 border-b border-[#E5E7EB]">
              <h2 className="text-xl font-bold text-[#0B1F33]">Swiggy Instamart Commission by Category</h2>
              <p className="text-sm text-[#6B7280] mt-1">Indicative rates. Final commission depends on seller agreement.</p>
            </div>
            <table className="w-full text-sm">
              <thead><tr className="bg-[#F8FAFB]"><th className="text-left px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#6B7280]">Category</th><th className="text-left px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#6B7280]">Commission Range</th></tr></thead>
              <tbody>{COMMISSION_TABLE.map(({ category, range }) => (<tr key={category} className="border-t border-[#F3F4F6] hover:bg-[#F8FAFB] transition-colors"><td className="px-6 py-3.5 text-[#374151]">{category}</td><td className="px-6 py-3.5 font-bold text-[#0B1F33]">{range}</td></tr>))}</tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6">
              <h3 className="text-base font-bold text-[#0B1F33] mb-4 flex items-center gap-2"><CheckCircle size={16} className="text-[#00C851]" /> Advantages</h3>
              <ul className="space-y-2.5">{PROS.map((p) => (<li key={p} className="flex items-start gap-2.5 text-sm text-[#374151]"><span className="w-1.5 h-1.5 rounded-full bg-[#00C851] shrink-0 mt-1.5" />{p}</li>))}</ul>
            </div>
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6">
              <h3 className="text-base font-bold text-[#0B1F33] mb-4 flex items-center gap-2"><AlertCircle size={16} className="text-[#EF4444]" /> Challenges</h3>
              <ul className="space-y-2.5">{CONS.map((c) => (<li key={c} className="flex items-start gap-2.5 text-sm text-[#374151]"><span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0 mt-1.5" />{c}</li>))}</ul>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-6">Frequently Asked Questions</h2>
            <div className="space-y-5">
              {FAQS.map(({ q, a }, i) => (<div key={i} className="border-b border-[#F3F4F6] last:border-0 pb-5 last:pb-0"><p className="text-sm font-bold text-[#0B1F33] mb-2">{q}</p><p className="text-sm text-[#6B7280] leading-relaxed">{a}</p></div>))}
            </div>
          </div>

          <div className="bg-[#F8FAFB] rounded-2xl border border-[#E5E7EB] p-6">
            <h3 className="text-base font-bold text-[#0B1F33] mb-4">Explore More Quick Commerce Platforms</h3>
            <div className="flex flex-wrap gap-3">
              {[{ name: 'Blinkit', href: '/quick-commerce/blinkit' }, { name: 'Zepto', href: '/quick-commerce/zepto' }, { name: 'Flipkart Minutes', href: '/quick-commerce/flipkart-minutes' }, { name: 'Amazon Now', href: '/quick-commerce/amazon-now' }, { name: 'JioMart', href: '/quick-commerce/jiomart' }].map(({ name, href }) => (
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
