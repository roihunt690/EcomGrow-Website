import { SEOHead } from '../components/SEOHead';
import { FAQ } from '../components/FAQ';
import { Link } from '../router';
import { CheckCircle, ArrowRight, TrendingUp, ChevronRight } from 'lucide-react';

const tocItems = [
  { label: '1. Why Most D2C Brands Fail', anchor: '#why-fail' },
  { label: '2. Unit Economics Foundation', anchor: '#unit-economics' },
  { label: '3. Contribution Margin Framework', anchor: '#contribution-margin' },
  { label: '4. Channel Strategy for India', anchor: '#channel-strategy' },
  { label: '5. Amazon and Flipkart Profitability', anchor: '#marketplace-profitability' },
  { label: '6. Retention and LTV', anchor: '#retention-ltv' },
  { label: '7. Managing CAC', anchor: '#managing-cac' },
  { label: '8. Revenue Control Framework', anchor: '#revenue-control-framework' },
  { label: '9. Profitable Scaling Checklist', anchor: '#scaling-checklist' },
  { label: '10. Frequently Asked Questions', anchor: '#faq' },
];

const unitEconomicsRows = [
  { item: 'Selling Price', amount: '₹899', pct: '100%' },
  { item: 'COGS (product cost)', amount: '₹315', pct: '35.0%' },
  { item: 'Gross Margin', amount: '₹584', pct: '65.0%', highlight: true },
  { item: 'Amazon Referral Fee (8%)', amount: '₹72', pct: '8.0%' },
  { item: 'FBA Fulfillment', amount: '₹78', pct: '8.7%' },
  { item: 'Returns Processing (12% rate)', amount: '₹42', pct: '4.7%' },
  { item: 'Advertising / CAC allocation', amount: '₹171', pct: '19.0%' },
  { item: 'Overhead Allocation', amount: '₹5', pct: '0.6%' },
  { item: 'Net Margin per Order', amount: '₹99', pct: '11.0%', highlight: true },
];

const cmBenchmarks = [
  { level: 'CM1 (Revenue minus COGS)', target: '55–65%', meaning: 'Product cost efficiency' },
  { level: 'CM2 (CM1 minus fulfillment and fees)', target: '35–50%', meaning: 'Variable cost efficiency' },
  { level: 'CM3 (CM2 minus marketing/CAC)', target: '18–30%', meaning: 'True order-level profitability' },
];

const channelRows = [
  { channel: 'Amazon', marginPotential: 'Low–Med', volumePotential: 'High', brandControl: 'Low' },
  { channel: 'Flipkart', marginPotential: 'Low–Med', volumePotential: 'High', brandControl: 'Low' },
  { channel: 'Meesho', marginPotential: 'Low', volumePotential: 'Very High', brandControl: 'Low' },
  { channel: 'Own Website (D2C)', marginPotential: 'High', volumePotential: 'Med', brandControl: 'High' },
  { channel: 'Quick Commerce (Blinkit/Zepto)', marginPotential: 'Med', volumePotential: 'Med', brandControl: 'Med' },
  { channel: 'Social Commerce', marginPotential: 'Med–High', volumePotential: 'Med', brandControl: 'Med' },
];

const scalingChecklist = [
  'SKU-level profitability mapped across all channels',
  'Channel contribution ranking completed and documented',
  'CM3 above 20% on all core SKUs',
  'Repeat purchase rate tracked by acquisition cohort',
  'Post-purchase automation live within 48 hours of first order',
  'Creative testing cadence established with weekly new variants',
  'Return rate below category benchmark for each marketplace',
  'Amazon FBA IPI score above 450',
  'Ad spend attribution model validated against actual revenue',
  'Unit economics modeled at 2x and 5x current volume',
  'Working capital runway exceeds 90 days at current burn',
  'Exit criteria defined and actioned for underperforming SKUs',
];

