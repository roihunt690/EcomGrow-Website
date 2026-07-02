import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ } from '../components/FAQ';
import { Link } from '../router';
import { ArrowRight, Clock, BookOpen, TrendingUp, TrendingDown, BarChart3, Target, Package, DollarSign, Repeat2, ShoppingBag, Zap, Users, QrCode, Rocket, Calculator, Search, PieChart, ShoppingCart } from 'lucide-react';

const browseCategories = [
  {
    icon: Package,
    label: 'Amazon Guides',
    desc: 'FBA fees, listing optimization, ACOS, TACOS, and profit calculation for Amazon India sellers.',
    filter: 'amazon',
  },
  {
    icon: QrCode,
    label: 'Myntra Guides',
    desc: 'Barcode lookup, return processes, and seller onboarding guides for Myntra brands.',
    filter: 'myntra',
  },
  {
    icon: ShoppingCart,
    label: 'Marketplace Guides',
    desc: 'Flipkart, Blinkit, Zepto, and multi-channel strategies for Indian marketplace sellers.',
    filter: 'marketplace',
  },
  {
    icon: TrendingUp,
    label: 'eCommerce Growth Guides',
    desc: 'Unit economics, blended CAC, retention architecture, and contribution margin for D2C brands.',
    filter: 'growth',
  },
];

