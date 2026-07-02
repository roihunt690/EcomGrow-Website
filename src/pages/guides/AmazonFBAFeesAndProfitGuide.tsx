import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { Link } from '../../router';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import { ArrowRight, ChevronRight, CheckCircle, TrendingUp, AlertCircle, Info, Calculator } from 'lucide-react';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What are Amazon FBA fees?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Amazon FBA fees include fulfillment fees (picking, packing, shipping), monthly storage fees, long-term storage fees, and other charges like returns processing and removal fees. These are charged in addition to the referral fee on every sale.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much does Amazon charge sellers?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Amazon charges sellers a referral fee (typically 5–17% depending on category), a fulfillment fee (Rs 29–400+ per unit depending on size and weight), and monthly storage fees (approximately Rs 46 per cubic foot per month). Total Amazon seller charges typically range from 20–35% of the selling price.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the Amazon referral fee?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Amazon referral fee is a commission Amazon charges on every sale, calculated as a percentage of the selling price. It varies by category — Electronics pays 7–12%, Beauty pays 8–15%, Home and Kitchen pays 15%, and Clothing pays 15–17%. This is charged regardless of whether you use FBA or self-fulfillment.',
      },
    },
    {
      '@type': 'Question',
      name: 'How to calculate Amazon seller profit?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Amazon seller profit = Selling Price minus Referral Fee minus Fulfillment Fee minus Product Cost minus Shipping to Warehouse minus Advertising Cost. For example: Selling Price Rs 1000 minus Referral Fee Rs 150 minus Fulfillment Fee Rs 120 minus Product Cost Rs 300 minus Shipping Rs 40 = Profit Rs 390.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is an Amazon FBA cost calculator?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'An Amazon FBA cost calculator is a tool that estimates your total fees and profit margin before selling on Amazon. You enter your selling price, product cost, category, and product dimensions — and the calculator shows your referral fee, fulfillment fee, estimated storage cost, and net profit per unit.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much profit do Amazon sellers make?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Amazon seller profit margins vary by category and business model. Typical ranges are: 10–15% for low-margin products (commoditised categories), 20–30% for healthy-margin products, and 30–40%+ for strong private label brands with optimised pricing and logistics. Sellers who do not account for all fee layers often see actual margins 8–12 percentage points lower than estimated.',
      },
    },
  ],
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Amazon FBA Fees and Profit Guide',
  description:
    'Understand all Amazon seller fees and learn how to calculate product profit before selling on Amazon. Referral fees, fulfillment fees, storage fees, and profit margin examples.',
  author: { '@type': 'Organization', name: 'EcomGrow' },
  publisher: { '@type': 'Organization', name: 'EcomGrow' },
  datePublished: '2026-03-01',
  dateModified: '2026-03-05',
};

