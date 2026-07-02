import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { FAQ } from '../../components/FAQ';
import { Link } from '../../router';
import { AmazonCountryCalculator } from '../../components/AmazonCountryCalculator';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import { ArrowRight } from 'lucide-react';

const CATEGORIES = [
  { label: 'Electronics', referralFee: 7 },
  { label: 'Fashion & Apparel', referralFee: 15 },
  { label: 'Home & Kitchen', referralFee: 15 },
  { label: 'Beauty & Personal Care', referralFee: 13 },
  { label: 'Books', referralFee: 15 },
  { label: 'Toys & Baby', referralFee: 12 },
  { label: 'Sports & Fitness', referralFee: 10 },
  { label: 'Grocery & Gourmet', referralFee: 8 },
  { label: 'Automotive', referralFee: 10 },
  { label: 'Health & Wellness', referralFee: 13 },
];

const FAQ_ITEMS = [
  {
    question: 'How is GST applied to Amazon India seller fees?',
    answer: 'India applies 18% GST specifically on Amazon seller service fees — not on the product transaction itself. This means your referral fee, closing fee, FBA fee, and shipping fee each attract an additional 18% GST surcharge. For a ₹100 referral fee, you pay ₹118 total. GST-registered sellers can claim input tax credit on this GST, partially offsetting the impact. This is a critical distinction from European VAT, where tax applies to the selling price rather than the fee.'
  },
  {
    question: 'What is Amazon India closing fee and how is it calculated?',
    answer: 'Amazon India closing fee is a fixed per-unit charge based on your selling price tier: ₹4 for products under ₹250, ₹9 for ₹250–₹500, ₹26 for ₹500–₹1,000, and ₹61 for products above ₹1,000. This tiered fixed fee significantly impacts profitability for low-priced items. A ₹200 product incurs a ₹4 closing fee that represents 2% of selling price, while a ₹300 product incurs ₹9, representing 3%.'
  },
  {
    question: 'What is the difference between FBA and Easy Ship on Amazon India?',
    answer: 'Amazon India offers three fulfillment options: FBA (Fulfilled by Amazon), Easy Ship (Amazon picks up from your location), and Self Ship (you manage delivery). FBA provides Prime eligibility and best conversion rates but requires sending inventory to Amazon\'s warehouse. Easy Ship offers Amazon logistics without warehouse storage. Self Ship gives maximum control but lowest visibility. For most categories, FBA delivers the best ROI despite higher fees due to Prime conversion premium of 20–35%.'
  },
  {
    question: 'What are Amazon India referral fees by category?',
    answer: 'Amazon India referral fees: Electronics (7%), Computers (5.5%), Mobiles (2.5%), Grocery (8%), Sports (10%), Toys (12%), Health & Personal Care (13%), Beauty (13%), Home & Kitchen (15%), Fashion (15%), Books (15%), and most other categories (15%). Category selection can significantly impact your fee burden — a product that fits both Electronics and Health categories should be listed in Electronics to save 8% in referral fees.'
  },
  {
    question: 'What is a good profit margin for Amazon India sellers?',
    answer: 'A viable net margin for Amazon India is 20–30% before advertising. Indian advertising costs (PPC) are lower than US/EU markets, but category competition has intensified significantly since 2022. Budget 8–12% for advertising in most categories. Final net margin of 12–18% is considered healthy for sustainable Amazon India operations. Products under 10% margin before advertising are typically not viable for scaling.'
  },
  {
    question: 'How does Amazon India settlement work?',
    answer: 'Amazon India settles seller accounts every 7 days. The settlement amount is your selling price minus all Amazon fees (referral, closing, FBA, shipping, and 18% GST on fees). Amazon holds payment for 7 days after delivery confirmation to account for returns. The net settlement is then credited to your registered Indian bank account. Understanding settlement timing is important for inventory cash flow planning.'
  },
  {
    question: 'Should I register for GST to sell on Amazon India?',
    answer: 'GST registration is mandatory for inter-state selling on Amazon India, regardless of turnover. If you are selling to customers in states other than where you operate, you need GST registration. For intra-state selling only, the threshold is ₹40 lakhs (₹20 lakhs for some states). As a GST-registered seller, you can claim input tax credit on the 18% GST paid on Amazon fees, which partially reduces your effective fee burden.'
  },
  {
    question: 'What are common mistakes Amazon India sellers make when calculating profit?',
    answer: 'The most common mistakes are: (1) Forgetting 18% GST on Amazon fees, which adds 18% to total fee burden; (2) Ignoring closing fees — many tools only show referral fees; (3) Not accounting for return rates (fashion returns run 20–35% in India); (4) Calculating margins before advertising costs, leading to surprise losses at scale; (5) Using selling price for margin calculation instead of settlement amount. Always start with settlement and work backward to true net profit.'
  },
];