const faqItems = [
  {
    question: 'What is the most important metric for a D2C brand?',
    answer: 'CM3 (contribution margin after marketing) because it is the only metric that tells you whether each order is genuinely profitable after all variable costs. Revenue, ROAS, and even gross margin can all look healthy while CM3 is negative.',
  },
  {
    question: 'At what revenue level should a D2C brand prioritize profitability over growth?',
    answer: 'From day one. The unit economics you establish at ₹10L/month are the same ones that determine your profitability at ₹10Cr/month. Scaling before achieving positive CM3 just scales your losses. Profitability and growth are not in opposition — sustainable growth requires profitable unit economics as its foundation.',
  },
  {
    question: 'How much should a D2C brand spend on advertising?',
    answer: 'Target ACOS and effective ad spend should not exceed your CM2 per order. If CM2 is 40% and your effective ad spend per order is 45% of revenue, every sale is destroying value. The correct framework is to set a maximum CAC equal to CM2 per order, then engineer creative and targeting to acquire customers within that ceiling.',
  },
  {
    question: 'What is a good LTV:CAC ratio for an Indian D2C brand?',
    answer: '3:1 is the minimum threshold for sustainable scaling. Best-in-class brands maintain 5:1 or higher. Below 2:1, the brand is likely unsustainable without continuous external capital. The ratio should be calculated over a 12-month LTV window for accuracy.',
  },
  {
    question: 'Should a D2C brand sell on Amazon or build its own website first?',
    answer: 'Start on Amazon for product-market fit validation and volume. Build the own website once you have 50+ reviews and a proven product. Run them simultaneously once revenue exceeds ₹20L/month. Amazon provides discovery and trust infrastructure that is expensive to replicate on a standalone D2C site in the early stages.',
  },
  {
    question: 'What is the Revenue Control Framework?',
    answer: 'EcomGrow\'s proprietary operating system for D2C profitability — four integrated pillars (Margin Clarity, Channel Efficiency, Creative Velocity, Retention Compounding) that create compounding margin improvement. Each pillar addresses a distinct set of decisions and together they replace reactive optimization with a systematic, self-reinforcing growth model. See the full framework at /revenue-control-framework.',
  },
  {
    question: 'How do I reduce my Amazon return rate?',
    answer: 'Invest in listing quality — six or more images, video demonstrations, accurate size charts, and complete product specifications. Improve packaging to prevent transit damage. Analyze return reason codes monthly and address the top two or three reasons systematically. Return rates below 5% are achievable in most categories with consistent attention.',
  },
  {
    question: 'What does a profitability audit from EcomGrow include?',
    answer: 'SKU-level margin analysis, channel contribution mapping, ad spend efficiency audit, retention cohort review, and a prioritized optimization roadmap. Most audits identify three to five immediate margin improvement actions worth ₹5–25L annually. The output is a structured report with quantified impact estimates and a 90-day implementation roadmap.',
  },
];

const internalLinks = [
  { label: 'Revenue Control Framework', desc: 'The 4-pillar profitability operating system', href: '/revenue-control-framework' },
  { label: 'Amazon India Profit Calculator', desc: 'Calculate true net margin after all fees', href: '/calculators/amazon-india-profit-calculator' },
  { label: 'Profitability Audit', desc: 'Full SKU-level margin analysis service', href: '/services/profitability-audit' },
  { label: 'Case Studies', desc: 'Real results from D2C brands we have worked with', href: '/case-studies' },
];

