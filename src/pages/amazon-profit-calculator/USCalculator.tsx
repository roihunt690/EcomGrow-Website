import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { FAQ } from '../../components/FAQ';
import { Link } from '../../router';
import { AmazonCountryCalculator } from '../../components/AmazonCountryCalculator';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import { ArrowRight } from 'lucide-react';

const CATEGORIES = [
  { label: 'Electronics', referralFee: 8 },
  { label: 'Apparel & Fashion', referralFee: 17 },
  { label: 'Home & Kitchen', referralFee: 15 },
  { label: 'Beauty & Personal Care', referralFee: 8 },
  { label: 'Books', referralFee: 15 },
  { label: 'Toys & Games', referralFee: 15 },
  { label: 'Sports & Outdoors', referralFee: 15 },
  { label: 'Grocery & Gourmet', referralFee: 8 },
  { label: 'Office Products', referralFee: 15 },
  { label: 'Pet Supplies', referralFee: 15 },
];

const FAQ_ITEMS = [
  {
    question: 'What are Amazon US referral fees in 2026?',
    answer: 'Amazon US referral fees range from 8% for electronics, beauty, and grocery to 17% for apparel and fashion. Most categories fall at 15%. Referral fees are calculated on the total selling price including shipping if charged separately. These fees are the primary cost for every US seller and vary significantly by category.'
  },
  {
    question: 'How much does Amazon FBA cost for US sellers?',
    answer: 'US Amazon FBA fees start at approximately $3.22 for small standard-size items under 1 lb and scale with product weight and dimensions. Large standard items (1–2 lb) cost around $4.75. Oversized items start at $9.39. Storage fees are $0.87/cubic foot monthly (Jan–Sep) and $2.40/cubic foot (Oct–Dec peak season). These fees must be included in your profit model before sourcing.'
  },
  {
    question: 'Does Amazon US charge VAT or sales tax?',
    answer: 'Amazon US does not charge federal VAT. However, Amazon collects and remits state sales tax on behalf of sellers in all 45 states with sales tax through the Marketplace Facilitator laws. As a seller, you are generally not responsible for collecting sales tax, but you should understand that customers pay sales tax on top of your listed price, which can affect conversion rates in high-tax states.'
  },
  {
    question: 'What is a good profit margin on Amazon US?',
    answer: 'A healthy net profit margin on Amazon US is 20–30% before advertising. After PPC spend (typically 10–20% of revenue in competitive categories), achieving a 10–15% final net margin is considered solid. Margins below 10% before advertising are considered unsustainable for scaling. Use this calculator to determine your minimum viable selling price before sourcing.'
  },
  {
    question: 'What is Amazon US closing fee?',
    answer: 'Amazon US does not have a closing fee structure like Amazon India. The US fee structure consists primarily of referral fees, FBA fees, and storage fees. There is a per-item fee of $0.99 for individual sellers (not applicable for Professional plan sellers). This makes the Professional plan ($39.99/month) cost-effective once you exceed 40 units per month.'
  },
  {
    question: 'How does return rate affect Amazon US profitability?',
    answer: 'Return rates on Amazon US average 5–8% for electronics, 15–30% for apparel, and 2–4% for most other categories. Each return incurs a return shipping cost, restocking fee (if applicable), and potential inventory damage cost. A 10% return rate can reduce net margin by 3–5 percentage points depending on your fee structure. Our calculator includes return rate modeling to give you a realistic profit picture.'
  },
  {
    question: 'Should I use FBA or FBM for selling on Amazon US?',
    answer: 'FBA provides Prime eligibility, higher search visibility, and better conversion rates — typically 20–30% higher conversion than FBM listings. FBM is better for heavy, bulky, or low-margin products where FBA fees would be prohibitive. For most sellers launching in the US market, FBA is recommended for its logistics infrastructure and customer trust advantages despite higher fees.'
  },
  {
    question: 'How do I calculate breakeven ROAS on Amazon US?',
    answer: 'Breakeven ROAS = Selling Price / Net Profit (before advertising). For example, with a $30 selling price and $9 profit before ads, your breakeven ROAS is $30/$9 = 3.33. Any PPC campaign delivering above 3.33x ROAS is profitable. This metric is critical for US sellers where advertising costs are highest among all Amazon marketplaces.'
  },
];

