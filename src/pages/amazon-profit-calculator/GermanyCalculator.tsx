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
  { label: 'DIY & Tools', referralFee: 15 },
  { label: 'Automotive', referralFee: 12 },
];

const FAQ_ITEMS = [
  {
    question: 'What are Amazon FBA fees in Germany?',
    answer: 'Amazon Germany FBA fees start at approximately €3.00 for small standard items and scale with weight. The fees cover pick & pack, shipping to the German customer, and customer service. Germany uses the European FBA network, meaning inventory stored in German FCs can fulfill orders across EU marketplaces through Pan-European FBA or European Fulfillment Network (EFN).'
  },
  {
    question: 'How does VAT work for Amazon Germany sellers?',
    answer: 'Germany applies 19% standard VAT (Mehrwertsteuer). Sellers must register for German VAT once they hold inventory in Germany or exceed the €10,000 EU cross-border threshold. Amazon deducts VAT from the selling price before calculating referral fees on most categories. Using a VAT compliance service like Avalara or SimplyVAT is recommended. Failure to register for VAT can result in marketplace suspension.'
  },
  {
    question: 'What is the difference between Pan-European FBA and EFN in Germany?',
    answer: 'Pan-European FBA allows Amazon to redistribute your inventory across EU fulfillment centers for faster delivery, triggering VAT obligations in multiple EU countries. EFN stores inventory in one country and ships cross-border, maintaining single-country VAT registration but incurring EFN surcharge fees (€1.20–€4.40 per item). For sellers focused only on Germany, German FBA without Pan-EU is simpler for VAT compliance.'
  },
  {
    question: 'What categories sell best on Amazon Germany?',
    answer: 'Germany\'s strongest Amazon categories are Consumer Electronics, Home & Garden, Automotive, Books (strong reading culture), and Sports & Outdoors. German consumers are known for quality-consciousness and are willing to pay premium prices for well-reviewed, documented products. Products with comprehensive German-language descriptions and proper CE marking for electronics perform significantly better.'
  },
  {
    question: 'Do I need a German business entity to sell on Amazon.de?',
    answer: 'No, you do not need a German business entity to sell on Amazon.de. However, you do need German VAT registration, a German IBAN for payments (or using Amazon Currency Converter), and compliance with German product safety laws (GPSR). Many sellers use a UK or Irish entity with German VAT registration. Post-Brexit, UK sellers must ensure EU compliance separately.'
  },
  {
    question: 'What are common margin mistakes for German Amazon sellers?',
    answer: 'The most common mistake is not accounting for 19% VAT within the selling price. In Germany, consumer prices are VAT-inclusive, so your listed price already contains the VAT element. Calculating profit on the gross price without extracting VAT leads to significant margin overestimation. Additionally, many sellers underestimate the cost of German-language customer service, mandatory product documentation, and WEEE (Waste Electrical and Electronic Equipment) compliance fees for electronics.'
  },
  {
    question: 'How does advertising work on Amazon Germany?',
    answer: 'Amazon Advertising in Germany (Sponsored Products, Brands, Display) operates similarly to the US but with typically lower CPCs in many categories, making Germany an attractive market for new international sellers. German shoppers respond well to Sponsored Brand campaigns that emphasize quality and certification. German-language ad copy significantly outperforms English in click-through rates.'
  },
  {
    question: 'What is OSS (One-Stop-Shop) VAT scheme for German Amazon sellers?',
    answer: 'The EU OSS scheme allows sellers to register for VAT in one EU country and report/pay VAT for all EU cross-border B2C sales through a single return. This simplifies VAT compliance for sellers using EFN or selling to multiple EU countries. However, if you use Pan-European FBA and store goods in multiple EU countries, you still need individual VAT registrations in each storage country.'
  },
];

