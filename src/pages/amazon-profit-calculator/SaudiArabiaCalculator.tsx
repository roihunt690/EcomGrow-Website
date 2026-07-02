import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { FAQ } from '../../components/FAQ';
import { Link } from '../../router';
import { AmazonCountryCalculator } from '../../components/AmazonCountryCalculator';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import { ArrowRight } from 'lucide-react';

const CATEGORIES = [
  { label: 'Electronics', referralFee: 8 },
  { label: 'Fashion & Apparel', referralFee: 15 },
  { label: 'Home & Kitchen', referralFee: 15 },
  { label: 'Beauty & Personal Care', referralFee: 8 },
  { label: 'Books', referralFee: 15 },
  { label: 'Toys & Games', referralFee: 15 },
  { label: 'Sports & Outdoors', referralFee: 15 },
  { label: 'Grocery & Food', referralFee: 8 },
  { label: 'Health & Wellness', referralFee: 8 },
  { label: 'Automotive', referralFee: 12 },
];

const FAQ_ITEMS = [
  {
    question: 'What is Saudi Arabia\'s VAT rate for Amazon sellers?',
    answer: 'Saudi Arabia raised its VAT rate from 5% to 15% in July 2020 as part of COVID-19 economic stabilization measures. This 15% VAT applies to most goods and services on amazon.sa. Unlike the UAE where prices are typically shown ex-VAT, Saudi Arabia follows the VAT-inclusive display convention in consumer markets. Sellers with Saudi revenue exceeding SAR 375,000 annually must register for Saudi VAT with ZATCA (Zakat, Tax and Customs Authority).'
  },
  {
    question: 'What is ZATCA and how does it affect Amazon Saudi Arabia sellers?',
    answer: 'ZATCA (Zakat, Tax and Customs Authority) is Saudi Arabia\'s combined tax and customs authority. It oversees VAT registration, filing, and enforcement for all businesses operating in Saudi Arabia. Amazon Saudi Arabia operates under marketplace facilitator rules, meaning Amazon collects and remits VAT on behalf of overseas sellers. Saudi-resident sellers must register independently. ZATCA has implemented a robust e-invoicing (FATOORA) system requiring electronic invoice issuance for all B2B transactions.'
  },
  {
    question: 'How large is the Amazon Saudi Arabia marketplace?',
    answer: 'Amazon Saudi Arabia (amazon.sa) operates in the Arab world\'s largest economy (Saudi GDP of approximately $1 trillion). The Saudi population of 35 million includes a young, tech-savvy demographic (65% under 35) with high smartphone penetration and rapidly growing e-commerce adoption. Saudi e-commerce grew 65% in 2020 and has maintained 20–30% annual growth since. Amazon competes with strong local platforms (Noon.com), but Amazon\'s brand recognition and product diversity provide significant competitive positioning.'
  },
  {
    question: 'What are the import requirements for selling on Amazon Saudi Arabia?',
    answer: 'Goods imported into Saudi Arabia face customs duty based on GCC Tariff rates (generally 5% standard, with variations by product). Saudi Arabia requires SASO (Saudi Standards, Metrology and Quality Organization) certification for electronics, appliances, and certain consumer goods before they can be marketed. The SASO conformity program requires product testing at accredited labs and certificate issuance — a process that takes 4–8 weeks and costs $500–2,000 per product depending on category.'
  },
  {
    question: 'What products are restricted or banned on Amazon Saudi Arabia?',
    answer: 'Saudi Arabia\'s cultural and religious restrictions affect product listings significantly. Alcohol, pork products, and non-halal food are prohibited. Products with religious imagery deemed inappropriate, certain types of music or entertainment media, and products violating Saudi cultural standards cannot be listed. Amazon Saudi Arabia enforces these restrictions through listing compliance checks. Sellers should review product eligibility carefully before attempting to list in Saudi Arabia.'
  },
  {
    question: 'Do I need Arabic-language listings for Amazon Saudi Arabia?',
    answer: 'Arabic-language listings are strongly recommended and in many categories required for competitive positioning on amazon.sa. Saudi consumer conversion rates on Arabic listings are significantly higher than English alternatives. Saudi law requires Arabic labeling on consumer products. Amazon Saudi Arabia\'s search algorithm favors Arabic-keyword-optimized listings. Professional Arabic translation by native speakers familiar with Saudi market conventions (not just formal Modern Standard Arabic) is essential for maximum conversion.'
  },
  {
    question: 'What categories sell best on Amazon Saudi Arabia?',
    answer: 'Amazon Saudi Arabia\'s strongest categories include Consumer Electronics (high technology adoption rates), Personal Care & Beauty (significant grooming culture), Home & Kitchen (large household sizes, high furnishing budgets), Toys & Games (young population with high discretionary spending), and Sports Equipment (growing Vision 2030-driven health and fitness culture). Saudi Arabia\'s Vision 2030 economic diversification program has significantly increased consumer spending across entertainment, fitness, and lifestyle categories since 2018.'
  },
  {
    question: 'How does selling on amazon.sa compare to amazon.ae in profitability?',
    answer: 'Amazon Saudi Arabia generally offers higher absolute revenue potential due to the larger market size, but higher VAT (15% vs UAE\'s 5%), more complex compliance requirements, and slightly lower consumer purchasing power per capita compared to UAE. For most international sellers, UAE is the recommended starting point for MENA expansion due to lower compliance barriers, USD-pegged currency, and simpler regulatory environment — with Saudi Arabia added as a natural second step once UAE operations are established.'
  },
];