const guides = [
  {
    category: 'Unit Economics',
    categoryGroup: 'growth',
    icon: DollarSign,
    readTime: '15 min',
    difficulty: 'Foundational',
    title: 'The D2C Contribution Margin Playbook: What ROAS Won\'t Tell You',
    shortDesc: 'Learn how to calculate CM2 and CM3 — the real profitability metrics every D2C founder needs beyond ROAS.',
    excerpt: 'ROAS is a lie your agency tells you. Real profitability lives in contribution margin — after COGS, ad spend, logistics, returns, and marketplace fees. This guide breaks down exactly how to calculate CM2 and CM3 for any ecommerce business, with real India-specific numbers.',
    url: '/guides/contribution-margin-playbook',
    tags: ['Contribution Margin', 'Unit Economics', 'D2C Profitability'],
  },
  {
    category: 'Marketplace',
    categoryGroup: 'amazon',
    icon: Package,
    readTime: '12 min',
    difficulty: 'Intermediate',
    title: 'Amazon India Referral Fees: The Complete Category-by-Category Breakdown',
    shortDesc: 'Understand every Amazon India referral fee by category and build fee-aware pricing before your first sale.',
    excerpt: 'A complete, up-to-date breakdown of every Amazon India referral fee rate — from Electronics to Apparel to FMCG. Includes examples, the closing fee trap most sellers miss, and how to build fee-aware pricing from day one.',
    url: '/guides/amazon-referral-fee-structure',
    tags: ['Amazon India', 'Referral Fees', 'Pricing Strategy'],
  },
  {
    category: 'Marketplace',
    categoryGroup: 'amazon',
    icon: ShoppingBag,
    readTime: '10 min',
    difficulty: 'Intermediate',
    title: 'Amazon FBA vs FBM: A Margin-First Decision Framework for Indian Sellers',
    shortDesc: 'Compare FBA and FBM costs side-by-side to choose the fulfilment model that protects your net margin.',
    excerpt: 'The FBA vs FBM debate is never just about convenience — it\'s about net margin per unit. This guide builds a complete cost model for both fulfilment methods, accounting for dimensional weight, storage fees, prep costs, and return logistics.',
    url: '/guides/amazon-fba-vs-fbm',
    tags: ['Amazon FBA', 'FBM', 'Fulfillment Cost'],
  },
  {
    category: 'Paid Media',
    categoryGroup: 'growth',
    icon: TrendingUp,
    readTime: '13 min',
    difficulty: 'Intermediate',
    title: 'Blended CAC: The Only Acquisition Metric Profitable D2C Brands Track',
    shortDesc: 'Calculate your true blended CAC across all channels and use it to make smarter ad budget decisions.',
    excerpt: 'Channel-level CAC is a distraction. What matters is blended CAC — the true cost of acquiring a customer across all touchpoints. Learn how to calculate it, benchmark it against your LTV, and use it to make better budget allocation decisions.',
    url: '/guides/blended-cac-framework',
    tags: ['CAC', 'Blended CAC', 'Meta Ads', 'Google Ads'],
  },
  {
    category: 'Retention',
    categoryGroup: 'growth',
    icon: Repeat2,
    readTime: '14 min',
    difficulty: 'Advanced',
    title: 'Cohort Analysis for D2C Brands: From Raw Data to Retention Revenue',
    shortDesc: 'Use cohort analysis to reveal which customer groups drive growth and which are quietly draining your margins.',
    excerpt: 'Most brands look at aggregate revenue and miss the rot underneath. Cohort analysis reveals how customers from different acquisition periods actually behave — and which cohorts are driving your growth vs. your losses. A step-by-step walkthrough with real examples.',
    url: '/guides/cohort-analysis-d2c',
    tags: ['Cohort Analysis', 'Retention', 'LTV'],
  },
  {
    category: 'Strategy',
    categoryGroup: 'growth',
    icon: Target,
    readTime: '18 min',
    difficulty: 'Foundational',
    title: 'Ecommerce Unit Economics Explained: The Profitability Framework Every Founder Needs',
    shortDesc: 'Master the full unit economics stack — from gross margin to CM3 — so you know exactly where profit is made or lost.',
    excerpt: 'From gross margin to CM1, CM2, and CM3 — this is the definitive unit economics framework for ecommerce. Understand how each cost layer erodes your margin, where the leverage points are, and how to build a business that actually makes money at scale.',
    url: '/guides/ecommerce-unit-economics-explained',
    tags: ['Unit Economics', 'CM2', 'CM3', 'Profitability'],
  },
  {
    category: 'Marketplace',
    categoryGroup: 'marketplace',
    icon: BarChart3,
    readTime: '11 min',
    difficulty: 'Intermediate',
    title: 'Flipkart vs Amazon: Channel Profitability Comparison for Indian Sellers',
    shortDesc: 'Compare fees, return rates, and margins on Flipkart vs Amazon to decide where to invest your next rupee.',
    excerpt: 'Same product. Different platforms. Very different margins. This guide maps out fee structures, fulfilment options, return rates, and blended CAC implications across both platforms — so you can decide where to invest your next rupee of inventory.',
    url: '/guides/flipkart-vs-amazon-profitability',
    tags: ['Flipkart', 'Amazon', 'Channel Strategy'],
  },
  {
    category: 'Paid Media',
    categoryGroup: 'growth',
    icon: Zap,
    readTime: '10 min',
    difficulty: 'Intermediate',
    title: 'Breakeven ROAS: How to Set the Right Floor for Meta and Google Campaigns',
    shortDesc: 'Calculate your minimum viable ROAS from first principles so every campaign has a clear profitability floor.',
    excerpt: 'Running Meta ads without a breakeven ROAS target is like driving without a destination. This guide shows you how to calculate your breakeven ROAS from first principles — factoring in COGS, platform fees, logistics, and your target margin.',
    url: '/guides/breakeven-roas-calculator-guide',
    tags: ['ROAS', 'Meta Ads', 'Google Ads', 'Breakeven'],
  },
  {
    category: 'Marketplace',
    categoryGroup: 'myntra',
    icon: QrCode,
    readTime: '7 min',
    difficulty: 'Foundational',
    title: 'Myntra Barcode Number: How to Find, Scan & Verify for Returns',
    shortDesc: 'Find out where the Myntra barcode appears, how to scan it, and how to resolve common return issues fast.',
    excerpt: 'Everything a Myntra seller or buyer needs to know about barcode numbers — where to find them on tags and invoices, how to scan and verify them for returns, and how to fix common barcode issues fast.',
    url: '/how-to-get-myntra-barcode',
    tags: ['Myntra', 'Barcode', 'Returns', 'Seller Guide'],
  },
  {
    category: 'Retention',
    categoryGroup: 'growth',
    icon: Users,
    readTime: '12 min',
    difficulty: 'Advanced',
    title: 'WhatsApp & Email Retention: Building Repeat Purchase Systems That Compound',
    shortDesc: 'Build a lifecycle messaging system on WhatsApp and email that turns one-time buyers into loyal repeat customers.',
    excerpt: 'Acquisition costs are rising. The only sustainable answer is retention. This guide covers how to build an email and WhatsApp lifecycle architecture — from welcome flows and post-purchase sequences to win-back campaigns — with real revenue impact benchmarks.',
    url: '/guides/whatsapp-email-retention-d2c',
    tags: ['WhatsApp Marketing', 'Email Retention', 'LTV', 'Repeat Purchase'],
  },
  {
    category: 'Marketplace',
    categoryGroup: 'marketplace',
    icon: Rocket,
    readTime: '16 min',
    difficulty: 'Intermediate',
    title: 'Blinkit Onboarding Agency | Sell on Blinkit with EcomGrow Experts',
    shortDesc: 'Learn the full Blinkit onboarding process, APOB requirements, and commission structure to launch on quick commerce.',
    excerpt: 'Complete guide to getting your brand listed on Blinkit — the fastest-growing quick commerce platform in India. Learn the onboarding process, APOB requirements, commission structure, and how EcomGrow helps brands launch and scale on quick commerce platforms.',
    url: '/guides/blinkit-onboarding-agency',
    tags: ['Blinkit', 'Quick Commerce', 'Seller Onboarding', 'Quick Commerce Strategy'],
  },
  {
    category: 'Marketplace',
    categoryGroup: 'marketplace',
    icon: Rocket,
    readTime: '18 min',
    difficulty: 'Intermediate',
    title: 'Zepto Onboarding Guide for Brands | How to Sell on Zepto in India',
    shortDesc: 'Step-by-step guide to Zepto seller registration, required documents, and how to scale on India\'s fastest-growing quick commerce app.',
    excerpt: 'Learn how Zepto onboarding works for brands and sellers. This complete guide explains the Zepto seller registration process, documents required, commissions, and how to scale sales on Zepto — India\'s fastest-growing quick commerce platform.',
    url: '/guides/zepto-onboarding-guide',
    tags: ['Zepto', 'Quick Commerce', 'Seller Onboarding', 'Quick Commerce Strategy'],
  },
  {
    category: 'Marketplace',
    categoryGroup: 'amazon',
    icon: Calculator,
    readTime: '18 min',
    difficulty: 'Foundational',
    title: 'Amazon FBA Fees and Profit Guide',
    shortDesc: 'Understand every Amazon seller fee — referral, fulfilment, storage — and calculate your true profit per unit.',
    excerpt: 'Understand every Amazon seller fee — referral fee, fulfillment fee, storage fee — and learn how to calculate product profit before selling on Amazon. Includes worked examples, category-wise fee tables, and a complete profit formula.',
    url: '/guide/amazon-fba-fees-and-profit-guide',
    tags: ['Amazon FBA Fees', 'Amazon Seller Fees', 'Profit Calculation', 'FBA Cost'],
  },
  {
    category: 'Marketplace',
    categoryGroup: 'amazon',
    icon: Search,
    readTime: '20 min',
    difficulty: 'Foundational',
    title: 'Amazon Listing Optimization Guide',
    shortDesc: 'Optimize your Amazon listing title, bullets, images, and backend keywords for higher rankings and better conversion.',
    excerpt: 'A complete step-by-step guide to optimizing your Amazon product listing for higher rankings and better conversion. Covers keyword research, title structure, bullet point writing, image strategy, backend keywords, and the tools that accelerate results.',
    url: '/guide/amazon-listing-optimization-guide',
    tags: ['Amazon SEO', 'Listing Optimization', 'Amazon Keywords', 'Product Ranking'],
  },
  {
    category: 'Paid Media',
    categoryGroup: 'amazon',
    icon: PieChart,
    readTime: '15 min',
    difficulty: 'Intermediate',
    title: 'Amazon TACOS Explained',
    shortDesc: 'Understand Amazon TACOS, how it differs from ACOS, and how to reduce it while scaling ad spend.',
    excerpt: 'Understand what Amazon TACOS means, how to calculate it, and why it is the most important advertising metric for scaling brands. Includes TACOS vs ACOS comparison, benchmarks by growth stage, and a step-by-step strategy to reduce TACOS over time.',
    url: '/guide/amazon-tacos-explained',
    tags: ['Amazon TACOS', 'Amazon Advertising', 'ACOS vs TACOS', 'Ad Strategy'],
  },
  {
    category: 'Paid Media',
    categoryGroup: 'amazon',
    icon: TrendingDown,
    readTime: '12 min',
    difficulty: 'Intermediate',
    title: 'How to Reduce ACOS on Amazon (Complete Guide)',
    shortDesc: 'Proven steps to lower your Amazon ACOS through PPC restructuring, keyword pruning, and listing improvements.',
    excerpt: 'A practical guide to lowering Amazon ACOS through proven PPC strategies, keyword optimization, listing improvements, and weekly campaign management. Includes break-even ACOS formula, a 10-step strategy, optimization checklist, and real before/after examples.',
    url: '/guide/how-to-reduce-acos-amazon',
    tags: ['Reduce ACOS', 'Amazon PPC', 'ACOS Optimization', 'Amazon Advertising'],
  },
];

