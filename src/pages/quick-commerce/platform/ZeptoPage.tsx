import { Calculator, CheckCircle, AlertCircle, ChevronRight, Clock } from 'lucide-react';
import { SEOHead } from '../../../components/SEOHead';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { Link } from '../../../router';

const ACCENT = '#6366F1';

const FEATURES = [
  { title: '10 Min Delivery', desc: 'Zepto targets 10-minute delivery across all active service zones.' },
  { title: '20+ Cities', desc: 'Strong presence in Bengaluru, Mumbai, Delhi NCR, Hyderabad, Pune, Chennai and more.' },
  { title: 'Startup Backed', desc: 'Founded in 2021, Zepto raised over $1 billion in funding and growing rapidly.' },
  { title: 'Dark Store First', desc: 'Operates a network of strategically placed dark stores for quick order dispatch.' },
];

const COMMISSION_TABLE = [
  { category: 'Grocery & Staples', range: '12–18%' },
  { category: 'Snacks & Beverages', range: '15–22%' },
  { category: 'Personal Care', range: '20–28%' },
  { category: 'Health & Wellness', range: '18–25%' },
  { category: 'Dairy & Eggs', range: '10–16%' },
  { category: 'Baby Products', range: '22–30%' },
];

const SELLER_STEPS = [
  'Apply to Zepto\'s seller program via their partner onboarding portal.',
  'Submit GST, PAN, FSSAI (food products), and banking documents.',
  'Upload product catalogue with barcodes, pricing, and weight details.',
  'Negotiate commission terms with the Zepto category team.',
  'Dispatch initial inventory to designated Zepto dark stores.',
  'Complete listing review and go live on the platform.',
];

const PROS = [
  'Rapidly growing user base across tier-1 cities',
  'Strong demand for fresh, healthy, and premium products',
  'Efficient dark store distribution model',
  'Well-funded platform with long-term growth potential',
  'Active category development and brand partnerships',
];

const CONS = [
  'Commission rates can be high for low-margin products',
  'Onboarding can be competitive and selective',
  'Limited coverage compared to Blinkit in some cities',
  'Strict freshness and packaging standards for food products',
  'Inventory management at dark stores requires planning',
];

const FAQS = [
  { q: 'How do I sell on Zepto?', a: 'You can apply through Zepto\'s partner portal. Submit your business documents, product catalogue, and agree to commission terms. The process typically takes 3–5 weeks.' },
  { q: 'What commission does Zepto charge?', a: 'Zepto commission ranges from 12% to 30% depending on category. Grocery and dairy have lower commissions while personal care and baby products can be higher.' },
  { q: 'What categories does Zepto focus on?', a: 'Zepto primarily focuses on groceries, snacks, beverages, personal care, dairy, and health products. Electronics and apparel are limited.' },
  { q: 'Is Zepto available in my city?', a: 'Zepto is currently active in Bengaluru, Mumbai, Delhi NCR, Hyderabad, Pune, Chennai, Kolkata, Jaipur, Ahmedabad, and several other cities.' },
  { q: 'How does Zepto compare to Blinkit?', a: 'Both offer similar 10-minute delivery, but Blinkit has wider coverage and Zomato\'s backing. Zepto is strong in health-conscious product categories and offers competitive seller terms in some niches.' },
];

export function ZeptoPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Quick Commerce', href: '/quick-commerce' },
    { label: 'Zepto', href: '/quick-commerce/zepto' },
  ];

  return (
    <>
      <SEOHead
        title="Zepto Seller Guide India 2026 | Commission, Fees & How to Sell"
        description="Complete guide to selling on Zepto. Learn Zepto commission rates, onboarding steps, dark store model, and how to calculate profit before listing products."
        canonical="https://ecomgrow.in/quick-commerce/zepto"
      />

      <div className="min-h-screen bg-[#F8FAFB]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb items={breadcrumbs} />
        </div>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden">
            <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${ACCENT}, #818CF8)` }} />
            <div className="p-8 sm:p-10">
              <div className="flex items-start gap-5 flex-wrap">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black shrink-0 bg-[#EEF2FF] text-[#6366F1]">Z</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap mb-2">
                    <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1F33]">Zepto</h1>
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EEF2FF] text-[#4338CA]">Fastest Growing</span>
                  </div>
                  <p className="text-[#6B7280] text-sm mb-1">Quick Commerce Platform by KiranaKart Technologies</p>
                  <p className="text-base text-[#374151] leading-relaxed max-w-2xl">
                    Zepto is one of India's fastest-growing quick commerce startups, focused on 10-minute delivery of groceries, personal care, and daily essentials. With over $1 billion in funding, Zepto is aggressively expanding its dark store network.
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

          <div className="bg-[#EEF2FF] border border-[#C7D2FE] rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#4338CA] mb-1">Coming Soon</p>
              <p className="text-lg font-bold text-[#0B1F33] mb-1">Zepto Fee Calculator</p>
              <p className="text-sm text-[#374151]">Estimate Zepto commission, GST, and net profit before listing your product.</p>
            </div>
            <div className="inline-flex items-center gap-2 bg-[#6366F1]/15 text-[#4338CA] px-6 py-3 rounded-xl font-bold text-sm">
              <Clock size={15} /> Coming Soon
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-5">How to Sell on Zepto</h2>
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
              <h2 className="text-xl font-bold text-[#0B1F33]">Zepto Commission by Category</h2>
              <p className="text-sm text-[#6B7280] mt-1">Indicative rates. Final commission depends on your seller agreement.</p>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F8FAFB]">
                  <th className="text-left px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#6B7280]">Category</th>
                  <th className="text-left px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#6B7280]">Commission Range</th>
                </tr>
              </thead>
              <tbody>
                {COMMISSION_TABLE.map(({ category, range }) => (
                  <tr key={category} className="border-t border-[#F3F4F6] hover:bg-[#F8FAFB] transition-colors">
                    <td className="px-6 py-3.5 text-[#374151]">{category}</td>
                    <td className="px-6 py-3.5 font-bold text-[#0B1F33]">{range}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6">
              <h3 className="text-base font-bold text-[#0B1F33] mb-4 flex items-center gap-2"><CheckCircle size={16} className="text-[#00C851]" /> Advantages</h3>
              <ul className="space-y-2.5">
                {PROS.map((p) => (<li key={p} className="flex items-start gap-2.5 text-sm text-[#374151]"><span className="w-1.5 h-1.5 rounded-full bg-[#00C851] shrink-0 mt-1.5" />{p}</li>))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6">
              <h3 className="text-base font-bold text-[#0B1F33] mb-4 flex items-center gap-2"><AlertCircle size={16} className="text-[#EF4444]" /> Challenges</h3>
              <ul className="space-y-2.5">
                {CONS.map((c) => (<li key={c} className="flex items-start gap-2.5 text-sm text-[#374151]"><span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0 mt-1.5" />{c}</li>))}
              </ul>
            </div>
          </div>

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

          <div className="bg-[#F8FAFB] rounded-2xl border border-[#E5E7EB] p-6">
            <h3 className="text-base font-bold text-[#0B1F33] mb-4">Explore More Quick Commerce Platforms</h3>
            <div className="flex flex-wrap gap-3">
              {[{ name: 'Blinkit', href: '/quick-commerce/blinkit' }, { name: 'Swiggy Instamart', href: '/quick-commerce/swiggy-instamart' }, { name: 'Flipkart Minutes', href: '/quick-commerce/flipkart-minutes' }, { name: 'Amazon Now', href: '/quick-commerce/amazon-now' }, { name: 'JioMart', href: '/quick-commerce/jiomart' }].map(({ name, href }) => (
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
