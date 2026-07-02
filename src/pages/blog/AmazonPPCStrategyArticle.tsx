import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { Link } from '../../router';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import { ArrowRight, ChevronRight, CheckCircle, TrendingUp } from 'lucide-react';

export function AmazonPPCStrategyArticle() {
  const breadcrumbItems = [
    { label: 'Blog', href: '/blog' },
    { label: 'Amazon PPC Strategy India 2026', href: '/blog/amazon-ppc-strategy-india-2026' },
  ];

  const internalLinks = [
    {
      href: '/calculators/amazon-india-profit-calculator',
      title: 'Amazon India Profit Calculator',
      description: 'Calculate break-even ACOS and CM2 for any SKU before building your campaign strategy.',
    },
    {
      href: '/services/roi-optimization',
      title: 'ROI Optimization Service',
      description: 'Full PPC account restructure and ongoing optimization for Indian Amazon sellers.',
    },
    {
      href: '/guides/profitable-d2c-growth-india',
      title: 'D2C Growth Guide',
      description: 'How to build profitable D2C growth alongside your Amazon channel strategy.',
    },
    {
      href: '/blog/how-to-calculate-amazon-profit-margin-india',
      title: 'Amazon Margin Guide',
      description: 'Step-by-step guide to calculating CM2 — the foundation of your ACOS target.',
    },
  ];

  return (
    <>
      <SEOHead
        title="Amazon PPC Strategy India 2026 – Profitable Advertising for Indian Sellers | EcomGrow"
        description="Amazon PPC strategy guide for Indian sellers 2026: campaign structure, bidding strategy, ACOS targets, TACoS optimization, and how to build profitable Amazon advertising."
        canonical="https://ecomgrow.in/blog/amazon-ppc-strategy-india-2026"
        keywords="amazon ppc strategy india, amazon advertising india 2026, amazon acos india, amazon sponsored products india"
      />

      {/* Article Hero */}
      <section className="bg-[#F2F4F8] py-12 px-6">
        <div className="max-w-3xl mx-auto">
          <Breadcrumb items={breadcrumbItems} />
          <div className="mt-4 mb-6">
            <span className="inline-block bg-rose-100 text-rose-700 text-xs font-700 px-3 py-1 rounded-full uppercase tracking-wide">
              Amazon Advertising
            </span>
          </div>
          <h1 className="text-3xl font-800 text-[#0B1F33] leading-tight mb-4">
            Amazon PPC Strategy India 2026 – Build Profitable Advertising from the Ground Up
          </h1>
          <p className="text-sm text-[#5E7F99] mb-5">
            EcomGrow Editorial Team &middot; March 2026 &middot; 11 min read
          </p>
          <p className="text-[#4B5563] leading-relaxed text-lg">
            Amazon advertising in India is no longer optional — it is a cost of doing business on the platform. But the difference between a profitable PPC account and a budget-burning one is not how much you spend. It is how you structure, bid, and iterate. This guide builds a complete PPC strategy framework for Indian sellers in 2026.
          </p>
        </div>
      </section>

      {/* Article Body */}
      <section className="bg-white">
        <div className="max-w-3xl mx-auto px-6 py-12">

          {/* Section 1 */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            Why Most Amazon PPC Campaigns Waste Budget
          </h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            The most common structural failure in Amazon PPC accounts is architectural: all keywords in a single match type with no differentiation between discovery and scaling. When every keyword in an account runs as broad match with no negative keyword filter, the algorithm spends budget on a wide range of search queries — many of which have no commercial relevance to the product being advertised. The cost of these irrelevant clicks is real and cumulative, inflating ACOS without generating incremental revenue or ranking benefit.
          </p>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            The second structural failure is single-campaign architecture — putting all products and all keywords into one or two campaigns. This prevents the granular bid management and budget allocation that profitable PPC requires. When a profitable keyword and an unprofitable keyword share a campaign budget, the algorithm distributes spend across both, and the overall result is diluted efficiency. Profitable accounts separate discovery campaigns from scaling campaigns, auto from manual, and winning keywords from testing keywords.
          </p>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            The third failure is bidding on keywords that have no relevance to the product's actual commercial positioning. This happens most frequently in auto campaigns where Amazon's algorithm matches the listing to adjacent categories and search terms that generate impressions and clicks but no conversions. Without a systematic negative keyword process to remove these terms, the auto campaign becomes a budget drain rather than a discovery tool. Profitable PPC requires structure, clear targets, and a disciplined iteration cadence — not simply increasing budgets.
          </p>

          {/* Section 2 */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            ACOS vs TACoS: Which Metric Actually Matters?
          </h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            ACOS (Advertising Cost of Sale) measures the ratio of ad spend to attributed ad revenue: ACOS = Ad Spend / Ad Revenue x 100. A 20% ACOS means you spent Rs 20 to generate Rs 100 in attributed ad sales. This is the primary metric shown in Amazon's advertising console and is the most commonly cited PPC metric. However, it has a significant limitation: it measures efficiency against attributed revenue only — the sales Amazon directly credits to your ads — and ignores the relationship between advertising and organic sales.
          </p>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            TACoS (Total Advertising Cost of Sale) measures ad spend against total revenue: TACoS = Ad Spend / Total Revenue x 100. It captures the full commercial efficiency of advertising by including the organic sales that result from improved ranking and visibility driven by paid campaigns. TACoS is the metric that actually reflects the sustainability of your advertising investment.
          </p>

          <div className="bg-[#F2F4F8] rounded-xl p-5 border-l-4 border-blue-500 my-6">
            <p className="text-[#0B1F33] font-700 mb-2">TACoS in practice</p>
            <p className="text-[#4B5563] leading-relaxed">
              A brand spending Rs 1 lakh in ads generating Rs 5 lakh in attributed ad revenue has 20% ACOS. But if total store revenue (including organic) is Rs 15 lakh, TACoS is 6.7%. TACoS is the true measure of advertising efficiency because it captures the halo effect of advertising on organic ranking and sales. A 20% ACOS account with 6.7% TACoS is highly efficient — advertising is driving both paid and organic growth. A 12% ACOS account with 11% TACoS (indicating very little organic contribution) is less efficient despite the lower headline ACOS number.
            </p>
          </div>

          <p className="text-[#4B5563] leading-relaxed mb-5">
            Target TACoS ranges vary by product lifecycle stage. In the launch phase (first 60 days), TACoS of 15–25% is acceptable because the primary goal is ranking and reviews, not efficiency. In the growth phase (60–180 days), target TACoS of 10–15% as organic contribution begins to build. For mature products with established organic rank, target TACoS of 6–10%, where advertising is primarily defending and supplementing an already strong organic position.
          </p>

          {/* Section 3 */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            Campaign Structure: The Three Ad Types
          </h2>

          <h3 className="text-lg font-700 text-[#0B1F33] mt-6 mb-3">1. Sponsored Products</h3>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Sponsored Products (SP) are the most important ad type for most Indian sellers and should receive 70–80% of total ad budget. SP ads appear in search results and on product detail pages, and have the most direct impact on both paid and organic sales velocity. The recommended structure is a two-tier system: auto campaigns for keyword discovery, and manual exact-match campaigns for scaling the converting search terms identified through auto. Phrase match serves as a middle tier for terms that have shown some conversion but need more data before moving to exact.
          </p>

          <h3 className="text-lg font-700 text-[#0B1F33] mt-6 mb-3">2. Sponsored Brands</h3>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Sponsored Brands (SB) ads appear as banners above search results and are most effective for brand awareness, defensive coverage of branded search terms, and category header positioning. SB ads are particularly valuable for preventing competitors from appearing at the top of results when a customer searches for the brand by name. Allocate 10–20% of ad budget to SB, focusing on branded keywords and top category terms where header position has high commercial value.
          </p>

          <h3 className="text-lg font-700 text-[#0B1F33] mt-6 mb-3">3. Sponsored Display</h3>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Sponsored Display (SD) ads are used for retargeting (reaching customers who viewed the product but did not purchase) and competitor ASIN targeting (appearing on competitor product pages to capture intent). SD is most effective as a mid-funnel and competitive defense tool. Allocate 5–10% of budget to SD, with the primary use case being retargeting customers who viewed the listing in the last 7–30 days and competitor ASIN targeting on the top 5–10 direct competitor listings.
          </p>

          {/* Section 4 */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            The Keyword Harvest System
          </h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            The keyword harvest system is the process by which auto campaigns generate converting search term data that is then used to build and optimize manual exact-match campaigns. Executing this system consistently is more impactful than any bid optimization or budget adjustment. The four-step process:
          </p>
          <ul className="space-y-2 mb-5">
            {[
              'Run a broad match or auto Sponsored Products campaign with moderate bids for 2–3 weeks to accumulate sufficient search term data.',
              'Download the search term report and identify converting search terms — terms that have generated sales at or below your target ACOS.',
              'Move proven converting terms to exact match manual campaigns with bids set at a level that achieves your target ACOS based on observed conversion rates.',
              'Add non-converting high-spend terms (those spending above 2x target CPC with no sales) as negative exact match keywords in the auto or broad campaign.',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-[#5E7F99] mt-0.5 shrink-0" />
                <span className="text-[#4B5563] leading-relaxed">{i + 1}. {item}</span>
              </li>
            ))}
          </ul>

          <div className="bg-[#F2F4F8] rounded-xl p-5 border-l-4 border-blue-500 my-6">
            <p className="text-[#0B1F33] font-700 mb-2">Harvest cycle frequency matters</p>
            <p className="text-[#4B5563] leading-relaxed">
              Most profitable Amazon accounts run the keyword harvest cycle every 14 days. Accounts running it weekly see 25–35% faster ACOS improvement compared to those running it monthly. The compounding effect of consistently removing waste and promoting winners makes cadence the most important variable in harvest system performance — more important than the exact bid levels used.
            </p>
          </div>

          {/* Section 5 */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            Bidding Strategy by Product Lifecycle Stage
          </h2>
          <div className="overflow-x-auto my-6">
            <table className="border-collapse w-full text-sm">
              <thead>
                <tr className="bg-[#F2F4F8]">
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Stage</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-right text-[#0B1F33] font-700">ACOS Target</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Bid Strategy</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Primary Goal</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Launch (first 60 days)', '40–60%', 'Aggressive — win impressions and early reviews', 'Ranking and reviews'],
                  ['Growth (60–180 days)', '25–35%', 'Balanced — target converting keywords with data-backed bids', 'Profitability milestone'],
                  ['Maturity (180+ days)', '15–22%', 'Efficient — defend organic position and harvest profitable terms', 'Maximize CM3'],
                ].map(([stage, acos, strategy, goal], i) => (
                  <tr key={i}>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#0B1F33] font-700">{stage}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-right text-[#0B1F33]">{acos}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#4B5563]">{strategy}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#4B5563]">{goal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Section 6 */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            How to Set the Right ACOS Target
          </h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            The correct ACOS target is derived directly from the product's CM2 (contribution margin after marketplace fees, before advertising). The formula: Break-Even ACOS = CM2 as a percentage of selling price. If the selling price is Rs 1,000 and CM2 (after COGS, referral fee, FBA fees, storage, and returns provision) is Rs 350, break-even ACOS = 35%. Any ACOS below 35% means advertising is contributing positively to CM3. Any ACOS above 35% means advertising is destroying margin — you are paying more than you are making from the incremental sale.
          </p>
          <div className="overflow-x-auto my-6">
            <table className="border-collapse w-full text-sm">
              <thead>
                <tr className="bg-[#F2F4F8]">
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Selling Price</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-right text-[#0B1F33] font-700">CM2 (Rs)</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-right text-[#0B1F33] font-700">Break-Even ACOS</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-right text-[#0B1F33] font-700">Target ACOS (20% buffer)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Rs 499', 'Rs 120', '24%', '19%'],
                  ['Rs 799', 'Rs 240', '30%', '24%'],
                  ['Rs 1,299', 'Rs 455', '35%', '28%'],
                  ['Rs 1,999', 'Rs 780', '39%', '31%'],
                ].map(([price, cm2, beAcos, targetAcos], i) => (
                  <tr key={i}>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#0B1F33]">{price}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-right text-[#4B5563]">{cm2}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-right text-[#0B1F33]">{beAcos}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-right text-[#0B1F33] font-700">{targetAcos}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            The target ACOS applies a 20% buffer below break-even to ensure the advertising cost leaves a meaningful positive CM3 contribution. Products where CM2 is too low to sustain any ACOS target — where even a 5% ACOS would result in negative CM3 — should not be advertised until CM2 is improved through pricing or COGS reduction.
          </p>

          {/* Section 7 */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            5 Amazon PPC Mistakes Killing Indian Sellers' ROI
          </h2>
          <ul className="space-y-2 mb-5">
            {[
              'Running broad match only with no negative keywords — budget flows to irrelevant searches that generate clicks without conversions, inflating ACOS and wasting spend that could go to proven converting terms.',
              'Setting identical bids for all keywords regardless of conversion history — a keyword with 15% conversion rate deserves a higher bid than one with 2%, yet most accounts treat all keywords identically.',
              'Advertising unprofitable products — if a product has no positive CM2, no ACOS level can generate profitable advertising. Fix the product economics first, then advertise.',
              'Ignoring the organic-advertising interaction — cutting ads abruptly after a period of strong advertising can cause organic rank to drop within days, amplifying the revenue decline far beyond what the ad spend reduction would suggest.',
              'Measuring ACOS in isolation without reconciling to CM3 — it is entirely possible to have a 15% ACOS and still be unprofitable if CM2 is 12%. ACOS is only meaningful in the context of the underlying product economics.',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-[#5E7F99] mt-0.5 shrink-0" />
                <span className="text-[#4B5563] leading-relaxed">{i + 1}. {item}</span>
              </li>
            ))}
          </ul>

          {/* Section 8 */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            Monthly PPC Audit Checklist
          </h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            A consistent monthly audit prevents the gradual decay that affects most Amazon PPC accounts. The following eight-point checklist covers the critical areas to review every 30 days:
          </p>
          <ul className="space-y-2 mb-5">
            {[
              'Review the search term report for all active auto and broad campaigns. Harvest converting terms to exact match and add high-spend non-converters as negatives.',
              'Pause keywords with greater than 3x target ACOS and zero sales in the last 30 days. These keywords are costing money without generating any attributed revenue.',
              'Increase bids on converting keywords that are spending below 70% of the daily budget cap and running at ACOS below 70% of your target. These keywords have room to scale profitably.',
              'Check budget utilization across all campaigns. Campaigns consistently hitting their daily budget cap need either a budget increase (if ACOS is on target) or a bid restructure (if budget is being consumed by low-performing keywords).',
              'Review impression share on branded keywords. If competitors are appearing above your own brand terms in search results, your brand defense bidding is insufficient.',
              'Check TACoS trend versus the prior period. TACoS should be declining or stable as organic contribution grows. A rising TACoS despite flat or growing total revenue indicates that advertising is becoming less efficient relative to the business.',
              'Review auto campaign search terms specifically for emerging converting queries — new search terms that have converted in the last 30 days and have not yet been moved to manual exact match campaigns.',
              'Assess portfolio-level ad spend as a percentage of total revenue and compare to CM3 target. If ad spend is consuming more than your sustainable ad cost percentage (defined as CM3 target minus desired net profit margin), the account is operating above its sustainable range.',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-[#5E7F99] mt-0.5 shrink-0" />
                <span className="text-[#4B5563] leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

          {/* Key Takeaways */}
          <div className="bg-[#0B1F33] rounded-2xl p-6 text-white mt-10 mb-10">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-blue-300" />
              <h2 className="text-lg font-700 text-white">Key Takeaways</h2>
            </div>
            <ul className="space-y-3">
              {[
                'TACoS is a more accurate profitability metric than ACOS alone — always track both and use TACoS to assess the true efficiency of your advertising investment.',
                'Campaign structure (auto discovery to manual scaling to negative keyword discipline) drives more ROI than bid levels alone — get the structure right first.',
                'Break-even ACOS equals your CM2 percentage — never set a target ACOS above this number or advertising will destroy rather than build CM3.',
                'The keyword harvest cycle should run every 14 days for optimal efficiency — cadence is more important than the exact bid levels in the harvested campaigns.',
                'Advertising an unprofitable product does not fix the economics — always achieve positive CM2 first, then build the advertising strategy on that foundation.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-300 mt-0.5 shrink-0" />
                  <span className="text-gray-200 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Internal Links */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Related Resources</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {internalLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="block border border-[#E6ECF2] rounded-2xl p-5 hover:border-blue-300 hover:shadow-sm transition-all"
              >
                <p className="text-[#0B1F33] font-700 mb-1 flex items-center gap-1">
                  {link.title}
                  <ChevronRight className="w-4 h-4 text-[#5E7F99]" />
                </p>
                <p className="text-sm text-[#5E7F99] leading-relaxed">{link.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#F2F4F8] py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Get a Full PPC and Profitability Audit</h2>
            <p className="text-[#5E7F99] leading-relaxed">
              The EcomGrow profit audit includes a complete review of your Amazon PPC structure, ACOS target alignment with CM2, and identifies the structural changes that will improve advertising ROI without reducing coverage or ranking.
            </p>
          </div>
          <ProfitAuditForm />
        </div>
      </section>
    </>
  );
}
