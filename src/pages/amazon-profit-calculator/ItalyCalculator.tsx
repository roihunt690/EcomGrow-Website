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
  { label: 'Food & Grocery', referralFee: 7 },
  { label: 'Garden & Outdoor', referralFee: 15 },
  { label: 'Furniture & Home', referralFee: 15 },
];

const FAQ_ITEMS = [
  {
    question: 'What is IVA (Italian VAT) and how does it affect Amazon Italy sellers?',
    answer: 'Italy applies IVA (Imposta sul Valore Aggiunto) at a standard rate of 22%, the highest standard VAT rate among major EU Amazon marketplaces. This means a €24.99 listed product contains €4.51 in IVA. Sellers holding inventory in Italy or exceeding the €10,000 EU OSS threshold must register for Italian VAT. Italian VAT compliance is known for complexity, with frequent rate changes and specific invoicing requirements under Italy\'s mandatory e-invoicing system (fattura elettronica).'
  },
  {
    question: 'What is Italy\'s mandatory e-invoicing (fattura elettronica) requirement?',
    answer: 'Italy mandates electronic invoicing for all B2B transactions through the Servizio di Interscambio (SDI) system. For Amazon Italy sellers registered for Italian VAT, B2B transactions require e-invoices issued through SDI-compatible software. Amazon provides some facilitation, but sellers should work with Italian VAT compliance specialists. This requirement adds operational complexity beyond what sellers experience in other EU markets and should be factored into compliance cost models.'
  },
  {
    question: 'What are the strongest product categories on Amazon Italy?',
    answer: 'Amazon Italy\'s highest-performing categories include Home & Kitchen (Italy\'s strong home culture drives high-value purchases), Fashion & Clothing (Italy is a fashion-conscious market but dominated by Italian brands), Electronics, Books, and Garden & DIY. Italian consumers have high quality expectations particularly for home, kitchen, and food products. Products positioned around craftsmanship, design, and quality — even if not Italian-made — perform well with proper quality-focused positioning.'
  },
  {
    question: 'How do Italian consumer returns compare to other EU markets?',
    answer: 'Italy has the lowest return rates among major EU Amazon markets (3–8% in most categories), driven by less developed free returns culture compared to Germany or UK. Italian consumers tend to research products more carefully before purchasing and return less frequently. This return rate advantage partially offsets the higher 22% IVA rate and makes Italy\'s per-unit economics more attractive than its higher VAT rate initially suggests.'
  },
  {
    question: 'Should I sell in Italy using Pan-European FBA or Italian FBA only?',
    answer: 'For sellers focused specifically on Italy, Italian FBA provides the best delivery speed and customer experience without triggering VAT obligations in other EU countries. Pan-European FBA may route Italian-bound inventory through fulfillment centers in Germany, Spain, or Poland, potentially creating additional VAT registration requirements in those countries. For beginners to EU expansion, starting with Italian FBA only before expanding to Pan-EU is the lower-risk approach.'
  },
  {
    question: 'What are Amazon Italy\'s language requirements?',
    answer: 'All product listings on amazon.it must be in Italian. Product titles, bullet points, descriptions, and any text in product images must comply with Italian language requirements. Italian consumer protection law requires Italian-language instructions, warnings, and CE documentation for regulated products. Unlike France where non-compliance creates legal risk, Amazon itself enforces Italian listing language requirements through listing quality checks.'
  },
  {
    question: 'What profit margin is needed to scale on Amazon Italy?',
    answer: 'Amazon Italy sellers should target 22–30% net margin before advertising. Italy\'s advertising costs are among the lowest in the EU, with CPCs typically 20–35% below Germany. After advertising (6–10% of revenue in most categories), a 14–20% final margin is achievable. The combination of lower competition, lower advertising costs, and lower return rates makes Italy one of the more profitable EU expansion opportunities for sellers who have already established themselves in Germany.'
  },
  {
    question: 'How does Amazon Italy handle customer service language requirements?',
    answer: 'Amazon Italy requires FBA sellers to have customer service capability in Italian. Amazon handles the first line of customer service for FBA orders, but sellers must respond to customer messages in Italian within 24 hours. Using Amazon\'s pre-made templates in Italian is recommended for common scenarios. Hiring a part-time Italian-speaking customer service agent or using translation tools for responses is standard practice for non-Italian sellers operating on amazon.it.'
  },
];

