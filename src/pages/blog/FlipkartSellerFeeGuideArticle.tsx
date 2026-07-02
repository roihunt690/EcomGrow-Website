import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { Link } from '../../router';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import { ArrowRight, ChevronRight, CheckCircle, TrendingUp } from 'lucide-react';

export function FlipkartSellerFeeGuideArticle() {
  const breadcrumbItems = [
    { label: 'Blog', href: '/blog' },
    { label: 'Flipkart Seller Fees 2026', href: '/blog/flipkart-seller-fee-guide-2026' },
  ];

  const internalLinks = [
    {
      href: '/calculators/flipkart-seller-fee-calculator',
      title: 'Flipkart Seller Fee Calculator',
      description: 'Calculate your exact Flipkart net payout including all four fee components.',
    },
    {
      href: '/marketplace-comparison/amazon-vs-flipkart',
      title: 'Amazon vs Flipkart Comparison',
      description: 'Side-by-side fee and profitability comparison for top categories.',
    },
    {
      href: '/services/fee-analysis',
      title: 'Fee Analysis Service',
      description: 'Get a full audit of your marketplace fee exposure across Amazon and Flipkart.',
    },
    {
      href: '/blog/how-to-calculate-amazon-profit-margin-india',
      title: 'Amazon Margin Guide',
      description: 'Step-by-step guide to calculating your true Amazon India profit margin.',
    },
  ];

  return (
    <>
      <SEOHead
        title="Flipkart Seller Fees 2026 – Complete Commission & Fulfillment Fee Guide | EcomGrow"
        description="Complete Flipkart seller fee guide 2026: commission rates by category, Flipkart Fulfillment fees, fixed fees, collection fees, and how to calculate net payout."
        canonical="https://ecomgrow.in/blog/flipkart-seller-fee-guide-2026"
        keywords="flipkart seller fees 2026, flipkart commission rates india, flipkart fulfillment fees, flipkart net payout calculation"
      />

      {/* Article Hero */}
      <section className="bg-[#F2F4F8] py-12 px-6">
        <div className="max-w-3xl mx-auto">
          <Breadcrumb items={breadcrumbItems} />
          <div className="mt-4 mb-6">
            <span className="inline-block bg-orange-100 text-orange-700 text-xs font-700 px-3 py-1 rounded-full uppercase tracking-wide">
              Flipkart Seller Guide
            </span>
          </div>
          <h1 className="text-3xl font-800 text-[#0B1F33] leading-tight mb-4">
            Flipkart Seller Fees 2026 – Complete Commission and Fulfillment Fee Guide
          </h1>
          <p className="text-sm text-[#5E7F99] mb-5">
            EcomGrow Editorial Team &middot; February 2026 &middot; 9 min read
          </p>
          <p className="text-[#4B5563] leading-relaxed text-lg">
            Flipkart's fee structure is distinct from Amazon's and is frequently misunderstood by sellers transitioning between platforms. Understanding the full fee stack — commission, shipping fee, fixed fee, and collection fee — is essential to calculating accurate net payout and building a profitable Flipkart selling strategy.
          </p>
        </div>
      </section>

      {/* Article Body */}
      <section className="bg-white">
        <div className="max-w-3xl mx-auto px-6 py-12">

          {/* Section 1 */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            How Flipkart's Fee Structure Differs from Amazon
          </h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Amazon's fee model is built around a referral fee (percentage of selling price) plus optional FBA charges for fulfillment and storage. The structure is relatively familiar to sellers who have modeled it carefully. Flipkart uses a different four-component structure: a commission fee (analogous to Amazon's referral fee), a shipping fee (for Flipkart Fulfillment orders), a fixed fee per order, and a collection fee that varies depending on whether the order is prepaid or COD. Each component must be calculated separately and stacked to arrive at the true effective fee rate.
          </p>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            The most common mistake Flipkart sellers make is calculating profitability using commission rate alone. Commission is only one of four fee components and is frequently the smallest contributor to total fees for mid-range products. A seller who estimates profitability using "17% commission" on a fashion product is omitting the shipping fee, fixed fee, and collection fee — which can together add another 10–14 percentage points to the effective fee rate. The correct starting point is always the full four-component stack.
          </p>

          {/* Section 2 */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            Flipkart Commission Rates by Category (2026)
          </h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Commission rates on Flipkart vary significantly by category. The following table shows approximate rates for major categories. Always verify the current rate via Flipkart Seller Hub before making pricing decisions, as rates are updated periodically.
          </p>
          <div className="overflow-x-auto my-6">
            <table className="border-collapse w-full text-sm">
              <thead>
                <tr className="bg-[#F2F4F8]">
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Category</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-right text-[#0B1F33] font-700">Commission Rate</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Electronics (mobiles, tablets)', '3–5%'],
                  ['Electronics (accessories)', '10–12%'],
                  ['Fashion (apparel, footwear)', '16–18%'],
                  ['Home and Furniture', '10–12%'],
                  ['Beauty and Personal Care', '10–12%'],
                  ['Books and Media', '8–10%'],
                  ['Sports and Fitness', '10–12%'],
                  ['Toys and Baby', '10–12%'],
                  ['Grocery and Food', '5–8%'],
                  ['Automotive', '8–10%'],
                ].map(([category, rate], i) => (
                  <tr key={i}>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#0B1F33]">{category}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-right text-[#0B1F33] font-700">{rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#5E7F99] mb-5">
            Rates are approximate and subject to Flipkart's current fee schedule. Verify via Flipkart Seller Hub before making commercial decisions.
          </p>

          {/* Section 3 */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            Flipkart Fulfillment (FF) Shipping Fees
          </h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Flipkart Fulfillment (FF) is Flipkart's equivalent of Amazon FBA — sellers store inventory in Flipkart's fulfillment centers, and Flipkart handles picking, packing, and delivery. FF orders attract a shipping fee that varies by the product's shipping weight and delivery zone (local, regional, or national). Zone-based pricing means the same product costs different amounts to fulfill depending on where the buyer is located; the per-unit rate in your margin model should use a blended zone estimate based on your actual order geography.
          </p>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Approximate shipping fee ranges for FF orders in 2026:
          </p>
          <div className="overflow-x-auto my-6">
            <table className="border-collapse w-full text-sm">
              <thead>
                <tr className="bg-[#F2F4F8]">
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Shipping Weight</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-right text-[#0B1F33] font-700">Approximate Fee Range</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['0–0.5 kg', 'Rs 42–55'],
                  ['0.5–1 kg', 'Rs 52–65'],
                  ['1–2 kg', 'Rs 65–85'],
                  ['Above 2 kg', 'Rs 80–130+'],
                ].map(([weight, fee], i) => (
                  <tr key={i}>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#0B1F33]">{weight}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-right text-[#0B1F33] font-700">{fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#5E7F99] mb-5">
            These are approximate ranges and are zone-dependent. Actual fees vary by delivery zone and product category. Verify in Flipkart Seller Hub.
          </p>

          {/* Section 4 */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            Fixed Fee Structure
          </h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Flipkart charges a fixed fee per order, regardless of the selling price or fulfillment method. The fixed fee is typically Rs 10–30 per order depending on the category and order value. For lower-value orders (below Rs 300), the fixed fee represents a proportionally larger percentage of selling price — a Rs 10 fixed fee on a Rs 199 product is 5% of selling price before any other fees are applied. For higher-value orders, the fixed fee is relatively less significant but still must be included in the payout calculation.
          </p>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            The fixed fee applies to every order and does not scale with selling price. This means it compresses margins more severely on low-AOV (average order value) products and less on premium products. Sellers with low-price catalog items should factor the fixed fee impact explicitly when modeling Flipkart viability.
          </p>

          {/* Section 5 */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            Collection Fee: Prepaid vs COD
          </h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Flipkart charges a collection fee to cover the cost of payment collection and, in the case of COD, cash remittance. Prepaid orders attract approximately 1.5–2% of selling price. COD orders attract a higher rate, typically 2.5–3.5%, because Flipkart must collect cash at delivery and remit it back to the seller with additional operational cost.
          </p>

          <div className="bg-[#F2F4F8] rounded-xl p-5 border-l-4 border-blue-500 my-6">
            <p className="text-[#0B1F33] font-700 mb-2">COD vs prepaid: the margin impact</p>
            <p className="text-[#4B5563] leading-relaxed">
              The collection fee difference between prepaid and COD is approximately 1–1.5 percentage points of selling price. On a Rs 799 product, that is Rs 8–12 per order. Additionally, COD orders have significantly higher RTO (return-to-origin) rates — typically 15–35% for fashion categories — compared to 2–8% for prepaid. Incentivizing prepaid with a 2–3% discount can improve per-order economics even after the discount, while dramatically reducing RTO cost.
            </p>
          </div>

          {/* Section 6 */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            The Flipkart Net Payout Formula
          </h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            The complete formula for calculating net payout from a Flipkart order before COGS and advertising is:
          </p>
          <div className="bg-[#F2F4F8] rounded-xl p-5 border-l-4 border-blue-500 my-6 font-mono text-sm text-[#0B1F33]">
            <p className="mb-1">Net Payout = Selling Price</p>
            <p className="mb-1 pl-4">minus Commission (%)</p>
            <p className="mb-1 pl-4">minus Shipping Fee (Flipkart FF or self-ship rate)</p>
            <p className="mb-1 pl-4">minus Fixed Fee</p>
            <p className="mb-1 pl-4">minus Collection Fee (prepaid or COD rate)</p>
            <p className="mt-3 font-700">= Net Payout (before COGS and advertising)</p>
          </div>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            This net payout figure is your starting point for calculating contribution margin. Subtract COGS and your advertising allocation per unit to arrive at CM3.
          </p>

          {/* Section 7 */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            Worked Example: Rs 799 Fashion Product on Flipkart
          </h2>
          <div className="overflow-x-auto my-6">
            <table className="border-collapse w-full text-sm">
              <thead>
                <tr className="bg-[#F2F4F8]">
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Line Item</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-right text-[#0B1F33] font-700">Amount</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Selling Price', 'Rs 799'],
                  ['Commission (17%)', 'Rs 135.8'],
                  ['Shipping Fee (FF, 0.5kg, regional)', 'Rs 52'],
                  ['Fixed Fee', 'Rs 15'],
                  ['Collection Fee (prepaid, 1.8%)', 'Rs 14.4'],
                  ['Total Fees', 'Rs 217.2 (27.2% of selling price)'],
                  ['Net Payout Before COGS', 'Rs 581.8'],
                ].map(([item, amount], i) => (
                  <tr key={i} className={item === 'Net Payout Before COGS' || item === 'Total Fees' ? 'bg-[#F2F4F8] font-700' : ''}>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#0B1F33]">{item}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-right text-[#0B1F33]">{amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            After total fees of Rs 217.2 (27.2% effective fee rate), the seller has Rs 581.8 to cover COGS, advertising, and generate profit. If COGS is Rs 300 and advertising allocation is Rs 80 per unit (approximately 10% of selling price), net profit (CM3) is Rs 201.8 — a 25.3% CM3. This is a workable economics scenario, but only if COGS is well-controlled. Increasing COGS to Rs 400 (perhaps due to poor sourcing or a higher-quality input) drops CM3 to Rs 101.8 (12.7%), which becomes difficult to sustain with any advertising investment.
          </p>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            The example illustrates why CM1 (gross margin before channel costs) must be strong enough to absorb 27%+ in effective Flipkart fees and still leave room for advertising and profit. Fashion sellers in particular, facing 16–18% commission rates, must build COGS structures that generate at least 55–60% CM1 to achieve viable CM3 on Flipkart.
          </p>

          {/* Section 8 */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            Flipkart vs Amazon: Quick Fee Comparison for Top Categories
          </h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            The following comparison uses approximate effective fee rates including fulfillment and platform fees (excluding advertising) for representative products in each category. Use this as directional guidance, not as a precise calculation basis.
          </p>
          <div className="overflow-x-auto my-6">
            <table className="border-collapse w-full text-sm">
              <thead>
                <tr className="bg-[#F2F4F8]">
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Category</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-right text-[#0B1F33] font-700">Amazon Effective Fee</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-right text-[#0B1F33] font-700">Flipkart Effective Fee</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Fashion (Rs 799 product)', '~32–35%', '~27–30%'],
                  ['Electronics (Rs 1,999 product)', '~18–22%', '~15–18%'],
                  ['Home Decor (Rs 1,299 product)', '~22–26%', '~20–24%'],
                ].map(([category, amazon, flipkart], i) => (
                  <tr key={i}>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#0B1F33]">{category}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-right text-[#4B5563]">{amazon}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-right text-[#0B1F33] font-700">{flipkart}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#5E7F99] mb-5">
            Effective fee includes fulfillment, storage (pro-rated at 30-day turnover), and platform fee. Excludes advertising and returns.
          </p>

          {/* Section 9 */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            4 Ways to Improve Your Flipkart Profitability
          </h2>
          <ul className="space-y-3 mb-5">
            {[
              {
                title: '1. Shift COD buyers to prepaid',
                body: 'Offer a 2–3% prepaid discount at checkout. This reduces collection fees by approximately 1–1.5 percentage points and dramatically cuts RTO risk. The economic trade-off almost always favors prepaid even after absorbing the discount, particularly for high-return categories like fashion.',
              },
              {
                title: '2. Optimize packaging weight',
                body: 'Staying just under key weight thresholds (0.5kg, 1kg, 2kg) generates meaningful shipping fee savings. A product shipping at 520g versus 480g is charged a higher shipping fee tier — a packaging redesign that reduces 40g of material can save Rs 10–13 per unit on shipping fees alone.',
              },
              {
                title: '3. Target Flipkart Plus customers',
                body: 'Flipkart Plus is Flipkart\'s loyalty program. Plus members have higher average order values, lower return rates, and higher repeat purchase frequency. Products that perform well in Plus member segments tend to generate better effective margin per order than the platform average.',
              },
              {
                title: '4. Bundle products to increase AOV',
                body: 'Bundling products to push the order value above Rs 500 or Rs 1,000 may qualify for lower fixed fee brackets and improves the ratio of fixed costs to revenue. A Rs 499 product with Rs 15 fixed fee (3% of price) becomes a Rs 999 bundle with the same fixed fee (1.5% of price), improving effective economics on the fixed fee component.',
              },
            ].map((item, i) => (
              <li key={i} className="border border-[#E6ECF2] rounded-xl p-4">
                <p className="text-[#0B1F33] font-700 mb-2">{item.title}</p>
                <p className="text-[#4B5563] leading-relaxed">{item.body}</p>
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
                'Flipkart\'s fee structure has four components: commission, shipping fee, fixed fee, and collection fee — calculate all four to get accurate net payout.',
                'Total effective fees on Flipkart are typically 24–34% of selling price; lower than Amazon for electronics but comparable for fashion.',
                'COD orders cost 1–2% more in collection fees — incentivizing prepaid improves per-order margin and reduces RTO risk simultaneously.',
                'Always calculate effective fee rate at the SKU level using the actual four-component formula, not an estimated commission rate alone.',
                'Fashion and apparel sellers face the highest commission rates (16–18%) on Flipkart — CM1 must be strong enough to absorb 27%+ total effective fees.',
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
            <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Get a Full Fee Audit for Your Flipkart Account</h2>
            <p className="text-[#5E7F99] leading-relaxed">
              The EcomGrow fee analysis maps your complete Flipkart fee exposure across every SKU and identifies where you are leaving margin on the table through sub-optimal packaging, COD mix, or fee tier assignment.
            </p>
          </div>
          <ProfitAuditForm />
        </div>
      </section>
    </>
  );
}
