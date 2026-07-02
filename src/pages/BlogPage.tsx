import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';
import { ArrowRight, Clock, Calendar, TrendingUp, BarChart3, Target, Package, DollarSign, Users, Zap, ShoppingBag, Repeat2, BookOpen } from 'lucide-react';

const featuredPost = {
  category: 'Strategy',
  readTime: '8 min',
  date: 'Feb 2026',
  title: 'Why 90% of D2C Brands Are Scaling the Wrong Way (And What Profitable Growth Actually Looks Like)',
  excerpt: 'Revenue is not the problem. Most D2C brands hitting ₹5Cr, ₹10Cr, even ₹50Cr are still not profitable. The trap: chasing top-line growth with ad spend while bleeding margin on logistics, fees, and returns. Here\'s the mental model shift every serious founder needs to make before they scale further.',
  url: '/blog/profitable-d2c-growth-framework',
  icon: TrendingUp,
};

const posts = [
  {
    category: 'Unit Economics',
    readTime: '6 min',
    date: 'Feb 2026',
    icon: DollarSign,
    title: 'The Contribution Margin Trap: Why Strong ROAS Doesn\'t Mean You\'re Making Money',
    excerpt: 'A 4x ROAS looks great in your Meta dashboard. But after Amazon commissions, FBA fees, RTO losses, and packaging costs — you could be losing ₹80 per order. Here\'s how to calculate your real CM2 and stop celebrating the wrong numbers.',
    url: '/blog/contribution-margin-trap',
    tag: 'Contribution Margin',
  },
  {
    category: 'Marketplace',
    readTime: '5 min',
    date: 'Jan 2026',
    icon: Package,
    title: 'Amazon India\'s Hidden Fee Stack: What\'s Really Eating Your Margin',
    excerpt: 'The referral fee is just the beginning. Closing fees, FBA fulfillment, storage, aged inventory, sponsored ad ACOS, return processing — layer these together and the average category nets 8-14% less than sellers expect. Here\'s the full breakdown.',
    url: '/blog/amazon-india-hidden-fees',
    tag: 'Amazon India',
  },
  {
    category: 'Paid Media',
    readTime: '7 min',
    date: 'Jan 2026',
    icon: Zap,
    title: 'How We Cut a Brand\'s Meta CAC by 34% Without Reducing Spend',
    excerpt: 'The answer wasn\'t better creatives or smarter bidding. It was fixing the landing page, tightening the offer, and restructuring the offer stack before a single rupee more was spent. A detailed breakdown of a real optimization playbook.',
    url: '/blog/reduce-meta-cac-case-study',
    tag: 'Meta Ads',
  },
  {
    category: 'Retention',
    readTime: '6 min',
    date: 'Dec 2025',
    icon: Repeat2,
    title: 'WhatsApp Retention for D2C: The 5-Message Sequence That Drives 2nd Purchase',
    excerpt: 'The first purchase is just a data point. The second purchase is the signal of a real customer. This 5-message WhatsApp sequence — triggered over 21 days post-purchase — has consistently generated 18-26% repeat purchase rates for our clients.',
    url: '/blog/whatsapp-retention-sequence',
    tag: 'WhatsApp',
  },
  {
    category: 'Strategy',
    readTime: '9 min',
    date: 'Dec 2025',
    icon: Target,
    title: 'The Multi-Channel Trap: Why Expanding to Flipkart, Nykaa, and AJIO Too Early Destroys Margins',
    excerpt: 'More channels means more revenue but not always more profit. Each new marketplace comes with its own fee structure, return norms, and working capital requirements. Here\'s the framework for deciding when and how to expand — with a checklist you can use today.',
    url: '/blog/multi-channel-expansion-framework',
    tag: 'Channel Strategy',
  },
  {
    category: 'Unit Economics',
    readTime: '5 min',
    date: 'Nov 2025',
    icon: BarChart3,
    title: 'LTV vs CAC: The Ratio That Determines Whether Your D2C Business Is Viable',
    excerpt: 'Every D2C business is essentially a bet that LTV > CAC by a healthy margin. But most founders can\'t actually calculate their LTV — they use guesses. Here\'s an exact formula, with Indian D2C benchmarks by category, so you can measure yours accurately.',
    url: '/blog/ltv-cac-ratio-d2c',
    tag: 'LTV',
  },
  {
    category: 'Marketplace',
    readTime: '6 min',
    date: 'Nov 2025',
    icon: ShoppingBag,
    title: 'Flipkart Smart Fulfillment vs FAssured: Which One Actually Makes You More Money?',
    excerpt: 'Both programs promise better visibility and faster delivery. But the fee implications are very different — especially for mid-weight, mid-price SKUs. This side-by-side analysis gives you the numbers to decide with confidence.',
    url: '/blog/flipkart-smart-fulfillment-vs-fassured',
    tag: 'Flipkart',
  },
  {
    category: 'Paid Media',
    readTime: '8 min',
    date: 'Oct 2025',
    icon: TrendingUp,
    title: 'Google Shopping for Indian D2C: A Profitable Scaling Playbook',
    excerpt: 'Google Shopping is dramatically underused by Indian D2C brands — which makes it the highest-ROI paid channel for brands willing to structure their feed correctly. Here\'s the full approach: feed optimization, bidding strategy, and margin-first campaign architecture.',
    url: '/blog/google-shopping-d2c-india',
    tag: 'Google Ads',
  },
  {
    category: 'Strategy',
    readTime: '7 min',
    date: 'Oct 2025',
    icon: Users,
    title: '10 Questions Every D2C Founder Should Be Able to Answer About Their Business',
    excerpt: 'Not about GMV. Not about follower count. These are the ten questions that tell you whether your business is actually healthy — contribution margin, blended CAC, repeat rate, channel dependency, and more. If you can\'t answer all 10, you have work to do.',
    url: '/blog/10-questions-d2c-founders',
    tag: 'Founder Framework',
  },
  {
    category: 'Marketplace',
    readTime: '8 min',
    date: 'Mar 2026',
    icon: ShoppingBag,
    title: 'How To Compare Products on Flipkart: Complete Smart Buyer Guide (2026)',
    excerpt: 'Flipkart lists thousands of products in every category. Using the built-in comparison feature properly — checking specs, ratings, seller reputation, and return policy side by side — is the difference between a confident purchase and buyer\'s remorse. Here is the complete step-by-step guide.',
    url: '/blog/how-to-compare-products-on-flipkart',
    tag: 'Flipkart',
  },
  {
    category: 'Marketplace',
    readTime: '9 min',
    date: 'Mar 2026',
    icon: ShoppingBag,
    title: 'Flipkart Seller Fees Guide: Commission, Charges and Cost Breakdown (2026)',
    excerpt: 'Commission, fixed fee, shipping, and collection charges — Flipkart\'s full fee stack can reduce your payout by 25–30% before you account for product cost. This guide breaks down every charge by category, walks through a real profit example, and shows you exactly how to calculate your true Flipkart margin.',
    url: '/blog/flipkart-seller-fees-guide',
    tag: 'Flipkart',
  },
  {
    category: 'Marketplace',
    readTime: '6 min',
    date: 'Mar 2026',
    icon: ShoppingBag,
    title: 'Where Is Barcode Number on Myntra Product and How to Find It Easily',
    excerpt: 'The barcode on a Myntra product is on the product tag, outer packaging label, or the invoice slip inside the parcel. This guide shows you exactly where to look, how to scan it, and what to do if the barcode is missing or not scanning.',
    url: '/where-is-barcode-number-on-myntra-product',
    tag: 'Myntra',
  },
  {
    category: 'Marketplace',
    readTime: '7 min',
    date: 'Mar 2026',
    icon: ShoppingBag,
    title: 'Common Myntra Return Barcode Mistakes',
    excerpt: 'Removed tags, damaged stickers, wrong packets, barcode mismatches — these small mistakes are behind most delayed or rejected Myntra returns. A practical guide for buyers and sellers on what goes wrong and how to avoid it.',
    url: '/common-myntra-return-barcode-mistakes',
    tag: 'Myntra',
  },
  {
    category: 'Marketplace',
    readTime: '5 min',
    date: 'Mar 2026',
    icon: ShoppingBag,
    title: 'Myntra Product Code vs Barcode Number',
    excerpt: 'Two codes, one tag — and a lot of confusion. Learn exactly what the barcode number and product code on Myntra mean, where to find each, and which one matters for returns, scanning, and sellers.',
    url: '/myntra-product-code-vs-barcode-number',
    tag: 'Myntra',
  },
  {
    category: 'Marketplace',
    readTime: '6 min',
    date: 'Mar 2026',
    icon: ShoppingBag,
    title: 'Myntra Return Tag Missing: What To Do',
    excerpt: 'Missing return tag on a Myntra order? Check the outer packet, invoice slip, and barcode before raising return. A step-by-step guide for buyers on how to return a Myntra item even when the tag is missing or damaged.',
    url: '/myntra-return-tag-missing-what-to-do',
    tag: 'Myntra',
  },
  {
    category: 'Marketplace',
    readTime: '7 min',
    date: 'Mar 2026',
    icon: ShoppingBag,
    title: 'Amazon ASIN Number – What It Is and How to Get an ASIN for Your Amazon Product',
    excerpt: 'Amazon ASIN is the unique 10-character code Amazon assigns to every product in its catalog. This guide explains what an ASIN is, how to find one using our free ASIN finder tool, how to create a new ASIN, and how it compares to UPC, EAN, and ISBN.',
    url: '/blog/amazon-asin-number',
    tag: 'Amazon',
  },
  {
    category: 'Marketplace',
    readTime: '9 min',
    date: 'May 2026',
    icon: ShoppingBag,
    title: 'Amazon Referral Fee India 2026: Category-wise Complete List',
    excerpt: 'The complete Amazon India referral fee schedule for 2026 — every category, every rate, plus the March 2026 zero-fee update for automotive helmets. Includes calculation examples, high vs low fee categories, and 5 strategies to reduce referral fee impact on your margins.',
    url: '/blog/amazon-referral-fee-india-2026-category-wise',
    tag: 'Amazon',
  },
];

