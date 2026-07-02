import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';
import { ArrowRight, TrendingUp, BarChart3, Package, AlertCircle, CheckCircle, DollarSign, Percent, ShoppingBag, Zap, Target } from 'lucide-react';

const platforms = [
  {
    name: 'Amazon India',
    status: 'Market Leader',
    statusColor: 'bg-[#FEF3C7] text-[#92400E]',
    reach: '200M+ customers',
    gmvShare: '~60% of Indian ecommerce',
    avgReferralFee: '6–15% (category-dependent)',
    fbaAvailable: true,
    pros: [
      'Highest traffic volume and search intent in India',
      'FBA eliminates logistics complexity for new sellers',
      'A+ Content, Brand Store, and Sponsored Ads ecosystem',
      'Prime badge dramatically improves conversion rate',
      'Global selling access for expansion',
    ],
    cons: [
      'Highest competition — price war risk is real',
      'Referral fees + closing fee + FBA = 25–40% cost stack on most products',
      'Algorithm dependency: rank can drop overnight',
      'Brand building is difficult — customers buy from "Amazon", not you',
    ],
    feeNote: 'Referral: 6–15% | Closing: ₹2–20/unit | FBA: ₹35–150+/unit | Returns: 12–22% in some categories',
    profitTip: 'The most profitable Amazon sellers obsess over dimensional weight, aged inventory fees, and return rate — not just ad ACOS.',
    color: '#FF9900',
    bgLight: '#FFF8EC',
  },
  {
    name: 'Flipkart',
    status: 'Strong #2',
    statusColor: 'bg-[#EFF6FF] text-[#1E40AF]',
    reach: '150M+ customers',
    gmvShare: '~25% of Indian ecommerce',
    avgReferralFee: '5–13% (category-dependent)',
    fbaAvailable: true,
    pros: [
      'Lower competition in many categories vs Amazon',
      'Strong Tier 2/3 city reach — different customer profile',
      'Flipkart Assured badge has high conversion impact',
      'Less aggressive price competition in several verticals',
      'Fashion, FMCG, and Electronics categories particularly strong',
    ],
    cons: [
      'Lower base traffic than Amazon for most product types',
      'Seller support infrastructure less mature',
      'Return rates in Fashion can exceed 30%',
      'Advertising platform less sophisticated',
    ],
    feeNote: 'Commission: 5–13% | Collection fee: 1.5–2.5% | Shipping: ₹38–100/unit | Returns: negotiable per category',
    profitTip: 'Flipkart often outperforms Amazon in margin for brands that right-price products with full fee awareness — the competition is simply lower.',
    color: '#2874F0',
    bgLight: '#EFF6FF',
  },
  {
    name: 'Nykaa',
    status: 'Category Leader',
    statusColor: 'bg-[#FDF2F8] text-[#9D174D]',
    reach: '25M+ customers',
    gmvShare: '#1 in Beauty & Personal Care',
    avgReferralFee: '20–30% (high commission model)',
    fbaAvailable: false,
    pros: [
      'Premium positioning — customers buy beauty aspirationally',
      'High-intent, beauty-native audience',
      'Strong AOV; less price sensitivity vs Amazon',
      'Brand building is genuinely possible here',
      'Content and editorial merchandising opportunities',
    ],
    cons: [
      'Very high commission rates (20–30%) significantly compress margins',
      'Selective onboarding — harder to list without brand credentials',
      'Limited to Beauty, Wellness, Fashion categories',
      'Slow seller support infrastructure',
    ],
    feeNote: 'Commission: 20–30% | No FBA equivalent; self-fulfil or warehouse program | High listing standards',
    profitTip: 'Nykaa works when your gross margin is >55% and you\'re selling in Beauty or Wellness. The commission model only works at premium price points.',
    color: '#FC2779',
    bgLight: '#FDF2F8',
  },
  {
    name: 'Meesho',
    status: 'Value Segment',
    statusColor: 'bg-[#F0FDF4] text-[#166534]',
    reach: '100M+ customers',
    gmvShare: 'Dominant in Tier 3/4 India',
    avgReferralFee: '0–3% (industry disruptor)',
    fbaAvailable: false,
    pros: [
      'Extremely low or zero commission fees',
      'Massive Tier 2/3/4 reach — 400M+ potential buyers',
      'High volume, especially in Fashion and Home',
      'Low barrier to entry for new sellers',
    ],
    cons: [
      'Extreme price sensitivity — margin pressure is severe',
      'High return rates (especially social commerce returns)',
      'Low AOV makes economics challenging on non-commodity products',
      'Requires logistics self-management',
    ],
    feeNote: 'Commission: 0–3% | Shipping collected separately | No fulfillment by Meesho | Primarily COD',
    profitTip: 'Meesho makes sense for high-volume, low-COGS products where you can absorb return rates. Premium D2C brands rarely find positive unit economics here.',
    color: '#9C27B0',
    bgLight: '#F5F3FF',
  },
];

