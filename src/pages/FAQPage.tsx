import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ } from '../components/FAQ';
import { Link } from '../router';
import { ArrowRight, MessageCircle } from 'lucide-react';

const sections = [
  {
    title: 'Working With EcomGrow',
    faqs: [
      {
        question: 'What exactly does EcomGrow do — and who is it for?',
        answer: 'EcomGrow is a profit-led D2C growth partner. We work with ecommerce brands — typically doing ₹50L to ₹50Cr in annual revenue — who are scaling on platforms like Amazon, Flipkart, Shopify, Nykaa, or Meta/Google, but aren\'t happy with their margins. We architect revenue systems that optimize for contribution margin, sustainable CAC, and multi-channel profitability — not just top-line growth. We\'re best suited for founders who understand unit economics and want a partner who speaks the same language.',
      },
      {
        question: 'How is EcomGrow different from a typical performance marketing agency?',
        answer: 'Most agencies are optimizing for ROAS and ad spend. We optimize for contribution margin. That means before we touch a single campaign, we audit your unit economics — COGS, logistics, returns, marketplace fees, blended CAC — and identify where your margin is actually going. We then build or fix the system (conversion, offer, retention, channel mix) before scaling spend. The result: growth that doesn\'t eat your cash.',
      },
      {
        question: 'What does an engagement with EcomGrow typically look like?',
        answer: 'We start with a Strategy Session — a deep-dive into your unit economics, channel performance, and margin structure. From there, we design a Revenue Architecture roadmap: which channels to prioritize, what to fix before scaling, and how to build retention infrastructure. Ongoing engagements include full-stack execution (paid media, marketplace management, retention) with monthly economics reporting and clear contribution margin tracking.',
      },
      {
        question: 'What is the minimum revenue or brand size you work with?',
        answer: 'We work best with brands doing ₹50L/month or more — at this scale, the unit economics work makes the biggest impact and there\'s enough data to make decisive moves. That said, if you\'re at ₹20–50L/month with a clear path to scale and a strong product, we encourage you to book a call. The conversation itself is valuable.',
      },
      {
        question: 'Do you work on a retainer, project, or performance basis?',
        answer: 'Most of our ongoing engagements are on a monthly retainer — it aligns incentives for long-term execution and gives us the stability to make decisions that compound. For specific projects (unit economics audits, channel expansion planning, retention architecture), we work on a fixed-scope basis. Performance-based components can be discussed once we understand your business and baseline metrics.',
      },
    ],
  },
  {
    title: 'Unit Economics & Profitability',
    faqs: [
      {
        question: 'What is contribution margin and why does it matter more than ROAS?',
        answer: 'Contribution margin (CM) is what\'s left of a sale after all variable costs: COGS, packaging, fulfillment, marketplace fees, ad spend, and returns. ROAS only measures ad revenue vs ad spend — it ignores everything else. A 5x ROAS on a ₹499 product with 18% Amazon fee, ₹65 FBA cost, and 15% return rate can easily translate to ₹10 of actual contribution margin. We measure CM2 (after logistics and platform costs) and CM3 (after all variable overheads) to tell you whether you\'re actually making money.',
      },
      {
        question: 'How do I calculate my real CAC (customer acquisition cost)?',
        answer: 'Most brands calculate CAC as "ad spend ÷ orders from paid campaigns." That\'s channel CAC — and it\'s misleading. Blended CAC = total marketing spend (across all channels) ÷ total new customers acquired (from all sources). This is the metric that tells you whether your business is economically viable. To improve it, the levers are: better conversion rates, higher AOV, smarter channel mix, and stronger organic/retention as a percentage of total revenue.',
      },
      {
        question: 'What is a healthy contribution margin for a D2C brand in India?',
        answer: 'It varies by category and channel mix, but as a general benchmark: CM2 (after variable costs including fees and logistics) of 20–35% is considered healthy for marketplace-heavy brands. D2C Shopify brands with strong retention typically achieve CM2 of 30–45%. Below 15% CM2 is a warning sign — you\'re likely scaling losses. Above 40% consistently means you have room to invest aggressively in acquisition.',
      },
      {
        question: 'What is LTV and how do I calculate it for my D2C brand?',
        answer: 'LTV (Lifetime Value) is the total contribution margin generated from a single customer over their relationship with your brand. Simple formula: LTV = Average Order Value × Gross Margin % × Average Number of Orders per Year × Average Customer Lifespan (years). For most Indian D2C brands with 12-month tracking data, a more practical measure is 12-month LTV: sum the contribution from all purchases a customer makes in 12 months post-acquisition. LTV:CAC ratio of 3:1 or higher is a healthy signal.',
      },
      {
        question: 'My ROAS looks great but I\'m running out of cash. What\'s happening?',
        answer: 'This is one of the most common situations we see. The cause is almost always that ROAS doesn\'t account for the full cost stack — returns (which you\'ve already paid fulfillment for), marketplace fees (which can be 20–35% of MRP), rising logistics costs, and high repeat acquisition costs. Additionally, many brands have strong "first sale" ROAS but terrible repeat rates — so every month is effectively starting from scratch. We recommend building a full contribution margin model to identify exactly where the gap is.',
      },
    ],
  },
  {
    title: 'Amazon India & Marketplace Fees',
    faqs: [
      {
        question: 'What are the main fees Amazon India charges sellers?',
        answer: 'Amazon India charges: (1) Referral Fee: 5–15% of MRP depending on category. (2) Closing Fee: ₹2–20 per unit, also category-dependent. (3) FBA Fulfillment Fee (if using FBA): ₹35–150+ per unit based on weight and size. (4) FBA Storage Fee: charged monthly for inventory held in Amazon warehouses. (5) FBA Return Processing Fee: charged when customers return FBA-fulfilled items. The combined cost stack for a typical mid-tier product is 25–40% of MRP before advertising.',
      },
      {
        question: 'What is the difference between FBA and FBM on Amazon India?',
        answer: 'FBA (Fulfilled by Amazon) means Amazon stores and ships your products. You gain the Prime badge and trust boost, but pay fulfillment and storage fees. FBM (Fulfilled by Merchant) means you handle storage and shipping. You save the FBA fees but lose Prime eligibility and typically see lower conversion rates. The right choice depends on your product weight/size (dimensional weight calculations matter a lot), your return rate, and your logistics cost structure. We help clients model this decision with exact numbers.',
      },
      {
        question: 'How do I reduce Amazon India fees legally?',
        answer: 'Key strategies: (1) Optimize packaging to reduce dimensional weight — this directly lowers FBA fees. (2) Audit your category classification — incorrect categories sometimes have higher fee rates. (3) Move slow-moving inventory out of FBA warehouses before storage fees compound. (4) Use FBM for low-velocity, heavy SKUs where FBA economics don\'t work. (5) Build product bundles to increase AOV so the fee percentage becomes a smaller share of margin. (6) Use the closing fee calculator to account for all fees in pricing.',
      },
      {
        question: 'What is Flipkart\'s fee structure compared to Amazon?',
        answer: 'Flipkart charges: (1) Commission fee: 5–13% depending on category (typically 1–3% lower than Amazon). (2) Collection fee: 1.5–2.5% for payment processing. (3) Shipping fee: ₹38–100+ per unit if using Flipkart Assured or Smart Fulfillment. (4) Fixed fee: a small per-order flat charge. Flipkart\'s fee stack is generally 2–5% more favorable than Amazon in most categories — but Amazon still typically drives higher traffic and conversion for most brands.',
      },
      {
        question: 'I have a high return rate on Amazon. What can I do?',
        answer: 'High returns are usually driven by: (1) Product-listing mismatch — images or descriptions that overpromise. (2) Size/fit issues (for Apparel). (3) Packaging that results in damage in transit. (4) A specific SKU with a quality issue. Solutions: audit your 1-star and 2-star reviews for return reasons, improve product photography to set accurate expectations, audit packaging for transit damage, and consider whether specific SKUs are worth keeping on FBA. Each 1% improvement in return rate can mean ₹2–8L/year in savings for a ₹5Cr Amazon brand.',
      },
    ],
  },
  {
    title: 'Paid Media & Growth',
    faqs: [
      {
        question: 'How should I set a target ROAS for my Meta campaigns?',
        answer: 'Breakeven ROAS = 1 ÷ (Gross Margin % - Variable Costs beyond COGS as % of revenue). For example, if your gross margin is 50% and variable logistics/fees add another 15%, your minimum ROAS is 1 ÷ 0.35 = 2.86x. Your target ROAS should be above breakeven — typically 1.5–2x your breakeven ROAS for a healthy contribution margin. We recommend calculating this at the SKU level since margins vary.',
      },
      {
        question: 'What is the right budget split between Meta, Google, and Amazon ads?',
        answer: 'There\'s no universal answer, but a useful starting framework: allocate budget based on where your highest-CM customers come from, not just where the volume is. For most Indian D2C brands at ₹1–10Cr revenue: Meta drives discovery and emotion, Google Shopping captures intent and is often the highest ROAS channel, Amazon Sponsored Products are essential for marketplace rank maintenance. We model the blended CAC implication of each split before recommending allocation.',
      },
      {
        question: 'My Meta ads worked last year but CPCs have tripled. What do I do?',
        answer: 'Rising Meta CPCs are a structural trend, not a campaign problem. The solution is systemic: (1) Improve landing page conversion rate — a 2x improvement in CVR halves your effective CAC. (2) Build retention infrastructure so CAC per order (not per customer) improves. (3) Invest in organic content that builds brand equity and reduces dependency on paid. (4) Explore Google Shopping and YouTube as alternative acquisition channels. (5) Develop creative velocity — more test variants, more hooks, faster iterations.',
      },
      {
        question: 'Should I be doing influencer marketing for my D2C brand?',
        answer: 'Influencer marketing works for awareness and social proof, but it\'s notoriously hard to measure for direct attribution. Our stance: influencer spend should be part of a retention and brand-building budget, not a CAC optimization budget. If you\'re spending on influencers before you have a profitable unit economics model and a functioning retention system, you\'re investing in the wrong order. Build the foundation first, then amplify.',
      },
    ],
  },
  {
    title: 'Retention & LTV',
    faqs: [
      {
        question: 'How important is retention for a D2C brand — really?',
        answer: 'The math is brutal for brands that ignore retention. If your repeat purchase rate is 15%, 85% of your revenue next month requires new customer acquisition at full CAC. At 40% repeat rate, 40% of revenue is essentially free (barring retention costs). For most categories, improving repeat rate from 15% to 30% has more impact on sustainable profitability than any improvement in paid media performance. This is the highest-leverage change most brands can make.',
      },
      {
        question: 'What is the best WhatsApp retention sequence for a D2C brand?',
        answer: 'Our highest-performing post-purchase WhatsApp sequence: Day 1: Order confirmation + delivery tracker (functional). Day 3–4: Post-delivery check-in with product usage tip (relationship). Day 7–8: Honest review request (social proof + insight). Day 14: Relevant cross-sell based on what they bought (revenue). Day 21: Replenishment reminder with a time-bound offer (conversion). This sequence consistently drives 18–28% second purchase rates within 30 days when executed well.',
      },
      {
        question: 'What email flows should every D2C brand have?',
        answer: 'The minimum viable email stack: (1) Welcome series (3 emails): brand story, bestsellers, first purchase offer. (2) Post-purchase series (4 emails): confirmation, delivery, usage/education, review request. (3) Replenishment reminder: timed to your category replenishment cycle. (4) Win-back series (3 emails): for customers inactive 60-90-120 days. (5) Browse abandonment: 1–2 emails for high-intent visitors who didn\'t purchase. These five flows alone can generate 15–25% of total revenue on autopilot.',
      },
    ],
  },
];