export function SaudiArabiaCalculator() {
  return (
    <>
      <SEOHead
        title="Amazon Saudi Arabia Profit Calculator – FBA Fee & Seller Margin Tool 2026 | EcomGrow"
        description="Calculate exact Amazon Saudi Arabia profit margins in SAR. 15% VAT, FBA fees, referral fees for amazon.sa sellers. Free Amazon Saudi Arabia seller fee calculator 2026."
        canonical="https://ecomgrow.in/amazon-profit-calculator/saudi-arabia"
        keywords="amazon saudi arabia profit calculator, amazon.sa fba calculator, amazon seller fee calculator saudi arabia, amazon profit margin saudi 2026"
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
            { label: 'Saudi Arabia', href: '/amazon-profit-calculator/saudi-arabia' }
          ]} />
          <div className="max-w-4xl">
            <span className="inline-block bg-[#059669] text-white text-xs font-600 px-3 py-1 rounded-full mb-4">amazon.sa · SAR</span>
            <h1 className="text-4xl lg:text-5xl font-800 text-[#0B1F33] mb-4 leading-tight">
              Amazon Saudi Arabia Profit Calculator – FBA Fee & Seller Margin Tool 2026
            </h1>
            <p className="text-lg text-[#5E7F99] leading-relaxed max-w-3xl">
              Saudi Arabia is the Arab world's largest e-commerce market and one of Amazon's fastest-growing global marketplaces. With a 35-million population pyramid skewed heavily toward young consumers, Vision 2030-driven lifestyle transformation, and rapidly expanding logistics infrastructure, amazon.sa represents significant commercial opportunity. This calculator models SAR-denominated economics with Saudi Arabia's 15% VAT, SASO compliance costs, and Gulf-specific fulfillment fees.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <AmazonCountryCalculator
            countryKey="saudi-arabia"
            currencySymbol="SAR"
            currencyCode="SAR"
            defaultInputs={{ sellingPrice: 119, productCost: 28, shippingCost: 10, referralFeePercent: 15, fbaFulfillmentFee: 16, storageFee: 1.8, vatGstPercent: 15, advertisingCost: 10, returnRatePercent: 3 }}
            categories={CATEGORIES}
            vatLabel="VAT (15%)"
          />
        </div>
      </section>

      <section className="py-16 bg-[#F2F4F8]">
        <div className="max-w-4xl mx-auto px-6">
          <article className="prose max-w-none">
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4">Amazon Saudi Arabia Fee Structure</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              Amazon Saudi Arabia's fee structure aligns with other Amazon marketplaces: category-based referral fees (8% electronics, 15% most categories), weight-based FBA fulfillment fees in SAR, and monthly storage fees. The SAR is pegged to USD at 3.75 SAR per USD, providing exchange rate stability similar to the UAE. The critical unique element is the 15% VAT — three times the UAE rate — which significantly impacts effective net revenue modeling. Saudi Arabia's 15% VAT must be carefully accounted for in all pricing and margin calculations.
            </p>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              SASO compliance costs are an often-overlooked element for Saudi Arabia sellers. Many product categories require SASO certification before they can be listed on amazon.sa, including electronics, electrical appliances, toys, cosmetics, and construction materials. Certification costs range from SAR 2,000–8,000 per product depending on complexity. These fixed compliance costs are significant for lower-volume sellers but amortize effectively across higher volumes.
            </p>
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4 mt-10">Saudi Vision 2030 and E-Commerce Growth</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              Saudi Arabia's Vision 2030 economic transformation has dramatically accelerated e-commerce adoption. Entertainment, fitness, tourism, and lifestyle sectors that were previously restricted have opened significantly since 2017, creating new consumer demand categories. Female workforce participation has grown from 17% to 30%+ since 2017, creating a large new consumer segment. The combination of rising incomes, changing social patterns, and strong smartphone adoption (90%+ penetration) makes Saudi Arabia one of the highest-growth e-commerce markets globally.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-8">Frequently Asked Questions – Amazon Saudi Arabia</h2>
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

      <section className="bg-[#F2F4F8] py-12">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-lg font-700 text-[#0B1F33] mb-4">Explore Middle East Marketplaces</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: 'Amazon UAE Calculator', href: '/amazon-profit-calculator/uae' },
              { label: 'Amazon India Calculator', href: '/amazon-profit-calculator/india' },
              { label: 'Amazon Germany Calculator', href: '/amazon-profit-calculator/germany' },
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
            <p className="text-[#5E7F99] text-sm">EcomGrow Marketplace Revenue Review — MENA specialists review your Saudi Arabia market entry and SASO compliance requirements.</p>
          </div>
          <div className="border border-[#E6ECF2] rounded-2xl p-8 shadow-subtle">
            <ProfitAuditForm />
          </div>
        </div>
      </section>
    </>
  );
}