const insights = [
  {
    icon: DollarSign,
    title: 'The Real Cost Stack on Amazon India',
    body: 'Most sellers see the referral fee and think that\'s the cost. Reality: referral fee + closing fee + FBA pick & pack + FBA weight handling + FBA storage + return processing + ACOS = 28–45% of MRP on most mid-tier products. You cannot price without this full stack.',
  },
  {
    icon: Percent,
    title: 'Why High ROAS Doesn\'t Mean Profitable',
    body: 'A 5x ROAS on a ₹499 product with ₹150 COGS, 18% Amazon fee, FBA costs of ₹60, and 15% return rate translates to approximately ₹12 of contribution margin. Optimize for CM per unit, not ROAS.',
  },
  {
    icon: AlertCircle,
    title: 'The Return Rate Blindspot Most Brands Have',
    body: 'Returns are not just a revenue reversal — they carry double costs: the outbound fulfillment already paid, and the inbound return processing fee. In categories like Fashion (18–35% return rate), this alone can be the difference between profit and loss.',
  },
  {
    icon: BarChart3,
    title: 'Multi-Channel Is a Margin Strategy, Not Just a Risk Strategy',
    body: 'The most compelling reason to expand channels isn\'t to reduce Amazon dependency — it\'s that D2C Shopify LTV is 2.4x marketplace LTV for the same customer type. Building an owned channel is a margin play as much as a retention play.',
  },
  {
    icon: Target,
    title: 'Pricing for Marketplace Profitability',
    body: 'Fee-aware pricing means working backwards from your target contribution margin. Start with target CM → add back all variable costs (COGS, fees, logistics, returns, ads) → this is your minimum viable MRP. Most brands do this in reverse and wonder why margins are negative.',
  },
  {
    icon: Zap,
    title: 'When to Invest in Sponsored Ads on Marketplaces',
    body: 'Sponsored Products on Amazon or PLA on Flipkart only work when your organic rank is strong enough to justify the spend and your unit economics can absorb 8–15% ACOS. Brands spending on ads before fixing contribution margin are accelerating their losses, not solving them.',
  },
];

const feeTable = [
  { platform: 'Amazon', category: 'Electronics', referral: '8%', closing: '₹10/unit', fba: '₹60–120', avgReturn: '8–12%', netMarginRisk: 'Medium' },
  { platform: 'Amazon', category: 'Apparel', referral: '10%', closing: '₹20/unit', fba: '₹45–90', avgReturn: '18–28%', netMarginRisk: 'High' },
  { platform: 'Amazon', category: 'Home & Kitchen', referral: '10%', closing: '₹5/unit', fba: '₹50–130', avgReturn: '10–15%', netMarginRisk: 'Medium' },
  { platform: 'Amazon', category: 'Health & Beauty', referral: '12%', closing: '₹5/unit', fba: '₹40–80', avgReturn: '6–10%', netMarginRisk: 'Low-Med' },
  { platform: 'Flipkart', category: 'Electronics', referral: '7%', closing: 'Included', fba: '₹45–100', avgReturn: '10–16%', netMarginRisk: 'Medium' },
  { platform: 'Flipkart', category: 'Apparel', referral: '8%', closing: 'Included', fba: '₹38–80', avgReturn: '20–30%', netMarginRisk: 'High' },
  { platform: 'Nykaa', category: 'Beauty & Skincare', referral: '22–28%', closing: 'N/A', fba: 'Self-fulfil', avgReturn: '6–10%', netMarginRisk: 'High' },
  { platform: 'Meesho', category: 'Fashion & Home', referral: '0–2%', closing: 'N/A', fba: 'Self-fulfil', avgReturn: '22–35%', netMarginRisk: 'High' },
];