export function GermanyCalculator() {
  return (
    <>
      <SEOHead
        title="Amazon Germany Profit Calculator – FBA Fee & Seller Margin Tool 2026 | EcomGrow"
        description="Calculate exact Amazon Germany (amazon.de) profit margins. Includes 19% VAT, FBA fees, referral fees, and EU compliance costs. Free Amazon Germany seller fee calculator 2026."
        canonical="https://ecomgrow.in/amazon-profit-calculator/germany"
        keywords="amazon germany profit calculator, amazon.de fba calculator, amazon seller fee calculator germany, amazon profit margin germany 2026"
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
            { label: 'Germany', href: '/amazon-profit-calculator/germany' }
          ]} />
          <div className="max-w-4xl">
            <span className="inline-block bg-[#0B1F33] text-white text-xs font-600 px-3 py-1 rounded-full mb-4">amazon.de · EUR</span>
            <h1 className="text-4xl lg:text-5xl font-800 text-[#0B1F33] mb-4 leading-tight">
              Amazon Germany Profit Calculator – FBA Fee & Seller Margin Tool 2026
            </h1>
            <p className="text-lg text-[#5E7F99] leading-relaxed max-w-3xl">
              Germany is the largest e-commerce market in Europe and Amazon's most important EU marketplace. With 19% VAT embedded in consumer prices, complex EU compliance requirements, and Pan-European FBA logistics, calculating accurate profit on amazon.de requires understanding layer upon layer of costs that trap unprepared sellers in loss-making operations. This calculator models your real German marketplace economics.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <AmazonCountryCalculator
            countryKey="germany"
            currencySymbol="€"
            currencyCode="EUR"
            defaultInputs={{ sellingPrice: 24.99, productCost: 7, shippingCost: 2, referralFeePercent: 15, fbaFulfillmentFee: 3.0, storageFee: 0.4, vatGstPercent: 19, advertisingCost: 2.5, returnRatePercent: 6 }}
            categories={CATEGORIES}
            vatLabel="VAT (MwSt.)"
          />
        </div>
      </section>

      <section className="py-16 bg-[#F2F4F8]">
        <div className="max-w-4xl mx-auto px-6">
          <article className="prose max-w-none">
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4">How Amazon Fees Work on amazon.de</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              Amazon Germany's fee structure mirrors other EU marketplaces with some key differences. Referral fees range from 7% for electronics and grocery to 15% for fashion, home, toys, and books. FBA fees are charged in euros and cover pan-European logistics infrastructure. A critical distinction for German sellers: the 19% VAT (Mehrwertsteuer) is embedded in the consumer-facing price, meaning your €24.99 listing contains €3.99 of VAT that must be remitted to the German tax authority.
            </p>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              Germany also has mandatory product compliance requirements that create hidden costs. Electronics require WEEE registration (€50–300/year per category). Products with batteries require battery law registration. Packaging requires compliance with Germany's Verpackungsgesetz (VerpackG), requiring registration with an approved dual-system provider like Der Grüne Punkt. These annual compliance costs are fixed regardless of revenue and must be factored into unit economics for lower-volume sellers.
            </p>
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4 mt-10">VAT Compliance for Germany Sellers</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              German VAT registration is mandatory for any seller storing inventory in Germany. The VAT registration process takes 4–8 weeks through the German tax authority (Finanzamt). Once registered, sellers must file VAT returns (monthly or quarterly) and annual VAT declarations. Amazon's VAT services can automate this process. Sellers using Pan-European FBA must register for VAT in all countries where Amazon stores their inventory — typically Germany, France, Italy, Spain, Poland, and Czech Republic.
            </p>
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4 mt-10">Common German Amazon Seller Mistakes</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              The most costly mistake is treating gross selling price as revenue without extracting VAT. German consumer prices are VAT-inclusive, meaning a €29.99 product generates only €25.20 in net revenue (€29.99 / 1.19). Calculating referral fees or margins on the gross price leads to systematic overestimation. Another common error is neglecting return rates — Germany has Europe's highest return rates, particularly in fashion (40–60%) and electronics (10–15%), driven by strong consumer protection laws that allow returns without reason within 14 days.
            </p>
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4 mt-10">Cross-Border Considerations</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              Non-EU sellers targeting Germany must account for EU import duties (typically 0–6.5% for most goods from Asia under MFN rates, but up to 12% for textiles). Post-Brexit sellers from the UK face customs declarations and potential delays. Since Germany is the gateway to the entire EU market, many sellers use Germany as their entry point into European FBA, then expand to France, Italy, Spain, and Netherlands using EFN or local FBA.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-8">Frequently Asked Questions – Amazon Germany</h2>
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

      <section className="bg-[#F2F4F8] py-12">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-lg font-700 text-[#0B1F33] mb-4">Explore Other European Marketplaces</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: 'Amazon France Calculator', href: '/amazon-profit-calculator/france' },
              { label: 'Amazon Italy Calculator', href: '/amazon-profit-calculator/italy' },
              { label: 'Amazon UK Calculator', href: '/amazon-profit-calculator/uk' },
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
            <p className="text-[#5E7F99] text-sm">EcomGrow Marketplace Revenue Review — EU marketplace specialists review your German fee structure and VAT compliance.</p>
          </div>
          <div className="border border-[#E6ECF2] rounded-2xl p-8 shadow-subtle">
            <ProfitAuditForm />
          </div>
        </div>
      </section>
    </>
  );
}