export function FAQPage() {
  return (
    <>
      <SEOHead
        title="FAQ | D2C Growth, Marketplace Fees, Unit Economics | EcomGrow"
        description="Answers to the most important questions about D2C profitability, Amazon India fees, contribution margin, blended CAC, Meta ads, retention, and working with EcomGrow."
        canonical="https://ecomgrow.in/faq"
        keywords="d2c faq, amazon india fees faq, contribution margin explained, blended CAC, d2c retention, EcomGrow faq"
      />

      <section className="bg-[#F7F9FC] pt-16 pb-14 border-b border-[#E6ECF2]">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <Breadcrumb items={[{ label: 'FAQ', href: '/faq' }]} />
          <div className="mt-6 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white border border-[#D6E6F2] rounded-full px-4 py-1.5 mb-5">
              <MessageCircle size={13} className="text-[#113A63]" />
              <span className="text-xs font-600 text-[#113A63] tracking-wide uppercase">Frequently Asked Questions</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-800 text-[#0B1F33] mb-4 leading-tight tracking-tight">
              Real Answers to Hard<br className="hidden sm:block" /> D2C Questions
            </h1>
            <p className="text-lg text-[#4B5563] leading-relaxed font-400">
              No marketing speak. Honest answers on profitability, marketplace fees, paid media, retention, and how we work.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">

          <div className="space-y-14">
            {sections.map((section, si) => (
              <div key={si}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-px flex-1 bg-[#E6ECF2]"></div>
                  <h2 className="text-xs font-700 text-[#8CA9C0] uppercase tracking-widest whitespace-nowrap px-2">
                    {section.title}
                  </h2>
                  <div className="h-px flex-1 bg-[#E6ECF2]"></div>
                </div>
                <FAQ items={section.faqs} />
              </div>
            ))}
          </div>

          <div className="mt-16 bg-[#07111E] rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#0D2137] blur-3xl opacity-70 pointer-events-none"></div>
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl font-800 text-white mb-3">
                Still have questions?
              </h2>
              <p className="text-[#7EB8E0] mb-8 max-w-xl mx-auto font-400">
                Every D2C business is different. Book a free strategy session and we'll give you specific answers for your brand, your numbers, and your goals.
              </p>
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 bg-white text-[#0B1F33] font-700 text-sm px-7 py-3.5 rounded-xl hover:bg-[#EBF2F8] transition-colors">
                  Book a Free Call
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
