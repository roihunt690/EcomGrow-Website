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
  { label: 'Beauty & Health', referralFee: 8 },
  { label: 'Books', referralFee: 15 },
  { label: 'Toys & Games', referralFee: 15 },
  { label: 'Sports & Outdoors', referralFee: 15 },
  { label: 'Grocery', referralFee: 7 },
  { label: 'Garden & Outdoors', referralFee: 15 },
  { label: 'DIY & Tools', referralFee: 15 },
];

const FAQ_ITEMS = [
  {
    question: 'Does VAT apply to Amazon UK seller fees post-Brexit?',
    answer: 'Yes. Amazon UK charges 20% VAT on seller fees (referral fees, FBA fees, etc.) to UK-registered businesses. If you are VAT-registered, you can reclaim this VAT through your UK VAT return. Non-UK sellers holding inventory in the UK must register for UK VAT separately from EU VAT registration. Post-Brexit, UK and EU VAT registrations are completely separate obligations.'
  },
  {
    question: 'What are Amazon UK FBA fees in 2026?',
    answer: 'Amazon UK FBA fees are denominated in GBP and start at approximately £2.80 for small standard items under 150g, scaling to £3.50 for 150g–400g items, and £4.20 for 400g–900g. Oversized items start at £8.50. Storage fees are £0.51 per cubic foot per month (Jan–Sep) and £1.41 per cubic foot (Oct–Dec). These fees are lower in GBP terms but translate to significant amounts for higher-weight products.'
  },
  {
    question: 'How does post-Brexit affect Amazon UK sellers from the EU?',
    answer: 'Post-Brexit, EU sellers must treat the UK as a third country. Goods shipped from the EU to UK customers are subject to UK customs duty and import VAT (20%). For FBA, EU sellers storing inventory in UK fulfillment centers must register for UK VAT and file UK VAT returns. The UK and EU are now separate marketplaces with separate inventory pools and separate compliance obligations.'
  },
  {
    question: 'What is a good profit margin for Amazon UK sellers?',
    answer: 'A healthy net margin on Amazon UK is 18–25% before advertising. UK advertising costs are lower than the US but have been rising rapidly. After PPC (typically 8–15% of revenue), achieving 10–15% final net margin is considered sustainable. UK fashion sellers face the highest return rates (25–40%), which must be factored into margin models before launch.'
  },
  {
    question: 'What are the product compliance requirements for Amazon UK?',
    answer: 'Amazon UK requires UKCA marking (replaced CE mark post-Brexit) for many product categories including electronics, toys, and medical devices. Products sold in the UK must comply with UK REACH chemicals regulations, UK Packaging Regulations, and UK WEEE Directive (separate from EU WEEE). Sellers must also ensure product descriptions meet UK Consumer Rights Act requirements, including accurate material descriptions and care instructions.'
  },
  {
    question: 'Can I use Pan-European FBA to serve Amazon UK?',
    answer: 'No. Post-Brexit, Amazon UK is separated from the Pan-European FBA program. UK inventory is managed separately from EU inventory. Sellers wanting to serve both UK and EU customers need separate FBA inventory in UK fulfillment centers for amazon.co.uk and EU fulfillment centers (via Pan-EU or EFN) for EU marketplaces. This creates higher inventory requirements and additional complexity.'
  },
  {
    question: 'What are the strongest selling categories on Amazon UK?',
    answer: 'Amazon UK\'s strongest categories are Books (largest market globally per capita), Garden & Outdoors (strong seasonal demand), Home & Kitchen, Electronics, and Health & Beauty. UK consumers are highly price-conscious but also value reviews and seller reputation heavily. Products with 4.5+ star ratings and 100+ reviews convert significantly better in the UK market than in the US where review inflation is more common.'
  },
  {
    question: 'How do currency fluctuations affect Amazon UK profitability?',
    answer: 'GBP volatility significantly impacts UK Amazon profitability for non-UK sellers. A 10% GBP decline against USD or EUR can reduce per-unit profit by 10% when converting remittances back to home currency. Sellers should model profitability at current exchange rates and at rates 10–15% worse to understand downside scenarios. Amazon offers currency conversion at approximately 1.5–2% above mid-market rates.'
  },
];

