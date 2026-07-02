import { Calculator, TrendingUp, BarChart3, Target, BookOpen, ArrowRight, LineChart, Users, TrendingDown, Repeat2, X, Check, Eye, Zap, GitBranch, DollarSign, LayoutGrid, CheckCircle } from 'lucide-react';
import { Card } from '../components/Card';
import { Link } from '../router';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { SEOHead } from '../components/SEOHead';
import { HeroSection } from '../components/HeroSection';
import { TrustStrip } from '../components/TrustStrip';
import { GrowthStoriesPreview } from '../components/GrowthStoriesPreview';
import { TestimonialSection } from '../components/TestimonialSection';
import { StickyFloatingCTA } from '../components/StickyFloatingCTA';
import { useState } from 'react';

export function HomePage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    website: '',
    revenue: '',
    channel: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const calculators = [
    {
      title: 'Amazon India Profit Calculator',
      description: 'Calculate exact Amazon India profit margins with referral fees, FBA costs, and GST impact.',
      url: '/calculators/amazon-india-profit-calculator'
    },
    {
      title: 'Amazon Global Profit Calculator',
      description: 'Calculate profit margins across 15 Amazon marketplaces including US, UK, Germany, and more.',
      url: '/amazon-profit-calculator'
    },
    {
      title: 'Flipkart Seller Fee Calculator',
      description: 'Calculate Flipkart commission, shipping fees, and net settlement for your products.',
      url: '/calculators/flipkart-seller-fee-calculator'
    },
    {
      title: 'Meesho Profit Calculator',
      description: 'Calculate Meesho commission, shipping fees, and true net profit for your products.',
      url: '/calculators/meesho-profit-calculator'
    },
    {
      title: 'Amazon US Profit Calculator',
      description: 'Model exact Amazon.com seller economics with FBA fees, referral fees, and US sales tax.',
      url: '/amazon-profit-calculator/us'
    },
    {
      title: 'Amazon UK Profit Calculator',
      description: 'Calculate Amazon UK profit margins including 20% VAT, FBA fees, and post-Brexit compliance.',
      url: '/amazon-profit-calculator/uk'
    }
  ];

  const guides = [
    {
      title: 'Amazon FBA Fees & Profit Guide: Complete 2025 Breakdown',
      category: 'Fulfillment',
      readTime: '12 min read',
      url: '/guide/amazon-fba-fees-and-profit-guide',
      excerpt: 'Complete guide to Amazon FBA fulfillment fees, storage costs, and dimensional weight calculations with profitability modeling.'
    },
    {
      title: 'Amazon Listing Optimization Guide: Rank & Convert',
      category: 'Marketplaces',
      readTime: '10 min read',
      url: '/guide/amazon-listing-optimization-guide',
      excerpt: 'Detailed breakdown of Amazon India listing optimization strategies, keyword placement, and conversion rate improvements.'
    },
    {
      title: 'How to Reduce Amazon ACoS: The Profitability Framework',
      category: 'Strategy',
      readTime: '15 min read',
      url: '/guide/how-to-reduce-acos-amazon',
      excerpt: 'Master contribution margin, CAC, LTV, and unit economics modeling for sustainable Amazon advertising growth.'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <StickyFloatingCTA />
      <SEOHead
        title="Ecommerce Growth Agency for D2C & Marketplace | EcomGrow"
        description="Profitable eCommerce growth agency for Amazon, Flipkart & D2C brands. We optimize margins, CAC & scale 200+ brands with our Revenue Control Framework."
        canonical="https://ecomgrow.in/"
        keywords="ecommerce growth agency, D2C marketing, Amazon marketing services, marketplace growth, contribution margin optimization, ecommerce profit calculator, sustainable growth strategy, profitable revenue scaling"
        schema={{
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "EcomGrow",
          "description": "Profit-Led D2C Growth Partner and Commerce Intelligence Platform",
          "url": "https://ecomgrow.in/",
          "logo": "https://ecomgrow.in/logo.png",
          "sameAs": [
            "https://twitter.com/roihunt",
            "https://linkedin.com/company/roihunt"
          ],
          "contactPoint": [
            {
              "@type": "ContactPoint",
              "contactType": "Sales",
              "telephone": "+91-9999358933",
              "email": "hello@ecomgrow.in",
              "url": "https://ecomgrow.in/contact"
            }
          ]
        }}
      />

      <HeroSection />

      <TrustStrip />

      <GrowthStoriesPreview />

      {/* Revenue Control Framework */}
      <section className="bg-white py-20 lg:py-28" id="services">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">

          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-[#F3F7FB] border border-[#D9E2EC] rounded-full px-4 py-1.5 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C7E64B] inline-block"></span>
              <span className="text-xs font-600 text-[#0A2342] tracking-wide uppercase">The Revenue Control Framework™</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-[#0A2342] mb-4 leading-tight tracking-tight">
              One Integrated System.<br className="hidden sm:block" /> Four Compounding Pillars.
            </h2>
            <p className="text-lg text-[#475569] font-400 max-w-2xl mx-auto leading-relaxed">
              Growth without a framework is just spend. The Revenue Control Framework™ connects every function — acquisition, marketplace, creative, retention — under a single margin discipline.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
            {[
              {
                number: '01',
                pillar: 'Margin Clarity',
                icon: DollarSign,
                desc: 'Full cost stack visibility before any scaling decision. CM1, CM2, and CM3 mapped by channel, SKU, and cohort. The foundation everything else builds on.',
                service: 'Profitability Audit',
                serviceUrl: '/services/profitability-audit',
              },
              {
                number: '02',
                pillar: 'Channel Efficiency',
                icon: BarChart3,
                desc: 'Media allocation governed by contribution economics. Blended CAC targets derived from your margin model — not platform benchmarks or industry averages.',
                service: 'ROI Optimisation',
                serviceUrl: '/services/roi-optimization',
              },
              {
                number: '03',
                pillar: 'Creative Velocity',
                icon: Zap,
                desc: 'A structured creative testing infrastructure with weekly iteration cycles. Performance measured against margin impact — not CTR, not impressions.',
                service: 'ROI Optimisation',
                serviceUrl: '/services/roi-optimization',
              },
              {
                number: '04',
                pillar: 'Retention Compounding',
                icon: Repeat2,
                desc: 'LTV architecture built into the acquisition model. Email, WhatsApp, and lifecycle systems that reduce effective CAC with every passing cohort.',
                service: 'Strategic Consulting',
                serviceUrl: '/services/consulting',
              },
            ].map((p, i) => {
              const Icon = p.icon;
              return (
                <div key={i} className="group bg-[#FAFBFC] border border-[#D9E2EC] rounded-2xl p-6 sm:p-7 hover:border-[#0A2342] hover:bg-white hover:shadow-[0_6px_24px_rgba(10,35,66,0.08)] transition-all duration-300">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="text-3xl font-800 text-[#D9E2EC] leading-none flex-shrink-0 pt-0.5">{p.number}</div>
                    <div className="flex-shrink-0 w-10 h-10 bg-white border border-[#D9E2EC] rounded-xl flex items-center justify-center group-hover:bg-[#0A2342] group-hover:border-[#0A2342] transition-all duration-300 shadow-[0_1px_4px_rgba(10,35,66,0.06)]">
                      <Icon size={18} className="text-[#0A2342] group-hover:text-[#C7E64B] transition-colors duration-300" />
                    </div>
                  </div>
                  <h3 className="text-lg font-800 text-[#0A2342] mb-2">{p.pillar}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed font-400 mb-5">{p.desc}</p>
                  <Link href={p.serviceUrl} className="inline-flex items-center gap-1.5 text-xs font-700 text-[#0A2342] hover:text-[#06172B] group/link">
                    {p.service}
                    <ArrowRight size={13} className="group-hover/link:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="bg-[#F3F7FB] border border-[#D9E2EC] rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <div className="text-xs font-700 text-[#94A3B8] uppercase tracking-wide mb-2">Services Built on This Framework</div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: 'Profitability Audit', url: '/services/profitability-audit' },
                    { label: 'ROI Optimisation', url: '/services/roi-optimization' },
                    { label: 'Marketplace Strategy', url: '/services/marketplace-strategy' },
                    { label: 'Fee Analysis', url: '/services/fee-analysis' },
                    { label: 'Strategic Consulting', url: '/services/consulting' },
                  ].map((s, i) => (
                    <Link key={i} href={s.url} className="text-xs font-600 text-[#0A2342] bg-white border border-[#D9E2EC] px-3 py-1.5 rounded-lg hover:border-[#0A2342] hover:bg-[#0A2342] hover:text-white transition-all duration-200 shadow-[0_1px_3px_rgba(10,35,66,0.04)]">
                      {s.label}
                    </Link>
                  ))}
                </div>
              </div>
              <Link href="/contact" className="flex-shrink-0">
                <button className="inline-flex items-center gap-2 bg-[#0A2342] text-white font-700 text-sm px-6 py-3 rounded-xl hover:bg-[#06172B] transition-colors whitespace-nowrap shadow-[0_4px_14px_rgba(10,35,66,0.20)]">
                  Book Strategy Call
                  <ArrowRight size={15} />
                </button>
              </Link>
            </div>
          </div>

        </div>
      </section>

      <div className="section-divider max-w-6xl mx-auto"></div>

      {/* Comparison — dark section */}
      <section className="bg-[#06172B] py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[1px] bg-gradient-to-r from-transparent via-[#0A2342] to-transparent"></div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[1px] bg-gradient-to-r from-transparent via-[#0A2342] to-transparent"></div>
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#0A2342] blur-3xl opacity-50"></div>
          <div className="absolute -bottom-24 -left-24 w-[350px] h-[350px] rounded-full bg-[#0A2342] blur-3xl opacity-40"></div>
        </div>

        <div className="max-w-5xl mx-auto px-5 sm:px-6 relative z-10">

          <div className="text-center mb-14 lg:mb-18">
            <div className="inline-flex items-center gap-2 bg-[#0A2342] border border-[#1A3A5C] rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C7E64B] inline-block"></span>
              <span className="text-xs font-600 text-[#94B8D0] tracking-wide uppercase">The EcomGrow Difference</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[3.2rem] font-800 text-white mb-4 leading-tight tracking-tight">
              Most agencies optimize<br className="hidden sm:block" /> for spend. We optimize<br className="hidden sm:block" /> for profit.
            </h2>
            <p className="text-base sm:text-lg text-[#7EB8E0] font-400 max-w-xl mx-auto leading-relaxed">
              In a market full of dashboards and decks, execution discipline is the only thing that compounds.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-[#1A3A5C]">
            <div className="grid grid-cols-[1fr_1fr] border-b border-[#1A3A5C]">
              <div className="px-5 py-4 sm:px-8 sm:py-5 bg-[#0A2342]">
                <span className="text-xs sm:text-sm font-700 text-[#4B7A9E] uppercase tracking-widest">Typical Agency</span>
              </div>
              <div className="px-5 py-4 sm:px-8 sm:py-5 bg-[#0A2342]/80 border-l border-[#1A3A5C]">
                <span className="text-xs sm:text-sm font-700 text-[#C7E64B] uppercase tracking-widest">EcomGrow</span>
              </div>
            </div>

            {[
              {
                icon: <DollarSign size={16} />,
                bad: 'Chases ROAS. Ignores contribution margin.',
                good: 'Optimizes blended CAC and contribution margin — not vanity ROAS.',
              },
              {
                icon: <Eye size={16} />,
                bad: 'Pumps ad spend before fixing conversion leaks.',
                good: 'Fixes product page, offer, and checkout first. Then scales.',
              },
              {
                icon: <Zap size={16} />,
                bad: 'One-off creatives with no testing structure.',
                good: 'Weekly creative testing cadence with a structured iteration roadmap.',
              },
              {
                icon: <TrendingDown size={16} />,
                bad: 'Discount-driven revenue spikes that kill margins.',
                good: 'Grows AOV and repeat purchase rate before touching discounts.',
              },
              {
                icon: <BarChart3 size={16} />,
                bad: 'Reports numbers. Never owns decisions.',
                good: 'Makes daily performance calls. Accountable, not just observant.',
              },
              {
                icon: <LayoutGrid size={16} />,
                bad: 'Siloed teams: ads here, retention there, marketplace elsewhere.',
                good: 'One integrated strategy: Meta, Google, Marketplaces, Email, WhatsApp.',
              },
            ].map((row, i) => (
              <div
                key={i}
                className={`grid grid-cols-[1fr_1fr] border-b border-[#1A3A5C] last:border-b-0 diff-row animate-slide-up row-stagger-${i + 1}`}
              >
                <div className="px-5 py-5 sm:px-8 sm:py-6 bg-[#061424] flex gap-3 items-start">
                  <div className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-[#1A3A5C] flex items-center justify-center">
                    <X size={12} className="text-[#4B7A9E]" />
                  </div>
                  <p className="text-[#4B7A9E] text-sm sm:text-base leading-relaxed font-400">
                    {row.bad}
                  </p>
                </div>
                <div className="px-5 py-5 sm:px-8 sm:py-6 bg-[#06172B] border-l border-[#1A3A5C] flex gap-3 items-start">
                  <div className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-[#C7E64B]/15 border border-[#C7E64B]/30 flex items-center justify-center">
                    <Check size={12} className="text-[#C7E64B]" />
                  </div>
                  <p className="text-[#E2EEF8] text-sm sm:text-base leading-relaxed font-500">
                    {row.good}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-[#0A2342] font-700 text-sm px-7 py-3.5 rounded-xl hover:bg-[#EAF2FB] transition-colors shadow-[0_4px_14px_rgba(0,0,0,0.25)]">
                See This In Action
                <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/portfolio">
              <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-transparent text-[#7EB8E0] border border-[#1A3A5C] font-600 text-sm px-7 py-3.5 rounded-xl hover:border-[#C7E64B] hover:text-[#C7E64B] transition-colors">
                View Case Studies
                <ArrowRight size={16} />
              </button>
            </Link>
          </div>

        </div>
      </section>

      <div className="section-divider max-w-6xl mx-auto"></div>

      {/* Profitability Outcomes — stats */}
      <section className="bg-[#F3F7FB] py-24 lg:py-32">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-white border border-[#D9E2EC] rounded-full px-4 py-1.5 mb-5 shadow-[0_1px_4px_rgba(10,35,66,0.04)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C7E64B]"></span>
              <span className="text-xs font-600 text-[#0A2342] tracking-wide uppercase">By the Numbers</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-[#0A2342] mb-4 leading-tight tracking-tight">
              Profitability Outcomes
            </h2>
            <p className="text-lg text-[#475569] font-400 max-w-xl mx-auto">
              Performance metrics that matter: contribution margin, sustainable CAC, and profitable revenue scale
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {[
              { value: '₹500Cr+', label: 'Profitable Revenue Scaled', accent: true },
              { value: '35%+', label: 'Avg Margin Improvement', accent: true },
              { value: '200+', label: 'Brands Optimized', accent: false },
              { value: '₹50Cr+', label: 'Ad Spend Managed', accent: false },
            ].map((stat, i) => (
              <div key={i} className="bg-white border border-[#D9E2EC] rounded-2xl p-6 text-center shadow-[0_2px_8px_rgba(10,35,66,0.04)] hover:shadow-[0_6px_20px_rgba(10,35,66,0.08)] transition-shadow duration-300">
                <div className={`text-3xl lg:text-4xl font-800 mb-2 leading-tight ${stat.accent ? 'text-[#0A2342]' : 'text-[#0A2342]'}`}>
                  {stat.value}
                </div>
                {stat.accent && (
                  <div className="flex justify-center mb-1.5">
                    <span className="w-6 h-0.5 rounded-full bg-[#C7E64B]"></span>
                  </div>
                )}
                <p className="text-[#475569] text-xs font-500 leading-snug">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-6xl mx-auto"></div>

      {/* Brands we've worked with */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-[#0A2342] mb-4 leading-tight tracking-tight">
              More Real Growth Stories<br className="hidden sm:block" /> Than Most Agencies Have Clients
            </h2>
            <p className="text-lg text-[#475569] font-400 max-w-2xl mx-auto leading-relaxed">
              Trusted across categories. Real brands. Real outcomes.
            </p>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
            {[
              { name: "Haldiram's", logoImg: '/client-haldiram.webp' },
              { name: 'UNIBIC', logoImg: '/client-unibic.webp' },
              { name: 'Blue Tokai', logoImg: '/client-blue-tokai.webp' },
              { name: 'Anju Modi', logoImg: '/client-anju-modi.webp' },
              { name: 'ampm', logoImg: '/client-ampm.webp' },
              { name: 'The Dance Bible', logoImg: '/client-the-dance-bible.webp' },
              { name: 'Oye Happy', logoImg: '/client-oye-happy.webp' },
              { name: 'St.Botanica', logoImg: '/client-st-botanica.webp' },
              { name: 'Lotus Organics+', logoImg: '/client-lotus-organics.webp' },
              { name: 'Pilgrim', logoImg: '/client-pilgrims.webp' },
              { name: 'Maharishi Ayurveda', logoImg: '/client-maharishi-ayurveda.webp' },
              { name: 'Modigold', logoImg: '/modigold.png' },
              { name: 'Gulmohar Lane', logoImg: '/client-gulmohar-lane.webp' },
              { name: 'Kapoor Lamp Shades', logoImg: '/client-kapoor-lamp-shades.webp' },
              { name: 'Bharat Grandeur Homes', logoImg: '/client-bharat-grandeur-homes.webp' },
              { name: 'Blue Nectar', logoImg: '/client-blue-nectar.webp' },
              { name: 'Sanfe', logoImg: '/client-sanfe.webp' },
              { name: 'Oriental Botanics', logoImg: '/BeFunky-design-37-3.png' },
            ].map((brand, index) => (
              <div
                key={index}
                className="group bg-white border border-[#E8EDF3] rounded-xl p-3 flex flex-col items-center justify-center hover:border-[#C5D2E0] hover:shadow-[0_2px_12px_rgba(10,35,66,0.07)] transition-all duration-300 min-h-[90px]"
              >
                <img
                  src={brand.logoImg}
                  alt={brand.name}
                  className="max-h-16 max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-6xl mx-auto"></div>

      {/* About paragraph */}
      <section className="bg-[#F3F7FB] py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <article className="space-y-5">
            <p className="text-[#475569] leading-relaxed font-400 text-base max-w-3xl">
              EcomGrow is a <strong className="font-700 text-[#0F172A]">Profit-Led D2C Growth Partner</strong>. We architect profitable revenue systems for ecommerce brands that understand unit economics, contribution margin, and sustainable scaling.
            </p>
            <p className="text-[#475569] leading-relaxed font-400 text-base max-w-3xl">
              Our approach is <strong className="font-700 text-[#0F172A]">Revenue Architecture</strong>: We design integrated, multi-channel growth systems that optimize for profitability first. Whether scaling on <strong className="font-700 text-[#0F172A]">Shopify, Amazon, Flipkart, or Nykaa</strong>, we map channel economics, engineer blended CAC, and align execution with your unit economics.
            </p>
            <p className="text-[#475569] leading-relaxed font-400 text-base max-w-3xl">
              We reject vanity metrics. Instead, we optimize for <strong className="font-700 text-[#0F172A]">contribution margin, sustainable CAC, and channel profitability</strong>. Our recommendations are backed by real marketplace fee structures, cohort profitability analysis, and unit economics modeling. Our clients achieve consistent 35%+ margin improvement and sustainable multi-channel growth.
            </p>
            <p className="text-[#475569] leading-relaxed font-400 text-base max-w-3xl">
              From paid channel optimization to marketplace acceleration to customer lifetime value expansion—we own the entire revenue architecture. This integrated execution model reduces channel risk, accelerates growth velocity, and builds defensible, profitable businesses.
            </p>
          </article>
        </div>
      </section>

      <TestimonialSection />

      <div className="section-divider max-w-6xl mx-auto"></div>

      {/* Calculator tools */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-[#F3F7FB] border border-[#D9E2EC] rounded-full px-4 py-1.5 mb-5">
              <Calculator size={13} className="text-[#0A2342]" />
              <span className="text-xs font-600 text-[#0A2342] tracking-wide uppercase">Free Tools</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-[#0A2342] mb-4 leading-tight tracking-tight">
              Tools for Profitability Analysis
            </h2>
            <p className="text-lg text-[#475569] font-400 max-w-xl mx-auto">
              Free calculators to understand your marketplace economics and unit economics
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {calculators.map((calc, index) => (
              <div key={index} className="group bg-[#FAFBFC] border border-[#D9E2EC] rounded-2xl p-6 hover:bg-white hover:border-[#0A2342] hover:shadow-[0_6px_24px_rgba(10,35,66,0.08)] transition-all duration-300 flex flex-col">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-11 h-11 bg-white border border-[#D9E2EC] rounded-xl flex items-center justify-center flex-shrink-0 shadow-[0_1px_4px_rgba(10,35,66,0.06)] group-hover:bg-[#0A2342] group-hover:border-[#0A2342] transition-all duration-300">
                    <Calculator className="text-[#0A2342] group-hover:text-[#C7E64B] transition-colors duration-300" size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-700 text-[#0A2342] mb-1.5 leading-snug">
                      {calc.title}
                    </h3>
                    <p className="text-xs text-[#475569] leading-relaxed font-400">
                      {calc.description}
                    </p>
                  </div>
                </div>
                <Link href={calc.url} className="mt-auto">
                  <button className="w-full bg-[#0A2342] text-white font-700 text-xs py-2.5 rounded-xl hover:bg-[#06172B] transition-colors">
                    Calculate
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-6xl mx-auto"></div>

      {/* Multi-channel section */}
      <section className="bg-[#F3F7FB] py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-[#0A2342] mb-4 leading-tight tracking-tight">
              Multi-Channel Revenue Architecture
            </h2>
            <p className="text-lg text-[#475569] font-400 max-w-xl mx-auto">
              Channel profitability engineering across D2C and marketplace ecosystems
            </p>
          </div>

          {/* Partner strip */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-16">
            {['Shopify', 'Amazon', 'Flipkart', 'Nykaa', 'Noon', '+ More'].map((name, i) => (
              <div key={i} className="flex items-center justify-center p-4 bg-white border border-[#D9E2EC] rounded-xl shadow-[0_1px_4px_rgba(10,35,66,0.04)] hover:border-[#0A2342] hover:shadow-[0_4px_12px_rgba(10,35,66,0.08)] transition-all duration-200">
                <span className="text-sm font-700 text-[#0A2342]">{name}</span>
              </div>
            ))}
          </div>

          <div className="pt-12 border-t border-[#D9E2EC]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  icon: LineChart,
                  title: 'Revenue Architecture Design',
                  desc: 'Strategic roadmaps mapping channel economics, blended CAC targets, and profitability milestones across Shopify, Amazon, Flipkart, and emerging platforms.',
                  cta: 'Discuss Strategy',
                  url: '/contact',
                },
                {
                  icon: Target,
                  title: 'Unit Economics Audit',
                  desc: 'Deep-dive analysis of contribution margins, fee structures, and profitability leaks across channels. Competitive benchmarking and optimization roadmap.',
                  cta: 'Book Audit',
                  url: '/contact',
                },
                {
                  icon: Users,
                  title: 'Execution & Optimization',
                  desc: 'Full-stack campaign management with profitability discipline. Creative velocity, blended CAC management, and monthly economics reporting.',
                  cta: 'Partner With Us',
                  url: '/contact',
                },
              ].map((card, i) => {
                const Icon = card.icon;
                return (
                  <div key={i} className="group bg-white border border-[#D9E2EC] rounded-2xl p-7 hover:border-[#0A2342] hover:shadow-[0_6px_24px_rgba(10,35,66,0.08)] transition-all duration-300">
                    <div className="w-12 h-12 bg-[#EAF2FB] rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#0A2342] transition-colors duration-300">
                      <Icon className="text-[#0A2342] group-hover:text-[#C7E64B] transition-colors duration-300" size={22} />
                    </div>
                    <h3 className="text-lg font-700 text-[#0A2342] mb-3">
                      {card.title}
                    </h3>
                    <p className="text-[#475569] leading-relaxed mb-6 font-400 text-sm">
                      {card.desc}
                    </p>
                    <Link href={card.url} className="inline-flex items-center gap-1.5 text-sm font-700 text-[#0A2342] hover:text-[#06172B] transition-colors">
                      {card.cta}
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider max-w-6xl mx-auto"></div>

      {/* Why choose section */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-[#0A2342] mb-4 leading-tight tracking-tight">
              Why Serious Founders Choose EcomGrow
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: TrendingUp,
                title: 'Profitability Discipline',
                desc: 'We reject vanity metrics. Every recommendation is grounded in contribution margin analysis, sustainable CAC, and unit economics clarity.',
              },
              {
                icon: BarChart3,
                title: 'Revenue Architecture Expertise',
                desc: 'We architect integrated revenue systems. Paid channels + marketplaces + retention = defensible, profitable growth.',
              },
              {
                icon: Target,
                title: 'Founder-Led Rigor',
                desc: 'Built by founders who\'ve scaled ecommerce businesses. We understand your constraints, cash flow concerns, and profitability obsession.',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="bg-[#FAFBFC] border border-[#D9E2EC] rounded-2xl p-7 text-center hover:bg-white hover:border-[#0A2342] hover:shadow-[0_6px_24px_rgba(10,35,66,0.08)] transition-all duration-300 group">
                  <div className="w-14 h-14 bg-white border border-[#D9E2EC] rounded-xl flex items-center justify-center mx-auto mb-5 shadow-[0_2px_8px_rgba(10,35,66,0.06)] group-hover:bg-[#0A2342] group-hover:border-[#0A2342] transition-all duration-300">
                    <Icon className="text-[#0A2342] group-hover:text-[#C7E64B] transition-colors duration-300" size={24} />
                  </div>
                  <h3 className="text-lg font-700 text-[#0A2342] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[#475569] leading-relaxed font-400 text-sm">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-6xl mx-auto"></div>

      {/* Latest guides */}
      <section className="bg-[#F3F7FB] py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-white border border-[#D9E2EC] rounded-full px-4 py-1.5 mb-5 shadow-[0_1px_4px_rgba(10,35,66,0.04)]">
              <BookOpen size={13} className="text-[#0A2342]" />
              <span className="text-xs font-600 text-[#0A2342] tracking-wide uppercase">Guides</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-[#0A2342] mb-4 leading-tight tracking-tight">
              Latest Guides
            </h2>
            <p className="text-lg text-[#475569] font-400 max-w-md mx-auto">
              In-depth strategies for ecommerce profitability
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {guides.map((guide, index) => (
              <div key={index} className="group bg-white border border-[#D9E2EC] rounded-2xl p-6 hover:border-[#0A2342] hover:shadow-[0_6px_24px_rgba(10,35,66,0.08)] transition-all duration-300 flex flex-col">
                <div className="mb-5 flex items-center gap-2">
                  <span className="inline-block px-3 py-1 bg-[#EAF2FB] text-[#0A2342] text-xs font-700 rounded-full">
                    {guide.category}
                  </span>
                  <span className="text-xs text-[#94A3B8] font-500">{guide.readTime}</span>
                </div>
                <h3 className="text-base font-700 text-[#0A2342] mb-3 leading-snug flex-1 group-hover:text-[#06172B] transition-colors">
                  {guide.title}
                </h3>
                <p className="text-[#475569] mb-6 leading-relaxed font-400 text-sm">
                  {guide.excerpt}
                </p>
                <Link href={guide.url} className="inline-flex items-center gap-1.5 text-sm font-700 text-[#0A2342] hover:text-[#06172B] transition-colors mt-auto">
                  Read Guide
                  <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-6xl mx-auto"></div>

      {/* Contact form */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[#F3F7FB] border border-[#D9E2EC] rounded-full px-4 py-1.5 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C7E64B]"></span>
              <span className="text-xs font-600 text-[#0A2342] tracking-wide uppercase">Get Started</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-[#0A2342] mb-4 leading-tight tracking-tight">
              Ready for Profitable Scale?
            </h2>
            <p className="text-lg text-[#475569] font-400">
              Let's analyze your unit economics and build a revenue architecture roadmap.
            </p>
          </div>

          <Card data-lead-form>
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle size={48} className="text-[#C7E64B] mb-4" />
                <h3 className="text-2xl font-700 text-[#0A2342] mb-2">Request Received</h3>
                <p className="text-[#475569] max-w-sm">Thank you — we'll review your details and respond within 24 hours with a pre-call profitability audit summary.</p>
              </div>
            ) : (
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Name"
                  value={formData.name}
                  onChange={(value) => setFormData({ ...formData, name: value })}
                  placeholder="Your name"
                />
                <Input
                  label="Email"
                  type="email"
                  value={formData.email}
                  onChange={(value) => setFormData({ ...formData, email: value })}
                  placeholder="you@company.com"
                />
              </div>

              <Input
                label="Website"
                value={formData.website}
                onChange={(value) => setFormData({ ...formData, website: value })}
                placeholder="https://yourstore.com"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select
                  label="Monthly Revenue"
                  value={formData.revenue}
                  onChange={(value) => setFormData({ ...formData, revenue: value })}
                  options={[
                    { value: '', label: 'Select revenue range' },
                    { value: '0-10L', label: '₹0 - ₹10 Lakhs' },
                    { value: '10-50L', label: '₹10 - ₹50 Lakhs' },
                    { value: '50L-1Cr', label: '₹50 Lakhs - ₹1 Crore' },
                    { value: '1Cr+', label: '₹1 Crore+' }
                  ]}
                />
                <Select
                  label="Primary Channel"
                  value={formData.channel}
                  onChange={(value) => setFormData({ ...formData, channel: value })}
                  options={[
                    { value: '', label: 'Select channel' },
                    { value: 'Amazon', label: 'Amazon' },
                    { value: 'Flipkart', label: 'Flipkart' },
                    { value: 'D2C', label: 'D2C / Shopify' },
                    { value: 'Multi', label: 'Multi-channel' }
                  ]}
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-600 text-[#0F172A] mb-3">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your profitability challenges"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-[#D9E2EC] bg-[#FAFBFC] text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#0A2342] focus:bg-white focus:ring-2 focus:ring-[#0A2342]/10 transition-all duration-200 resize-none text-sm"
                />
              </div>

              <button type="submit" className="w-full bg-[#0A2342] text-white font-700 py-3.5 rounded-xl hover:bg-[#06172B] transition-colors text-sm shadow-[0_4px_14px_rgba(10,35,66,0.22)]">
                Schedule Strategy Session
              </button>
            </form>
            )}
          </Card>
        </div>
      </section>
    </>
  );
}
