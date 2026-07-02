import { Zap, Package, Store, Truck, Clock, ArrowRight, Calculator, TrendingUp, BarChart3, ShoppingBag, CheckCircle, ChevronRight } from 'lucide-react';
import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { Link } from '../../router';

const PLATFORMS = [
  {
    slug: 'blinkit',
    name: 'Blinkit',
    tagline: 'by Zomato',
    description: 'India\'s largest quick commerce platform. Delivers groceries, FMCG, and essentials in under 10 minutes across major cities.',
    accent: '#00C851',
    bg: '#ECFDF5',
    border: '#A7F3D0',
    badge: 'Market Leader',
    cities: '30+ cities',
  },
  {
    slug: 'zepto',
    name: 'Zepto',
    tagline: 'by KiranaKart',
    description: 'Fast-growing quick commerce startup focused on 10-minute grocery delivery with an extensive dark store network.',
    accent: '#6366F1',
    bg: '#EEF2FF',
    border: '#C7D2FE',
    badge: 'Fastest Growing',
    cities: '20+ cities',
  },
  {
    slug: 'swiggy-instamart',
    name: 'Swiggy Instamart',
    tagline: 'by Swiggy',
    description: 'Quick commerce vertical from Swiggy enabling rapid delivery of groceries and daily essentials through its vast logistics network.',
    accent: '#F97316',
    bg: '#FFF7ED',
    border: '#FED7AA',
    badge: 'Wide Reach',
    cities: '25+ cities',
  },
  {
    slug: 'flipkart-minutes',
    name: 'Flipkart Minutes',
    tagline: 'by Flipkart',
    description: 'Quick commerce offering from Flipkart delivering electronics, FMCG, and essentials within minutes leveraging its warehouse network.',
    accent: '#2563EB',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    badge: 'Electronics Focus',
    cities: '15+ cities',
  },
  {
    slug: 'amazon-now',
    name: 'Amazon Now',
    tagline: 'by Amazon India',
    description: 'Amazon\'s rapid delivery service offering household essentials, groceries, and products delivered within hours.',
    accent: '#F59E0B',
    bg: '#FFFBEB',
    border: '#FDE68A',
    badge: 'Prime Backed',
    cities: '10+ cities',
  },
  {
    slug: 'jiomart',
    name: 'JioMart',
    tagline: 'by Reliance',
    description: 'Reliance\'s hyperlocal delivery platform connecting customers with nearby stores for groceries, FMCG, and household products.',
    accent: '#0EA5E9',
    bg: '#F0F9FF',
    border: '#BAE6FD',
    badge: 'Kirana Network',
    cities: '200+ cities',
  },
];

const CALCULATORS = [
  {
    name: 'Blinkit Fee Calculator',
    description: 'Estimate Blinkit commission, GST impact, and expected profit before selling.',
    href: '/calculators/blinkit-seller-fee-calculator',
    badge: 'Live',
    accent: '#00C851',
  },
  {
    name: 'Zepto Fee Calculator',
    description: 'Calculate Zepto platform fees, commissions, and your net margin on every product.',
    href: '/calculators/zepto-fee-calculator',
    badge: 'Coming Soon',
    accent: '#6366F1',
  },
  {
    name: 'Swiggy Instamart Fee Calculator',
    description: 'Estimate Swiggy Instamart listing fees and commissions before launching your product.',
    href: '/calculators/swiggy-instamart-fee-calculator',
    badge: 'Coming Soon',
    accent: '#F97316',
  },
  {
    name: 'Quick Commerce Profit Calculator',
    description: 'Compare profitability across quick commerce platforms with one unified tool.',
    href: '/calculators/quick-commerce-profit-calculator',
    badge: 'Coming Soon',
    accent: '#0B1F33',
  },
  {
    name: 'Quick Commerce Pricing Calculator',
    description: 'Find the optimal selling price to remain profitable on quick commerce apps.',
    href: '/calculators/quick-commerce-pricing-calculator',
    badge: 'Coming Soon',
    accent: '#0EA5E9',
  },
  {
    name: 'Blinkit vs Zepto Profit Calculator',
    description: 'Compare net profit side by side between Blinkit and Zepto for any product.',
    href: '/calculators/blinkit-vs-zepto-profit-calculator',
    badge: 'Coming Soon',
    accent: '#F59E0B',
  },
];