export function UKCalculator() {
  return (
    <>
      <SEOHead
        title="Amazon UK Profit Calculator – FBA Fee & Seller Margin Tool 2026 | EcomGrow"
        description="Calculate exact Amazon UK profit margins. Post-Brexit VAT, FBA fees, referral fees, and return costs for amazon.co.uk sellers. Free Amazon UK seller fee calculator 2026."
        canonical="https://ecomgrow.in/amazon-profit-calculator/uk"
        keywords="amazon uk profit calculator, amazon.co.uk fba calculator, amazon seller fee calculator uk, amazon profit margin uk 2026"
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
            { label: 'United Kingdom', href: '/amazon-profit-calculator/uk' }
          ]} />
          <div className="max-w-4xl">
            <span className="inline-block bg-[#0B1F33] text-white text-xs font-600 px-3 py-1 rounded-full mb-4">amazon.co.uk · GBP</span>
            <h1 className="text-4xl lg:text-5xl font-800 text-[#0B1F33] mb-4 leading-tight">
              Amazon UK Profit Calculator – FBA Fee & Seller Margin Tool 2026
            </h1>
            <p className="text-lg text-[#5E7F99] leading-relaxed max-w-3xl">
              The UK is Amazon's largest European marketplace by revenue, but post-Brexit regulatory changes have fundamentally altered the seller landscape. UK VAT at 20%, separate UKCA product compliance, and disconnected Pan-European FBA infrastructure mean sellers must now model UK economics in complete isolation from EU operations. This calculator gives you the accurate UK-specific profit picture your business decisions require.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <AmazonCountryCalculator
            countryKey="uk"
            currencySymbol="£"
            currencyCode="GBP"
            defaultInputs={{ sellingPrice: 19.99, productCost: 5.5, shippingCost: 1.8, referralFeePercent: 15, fbaFulfillmentFee: 2.8, storageFee: 0.35, vatGstPercent: 20, advertisingCost: 2, returnRatePercent: 7 }}
            categories={CATEGORIES}
            vatLabel="VAT (20%)"
          />
        </div>
      </section>

      <section className="py-16 bg-[#F2F4F8]">
        <div className="max-w-4xl mx-auto px-6">
          <article className="prose max-w-none">
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4">Amazon UK Fee Structure Explained</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              Amazon UK's fee structure follows a similar pattern to other European marketplaces. Referral fees range from 7% for electronics and grocery to 15% for most other categories. FBA fees are charged in GBP and are generally 10–15% lower than US fees in absolute terms, though this advantage diminishes when accounting for the lower selling prices in the UK market compared to the US. A product priced at $29.99 in the US might realistically command only £19.99 in the UK, resulting in similar or lower absolute profit per unit.
            </p>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              The 20% UK VAT is embedded in consumer prices, similar to Germany. Your £19.99 listing contains £3.33 of VAT. If you are VAT-registered, you collect this VAT and remit it to HMRC, but you can also reclaim input VAT on business expenses. Non-VAT-registered sellers under the £85,000 threshold do not charge VAT, but this creates pricing complexity when competing against VAT-registered sellers on price.
            </p>
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4 mt-10">Post-Brexit Import Considerations</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              For EU-based sellers and brands, the UK is now an import destination requiring customs declarations, import VAT payment, and potentially import duty on goods shipped from the EU to UK FBA fulfillment centers. The UK Global Tariff Schedule applies to all imports, with rates varying by product classification. Products originating in the EU under UKTA (UK-EU Trade and Cooperation Agreement) may qualify for 0% tariff rates, but rules of origin requirements must be carefully observed.
            </p>
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4 mt-10">UK Marketplace Seller Challenges in 2026</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              UK sellers face three compounding challenges: rising PPC costs as more sellers enter the market, high return rates (particularly in fashion where UK consumers have normalized free returns culture), and increasing compliance costs from UKCA marking, EPR packaging obligations, and new digital product regulations. The combination of these factors means UK margin modeling must include a 5–8% buffer for compliance and operational costs beyond the calculator's core fee structure.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-8">Frequently Asked Questions – Amazon UK</h2>
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

      <section className="bg-[#F2F4F8] py-12">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-lg font-700 text-[#0B1F33] mb-4">Explore Related Marketplaces</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: 'Amazon Germany Calculator', href: '/amazon-profit-calculator/germany' },
              { label: 'Amazon Netherlands Calculator', href: '/amazon-profit-calculator/netherlands' },
              { label: 'Amazon US Calculator', href: '/amazon-profit-calculator/us' },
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
            <p className="text-[#5E7F99] text-sm">EcomGrow Marketplace Revenue Review — UK specialists review post-Brexit compliance costs and fee structure.</p>
          </div>
          <div className="border border-[#E6ECF2] rounded-2xl p-8 shadow-subtle">
            <ProfitAuditForm />
          </div>
        </div>
      </section>
    </>
  );
}