export function ItalyCalculator() {
  return (
    <>
      <SEOHead
        title="Amazon Italy Profit Calculator – FBA Fee & Seller Margin Tool 2026 | EcomGrow"
        description="Calculate exact Amazon Italy profit margins in EUR. 22% IVA, FBA fees, referral fees for amazon.it sellers. Free Amazon Italy seller fee calculator 2026."
        canonical="https://ecomgrow.in/amazon-profit-calculator/italy"
        keywords="amazon italy profit calculator, amazon.it fba calculator, amazon seller fee calculator italy, amazon profit margin italy 2026"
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
            { label: 'Italy', href: '/amazon-profit-calculator/italy' }
          ]} />
          <div className="max-w-4xl">
            <span className="inline-block bg-[#059669] text-white text-xs font-600 px-3 py-1 rounded-full mb-4">amazon.it · EUR</span>
            <h1 className="text-4xl lg:text-5xl font-800 text-[#0B1F33] mb-4 leading-tight">
              Amazon Italy Profit Calculator – FBA Fee & Seller Margin Tool 2026
            </h1>
            <p className="text-lg text-[#5E7F99] leading-relaxed max-w-3xl">
              Italy is Europe's third-largest Amazon marketplace, offering sellers lower competition density, modest advertising costs, and Italy's lowest EU return rates. But the 22% IVA — the highest standard VAT in the EU — and Italy's mandatory e-invoicing system create compliance complexity that deters casual entrants. This calculator models accurate Italian marketplace economics including IVA impact and compliance cost amortization.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <AmazonCountryCalculator
            countryKey="italy"
            currencySymbol="€"
            currencyCode="EUR"
            defaultInputs={{ sellingPrice: 21.99, productCost: 6, shippingCost: 1.7, referralFeePercent: 15, fbaFulfillmentFee: 2.85, storageFee: 0.36, vatGstPercent: 22, advertisingCost: 1.8, returnRatePercent: 4 }}
            categories={CATEGORIES}
            vatLabel="IVA (22%)"
          />
        </div>
      </section>

      <section className="py-16 bg-[#F2F4F8]">
        <div className="max-w-4xl mx-auto px-6">
          <article className="prose max-w-none">
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4">Amazon Italy Fee Structure and IVA Impact</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              Italy's 22% IVA (the highest EU standard rate) means consumer prices contain a larger VAT element than any other major EU marketplace. A €21.99 listing contains €3.97 in IVA (22/122 = 18.03% of gross price). When modeling net-of-tax economics, this significantly reduces net selling price before fees are applied. However, Italy's lower FBA fee competition and lower return rates partially compensate, and the 22% IVA applies uniformly across all sellers, creating a level competitive playing field.
            </p>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              Italy's mandatory e-invoicing system (fattura elettronica) is a unique compliance burden. Since 2019, all Italian-resident businesses and VAT-registered foreign sellers must issue electronic invoices through the government's SDI (Sistema di Interscambio) platform for B2B transactions. Compliance requires either dedicated e-invoicing software or a compliance service provider. Annual cost for e-invoicing compliance runs €300–800/year for most sellers — a fixed cost that should be amortized into your unit economics model.
            </p>
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4 mt-10">Italian Market Opportunity Assessment</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-4">
              Despite higher IVA and compliance complexity, Italy represents a compelling EU expansion opportunity for sellers already operating in Germany or UK. Competition in most categories is 30–50% lower than Germany, allowing easier organic ranking and Buy Box dominance. Italian consumer spending on home goods, food, electronics, and fashion is strong. The home and kitchen category is particularly promising — Italian consumers have high quality standards and willingness to pay premium prices for well-positioned home products with strong A+ Content and lifestyle imagery.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-8">Frequently Asked Questions – Amazon Italy</h2>
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

      <section className="bg-[#F2F4F8] py-12">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-lg font-700 text-[#0B1F33] mb-4">Explore EU Marketplaces</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: 'Amazon Spain Calculator', href: '/amazon-profit-calculator/spain' },
              { label: 'Amazon France Calculator', href: '/amazon-profit-calculator/france' },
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
            <p className="text-[#5E7F99] text-sm">EcomGrow Marketplace Revenue Review — EU specialists review your Italy expansion strategy including IVA compliance.</p>
          </div>
          <div className="border border-[#E6ECF2] rounded-2xl p-8 shadow-subtle">
            <ProfitAuditForm />
          </div>
        </div>
      </section>
    </>
  );
}