const STEPS = [
  { icon: <Store size={22} />, step: '01', title: 'Brand Lists Product', desc: 'Seller onboards the product with pricing, images, and SKU details on the platform portal.' },
  { icon: <Package size={22} />, step: '02', title: 'Inventory in Dark Store', desc: 'Stock is dispatched to nearby dark stores strategically placed across city zones.' },
  { icon: <ShoppingBag size={22} />, step: '03', title: 'Customer Orders via App', desc: 'Customer places an order through the platform app, selecting product and delivery address.' },
  { icon: <Truck size={22} />, step: '04', title: 'Delivery Within Minutes', desc: 'Delivery partner picks order from dark store and delivers to the customer in under 15 minutes.' },
];

const COMPARISON = [
  { platform: 'Blinkit', speed: '8–12 min', commission: '15–30%', focus: 'Groceries, FMCG, Pharma', accent: '#00C851' },
  { platform: 'Zepto', speed: '10 min', commission: '18–28%', focus: 'Groceries, Beauty, Snacks', accent: '#6366F1' },
  { platform: 'Swiggy Instamart', speed: '10–15 min', commission: '15–25%', focus: 'Groceries, Daily Essentials', accent: '#F97316' },
  { platform: 'Flipkart Minutes', speed: '10–30 min', commission: '12–22%', focus: 'Electronics, Appliances, FMCG', accent: '#2563EB' },
  { platform: 'Amazon Now', speed: '2–4 hrs', commission: '8–20%', focus: 'Household, Groceries, Books', accent: '#F59E0B' },
  { platform: 'JioMart', speed: '30–60 min', commission: '10–18%', focus: 'Groceries, Kirana, FMCG', accent: '#0EA5E9' },
];

const STATS = [
  { value: '₹45,000 Cr', label: 'Market size by 2027', icon: <TrendingUp size={18} /> },
  { value: '6 Platforms', label: 'Major quick commerce apps', icon: <Store size={18} /> },
  { value: '10 Min', label: 'Average delivery time', icon: <Clock size={18} /> },
  { value: '100 Mn+', label: 'Addressable users in India', icon: <BarChart3 size={18} /> },
];