const riskColors: Record<string, string> = {
  'Low-Med': 'text-[#2E7D32] font-600',
  'Medium': 'text-[#92400E] font-600',
  'High': 'text-[#DC2626] font-600',
};

export function MarketplacePage() {
  return (
    <>
      <SEOHead
        title="Indian Marketplace Insights | Amazon, Flipkart, Nykaa, Meesho Fee Guide | EcomGrow"
        description="Complete guide to Indian marketplace fee structures, profitability benchmarks, and channel strategy for Amazon India, Flipkart, Nykaa, and Meesho sellers."
        canonical="https://ecomgrow.in/marketplace"
        keywords="amazon india fees, flipkart commission, nykaa seller fees, meesho commission, marketplace profitability india, d2c channel strategy"
      />

      <section className="bg-[#F7F9FC] pt-16 pb-14 border-b border-[#E6ECF2]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <Breadcrumb items={[{ label: 'Marketplace Insights', href: '/marketplace' }]} />
          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white border border-[#D6E6F2] rounded-full px-4 py-1.5 mb-5">
              <ShoppingBag size={13} className="text-[#113A63]" />
              <span className="text-xs font-600 text-[#113A63] tracking-wide uppercase">India Marketplace Intelligence</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-800 text-[#0B1F33] mb-4 leading-tight tracking-tight">
              Know the Real Cost<br className="hidden sm:block" /> of Every Channel
            </h1>
            <p className="text-lg text-[#4B5563] leading-relaxed max-w-2xl font-400">
              Fees, return rates, margin benchmarks, and profit strategy across Amazon India, Flipkart, Nykaa, and Meesho — all in one place.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-2">Platform-by-Platform Breakdown</h2>
          <p className="text-[#4B5563] mb-10 font-400">Not all marketplaces are equal. Here\'s what really matters about each one.</p>

          <div className="space-y-6">
            {platforms.map((p, i) => (
              <div key={i} className="border border-[#E6ECF2] rounded-2xl overflow-hidden hover:border-[#0B1F33] hover:shadow-[0_4px_20px_rgba(11,31,51,0.07)] transition-all duration-300">
                <div className="px-6 sm:px-8 py-5 flex flex-wrap items-center gap-3 border-b border-[#E6ECF2]" style={{ backgroundColor: p.bgLight }}>
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }}></div>
                    <h2 className="text-lg font-800 text-[#0B1F33]">{p.name}</h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className={`text-xs font-700 px-3 py-1 rounded-full ${p.statusColor}`}>{p.status}</span>
                    <span className="text-xs font-500 text-[#4B5563] bg-white border border-[#E6ECF2] px-3 py-1 rounded-full">{p.reach}</span>
                    <span className="text-xs font-500 text-[#4B5563] bg-white border border-[#E6ECF2] px-3 py-1 rounded-full">{p.gmvShare}</span>
                  </div>
                </div>
                <div className="px-6 sm:px-8 py-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <h3 className="text-xs font-700 text-[#8CA9C0] uppercase tracking-wide mb-3">Strengths</h3>
                      <ul className="space-y-2">
                        {p.pros.map((pro, pi) => (
                          <li key={pi} className="flex items-start gap-2">
                            <CheckCircle size={13} className="text-[#2E7D32] mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-[#4B5563] font-400">{pro}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xs font-700 text-[#8CA9C0] uppercase tracking-wide mb-3">Watch Out For</h3>
                      <ul className="space-y-2">
                        {p.cons.map((con, ci) => (
                          <li key={ci} className="flex items-start gap-2">
                            <AlertCircle size={13} className="text-[#DC2626] mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-[#4B5563] font-400">{con}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-xl px-5 py-3 mb-4">
                    <span className="text-xs font-700 text-[#8CA9C0] uppercase">Fee Overview: </span>
                    <span className="text-xs text-[#4B5563] font-400">{p.feeNote}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Zap size={14} className="text-[#0B1F33] mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-[#0B1F33] font-600">{p.profitTip}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-14">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-2">Fee Benchmarks by Category</h2>
          <p className="text-[#4B5563] mb-8 font-400">Reference rates. Always validate against current platform fee schedules before pricing decisions.</p>

          <div className="overflow-x-auto rounded-2xl border border-[#E6ECF2]">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="bg-[#07111E] text-left">
                  <th className="px-5 py-4 text-xs font-700 text-[#7EB8E0] uppercase tracking-wide">Platform</th>
                  <th className="px-5 py-4 text-xs font-700 text-[#7EB8E0] uppercase tracking-wide">Category</th>
                  <th className="px-5 py-4 text-xs font-700 text-[#7EB8E0] uppercase tracking-wide">Referral</th>
                  <th className="px-5 py-4 text-xs font-700 text-[#7EB8E0] uppercase tracking-wide">Closing</th>
                  <th className="px-5 py-4 text-xs font-700 text-[#7EB8E0] uppercase tracking-wide">Fulfillment</th>
                  <th className="px-5 py-4 text-xs font-700 text-[#7EB8E0] uppercase tracking-wide">Avg Returns</th>
                  <th className="px-5 py-4 text-xs font-700 text-[#7EB8E0] uppercase tracking-wide">Margin Risk</th>
                </tr>
              </thead>
              <tbody>
                {feeTable.map((row, i) => (
                  <tr key={i} className={`border-t border-[#E6ECF2] ${i % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}`}>
                    <td className="px-5 py-4 text-sm font-700 text-[#0B1F33]">{row.platform}</td>
                    <td className="px-5 py-4 text-sm text-[#4B5563] font-400">{row.category}</td>
                    <td className="px-5 py-4 text-sm font-600 text-[#0B1F33]">{row.referral}</td>
                    <td className="px-5 py-4 text-sm text-[#4B5563] font-400">{row.closing}</td>
                    <td className="px-5 py-4 text-sm text-[#4B5563] font-400">{row.fba}</td>
                    <td className="px-5 py-4 text-sm text-[#4B5563] font-400">{row.avgReturn}</td>
                    <td className={`px-5 py-4 text-sm ${riskColors[row.netMarginRisk]}`}>{row.netMarginRisk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#8CA9C0] mt-3 font-400">Rates are indicative. Check current platform seller portals for exact figures applicable to your category and account tier.</p>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-2">Marketplace Intelligence: What the Numbers Don\'t Tell You</h2>
          <p className="text-[#4B5563] mb-10 font-400">Fee tables don\'t make decisions. Context does. Here are the insights that matter.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {insights.map((ins, i) => {
              const Icon = ins.icon;
              return (
                <div key={i} className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-6 hover:border-[#0B1F33] transition-colors duration-300">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-[0_2px_8px_rgba(11,31,51,0.06)]">
                      <Icon size={18} className="text-[#0B1F33]" />
                    </div>
                    <div>
                      <h3 className="text-base font-700 text-[#0B1F33] mb-2 leading-snug">{ins.title}</h3>
                      <p className="text-sm text-[#4B5563] leading-relaxed font-400">{ins.body}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-14">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <div className="bg-[#07111E] rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#0D2137] blur-3xl opacity-70 pointer-events-none"></div>
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl font-800 text-white mb-3">
                Get a Custom Marketplace Profitability Audit
              </h2>
              <p className="text-[#7EB8E0] mb-8 max-w-xl mx-auto font-400">
                We\'ll map your full fee stack, identify your margin leaks, and give you a clear picture of your net economics on every channel you sell on.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/contact">
                  <button className="inline-flex items-center gap-2 bg-white text-[#0B1F33] font-700 text-sm px-7 py-3.5 rounded-xl hover:bg-[#EBF2F8] transition-colors">
                    Book Audit Call
                    <ArrowRight size={16} />
                  </button>
                </Link>
                <Link href="/calculators/amazon-india-profit-calculator">
                  <button className="inline-flex items-center gap-2 bg-transparent text-[#7EB8E0] border border-[#1E3A5A] font-600 text-sm px-7 py-3.5 rounded-xl hover:border-[#4ADE80] hover:text-[#4ADE80] transition-colors">
                    Try Fee Calculator
                    <ArrowRight size={16} />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