export function USCalculator() {
  return (
    <>
      <SEOHead
        title="Amazon US Profit Calculator – FBA Fee & Seller Margin Tool 2026 | EcomGrow"
        description="Calculate exact Amazon US profit margins. Complete breakdown of referral fees, FBA costs, return rates, and net profit for amazon.com sellers. Free Amazon US fee calculator 2026."
        canonical="https://ecomgrow.in/amazon-profit-calculator/us"
        keywords="amazon us profit calculator, amazon fba calculator usa, amazon seller fee calculator us, amazon profit margin calculator 2026"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQ_ITEMS.map(item => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer }
          }))
        }}
      />

      <section className="bg-[#F2F4F8] py-8 border-b border-[#E6ECF2]">
        <div className="max-w-7xl mx-auto px-6">
          <Breadcrumb items={[
            { label: 'Amazon Profit Calculator', href: '/amazon-profit-calculator' },
            { label: 'United States', href: '/amazon-profit-calculator/us' }
          ]} />
          <div className="max-w-4xl">
            <span className="inline-block bg-[#1D4ED8] text-white text-xs font-600 px-3 py-1 rounded-full mb-4">amazon.com · USD</span>
            <h1 className="text-4xl lg:text-5xl font-800 text-[#0B1F33] mb-4 leading-tight">
              Amazon US Profit Calculator – FBA Fee & Seller Margin Tool 2026
            </h1>
            <p className="text-lg text-[#5E7F99] leading-relaxed max-w-3xl">
              Calculate your exact net profit for selling on Amazon.com. The US marketplace is the world's largest and most competitive e-commerce platform, with over 300 million active customer accounts. Yet many US sellers overestimate margins by ignoring FBA fulfillment costs, return rates, and the compounding effect of advertising spend on thin-margin products. This calculator gives you a complete, accurate picture before you commit to inventory.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <AmazonCountryCalculator
            countryKey="us"
            currencySymbol="$"
            currencyCode="USD"
            defaultInputs={{ sellingPrice: 29.99, productCost: 8, shippingCost: 2.5, referralFeePercent: 15, fbaFulfillmentFee: 3.22, storageFee: 0.5, vatGstPercent: 0, advertisingCost: 3, returnRatePercent: 5 }}
            categories={CATEGORIES}
            vatLabel="Sales Tax (est.)"
          />
        </div>
      </section>

      <section className="py-16 bg-[#F2F4F8]">
        <div className="max-w-4xl mx-auto px-6">
          <article className="prose max-w-none">
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4">How Amazon Fees Work on amazon.com</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              Amazon US charges sellers through four primary fee categories: referral fees, FBA fulfillment fees, storage fees, and optional advertising. The referral fee is the most significant and ranges from 8% for electronics to 17% for apparel. Unlike many other global marketplaces, the US does not apply federal VAT, which simplifies tax compliance for most sellers. However, marketplace facilitator laws mean Amazon collects state sales tax automatically, which sellers must account for in their pricing strategy.
            </p>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              FBA fulfillment fees are weight and dimension based. Small standard items under 1 lb cost $3.22. Items between 1–2 lbs cost $4.75. The dimensional weight rule (cubic inches / 139) often makes the effective weight higher than actual weight for large, light packages — a critical factor when modeling fulfillment costs for packaging-heavy products. Always calculate dimensional weight alongside actual weight.
            </p>
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4 mt-10">US Marketplace Seller Challenges</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              The primary challenge for US Amazon sellers in 2026 is rising PPC costs and category saturation. Average CPC in competitive categories like supplements, electronics accessories, and home goods has increased 40–60% since 2022. Sellers who launch without modeling advertising costs into their break-even analysis often discover they are paying to sell at a loss. The second major challenge is return rates — US consumers have high return expectations, and apparel, electronics, and fitness categories routinely see 15–30% return rates.
            </p>
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4 mt-10">Cross-Border Considerations for US Amazon</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              Non-US sellers targeting amazon.com must account for import duties, freight costs, and currency exchange risk. Products from China typically incur 25% import tariffs under Section 301. Products from other regions have varying duty rates by HTS code. These import costs must be included in your product cost before using this calculator. Additionally, non-US sellers must obtain an EIN (Employer Identification Number) and may need to comply with US product safety regulations depending on their category.
            </p>
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4 mt-10">Margin Optimization for US Sellers</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              The most impactful margin improvement strategies for US Amazon sellers include: optimizing packaging dimensions to reduce dimensional weight charges, using Amazon's partnered carrier program for inbound FBA shipments (saves 20–40% on shipping to warehouse), bundling products to increase average order value and dilute per-unit fee impact, and using FBM for slow-moving or heavy items where FBA storage fees accumulate. Sellers achieving 25%+ net margin before advertising in the US market are well-positioned to scale profitably with PPC investment.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-8">Frequently Asked Questions – Amazon US</h2>
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

      <section className="bg-[#F2F4F8] py-12">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-lg font-700 text-[#0B1F33] mb-4">Explore Other Amazon Marketplaces</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: 'Amazon Germany Calculator', href: '/amazon-profit-calculator/germany' },
              { label: 'Amazon UK Calculator', href: '/amazon-profit-calculator/uk' },
              { label: 'Amazon Global Hub', href: '/amazon-profit-calculator' },
              { label: 'Amazon Canada Calculator', href: '/amazon-profit-calculator/canada' },
            ].map(l => (
              <Link key={l.href} href={l.href} className="flex items-center justify-between px-5 py-3.5 bg-white border border-[#E6ECF2] rounded-xl hover:shadow-subtle transition-shadow">
                <span className="font-600 text-[#0B1F33] text-sm">{l.label}</span>
                <ArrowRight size={16} className="text-[#8CA9C0]" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-2">Get a Detailed Marketplace Profit Review</h2>
            <p className="text-[#5E7F99] text-sm">EcomGrow Marketplace Revenue Review — Amazon US specialists review your fee structure and identify recoverable margin.</p>
          </div>
          <div className="border border-[#E6ECF2] rounded-2xl p-8 shadow-subtle">
            <ProfitAuditForm />
          </div>
        </div>
      </section>
    </>
  );
}