const difficultyColor: Record<string, string> = {
  Foundational: 'bg-[#ECFDF5] text-[#065F46]',
  Intermediate: 'bg-[#EFF6FF] text-[#1E40AF]',
  Advanced: 'bg-[#FEF3C7] text-[#92400E]',
};

const faqItems = [
  {
    question: 'What are these guides about?',
    answer: 'These guides cover eCommerce, marketplace selling, Amazon India, Myntra, quick commerce, and digital marketing strategies to help businesses grow profitably. Each guide is built around a specific topic — from Amazon FBA fees to D2C unit economics — with practical frameworks and real India-specific numbers.',
  },
  {
    question: 'Who are these guides written for?',
    answer: 'The guides are written for D2C founders, Amazon and Flipkart sellers, marketplace managers, and eCommerce growth teams. Whether you are just starting out or scaling past ₹10Cr, each guide addresses a specific profitability or growth challenge with actionable steps.',
  },
  {
    question: 'Are the guides free to read?',
    answer: 'Yes, all guides on this page are completely free. EcomGrow publishes these resources to help sellers and brands make smarter decisions on their own. If you want hands-on help applying these frameworks to your business, book a strategy call with our team.',
  },
];

export function GuidesPage() {
  return (
    <>
      <SEOHead
        title="eCommerce Guides | Amazon, Myntra, Marketplace & D2C Growth | EcomGrow"
        description="Explore EcomGrow guides on eCommerce, Amazon selling, marketplace strategies, and digital marketing. Learn step-by-step strategies to grow your business."
        canonical="https://ecomgrow.in/guides"
        keywords="ecommerce guides india, amazon seller guides, myntra seller guide, marketplace strategy guide, d2c growth guide, amazon fba fees guide, flipkart seller guide"
      />

      <section className="bg-[#F7F9FC] pt-16 pb-14 border-b border-[#E6ECF2]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <Breadcrumb items={[{ label: 'Guides & Tutorials', href: '/guides' }]} />
          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white border border-[#D6E6F2] rounded-full px-4 py-1.5 mb-5">
              <BookOpen size={13} className="text-[#113A63]" />
              <span className="text-xs font-600 text-[#113A63] tracking-wide uppercase">{guides.length} Guides Published</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-800 text-[#0B1F33] mb-4 leading-tight tracking-tight">
              Guides That Make You<br className="hidden sm:block" /> More Profitable
            </h1>
            <p className="text-lg text-[#4B5563] leading-relaxed max-w-2xl font-400">
              Explore EcomGrow guides on eCommerce, Amazon selling, marketplace strategies, and digital marketing. Learn step-by-step strategies to grow your business.
            </p>
            <p className="text-sm text-[#8CA9C0] mt-3 max-w-2xl font-400">
              No fluff. No agency-speak. Just the frameworks, models, and mental shifts serious D2C founders use to grow margins while scaling revenue.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-12 border-b border-[#E6ECF2]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-2">Browse Guides by Category</h2>
          <p className="text-[#6B7280] text-sm mb-6 max-w-2xl">Jump straight to the guides most relevant to your platform or growth stage.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {browseCategories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <div key={i} className="bg-white border border-[#E6ECF2] rounded-xl p-5 hover:border-[#0B1F33] transition-colors cursor-default">
                  <div className="w-9 h-9 bg-[#F7F9FC] rounded-lg flex items-center justify-center mb-3 shadow-[0_2px_6px_rgba(11,31,51,0.06)]">
                    <Icon size={18} className="text-[#0B1F33]" />
                  </div>
                  <h3 className="text-sm font-700 text-[#0B1F33] mb-1">{cat.label}</h3>
                  <p className="text-xs text-[#6B7280] leading-relaxed font-400">{cat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">

          <div className="grid grid-cols-1 gap-8">
            {guides.map((guide, i) => {
              const Icon = guide.icon;
              return (
                <article
                  key={i}
                  className="group bg-white border border-[#E6ECF2] rounded-2xl p-6 sm:p-8 hover:border-[#0B1F33] hover:shadow-[0_8px_32px_rgba(11,31,51,0.08)] transition-all duration-300"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#F7F9FC] rounded-xl flex items-center justify-center group-hover:bg-[#0B1F33] transition-colors duration-300">
                      <Icon size={22} className="text-[#0B1F33] group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className={`text-xs font-600 px-2.5 py-0.5 rounded-full ${difficultyColor[guide.difficulty]}`}>
                          {guide.difficulty}
                        </span>
                        <span className="text-xs font-500 text-[#8CA9C0] bg-[#F7F9FC] px-2.5 py-0.5 rounded-full">
                          {guide.category}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-[#8CA9C0]">
                          <Clock size={11} />
                          {guide.readTime} read
                        </span>
                      </div>
                      <h2 className="text-lg sm:text-xl font-700 text-[#0B1F33] mb-1.5 leading-snug group-hover:text-[#113A63] transition-colors">
                        {guide.title}
                      </h2>
                      <p className="text-sm font-600 text-[#113A63] mb-3 leading-snug">
                        {guide.shortDesc}
                      </p>
                      <p className="text-[#4B5563] text-sm sm:text-base leading-relaxed mb-4 font-400">
                        {guide.excerpt}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-5">
                        {guide.tags.map((tag) => (
                          <span key={tag} className="text-xs text-[#6B7280] bg-[#F7F9FC] border border-[#E6ECF2] px-2.5 py-1 rounded-lg font-500">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={guide.url}
                        className="inline-flex items-center gap-2 text-sm font-700 text-[#0B1F33] hover:text-[#113A63] transition-colors group/link"
                      >
                        Read Guide
                        <ArrowRight size={15} className="group-hover/link:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-14 border-t border-[#E6ECF2] pt-14">
            <h2 className="text-2xl font-800 text-[#0B1F33] mb-6">Frequently Asked Questions</h2>
            <FAQ items={faqItems} />
          </div>

          <div className="mt-14 bg-[#07111E] rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#0D2137] blur-3xl opacity-70"></div>
            </div>
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl font-800 text-white mb-3">
                Want a custom profitability audit for your brand?
              </h2>
              <p className="text-[#7EB8E0] mb-8 max-w-xl mx-auto font-400">
                We apply every framework in these guides directly to your business. Book a strategy session and walk away with a clear path to profitable scale.
              </p>
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 bg-white text-[#0B1F33] font-700 text-sm px-7 py-3.5 rounded-xl hover:bg-[#EBF2F8] transition-colors">
                  Book Strategy Call
                  <ArrowRight size={16} />
                </button>
              </Link>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