export function AmazonFBAFeesAndProfitGuide() {
  const breadcrumbItems = [
    { label: 'Guides', href: '/guides' },
    { label: 'Amazon FBA Fees and Profit Guide', href: '/guide/amazon-fba-fees-and-profit-guide' },
  ];

  const internalLinks = [
    {
      href: '/calculators/amazon-india-profit-calculator',
      title: 'Amazon India Profit Calculator',
      description: 'Calculate your exact per-SKU margin including all FBA fees and costs.',
    },
    {
      href: '/blog/amazon-ppc-strategy-india-2026',
      title: 'Amazon PPC Strategy Guide',
      description: 'How to run Amazon ads profitably and reduce your ACOS.',
    },
    {
      href: '/marketplace-comparison/fba-vs-self-fulfilled',
      title: 'FBA vs Self-Fulfilled Comparison',
      description: 'Side-by-side margin comparison to choose the right fulfillment model.',
    },
    {
      href: '/guides/amazon-referral-fee-structure',
      title: 'Amazon Listing Optimization Guide',
      description: 'Complete breakdown of Amazon referral fees by category.',
    },
  ];

  return (
    <>
      <SEOHead
        title="Amazon FBA Fees and Profit Guide 2026 | Complete Seller Fee Breakdown | EcomGrow"
        description="Understand all Amazon seller fees — referral fee, fulfillment fee, storage fees — and learn how to calculate Amazon profit margin before selling. Includes examples, tables, and profit formula."
        canonical="https://ecomgrow.in/guide/amazon-fba-fees-and-profit-guide"
        keywords="amazon fba fees, amazon fba cost, amazon seller fees, amazon referral fee, amazon fulfillment fees, amazon storage fees, amazon seller charges india, amazon selling fees breakdown, amazon profit calculator, amazon fba cost calculator, amazon profit calculation, amazon seller profit margins"
        schema={[articleSchema, faqSchema]}
      />

      {/* Hero */}
      <section className="bg-[#F2F4F8] py-12 px-6 border-b border-[#E6ECF2]">
        <div className="max-w-3xl mx-auto">
          <Breadcrumb items={breadcrumbItems} />
          <div className="mt-5 mb-6 flex flex-wrap gap-2">
            <span className="inline-block bg-blue-100 text-blue-700 text-xs font-700 px-3 py-1 rounded-full uppercase tracking-wide">
              Marketplace
            </span>
            <span className="inline-block bg-[#ECFDF5] text-[#065F46] text-xs font-700 px-3 py-1 rounded-full uppercase tracking-wide">
              Foundational
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-800 text-[#0B1F33] leading-tight mb-4">
            Amazon FBA Fees and Profit Guide
          </h1>
          <p className="text-xl text-[#4B5563] leading-relaxed mb-5 font-400">
            Understand all Amazon seller fees and learn how to calculate product profit before selling on Amazon.
          </p>
          <p className="text-sm text-[#5E7F99] mb-6">
            EcomGrow Editorial Team &middot; March 2026 &middot; 18 min read
          </p>
          <p className="text-[#4B5563] leading-relaxed text-lg">
            Most Amazon sellers underestimate their true costs. They account for the product price and referral fee — and miss the fulfillment fee, storage charge, inbound shipping cost, and advertising spend. The result is a profit calculation that looks healthy on paper and bleeds money in reality. This guide fixes that.
          </p>
        </div>
      </section>

      {/* Article Body */}
      <section className="bg-white">
        <div className="max-w-3xl mx-auto px-6 py-12">

          {/* Quick Summary Box */}
          <div className="bg-[#EFF6FF] border border-blue-200 rounded-2xl p-6 mb-10">
            <div className="flex items-center gap-2 mb-4">
              <Info size={18} className="text-blue-600 shrink-0" />
              <h2 className="text-lg font-700 text-[#0B1F33]">Amazon Selling Costs in Simple Terms</h2>
            </div>
            <p className="text-[#4B5563] text-sm mb-4 leading-relaxed">
              When you sell on Amazon, your revenue is reduced by several cost layers before you see actual profit:
            </p>
            <ul className="space-y-2">
              {[
                ['Referral Fee', 'Commission Amazon takes on every sale — typically 7–17% of selling price.'],
                ['Fulfillment Fee', 'Amazon charges for picking, packing, and shipping your product to the customer.'],
                ['Storage Fee', 'Monthly warehouse charge for keeping your inventory in Amazon\'s fulfillment center.'],
                ['Advertising Cost', 'Sponsored Product or Display ads to drive visibility and traffic.'],
                ['Shipping to Amazon Warehouse', 'Your cost to send inventory from your location to the FBA center.'],
              ].map(([label, desc], i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle size={16} className="text-blue-500 mt-0.5 shrink-0" />
                  <span className="text-sm text-[#4B5563]"><span className="font-700 text-[#0B1F33]">{label}:</span> {desc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 1: Who This Is For */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Who This Guide Is For</h2>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            This guide is designed for anyone who is selling or planning to sell on Amazon and wants to understand the full cost structure before launching a product.
          </p>
          <ul className="space-y-2 mb-6">
            {[
              'New Amazon sellers setting up their first product listing',
              'Manufacturers entering e-commerce directly through Amazon',
              'D2C brands expanding from their own website to Amazon marketplace',
              'Private label sellers looking to improve profit margin accuracy',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle size={16} className="text-[#5E7F99] mt-0.5 shrink-0" />
                <span className="text-[#4B5563]">{item}</span>
              </li>
            ))}
          </ul>

          {/* Section 2: What Are Amazon Seller Fees */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">What Are Amazon Seller Fees?</h2>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            Amazon seller fees are the charges Amazon deducts from your selling price before paying you. Every time you make a sale, Amazon takes its cut first — and the amount depends on your product category, size, weight, and fulfillment method.
          </p>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            There are two types of sellers on Amazon:
          </p>
          <ul className="space-y-2 mb-4">
            <li className="flex items-start gap-3">
              <CheckCircle size={16} className="text-[#5E7F99] mt-0.5 shrink-0" />
              <span className="text-[#4B5563]"><span className="font-700 text-[#0B1F33]">FBA sellers</span> — store inventory in Amazon's warehouse. Amazon ships and handles returns. Higher fees, lower operational burden.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle size={16} className="text-[#5E7F99] mt-0.5 shrink-0" />
              <span className="text-[#4B5563]"><span className="font-700 text-[#0B1F33]">FBM sellers</span> — self-fulfill from their own warehouse or 3PL. No fulfillment fee from Amazon, but you handle shipping and returns.</span>
            </li>
          </ul>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            Regardless of fulfillment method, all Amazon sellers pay the referral fee on every order. FBA sellers additionally pay fulfillment and storage fees.
          </p>

          {/* Section 3: Fee Breakdown Table */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Amazon FBA Fees Breakdown</h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Here is a summary of the major amazon fba cost components every seller needs to understand:
          </p>
          <div className="overflow-x-auto my-6">
            <table className="border-collapse w-full text-sm">
              <thead>
                <tr className="bg-[#0B1F33]">
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">Fee Type</th>
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">What It Is</th>
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">Who Pays</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Referral Fee', 'Commission Amazon charges as a % of selling price on every sale', 'All sellers'],
                  ['Fulfillment Fee', 'Picking, packing, and delivery cost per unit shipped by Amazon', 'FBA sellers only'],
                  ['Storage Fee', 'Monthly charge per cubic foot for inventory held in Amazon warehouse', 'FBA sellers only'],
                  ['Long-Term Storage Fee', 'Extra charge for inventory stored beyond 180 days', 'FBA sellers (slow movers)'],
                  ['Closing Fee', 'Category-specific fixed charge on top of referral fee (some categories)', 'Varies by category'],
                ].map(([type, desc, who], i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#0B1F33] font-700">{type}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#4B5563]">{desc}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#5E7F99] text-xs font-600">{who}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Section 4: Referral Fee Explained */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Amazon Referral Fee Explained</h2>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            The amazon referral fee is Amazon's commission on every sale. It is calculated as a percentage of the total selling price including shipping charges, but before any other deductions.
          </p>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Here is a simple example to make it concrete:
          </p>
          <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-6 mb-6">
            <p className="text-sm font-700 text-[#5E7F99] uppercase tracking-wide mb-4">Referral Fee Example</p>
            <div className="space-y-3">
              {[
                ['Product Selling Price', '₹1,000', false],
                ['Referral Fee Rate (e.g., Home & Kitchen)', '15%', false],
                ['Referral Fee Amount', '₹150', false],
                ['Amount Before Other Costs', '₹850', true],
              ].map(([label, value, highlight], i) => (
                <div key={i} className={`flex justify-between items-center py-2 ${i < 3 ? 'border-b border-[#E6ECF2]' : ''} ${highlight ? 'font-700' : ''}`}>
                  <span className={highlight ? 'text-[#0B1F33] font-700' : 'text-[#4B5563]'}>{label}</span>
                  <span className={highlight ? 'text-[#0B1F33] font-700 text-lg' : 'text-[#0B1F33] font-600'}>{value}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#5E7F99] mt-4">
              The seller receives ₹850 before deducting fulfillment fee, product cost, and other charges.
            </p>
          </div>

          {/* Section 5: Fulfillment Fees */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Amazon Fulfillment Fees</h2>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            Amazon fulfillment fees cover the cost of picking your product from the shelf, packing it, and delivering it to the customer. Amazon handles all of this under FBA — but the cost is charged to you per unit shipped.
          </p>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            The amazon fba cost for fulfillment depends on three factors:
          </p>
          <ul className="space-y-2 mb-5">
            {[
              'Product weight — heavier products attract higher fees',
              'Product size — longest side determines the size tier (Small Standard, Large Standard, Heavy & Bulky)',
              'Category — some categories have different fee structures',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle size={16} className="text-[#5E7F99] mt-0.5 shrink-0" />
                <span className="text-[#4B5563]">{item}</span>
              </li>
            ))}
          </ul>
          <div className="overflow-x-auto my-6">
            <table className="border-collapse w-full text-sm">
              <thead>
                <tr className="bg-[#F2F4F8]">
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Size Tier</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Max Weight</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Fulfillment Fee (approx.)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Small Standard', 'Up to 225g', '₹29–41'],
                  ['Large Standard', 'Up to 1kg', '₹44'],
                  ['Large Standard', '1–2kg', '₹51'],
                  ['Large Standard', '2–5kg', '₹61'],
                  ['Large Standard', '5–8kg', '₹100–180'],
                  ['Heavy & Bulky', 'Above 8kg', '₹150–400+'],
                ].map(([tier, weight, fee], i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#0B1F33] font-700">{tier}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#4B5563]">{weight}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#0B1F33] font-700">{fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#5E7F99] mb-5">
            Fees are approximate. Always verify current rates in Seller Central's Revenue Calculator before making pricing decisions.
          </p>

          {/* Section 6: Storage Fees */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Amazon Storage Fees</h2>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            Amazon storage fees are charges for keeping your inventory in their fulfillment centers. They are calculated based on the volume (cubic feet) your products occupy, not the number of units.
          </p>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            There are two types of amazon storage fees to know:
          </p>
          <ul className="space-y-3 mb-5">
            <li className="border border-[#E6ECF2] rounded-xl p-4">
              <p className="font-700 text-[#0B1F33] mb-1">Monthly Storage Fee</p>
              <p className="text-[#4B5563] text-sm leading-relaxed">Charged on the daily average volume of inventory you hold. Approximately ₹46 per cubic foot per month (January–September). Peak season rates (October–December) are higher, typically ₹55–70 per cubic foot.</p>
            </li>
            <li className="border border-[#E6ECF2] rounded-xl p-4">
              <p className="font-700 text-[#0B1F33] mb-1">Long-Term Storage Fee</p>
              <p className="text-[#4B5563] text-sm leading-relaxed">Charged on inventory stored more than 180 days. Approximately ₹500 per cubic meter per month, charged in addition to standard storage fees. Inventory older than 365 days attracts even higher penalties and potential automatic disposal.</p>
            </li>
          </ul>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 mb-6">
            <AlertCircle size={18} className="text-amber-600 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800 leading-relaxed">
              <span className="font-700">Storage fees compound silently.</span> Monitor your aged inventory report weekly. Start clearance promotions at 120 days. Initiate removal orders before 150 days to avoid long-term storage penalties.
            </p>
          </div>

          {/* Section 7: Referral Fees by Category */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Amazon Referral Fees by Category</h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Amazon selling fees vary significantly by product category. Understanding your category's rate is critical for accurate profit calculation:
          </p>
          <div className="overflow-x-auto my-6">
            <table className="border-collapse w-full text-sm">
              <thead>
                <tr className="bg-[#0B1F33]">
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">Category</th>
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">Referral Fee</th>
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">Notes</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Electronics', '7–12%', 'Lower margins — volume plays'],
                  ['Mobile Accessories', '10–15%', 'Category specific tiers'],
                  ['Beauty & Personal Care', '8–15%', 'Brand premium possible'],
                  ['Home & Kitchen', '15%', 'High volume category'],
                  ['Clothing & Apparel', '15–17%', 'High return rates too'],
                  ['Sports & Outdoors', '15%', 'Good margin potential'],
                  ['Books', '15%', 'Fixed rate'],
                  ['Grocery & Food', '8%', 'Strict compliance required'],
                ].map(([cat, fee, note], i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#0B1F33] font-700">{cat}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#0B1F33] font-700">{fee}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#5E7F99] text-xs">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#5E7F99] mb-5">
            Referral fee rates are approximate and subject to Amazon's current fee schedule. Verify in Seller Central before finalising pricing.
          </p>

          {/* Section 8: Profit Calculation Example */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Amazon Profit Calculation Example</h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Let's walk through a real-world amazon profit calculation for a Home & Kitchen product priced at ₹1,000:
          </p>
          <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-6 mb-6">
            <p className="text-sm font-700 text-[#5E7F99] uppercase tracking-wide mb-4">Complete Profit Example — ₹1,000 Product</p>
            <div className="space-y-0">
              {[
                ['Selling Price', '₹1,000', false, false],
                ['Referral Fee (15%)', '−₹150', false, false],
                ['Fulfillment Fee (Large Standard, ~500g)', '−₹120', false, false],
                ['Product Cost (COGS)', '−₹300', false, false],
                ['Shipping to Amazon Warehouse', '−₹40', false, false],
                ['Total Cost', '₹610', false, true],
                ['Net Profit', '₹390', true, false],
              ].map(([label, value, isProfit, isSub], i) => (
                <div
                  key={i}
                  className={`flex justify-between items-center py-3 ${i < 6 ? 'border-b border-[#E6ECF2]' : ''} ${isProfit ? 'bg-[#ECFDF5] rounded-xl px-3 mt-2' : ''}`}
                >
                  <span className={`${isProfit ? 'text-[#065F46] font-700' : isSub ? 'text-[#0B1F33] font-700' : 'text-[#4B5563]'}`}>{label}</span>
                  <span className={`font-700 ${isProfit ? 'text-[#065F46] text-xl' : 'text-[#0B1F33]'}`}>{value}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-[#E6ECF2]">
              <p className="text-sm text-[#4B5563]">
                <span className="font-700 text-[#0B1F33]">Profit Margin: 39%</span> — a healthy margin for a ₹1,000 Home & Kitchen product with controlled COGS and logistics.
              </p>
            </div>
          </div>

          {/* Section 9: Profit Formula */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Amazon Profit Formula</h2>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            The amazon profit calculation formula is straightforward once you know all the components:
          </p>
          <div className="bg-[#F2F4F8] rounded-xl p-5 border-l-4 border-[#113A63] my-6">
            <p className="font-700 text-[#0B1F33] mb-2 text-sm uppercase tracking-wide">Profit Formula</p>
            <p className="font-700 text-[#113A63] text-lg mb-1">
              Profit = Selling Price
            </p>
            <p className="text-[#4B5563] text-sm pl-4 space-y-1">
              <span className="block">− Referral Fee</span>
              <span className="block">− Fulfillment Fee (FBA)</span>
              <span className="block">− Storage Fee Allocation</span>
              <span className="block">− Product Cost (COGS)</span>
              <span className="block">− Inbound Shipping to Amazon</span>
              <span className="block">− Advertising Cost</span>
            </p>
          </div>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            The most common mistake is stopping after referral fee and COGS — and forgetting advertising cost entirely. For most new sellers, advertising adds ₹50–150 per unit to the cost structure and should always be modelled in advance.
          </p>

          {/* Section 10: Manual Calculator */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            <span className="flex items-center gap-2">
              <Calculator size={22} className="text-[#113A63]" />
              Amazon Profit Calculator — Manual Template
            </span>
          </h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Use this table as a manual amazon fba cost calculator before listing a new product. Fill in your numbers:
          </p>
          <div className="overflow-x-auto my-6">
            <table className="border-collapse w-full text-sm">
              <thead>
                <tr className="bg-[#0B1F33]">
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">Element</th>
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">Example Value</th>
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">Your Product</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Selling Price', '₹1,000', '₹ ____'],
                  ['Referral Fee (15%)', '₹150', '₹ ____'],
                  ['Fulfillment Fee', '₹120', '₹ ____'],
                  ['Product Cost (COGS)', '₹300', '₹ ____'],
                  ['Inbound Shipping', '₹40', '₹ ____'],
                  ['Advertising Cost (est.)', '₹0 (not modelled)', '₹ ____'],
                  ['Total Cost', '₹610', '₹ ____'],
                  ['Net Profit', '₹390', '₹ ____'],
                  ['Profit Margin %', '39%', '____%'],
                ].map(([element, example, yours], i) => (
                  <tr key={i} className={i === 7 || i === 8 ? 'bg-[#ECFDF5]' : i % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}>
                    <td className={`border border-[#E6ECF2] px-4 py-3 ${i >= 7 ? 'font-700 text-[#065F46]' : 'text-[#0B1F33]'}`}>{element}</td>
                    <td className={`border border-[#E6ECF2] px-4 py-3 ${i >= 7 ? 'font-700 text-[#065F46]' : 'text-[#4B5563]'}`}>{example}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#8CA9C0] text-xs">{yours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[#4B5563] text-sm leading-relaxed mb-5">
            Prefer a digital tool? Use our{' '}
            <Link href="/calculators/amazon-india-profit-calculator" className="text-[#113A63] font-700 underline underline-offset-2 hover:text-[#0B1F33] transition-colors">
              Amazon India Profit Calculator
            </Link>
            {' '}to model this automatically with your SKU data.
          </p>

          {/* Section 11: Typical Margins */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Typical Amazon Seller Profit Margins</h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Amazon seller profit margins vary widely by category, sourcing model, and how well costs are managed. Here are industry benchmarks:
          </p>
          <div className="overflow-x-auto my-6">
            <table className="border-collapse w-full text-sm">
              <thead>
                <tr className="bg-[#F2F4F8]">
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Profit Margin</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Description</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Typical For</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['10–15%', 'Low margin products', 'Commoditised categories, price-sensitive niches, high advertising dependency'],
                  ['20–30%', 'Healthy margin', 'Well-optimised products with differentiation and moderate ad spend'],
                  ['30–40%+', 'Strong private label', 'Owned brands with packaging differentiation, bundling, and brand loyalty'],
                ].map(([margin, desc, typical], i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#0B1F33] font-700">{margin}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#0B1F33]">{desc}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#4B5563] text-xs">{typical}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Sellers who do not model all amazon seller charges — including advertising and returns — typically overestimate margins by 8–12 percentage points. The gap between expected and actual profit is almost always explained by unaccounted advertising spend and return processing costs.
          </p>

          {/* Section 12: Common Mistakes */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Common Profit Calculation Mistakes</h2>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            These are the mistakes that cause Amazon sellers to misjudge margins:
          </p>
          <ul className="space-y-3 mb-6">
            {[
              {
                title: 'Ignoring advertising costs',
                body: 'Sponsored Product and Display ads are not optional for most new listings. Budget ₹50–200 per unit sold, especially in competitive categories. Sellers who treat advertising as a surprise expense rather than a planned cost will always underperform their margin target.',
              },
              {
                title: 'Underestimating inbound shipping costs',
                body: 'The cost of shipping your inventory from your warehouse or manufacturer to the Amazon fulfillment center is real and often underestimated — especially for heavy or bulky products. Include ₹15–50 per unit in your calculation.',
              },
              {
                title: 'Ignoring return rates and return processing fees',
                body: 'Some categories (Clothing, Electronics) have return rates of 15–30%. Each return reduces revenue and incurs a return processing fee. Model a realistic return rate into your blended margin calculation.',
              },
              {
                title: 'Using the wrong size tier',
                body: 'Miscalculating the size tier (or not measuring packaged dimensions) leads to incorrect fulfillment fee estimates. Measure the actual packaged product — not the product itself — before building your cost model.',
              },
              {
                title: 'No pricing strategy for peak season storage',
                body: 'October–December storage rates are 20–50% higher. If you carry excess inventory through Q4, storage fees can materially erode margins that look healthy in the rest of the year.',
              },
            ].map((item, i) => (
              <li key={i} className="border border-[#E6ECF2] rounded-xl p-4">
                <p className="text-[#0B1F33] font-700 mb-2 flex items-center gap-2">
                  <AlertCircle size={15} className="text-amber-500" />
                  {item.title}
                </p>
                <p className="text-[#4B5563] text-sm leading-relaxed">{item.body}</p>
              </li>
            ))}
          </ul>

          {/* Section 13: Tips to Increase Profit */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Tips to Increase Amazon Profit</h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Improving amazon seller profit margins requires action on both the cost side and the revenue side:
          </p>
          <ul className="space-y-3 mb-6">
            {[
              {
                title: 'Optimise product price strategically',
                body: 'A 10% price increase on a product with 30% margin improves profit by more than 30%. Test higher price points before assuming your product needs to compete on price.',
              },
              {
                title: 'Reduce logistics and packaging costs',
                body: 'Redesign outer packaging to reduce dimensional weight. Moving from Large Standard to Small Standard saves ₹10–25 per unit in fulfillment fees — often the highest-ROI cost reduction activity available.',
              },
              {
                title: 'Improve listing conversion rate',
                body: 'A better-converting listing means the same advertising spend drives more orders. Improve main image, title, and A+ content before increasing ad budget. Every 1% improvement in conversion reduces effective advertising cost per unit.',
              },
              {
                title: 'Optimise advertising campaigns',
                body: 'Reduce ACOS by eliminating underperforming keywords, moving spend to converting search terms, and adjusting bids based on contribution margin — not just ROAS. See our Amazon PPC Strategy guide for a full framework.',
              },
              {
                title: 'Bundle products to increase average order value',
                body: 'Bundle complementary items into a single ASIN. One fulfillment fee for multiple units of revenue. Bundles also typically have lower return rates and better conversion, improving all key margin levers simultaneously.',
              },
            ].map((item, i) => (
              <li key={i} className="border border-[#E6ECF2] rounded-xl p-4">
                <p className="text-[#0B1F33] font-700 mb-2 flex items-center gap-2">
                  <TrendingUp size={15} className="text-blue-500" />
                  {item.title}
                </p>
                <p className="text-[#4B5563] text-sm leading-relaxed">{item.body}</p>
              </li>
            ))}
          </ul>

          {/* Key Takeaways */}
          <div className="bg-[#0B1F33] rounded-2xl p-6 text-white mt-10 mb-10">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={18} className="text-blue-300" />
              <h2 className="text-lg font-700 text-white">Key Takeaways</h2>
            </div>
            <ul className="space-y-3">
              {[
                'Amazon seller fees include referral fee, fulfillment fee, and storage fee — always model all three before setting your price.',
                'The referral fee is typically 7–17% of selling price depending on your category.',
                'Fulfillment fees range from ₹29 to ₹400+ depending on product size and weight.',
                'Advertising cost is the most commonly missed expense — always include it in your profit model.',
                'Healthy Amazon seller profit margins are 20–30%; strong private label brands achieve 30–40%+.',
                'Use the profit formula: Selling Price minus all fee layers minus COGS minus advertising to get your real per-unit profit.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle size={16} className="text-blue-300 mt-0.5 shrink-0" />
                  <span className="text-gray-200 leading-relaxed text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* FAQ Section */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4 mb-10">
            {[
              {
                q: 'What are Amazon FBA fees?',
                a: 'Amazon FBA fees include fulfillment fees (picking, packing, shipping), monthly storage fees, long-term storage fees, and other charges like returns processing and removal fees. These are charged in addition to the referral fee on every sale.',
              },
              {
                q: 'How much does Amazon charge sellers?',
                a: 'Amazon charges sellers a referral fee (typically 5–17% depending on category), a fulfillment fee (₹29–400+ per unit depending on size and weight), and monthly storage fees (approximately ₹46 per cubic foot per month). Total Amazon seller charges typically range from 20–35% of the selling price.',
              },
              {
                q: 'What is the Amazon referral fee?',
                a: 'The Amazon referral fee is a commission Amazon charges on every sale, calculated as a percentage of the selling price. It varies by category — Electronics pays 7–12%, Beauty pays 8–15%, Home and Kitchen pays 15%, and Clothing pays 15–17%.',
              },
              {
                q: 'How to calculate Amazon seller profit?',
                a: 'Amazon seller profit = Selling Price minus Referral Fee minus Fulfillment Fee minus Product Cost minus Shipping to Warehouse minus Advertising Cost. For example: ₹1000 selling price minus ₹150 referral fee minus ₹120 fulfillment fee minus ₹300 product cost minus ₹40 shipping = ₹390 profit.',
              },
              {
                q: 'What is an Amazon FBA cost calculator?',
                a: 'An Amazon FBA cost calculator is a tool that estimates your total fees and profit margin before selling on Amazon. You enter your selling price, product cost, category, and dimensions — and it shows your referral fee, fulfillment fee, estimated storage cost, and net profit per unit.',
              },
              {
                q: 'How much profit do Amazon sellers make?',
                a: 'Amazon seller profit margins range from 10–15% for low-margin products, 20–30% for healthy-margin products, and 30–40%+ for optimised private label brands. Sellers who miss advertising costs in their calculation often see actual margins 8–12 percentage points below expectation.',
              },
            ].map((item, i) => (
              <div key={i} className="border border-[#E6ECF2] rounded-xl p-5">
                <p className="font-700 text-[#0B1F33] mb-2">{item.q}</p>
                <p className="text-[#4B5563] text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          {/* Internal Links */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Related Resources</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {internalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block border border-[#E6ECF2] rounded-2xl p-5 hover:border-[#113A63] hover:shadow-sm transition-all"
              >
                <p className="text-[#0B1F33] font-700 mb-1 flex items-center gap-1">
                  {link.title}
                  <ChevronRight size={14} className="text-[#5E7F99]" />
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
            <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">
              Get a Free Amazon Profit Audit for Your Brand
            </h2>
            <p className="text-[#5E7F99] leading-relaxed max-w-xl mx-auto">
              Our team maps your complete Amazon fee exposure across every SKU — referral fees, fulfillment costs, storage risk, and advertising efficiency — and shows you exactly where margin is leaking.
            </p>
          </div>
          <ProfitAuditForm />
        </div>
      </section>
    </>
  );
}