export function IndiaCalculator() {
  return (
    <>
      <SEOHead
        title="Amazon India Profit Calculator – FBA Fee & Seller Margin Tool 2026 | EcomGrow"
        description="Calculate exact Amazon India profit margins. Includes 18% GST on fees, referral fees, closing fees, FBA costs for amazon.in sellers. Free Amazon India seller fee calculator 2026."
        canonical="https://ecomgrow.in/amazon-profit-calculator/india"
        keywords="amazon india profit calculator, amazon.in fba calculator, amazon seller fee calculator india, amazon profit margin india 2026"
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
            { label: 'India', href: '/amazon-profit-calculator/india' }
          ]} />
          <div className="max-w-4xl">
            <span className="inline-block bg-[#059669] text-white text-xs font-600 px-3 py-1 rounded-full mb-4">amazon.in · INR</span>
            <h1 className="text-4xl lg:text-5xl font-800 text-[#0B1F33] mb-4 leading-tight">
              Amazon India Profit Calculator – FBA Fee & Seller Margin Tool 2026
            </h1>
            <p className="text-lg text-[#5E7F99] leading-relaxed max-w-3xl">
              India is one of the fastest-growing e-commerce markets globally, with Amazon India handling millions of transactions daily across 19,000+ pin codes. But India's unique GST-on-fees structure, closing fee tiers, and diverse fulfillment options create a fee landscape unlike any other Amazon marketplace. Understanding the true cost of selling on amazon.in — where 18% GST applies to every fee component — is essential before you source a single unit.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <AmazonCountryCalculator
            countryKey="india"
            currencySymbol="₹"
            currencyCode="INR"
            defaultInputs={{ sellingPrice: 999, productCost: 300, shippingCost: 60, referralFeePercent: 15, fbaFulfillmentFee: 61, storageFee: 8, vatGstPercent: 18, advertisingCost: 80, returnRatePercent: 6 }}
            categories={CATEGORIES}
            vatLabel="GST on Fees (18%)"
          />
        </div>
      </section>

      <section className="py-16 bg-[#F2F4F8]">
        <div className="max-w-4xl mx-auto px-6">
          <article className="prose max-w-none">
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4">Amazon India's Unique Fee Structure</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              Amazon India operates differently from all other global Amazon marketplaces in one critical way: GST (Goods and Services Tax) at 18% is applied to seller fees, not to the transaction value. This means that for every ₹100 in Amazon fees you incur, you are actually paying ₹118. This compounding effect on top of already significant referral fees, closing fees, and FBA charges means India's effective total fee rate is substantially higher than the headline rates suggest.
            </p>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              The closing fee structure is another India-specific element. Unlike most Amazon marketplaces that only charge referral fees and FBA fees, Amazon India adds a fixed closing fee per transaction based on the selling price. This creates a disproportionate impact on lower-priced items: a ₹249 product incurs a ₹4 closing fee (1.6% impact), while a ₹499 product incurs ₹9 (1.8% impact). This is on top of referral fees, FBA, and GST — making low-price-point products particularly challenging on Amazon India.
            </p>
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4 mt-10">GST Compliance for Amazon India Sellers</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              GST registration is mandatory for inter-state Amazon India sellers. The GST number must be entered in your Amazon Seller Central account to receive correct tax treatment. Registered sellers receive a GST credit on the 18% GST paid on Amazon fees, which partially offsets the cost. Filing GSTR-1 (outward supply), GSTR-3B (summary return), and annual GSTR-9 returns is required for all registered sellers. Many Amazon India sellers use GST filing automation tools to manage this compliance burden.
            </p>
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4 mt-10">India-Specific Seller Challenges</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              Amazon India sellers face unique challenges not present in other markets: intense competition from aggregators and manufacturers selling direct, significant return rates in fashion (25–35%) driven by COD (Cash on Delivery) returns, pin code coverage limitations for certain FBA fulfillment centers, and category-specific registration requirements (FSSAI for food, BIS for electronics, etc.). Additionally, price sensitivity is extremely high in India — small price differences significantly impact conversion, making margin optimization critical for maintaining competitive pricing while remaining profitable.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-8">Frequently Asked Questions – Amazon India</h2>
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

      <section className="bg-[#F2F4F8] py-12">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-lg font-700 text-[#0B1F33] mb-4">Explore Related Calculators</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: 'Amazon Japan Calculator', href: '/amazon-profit-calculator/japan' },
              { label: 'Amazon UAE Calculator', href: '/amazon-profit-calculator/uae' },
              { label: 'Amazon India Calculator (Full)', href: '/calculators/amazon-india-profit-calculator' },
              { label: 'Amazon Global Hub', href: '/amazon-profit-calculator' },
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
            <p className="text-[#5E7F99] text-sm">EcomGrow Marketplace Revenue Review — India marketplace specialists identify GST optimization and fee reduction opportunities.</p>
          </div>
          <div className="border border-[#E6ECF2] rounded-2xl p-8 shadow-subtle">
            <ProfitAuditForm />
          </div>
        </div>
      </section>
    </>
  );
}