export function D2CPillarPage() {
  return (
    <>
      <SEOHead
        title="Complete Guide to Profitable D2C Growth in India 2026 | EcomGrow"
        description="The definitive guide to building a profitable D2C brand in India. Covers unit economics, contribution margin, channel strategy, retention, and the Revenue Control Framework."
        canonical="https://ecomgrow.in/guides/profitable-d2c-growth-india"
        keywords="d2c growth india, d2c profitability, contribution margin india, d2c marketing india, ecommerce profitability"
      />

      {/* Hero */}
      <section className="bg-[#0B1F33] pt-20 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-[#0D2A44] blur-3xl opacity-60" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[1px] bg-gradient-to-r from-transparent via-[#1E3A5A] to-transparent" />
        </div>
        <div className="max-w-4xl mx-auto px-5 sm:px-6 relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#0D2A44] border border-[#1E3A5A] rounded-full px-4 py-1.5 mb-6">
            <TrendingUp size={13} className="text-[#7EB8E0]" />
            <span className="text-xs font-600 text-[#7EB8E0] tracking-wide uppercase">40 min read · Updated 2026</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-800 text-white mb-5 leading-tight tracking-tight">
            Complete Guide to Profitable D2C Growth in India
          </h1>
          <p className="text-lg sm:text-xl text-[#7EB8E0] leading-relaxed max-w-3xl font-400">
            India's D2C market is growing faster than almost any other ecommerce market in the world. But growth and profitability are not the same thing. This guide covers every framework, metric, and system a serious D2C brand needs to build margin alongside revenue — from unit economics foundations to systematic scaling.
          </p>
        </div>
      </section>

      {/* Table of Contents */}
      <section className="bg-[#F2F4F8] py-12 border-b border-[#E6ECF2]">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-sm font-700 text-[#5E7F99] uppercase tracking-wide mb-5">Table of Contents</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {tocItems.map((item, i) => (
              <li key={i}>
                <a
                  href={item.anchor}
                  className="flex items-center gap-2 text-sm text-[#0B1F33] font-500 hover:text-[#113A63] transition-colors group py-1"
                >
                  <ChevronRight size={14} className="text-[#5E7F99] group-hover:text-[#113A63] flex-shrink-0" />
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Section 1: Why Most D2C Brands Fail */}
      <section id="why-fail" className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-6 leading-snug">
            Why Most D2C Brands in India Fail to Achieve Consistent Profitability
          </h2>
          <div className="space-y-5 text-[#5E7F99] leading-relaxed mb-8">
            <p>
              India's D2C landscape is characterized by what might be called the profitability paradox: brands celebrate GMV milestones while quietly facing an erosion of unit economics at every layer. Revenue is growing — often impressively — but contribution margin remains elusive. The funding environment of 2020–2022 masked this reality by allowing brands to defer profitability in favor of scale. That era is over. What remains is a generation of brands that built revenue on a cost structure that was never designed to generate sustainable profit.
            </p>
            <p>
              Three structural reasons explain why this happens. The first is silo optimization — each function (marketing, logistics, marketplace, operations) optimizes its own metrics without visibility into how those decisions interact. Marketing drives down CPC while logistics costs spike. Marketplace revenue grows while D2C contribution falls. The second is blended metrics: brands look at blended ROAS, blended margin, blended CAC — all of which are averages that mask the distribution underneath. The third is reactive decision-making: brands respond to last month's data rather than operating from a forward-looking unit economics model. Each of these alone is manageable. Together, they create the conditions for persistent unprofitability even as topline revenue scales.
            </p>
            <p>
              The solution is not a single tactic or a campaign optimization. It is a systematic approach to understanding cost structure at the SKU and channel level, and making decisions from that foundation. The rest of this guide is organized around exactly that.
            </p>
          </div>
          <div className="bg-[#0B1F33] rounded-2xl p-6 sm:p-8">
            <p className="text-[#7EB8E0] text-base leading-relaxed font-500">
              India has 800+ D2C brands crossing ₹100Cr revenue. Fewer than 12% are profitable on a unit economics basis. The gap between revenue scale and margin health is the central challenge of Indian D2C in 2026.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Unit Economics Foundation */}
      <section id="unit-economics" className="bg-[#F2F4F8] py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-6 leading-snug">
            The Unit Economics Foundation Every D2C Brand Must Build
          </h2>
          <div className="space-y-5 text-[#5E7F99] leading-relaxed mb-8">
            <p>
              Unit economics answers one question: does each individual order generate positive contribution margin after accounting for all variable costs? The answer is not always obvious, because there are six distinct cost components that must be tracked and allocated correctly. Most brands see COGS and marketplace fees. The ones that struggle have never mapped fulfillment costs, returns processing, advertising, and overhead allocation at the per-unit level.
            </p>
            <p>
              The six cost components are: COGS (the direct cost of producing or purchasing the product), marketplace or platform fees (Amazon referral fee, Flipkart commission, payment gateway), fulfillment (outbound logistics, FBA fees, or courier charges), returns (the cost of processing returned units including double-handling), advertising and CAC allocation (per-order share of ad spend), and overhead allocation (packaging, customer support, software per order). When you layer all six, an apparent 40% gross margin frequently becomes an 11% net margin — or worse.
            </p>
          </div>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E6ECF2]">
              <h3 className="text-sm font-700 text-[#0B1F33] uppercase tracking-wide">Worked Example: ₹899 Electronics Product on Amazon India</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#F2F4F8]">
                    <th className="text-left text-xs font-700 text-[#5E7F99] uppercase tracking-wide px-6 py-3">Cost Component</th>
                    <th className="text-right text-xs font-700 text-[#5E7F99] uppercase tracking-wide px-6 py-3">Amount</th>
                    <th className="text-right text-xs font-700 text-[#5E7F99] uppercase tracking-wide px-6 py-3">% of Price</th>
                  </tr>
                </thead>
                <tbody>
                  {unitEconomicsRows.map((row, i) => (
                    <tr key={i} className={`border-t border-[#E6ECF2] ${row.highlight ? 'bg-[#F2F4F8]' : ''}`}>
                      <td className={`px-6 py-3 text-sm ${row.highlight ? 'font-700 text-[#0B1F33]' : 'text-[#5E7F99]'}`}>{row.item}</td>
                      <td className={`px-6 py-3 text-sm text-right ${row.highlight ? 'font-700 text-[#0B1F33]' : 'text-[#5E7F99]'}`}>{row.amount}</td>
                      <td className={`px-6 py-3 text-sm text-right ${row.highlight ? 'font-700 text-[#0B1F33]' : 'text-[#5E7F99]'}`}>{row.pct}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Contribution Margin Framework */}
      <section id="contribution-margin" className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-6 leading-snug">
            The Contribution Margin Framework: CM1, CM2, CM3
          </h2>
          <div className="space-y-5 text-[#5E7F99] leading-relaxed mb-8">
            <p>
              Contribution margin is not a single number — it is a waterfall. Each level of the CM waterfall strips away a different category of variable costs, and each level exposes a different set of strategic decisions. CM1 tells you about product cost efficiency. CM2 tells you about channel cost efficiency. CM3 tells you whether your marketing spend is generating genuine economic value or subsidizing unprofitable growth.
            </p>
            <p>
              CM1 is Revenue minus COGS. It measures how efficiently you are sourcing or manufacturing your product. A CM1 below 50% in most categories indicates structural cost problems that cannot be solved through marketing or logistics optimization. CM2 is CM1 minus variable fulfillment and marketplace fees. This is where channel selection decisions become visible — a product with 60% CM1 can have 38% or 25% CM2 depending on whether it sells through the D2C website or Amazon. CM3 is CM2 minus variable marketing spend (CAC). This is the most important metric for sustainable scaling. A positive CM3 means the business is generating contribution from each incremental order.
            </p>
            <p>
              Each layer reveals a different set of decisions. If CM1 is weak, the solution is sourcing, bundling, or repricing. If CM2 is weak relative to CM1, the solution is channel reallocation or fulfillment optimization. If CM3 is weak relative to CM2, the solution is creative efficiency, audience quality, or CAC reduction. Knowing which layer is failing tells you exactly where to focus.
            </p>
          </div>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E6ECF2]">
              <h3 className="text-sm font-700 text-[#0B1F33] uppercase tracking-wide">CM Waterfall Benchmark Targets</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#F2F4F8]">
                    <th className="text-left text-xs font-700 text-[#5E7F99] uppercase tracking-wide px-6 py-3">Level</th>
                    <th className="text-right text-xs font-700 text-[#5E7F99] uppercase tracking-wide px-6 py-3">Target Range</th>
                    <th className="text-left text-xs font-700 text-[#5E7F99] uppercase tracking-wide px-6 py-3">Decisions Exposed</th>
                  </tr>
                </thead>
                <tbody>
                  {cmBenchmarks.map((row, i) => (
                    <tr key={i} className="border-t border-[#E6ECF2]">
                      <td className="px-6 py-3 text-sm font-600 text-[#0B1F33]">{row.level}</td>
                      <td className="px-6 py-3 text-sm font-700 text-[#0B1F33] text-right">{row.target}</td>
                      <td className="px-6 py-3 text-sm text-[#5E7F99]">{row.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Channel Strategy */}
      <section id="channel-strategy" className="bg-[#F2F4F8] py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-6 leading-snug">
            Channel Strategy for Indian D2C Brands
          </h2>
          <div className="space-y-5 text-[#5E7F99] leading-relaxed mb-8">
            <p>
              Indian D2C brands have access to six materially different channels, each with distinct margin profiles, volume potential, and brand control characteristics. The mistake most brands make is treating them equally — allocating inventory and marketing resources based on convenience or historical inertia rather than contribution economics. A systematic channel strategy requires understanding the trade-offs across all six and building a clear priority hierarchy.
            </p>
            <p>
              The strategic principle for most brands is: lead with marketplace for volume and product-market fit validation, build the D2C website for margin and customer ownership, and deploy quick commerce only for high-frequency consumable or replenishment SKUs where the economics justify the platform cost. Social commerce works best as a discovery and conversion channel for lifestyle categories where visual merchandising drives purchase decisions.
            </p>
          </div>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl overflow-hidden mb-6">
            <div className="px-6 py-4 border-b border-[#E6ECF2]">
              <h3 className="text-sm font-700 text-[#0B1F33] uppercase tracking-wide">Channel Comparison Matrix</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#F2F4F8]">
                    <th className="text-left text-xs font-700 text-[#5E7F99] uppercase tracking-wide px-6 py-3">Channel</th>
                    <th className="text-center text-xs font-700 text-[#5E7F99] uppercase tracking-wide px-6 py-3">Margin Potential</th>
                    <th className="text-center text-xs font-700 text-[#5E7F99] uppercase tracking-wide px-6 py-3">Volume Potential</th>
                    <th className="text-center text-xs font-700 text-[#5E7F99] uppercase tracking-wide px-6 py-3">Brand Control</th>
                  </tr>
                </thead>
                <tbody>
                  {channelRows.map((row, i) => (
                    <tr key={i} className="border-t border-[#E6ECF2]">
                      <td className="px-6 py-3 text-sm font-600 text-[#0B1F33]">{row.channel}</td>
                      <td className="px-6 py-3 text-sm text-[#5E7F99] text-center">{row.marginPotential}</td>
                      <td className="px-6 py-3 text-sm text-[#5E7F99] text-center">{row.volumePotential}</td>
                      <td className="px-6 py-3 text-sm text-[#5E7F99] text-center">{row.brandControl}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Marketplace Profitability */}
      <section id="marketplace-profitability" className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-6 leading-snug">
            Amazon and Flipkart Profitability: What the Fee Tables Don't Tell You
          </h2>
          <div className="space-y-5 text-[#5E7F99] leading-relaxed mb-8">
            <p>
              Amazon and Flipkart publish headline referral fee rates. What they do not publish — and what most sellers discover only after settlement statement forensics — is the effective all-in cost of selling on each platform. The referral fee is just the entry point. On Amazon, every FBA seller also pays fulfillment fees (typically ₹65–110 per unit for standard items), monthly storage charges that spike in Q4, returns processing fees, and the cost of marketplace advertising which is functionally mandatory for visibility in competitive categories.
            </p>
            <p>
              When you add these together, the effective total cost of selling on Amazon India is typically 28–38% of the selling price for FBA sellers. For self-fulfilled sellers it is lower — typically 22–30% — but volume and Buy Box eligibility suffer. Flipkart's effective all-in cost typically runs 25–35%, depending on category and whether you use Flipkart Fulfillment (FF) or Seller Fulfilled. These numbers matter because a product priced with a 35% gross margin has no contribution left after marketplace costs — before advertising.
            </p>
            <p>
              Use the{' '}
              <Link href="/calculators/amazon-india-profit-calculator" className="text-[#0B1F33] font-600 underline underline-offset-2 hover:text-[#113A63] transition-colors">
                Amazon India profit calculator
              </Link>{' '}
              to model your actual all-in cost. A similar model is available for{' '}
              <Link href="/calculators/flipkart-profit-calculator" className="text-[#0B1F33] font-600 underline underline-offset-2 hover:text-[#113A63] transition-colors">
                Flipkart
              </Link>
              . Both calculators include FBA/FF fees, referral fees, closing fees, and advertising cost allocation.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#F2F4F8] border border-[#E6ECF2] rounded-2xl p-6">
              <h3 className="text-base font-700 text-[#0B1F33] mb-2">Amazon India — Effective All-In Cost</h3>
              <p className="text-3xl font-800 text-[#0B1F33] mb-1">28–38%</p>
              <p className="text-sm text-[#5E7F99]">of selling price, including referral fee, FBA, storage, returns, and advertising necessity</p>
            </div>
            <div className="bg-[#F2F4F8] border border-[#E6ECF2] rounded-2xl p-6">
              <h3 className="text-base font-700 text-[#0B1F33] mb-2">Flipkart — Effective All-In Cost</h3>
              <p className="text-3xl font-800 text-[#0B1F33] mb-1">25–35%</p>
              <p className="text-sm text-[#5E7F99]">of selling price, including commission, FF fees, returns processing, and advertising</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Retention and LTV */}
      <section id="retention-ltv" className="bg-[#F2F4F8] py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-6 leading-snug">
            Retention Compounding: How Top D2C Brands Build Self-Funding Growth
          </h2>
          <div className="space-y-5 text-[#5E7F99] leading-relaxed mb-8">
            <p>
              The LTV:CAC ratio is the single most important indicator of long-term scalability. A brand with LTV:CAC above 3:1 can reinvest acquisition spend with confidence because each customer acquired will generate three times the cost of acquiring them over their lifetime. A brand below 2:1 is on a treadmill — every incremental customer acquired erodes the economics further. The path from 2:1 to 3:1 almost always runs through retention improvement, not CAC reduction.
            </p>
            <p>
              The four-step retention architecture that drives compounding works as follows: on day zero through three, a post-purchase flow handles order confirmation, shipping updates, and an unboxing engagement sequence. On day seven through fourteen, an engagement sequence introduces product usage education, review requests, and complementary product discovery. On day thirty, a reactivation trigger fires for customers who have not made a second purchase — typically a personalized incentive or category-relevant content. On day forty-five, qualified repeat purchasers receive a VIP invitation with exclusive access or early preview of new products.
            </p>
            <p>
              The research on retention economics is consistent: a 5% improvement in repeat purchase rate corresponds to a 25–95% improvement in profitability. This range is wide because it depends on the current CM3 and the CAC level, but even at the low end, the impact of systematic retention work substantially outperforms additional acquisition spend for most brands operating at positive CM2.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            {[
              { day: 'Day 0–3', action: 'Post-Purchase Flow', desc: 'Order confirmation, shipping updates, unboxing engagement' },
              { day: 'Day 7–14', action: 'Engagement Sequence', desc: 'Usage education, review request, complementary discovery' },
              { day: 'Day 30', action: 'Reactivation Trigger', desc: 'Personalized incentive for non-repeat purchasers' },
              { day: 'Day 45', action: 'VIP Invitation', desc: 'Exclusive access program for qualified repeat buyers' },
            ].map((step, i) => (
              <div key={i} className="bg-white border border-[#E6ECF2] rounded-2xl p-5">
                <div className="text-xs font-700 text-[#5E7F99] uppercase tracking-wide mb-2">{step.day}</div>
                <div className="text-sm font-700 text-[#0B1F33] mb-2">{step.action}</div>
                <div className="text-xs text-[#5E7F99] leading-relaxed">{step.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Managing CAC */}
      <section id="managing-cac" className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-6 leading-snug">
            Managing Customer Acquisition Cost as Competition Intensifies
          </h2>
          <div className="space-y-5 text-[#5E7F99] leading-relaxed mb-8">
            <p>
              CAC in India's D2C market is structurally rising. The reasons are well understood: platform auction dynamics on Meta and Google mean more advertisers competing for the same attention. Creative fatigue accelerates as consumers see the same formats from multiple brands daily. Attribution fragmentation makes optimization signals noisier as iOS privacy changes and cross-device journeys complicate measurement.
            </p>
            <p>
              Three levers consistently work to manage CAC. The first is a creative velocity system: brands that produce more creative tests per week reduce creative fatigue faster than competitors. The benchmark for scaling brands is four to six new creative variants in testing at any given time. The second is audience diversification: brands over-reliant on Meta retargeting are exposed to rising CPMs in their hottest audience segments. Systematic expansion into Google Performance Max, YouTube prospecting, and mid-funnel influencer partnerships creates CAC diversification. The third is channel-specific ROAS targets: each channel should have a defined minimum ROAS threshold below which spend is paused, based on the CM2 of the products being promoted.
            </p>
            <p>
              The break-even CAC formula is straightforward: break-even CAC equals CM3 per order (before deducting advertising). If CM2 is 40% and your selling price is ₹1,000, your maximum sustainable CAC is ₹400 per order at the point of zero CM3. Any CAC below that number generates positive contribution. Any CAC above it generates negative contribution and scales losses.
            </p>
          </div>
          <div className="bg-[#F2F4F8] border border-[#E6ECF2] rounded-2xl p-6 sm:p-8">
            <h3 className="text-sm font-700 text-[#0B1F33] uppercase tracking-wide mb-3">Break-Even CAC Formula</h3>
            <div className="bg-[#0B1F33] rounded-xl p-4 sm:p-6 text-center">
              <p className="text-lg sm:text-xl font-700 text-white">Break-Even CAC = CM2 per order</p>
              <p className="text-sm text-[#7EB8E0] mt-2">Any CAC above this number generates negative CM3 and scales losses with volume</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Revenue Control Framework */}
      <section id="revenue-control-framework" className="bg-[#F2F4F8] py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-6 leading-snug">
            The Revenue Control Framework: A Systematic Approach to D2C Profitability
          </h2>
          <div className="space-y-5 text-[#5E7F99] leading-relaxed mb-8">
            <p>
              The sections above have covered individual frameworks in isolation — unit economics, contribution margin, channel strategy, retention architecture, CAC management. The Revenue Control Framework integrates all of them into a single operating system with four pillars that reinforce each other.
            </p>
            <p>
              Pillar one, Margin Clarity, establishes the cost foundation. Without knowing your true CM1, CM2, and CM3 by SKU and channel, every other decision is directional at best. Pillar two, Channel Efficiency, uses the margin data to make systematic decisions about where to allocate inventory, marketing, and operational resources. Pillar three, Creative Velocity, ensures that acquisition costs remain manageable through systematic creative testing that outpaces competitor fatigue. Pillar four, Retention Compounding, closes the loop by reducing effective CAC over time as repeat purchase rate improves — which improves LTV:CAC, which allows reinvestment in profitable acquisition.
            </p>
            <p>
              The four pillars interconnect and compound. Margin Clarity identifies which channels deserve investment. Channel Efficiency concentrates resources there. Creative Velocity makes acquisition in those channels efficient. Retention Compounding extends the value of each customer acquired. Together they create a self-reinforcing system where profitability compounds with scale rather than eroding as competition intensifies.
            </p>
          </div>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="flex-1">
              <h3 className="text-base font-700 text-[#0B1F33] mb-2">Read the Full Revenue Control Framework</h3>
              <p className="text-sm text-[#5E7F99]">The complete 4-pillar profitability operating system — implementation guide, self-diagnostic, and 90-day rollout timeline.</p>
            </div>
            <Link
              href="/revenue-control-framework"
              className="inline-flex items-center gap-2 bg-[#0B1F33] text-white font-600 text-sm px-6 py-3 rounded-xl hover:bg-[#113A63] transition-colors flex-shrink-0"
            >
              View Framework
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 9: Scaling Checklist */}
      <section id="scaling-checklist" className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-4 leading-snug">
            Profitable Scaling Checklist: 12 Things Before You Scale
          </h2>
          <p className="text-[#5E7F99] mb-8 leading-relaxed">
            Before increasing marketing spend, expanding to new channels, or adding SKUs, confirm you can answer yes to each of these twelve criteria. Each represents a dimension of operational readiness that prevents scaling from amplifying underlying problems rather than compounding genuine strengths.
          </p>
          <div className="space-y-3">
            {scalingChecklist.map((item, i) => (
              <div key={i} className="flex items-start gap-4 bg-[#F2F4F8] border border-[#E6ECF2] rounded-2xl px-5 py-4">
                <CheckCircle size={18} className="text-[#2E7D32] flex-shrink-0 mt-0.5" />
                <div className="flex items-start gap-3 flex-1">
                  <span className="text-sm font-700 text-[#5E7F99] flex-shrink-0 w-5">{i + 1}.</span>
                  <span className="text-sm text-[#0B1F33] leading-relaxed">{item}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10: FAQ */}
      <section id="faq" className="bg-[#F2F4F8] py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-800 text-[#0B1F33] mb-8 leading-snug">
            Frequently Asked Questions
          </h2>
          <FAQ items={faqItems} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#0B1F33] py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-800 text-white mb-4 leading-snug">
            Ready to Build a Systematically Profitable D2C Brand?
          </h2>
          <p className="text-[#7EB8E0] mb-8 max-w-xl mx-auto leading-relaxed">
            Apply the frameworks in this guide to your actual business with a profitability audit. We map your full cost stack, identify the highest-impact margin improvement actions, and build a 90-day implementation roadmap.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/contact">
              <button className="inline-flex items-center gap-2 bg-white text-[#0B1F33] font-700 text-sm px-7 py-3.5 rounded-xl hover:bg-[#EBF2F8] transition-colors">
                Get in Touch
                <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/services/profitability-audit">
              <button className="inline-flex items-center gap-2 bg-transparent text-[#7EB8E0] border border-[#1E3A5A] font-600 text-sm px-7 py-3.5 rounded-xl hover:border-[#4ADE80] hover:text-[#4ADE80] transition-colors">
                View Profitability Audit
                <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Internal Links Bar */}
      <section className="bg-[#F2F4F8] py-12 border-t border-[#E6ECF2]">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2 className="text-sm font-700 text-[#5E7F99] uppercase tracking-wide mb-5">Related Resources</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {internalLinks.map((link, i) => (
              <Link
                key={i}
                href={link.href}
                className="group bg-white border border-[#E6ECF2] rounded-2xl p-5 hover:border-[#0B1F33] hover:shadow-sm transition-all duration-200 block"
              >
                <div className="text-sm font-700 text-[#0B1F33] mb-1 group-hover:text-[#113A63] transition-colors">{link.label}</div>
                <div className="text-xs text-[#5E7F99] leading-relaxed mb-3">{link.desc}</div>
                <div className="flex items-center gap-1 text-xs font-600 text-[#0B1F33] group-hover:gap-2 transition-all">
                  View
                  <ChevronRight size={12} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