export function QuickCommercePage() {
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Quick Commerce', href: '/quick-commerce' },
  ];

  return (
    <>
      <SEOHead
        title="Quick Commerce Platforms in India | Fees, Seller Guides & Profit Calculators"
        description="Compare Blinkit, Zepto, Swiggy Instamart, Flipkart Minutes, Amazon Now and JioMart. Learn commissions, fees and calculate product profitability with quick commerce calculators."
        canonical="https://ecomgrow.in/quick-commerce"
      />

      <div className="min-h-screen bg-[#F8FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb items={breadcrumbItems} />
        </div>

        {/* Hero */}
        <section className="relative overflow-hidden bg-[#0B1F33] pt-16 pb-20">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0D2A47] via-[#0B1F33] to-[#071524] pointer-events-none" />
          <div className="absolute top-0 right-0 w-[600px] h-[600px] opacity-[0.04] pointer-events-none">
            <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="300" cy="300" r="280" stroke="white" strokeWidth="1" />
              <circle cx="300" cy="300" r="200" stroke="white" strokeWidth="1" />
              <circle cx="300" cy="300" r="120" stroke="white" strokeWidth="1" />
              <line x1="20" y1="300" x2="580" y2="300" stroke="white" strokeWidth="0.5" />
              <line x1="300" y1="20" x2="300" y2="580" stroke="white" strokeWidth="0.5" />
            </svg>
          </div>
          {/* Accent blobs */}
          <div className="absolute -left-20 top-10 w-64 h-64 rounded-full bg-[#00C851]/5 blur-3xl pointer-events-none" />
          <div className="absolute right-0 bottom-0 w-72 h-72 rounded-full bg-[#0EA5E9]/5 blur-3xl pointer-events-none" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-[#00C851]/10 border border-[#00C851]/20 rounded-full px-4 py-1.5 mb-6">
                <Zap size={13} className="text-[#00C851]" />
                <span className="text-xs font-semibold text-[#00C851] tracking-wide uppercase">Quick Commerce Intelligence Hub</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
                Quick Commerce<br />
                <span style={{ background: 'linear-gradient(135deg, #00C851 0%, #00A843 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  Platforms in India
                </span>
              </h1>
              <p className="text-lg text-[#7EB8E8] font-medium mb-4 leading-relaxed">
                Compare marketplaces, understand platform commissions, and calculate product profitability before selling on quick commerce apps.
              </p>
              <p className="text-sm text-[#5A7A92] leading-relaxed mb-8 max-w-2xl">
                Quick commerce is rapidly transforming retail in India. Platforms like Blinkit, Zepto and Swiggy Instamart allow brands to deliver products to customers within minutes. This hub helps sellers understand platform fees, margins and profitability before launching products.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="#platforms"
                  className="inline-flex items-center gap-2 bg-[#00C851] hover:bg-[#00A843] text-white px-6 py-3 rounded-xl font-bold text-sm transition-colors"
                >
                  Explore Platforms <ArrowRight size={15} />
                </Link>
                <Link
                  href="#calculators"
                  className="inline-flex items-center gap-2 bg-white/8 hover:bg-white/12 border border-white/10 text-[#D4E4F0] px-6 py-3 rounded-xl font-semibold text-sm transition-colors"
                >
                  <Calculator size={15} /> View Calculators
                </Link>
              </div>
            </div>
          </div>

          {/* Stats bar */}
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {STATS.map(({ value, label, icon }) => (
                <div key={label} className="bg-white/5 border border-white/8 rounded-xl px-5 py-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#00C851]/10 flex items-center justify-center shrink-0 text-[#00C851]">
                    {icon}
                  </div>
                  <div>
                    <p className="text-base font-bold text-white leading-tight">{value}</p>
                    <p className="text-xs text-[#5A7A92]">{label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Platform Cards */}
        <section id="platforms" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00C851] mb-2">Marketplace Directory</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F33] mb-3">Quick Commerce Platforms</h2>
            <p className="text-sm text-[#6B7280] max-w-xl">Explore India's leading quick commerce platforms. Click any platform to see seller guides, onboarding details, and fee structures.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PLATFORMS.map((p) => (
              <Link
                key={p.slug}
                href={`/quick-commerce/${p.slug}`}
                className="group bg-white rounded-2xl border border-[#E5E7EB] hover:border-transparent hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer block"
                style={{ '--accent': p.accent } as React.CSSProperties}
              >
                <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${p.accent}, ${p.accent}88)` }} />
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center text-lg font-black" style={{ background: p.bg, color: p.accent }}>
                        {p.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-base font-bold text-[#0B1F33] leading-tight">{p.name}</p>
                        <p className="text-xs text-[#9CA3AF]">{p.tagline}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full" style={{ background: p.bg, color: p.accent }}>
                      {p.badge}
                    </span>
                  </div>
                  <p className="text-sm text-[#6B7280] leading-relaxed mb-5">{p.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#9CA3AF] flex items-center gap-1.5">
                      <Store size={12} /> {p.cities}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors group-hover:gap-2.5" style={{ color: p.accent }}>
                      Explore <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="bg-[#0B1F33] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#00C851] mb-2">Platform Model</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">How Quick Commerce Works</h2>
              <p className="text-sm text-[#5A7A92] max-w-xl mx-auto">From product listing to doorstep delivery — the complete quick commerce seller journey.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {STEPS.map(({ icon, step, title, desc }, i) => (
                <div key={step} className="relative">
                  {i < STEPS.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-[calc(100%+10px)] w-[calc(100%-20px)] h-px bg-gradient-to-r from-[#00C851]/30 to-transparent z-10" />
                  )}
                  <div className="bg-white/5 border border-white/8 rounded-2xl p-6 h-full hover:bg-white/8 transition-colors">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#00C851]/10 flex items-center justify-center text-[#00C851]">
                        {icon}
                      </div>
                      <span className="text-3xl font-black text-white/10">{step}</span>
                    </div>
                    <p className="text-base font-bold text-white mb-2">{title}</p>
                    <p className="text-sm text-[#5A7A92] leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Calculators */}
        <section id="calculators" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00C851] mb-2">Free Tools</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F33] mb-3">Quick Commerce Calculators</h2>
            <p className="text-sm text-[#6B7280] max-w-xl">These tools help sellers estimate commissions, pricing, and profit margins before launching products on quick commerce platforms.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CALCULATORS.map((c) => {
              const isLive = c.badge === 'Live';
              return (
                <div
                  key={c.name}
                  className={`group bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isLive ? 'border-[#E5E7EB] hover:border-transparent hover:shadow-xl cursor-pointer' : 'border-[#E5E7EB] opacity-70'
                  }`}
                >
                  <div className="h-1 w-full" style={{ background: isLive ? `linear-gradient(90deg, ${c.accent}, ${c.accent}88)` : '#E5E7EB' }} />
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-[#F3F4F6] flex items-center justify-center">
                        <Calculator size={18} className="text-[#6B7280]" />
                      </div>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        isLive ? 'bg-[#ECFDF5] text-[#065F46]' : 'bg-[#F3F4F6] text-[#9CA3AF]'
                      }`}>
                        {c.badge}
                      </span>
                    </div>
                    <p className="text-base font-bold text-[#0B1F33] mb-2">{c.name}</p>
                    <p className="text-sm text-[#6B7280] leading-relaxed mb-5">{c.description}</p>
                    {isLive ? (
                      <Link
                        href={c.href}
                        className="inline-flex items-center gap-2 text-sm font-semibold transition-all hover:gap-3"
                        style={{ color: c.accent }}
                      >
                        Open Calculator <ArrowRight size={14} />
                      </Link>
                    ) : (
                      <span className="text-sm font-semibold text-[#9CA3AF] flex items-center gap-2">
                        <Clock size={14} /> Coming Soon
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Comparison Table */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00C851] mb-2">Side by Side</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F33] mb-3">Quick Commerce Platform Comparison</h2>
            <p className="text-sm text-[#6B7280]">Compare delivery speed, commission ranges, and category focus across all major platforms.</p>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F8FAFB] border-b border-[#E5E7EB]">
                    <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-[#6B7280]">Platform</th>
                    <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-[#6B7280]">Delivery Speed</th>
                    <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-[#6B7280]">Commission Range</th>
                    <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-[#6B7280]">Category Focus</th>
                    <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-[#6B7280]">Explore</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row, i) => (
                    <tr key={row.platform} className={`border-b border-[#F3F4F6] hover:bg-[#F8FAFB] transition-colors ${i === COMPARISON.length - 1 ? 'border-0' : ''}`}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: row.accent }} />
                          <span className="font-bold text-[#0B1F33]">{row.platform}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 text-[#374151]">
                          <Clock size={13} className="text-[#9CA3AF]" /> {row.speed}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-[#0B1F33]">{row.commission}</span>
                      </td>
                      <td className="px-6 py-4 text-[#6B7280]">{row.focus}</td>
                      <td className="px-6 py-4">
                        <Link
                          href={`/quick-commerce/${PLATFORMS.find(p => p.name === row.platform)?.slug || ''}`}
                          className="inline-flex items-center gap-1 text-sm font-semibold transition-colors hover:gap-2"
                          style={{ color: row.accent }}
                        >
                          View <ChevronRight size={13} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="bg-gradient-to-r from-[#0B1F33] to-[#0D2A47] rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 border border-[#1A3A5C]">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle size={16} className="text-[#00C851]" />
                <span className="text-xs font-semibold uppercase tracking-widest text-[#00C851]">Free Consultation</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Ready to Sell on Quick Commerce?</h2>
              <p className="text-[#8BA3B8] text-sm leading-relaxed max-w-lg">
                Our team helps brands launch, optimize, and scale on Blinkit, Zepto, and other quick commerce platforms. Get a profitability review before you invest in inventory.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#00C851] hover:bg-[#00A843] text-white px-7 py-3.5 rounded-xl font-bold text-sm transition-colors"
              >
                Get a Free Review <ArrowRight size={15} />
              </Link>
              <Link
                href="/calculators/blinkit-seller-fee-calculator"
                className="inline-flex items-center justify-center gap-2 bg-white/8 hover:bg-white/12 border border-white/12 text-white px-7 py-3.5 rounded-xl font-semibold text-sm transition-colors"
              >
                <Calculator size={15} /> Try Calculator
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