const categoryColors: Record<string, string> = {
  Strategy: 'bg-[#F0FDF4] text-[#166534]',
  'Unit Economics': 'bg-[#EFF6FF] text-[#1E40AF]',
  Marketplace: 'bg-[#FEF3C7] text-[#92400E]',
  'Paid Media': 'bg-[#FDF2F8] text-[#9D174D]',
  Retention: 'bg-[#F5F3FF] text-[#5B21B6]',
};

export function BlogPage() {
  return (
    <>
      <SEOHead
        title="D2C Growth Blog | EcomGrow Commerce Intelligence"
        description="Tactical, no-fluff articles on contribution margin, blended CAC, Amazon India profitability, WhatsApp retention, and profitable D2C scaling strategies for Indian brands."
        canonical="https://ecomgrow.in/blog"
        keywords="d2c growth blog, amazon india profit, contribution margin d2c, meta ads for d2c, whatsapp retention, ecommerce profitability india"
      />

      <section className="bg-[#F7F9FC] pt-16 pb-14 border-b border-[#E6ECF2]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <Breadcrumb items={[{ label: 'Blog', href: '/blog' }]} />
          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white border border-[#D6E6F2] rounded-full px-4 py-1.5 mb-5">
              <BookOpen size={13} className="text-[#113A63]" />
              <span className="text-xs font-600 text-[#113A63] tracking-wide uppercase">Profit-First Thinking</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-800 text-[#0B1F33] mb-4 leading-tight tracking-tight">
              The D2C Growth Blog
            </h1>
            <p className="text-lg text-[#4B5563] leading-relaxed max-w-2xl font-400">
              Tactical articles, real case breakdowns, and sharp thinking on what it actually takes to build a profitable ecommerce business in India.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">

          <Link href={featuredPost.url} className="block group">
            <div className="bg-[#07111E] rounded-2xl p-7 sm:p-10 mb-12 relative overflow-hidden hover:shadow-[0_16px_48px_rgba(7,17,30,0.2)] transition-shadow duration-300">
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-[#0D2137] blur-3xl opacity-70"></div>
              </div>
              <div className="relative z-10">
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span className="text-xs font-700 text-[#4ADE80] bg-[#14532D]/40 border border-[#166534]/40 px-3 py-1 rounded-full uppercase tracking-wide">
                    Featured
                  </span>
                  <span className="text-xs font-500 text-[#7EB8E0] bg-[#0D2137] px-3 py-1 rounded-full">
                    {featuredPost.category}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-[#4B7A9E]">
                    <Clock size={11} />
                    {featuredPost.readTime} read
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-[#4B7A9E]">
                    <Calendar size={11} />
                    {featuredPost.date}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-800 text-white mb-4 leading-snug group-hover:text-[#E2EEF8] transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="text-[#7EB8E0] text-base leading-relaxed mb-6 max-w-3xl font-400">
                  {featuredPost.excerpt}
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-700 text-white group-hover:text-[#4ADE80] transition-colors">
                  Read Article
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {posts.map((post, i) => {
              const Icon = post.icon;
              return (
                <article
                  key={i}
                  className="group bg-white border border-[#E6ECF2] rounded-2xl p-6 hover:border-[#0B1F33] hover:shadow-[0_4px_20px_rgba(11,31,51,0.07)] transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-[#F7F9FC] rounded-xl flex items-center justify-center group-hover:bg-[#0B1F33] transition-colors duration-300">
                      <Icon size={18} className="text-[#0B1F33] group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-xs font-600 px-2.5 py-0.5 rounded-full ${categoryColors[post.category] || 'bg-[#F7F9FC] text-[#4B5563]'}`}>
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-[#8CA9C0]">
                        <Clock size={10} />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                  <h2 className="text-base sm:text-lg font-700 text-[#0B1F33] mb-3 leading-snug group-hover:text-[#113A63] transition-colors flex-1">
                    {post.title}
                  </h2>
                  <p className="text-[#4B5563] text-sm leading-relaxed mb-5 font-400">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#F0F4F8]">
                    <span className="text-xs text-[#8CA9C0] font-500 flex items-center gap-1.5">
                      <Calendar size={11} />
                      {post.date}
                    </span>
                    <Link
                      href={post.url}
                      className="inline-flex items-center gap-1.5 text-xs font-700 text-[#0B1F33] hover:text-[#113A63] transition-colors group/link"
                    >
                      Read More
                      <ArrowRight size={13} className="group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-16 bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-8 sm:p-10 text-center">
            <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">
              Get the EcomGrow Newsletter
            </h2>
            <p className="text-[#4B5563] mb-7 max-w-lg mx-auto font-400">
              One insight-dense email every two weeks. Real frameworks, honest case studies, and the tools serious D2C founders use to build profitable businesses.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 rounded-xl border border-[#D9E2EC] bg-white text-[#0A0A0A] placeholder-[#8CA9C0] focus:outline-none focus:border-[#0B1F33] focus:ring-2 focus:ring-[#113A63]/20 transition-colors text-sm"
              />
              <button className="px-6 py-3 bg-[#0B1F33] text-white font-700 text-sm rounded-xl hover:bg-[#113A63] transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
            <p className="text-xs text-[#8CA9C0] mt-3 font-400">No spam. Unsubscribe anytime.</p>
          </div>

        </div>
      </section>
    </>
  );
}
