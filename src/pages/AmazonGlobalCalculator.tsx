import { useState } from 'react';
import { ArrowRight, TrendingUp, TrendingDown, Info, Globe } from 'lucide-react';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { Button } from '../components/Button';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ } from '../components/FAQ';
import { SEOHead } from '../components/SEOHead';
import { Link } from '../router';
import { calculateAmazonGlobalProfit, AmazonGlobalInputs } from '../utils/calculators';

const MARKETPLACE_OPTIONS = [
  { value: 'US', label: 'Amazon US (USD)' },
  { value: 'UK', label: 'Amazon UK (GBP)' },
  { value: 'UAE', label: 'Amazon UAE (AED)' },
  { value: 'Singapore', label: 'Amazon Singapore (SGD)' },
  { value: 'Germany', label: 'Amazon Germany (EUR)' },
];

const CURRENCY_OPTIONS = [
  { value: 'USD', label: 'USD – US Dollar' },
  { value: 'GBP', label: 'GBP – British Pound' },
  { value: 'EUR', label: 'EUR – Euro' },
  { value: 'AED', label: 'AED – UAE Dirham' },
  { value: 'SGD', label: 'SGD – Singapore Dollar' },
];

const DEFAULT_EXCHANGE_RATES: Record<string, number> = {
  USD: 83.5, GBP: 106, EUR: 91, AED: 22.7, SGD: 62,
};

const GLOBAL_CATEGORIES = [
  { value: 'Electronics', label: 'Electronics (7-8%)' },
  { value: 'Fashion', label: 'Fashion (15-17%)' },
  { value: 'Home & Kitchen', label: 'Home & Kitchen (15%)' },
  { value: 'Beauty', label: 'Beauty (8%)' },
  { value: 'Books', label: 'Books (15%)' },
  { value: 'Toys', label: 'Toys (15%)' },
  { value: 'Sports', label: 'Sports (15%)' },
  { value: 'Grocery', label: 'Grocery (7-8%)' },
];

function ResultCard({ label, value, currency, positive, isPercent = false }: { label: string; value: number; currency?: string; positive?: boolean; isPercent?: boolean }) {
  const color = positive === undefined ? 'text-[#0B1F33]' : positive ? 'text-[#166534]' : 'text-[#B91C1C]';
  const border = positive === undefined ? '' : positive ? 'border-l-4 border-l-[#166534]' : 'border-l-4 border-l-[#B91C1C]';
  const prefix = currency ? currency + ' ' : '';
  return (
    <Card className={border}>
      <div className="text-xs text-[#6B7280] mb-1 font-500 uppercase tracking-wide">{label}</div>
      <div className={`text-xl font-800 flex items-center gap-2 ${color}`}>
        {positive !== undefined && (positive ? <TrendingUp size={18} /> : <TrendingDown size={18} />)}
        {isPercent ? `${value.toFixed(1)}%` : `${prefix}${Math.abs(value).toFixed(2)}`}
      </div>
    </Card>
  );
}

function FeeRow({ label, valueLocal, valueINR, currency, tooltip, bold = false }: {
  label: string; valueLocal: number; valueINR: number; currency: string; tooltip?: string; bold?: boolean;
}) {
  return (
    <div className={`flex justify-between items-center py-2 ${bold ? 'border-t-2 border-t-[#0F172A] mt-1' : 'border-b border-[#E5E7EB]'}`}>
      <div className="flex items-center gap-1">
        <span className={bold ? 'font-700 text-[#0B1F33]' : 'text-[#6B7280] text-sm'}>{label}</span>
        {tooltip && (
          <div className="relative group">
            <Info size={13} className="text-[#9CA3AF] cursor-help" />
            <div className="absolute left-5 top-0 w-52 bg-[#0B1F33] text-white text-xs rounded-lg px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
              {tooltip}
            </div>
          </div>
        )}
      </div>
      <div className="text-right">
        <div className={`font-600 ${bold ? 'text-[#0B1F33]' : 'text-[#B91C1C]'}`}>
          -{currency} {valueLocal.toFixed(2)}
        </div>
        <div className="text-xs text-[#9CA3AF]">≈ ₹{valueINR.toFixed(0)}</div>
      </div>
    </div>
  );
}

export function AmazonGlobalCalculator() {
  const [inputs, setInputs] = useState<AmazonGlobalInputs>({
    sellingPrice: 29.99,
    productCost: 1200,
    currency: 'USD',
    exchangeRate: 83.5,
    category: 'Home & Kitchen',
    weight: 0.5,
    fulfillmentType: 'FBA',
    marketplace: 'US',
    vatRate: 0,
    shippingToWarehouseCost: 150,
    returnRate: 3,
  });

  const results = calculateAmazonGlobalProfit(inputs);
  const update = (key: keyof AmazonGlobalInputs, value: string | number) =>
    setInputs(prev => ({ ...prev, [key]: value }));

  const handleMarketplaceChange = (marketplace: string) => {
    const currencyMap: Record<string, AmazonGlobalInputs['currency']> = {
      US: 'USD', UK: 'GBP', Germany: 'EUR', UAE: 'AED', Singapore: 'SGD',
    };
    const currency = currencyMap[marketplace] || 'USD';
    setInputs(prev => ({
      ...prev,
      marketplace: marketplace as AmazonGlobalInputs['marketplace'],
      currency,
      exchangeRate: DEFAULT_EXCHANGE_RATES[currency] || 83.5,
      vatRate: marketplace === 'UK' ? 20 : marketplace === 'Germany' ? 19 : marketplace === 'UAE' ? 5 : 0,
    }));
  };

  const currencySymbol = inputs.currency === 'USD' ? '$' : inputs.currency === 'GBP' ? '£' : inputs.currency === 'EUR' ? '€' : inputs.currency === 'AED' ? 'AED' : 'SGD';

  const faqItems = [
    {
      question: 'How do I calculate Amazon global marketplace profit from India?',
      answer: 'Amazon global profit calculation requires accounting for: referral fees in local currency (USD, GBP etc.), FBA fees (if using FBA), VAT/sales tax obligations, shipping cost from India to fulfillment center, return costs, and exchange rate conversion to INR. This calculator handles all these components, converting back to INR so you can compare profitability against Indian marketplace alternatives.'
    },
    {
      question: 'What are Amazon US referral fees for Indian sellers?',
      answer: 'Amazon US referral fees range from 8% (electronics, beauty, grocery) to 17% (fashion). Most categories are 15%. These are charged on the total selling price in USD. Additionally, FBA fees in the US start at $3.22 for light items and increase with weight. Import duties, shipping to US warehouse, and VAT compliance costs must all be factored for accurate profit calculation.'
    },
    {
      question: 'Do Indian sellers need to pay VAT for Amazon UK and Germany?',
      answer: 'Yes. If you sell on Amazon UK, you must register for UK VAT if your sales exceed the threshold or if you store inventory in UK. Current UK VAT rate is 20%. Germany has 19% VAT. Effective 2021, Amazon collects VAT on behalf of non-EU/UK sellers in many cases, but seller obligations vary. Always consult a tax professional for cross-border VAT compliance specific to your business structure.'
    },
    {
      question: 'What exchange rate should I use for Amazon global calculations?',
      answer: 'Use the current interbank exchange rate as a starting point, but factor in a 1-3% forex conversion cost. Amazon pays settlements in local currency which you then convert via your bank or forex service. Actual conversion rates are typically 1-2% worse than the published interbank rate. This calculator uses a default rate that you can update to reflect current market rates for accurate INR profit projections.'
    },
    {
      question: 'How much does it cost to ship inventory from India to Amazon US warehouse?',
      answer: 'Shipping costs from India to Amazon FBA in the US vary by shipment size and mode. Air freight typically costs $4-8 per kg for commercial shipments. A 50kg shipment at $5/kg = $250, which is $5 per unit for 50 units. Sea freight is cheaper for larger volumes but takes 25-40 days. Factor in port duties, customs clearance (typically 2-5% of goods value), and Amazon receiving fees when estimating total landed cost.'
    },
    {
      question: 'Is Amazon global selling profitable for Indian D2C brands?',
      answer: 'Amazon global can be highly profitable for the right products. Categories like yoga/wellness, ayurvedic beauty, home decor, and tech accessories from India have strong demand in US/UK markets and benefit from India\'s manufacturing cost advantage. Products that sell for ₹500 in India can sell for $15-25 in the US. The key is ensuring the combined cost of goods, shipping to warehouse, fees, and VAT still yields 20%+ net margin at the target selling price.'
    },
    {
      question: 'What is Amazon UAE and is it good for Indian sellers?',
      answer: 'Amazon UAE (amazon.ae) is one of the fastest growing Amazon marketplaces and is highly attractive for Indian sellers due to: no personal income tax in UAE, large Indian expatriate buyer population, growing consumer market, and geographic proximity reducing shipping time to 3-5 days. FBA fees in UAE are higher than US/UK but the competitive landscape is less saturated for most product categories. VAT is 5% (low) and seller compliance requirements are relatively straightforward.'
    },
    {
      question: 'How do returns work on Amazon global marketplaces?',
      answer: 'Amazon global return rates are typically lower than India — 2-5% for electronics and home categories, 10-15% for fashion in the US. However, processing returns from international customers is complex. FBA handles returns on your behalf, but refurbishment and re-listing of returned units in a foreign warehouse has costs. Factor 3-5% return cost as a conservative estimate unless your category has historically higher rates.'
    },
  ];

  return (
    <>
      <SEOHead
        title="Amazon Global Seller Calculator 2026 – US, UK, UAE Profit Calculator for Indian Sellers"
        description="Calculate Amazon profit for global marketplaces (US, UK, UAE, Germany, Singapore) in INR. Includes referral fees, FBA costs, VAT, exchange rates, and net margin. Free tool for Indian D2C brands and exporters."
        canonical="https://ecomgrow.in/calculators/amazon-global-calculator"
        keywords="amazon global seller calculator india, amazon us profit calculator india, amazon uk fee calculator india, amazon uae profit calculator india, amazon global fba calculator, international marketplace profit calculator india, amazon export profit calculator, d2c global marketplace calculator"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Amazon Global Profit Calculator for Indian Sellers',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            description: 'Calculate Amazon profit across US, UK, UAE, Germany and other global marketplaces with INR conversion for Indian D2C brands.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
            url: 'https://ecomgrow.in/calculators/amazon-global-calculator',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'How do I calculate Amazon profit for international markets from India?',
                acceptedAnswer: { '@type': 'Answer', text: 'To calculate Amazon international profit from India, you need to account for: selling price in local currency, referral fee (varies by country and category), FBA fee in that country, VAT/GST applicable in the destination country, international shipping cost from India to Amazon warehouse, exchange rate impact, and customs/import duties. This calculator models all these factors and converts results to INR.' },
              },
              {
                '@type': 'Question',
                name: 'Which Amazon global marketplace is most profitable for Indian sellers?',
                acceptedAnswer: { '@type': 'Answer', text: 'UAE (amazon.ae) is often the most accessible first international market for Indian sellers due to proximity, a large Indian diaspora, low 5% VAT, no customs duty on most goods, and strong demand for Indian products. US (amazon.com) offers the largest volume but highest competition. UK and Germany are strong for premium products with established demand.' },
              },
              {
                '@type': 'Question',
                name: 'What VAT rates apply to Amazon selling in different countries?',
                acceptedAnswer: { '@type': 'Answer', text: 'Amazon global VAT rates by country: UK 20%, Germany 19%, France 20%, Italy 22%, Spain 21%, Netherlands 21%, Australia 10% GST, UAE 5%, Saudi Arabia 15%, Canada 5-15% (HST/GST), US varies by state (0-10%), Japan 10%, Mexico 16% IVA, Brazil complex ICMS.' },
              },
            ],
          },
        ]}
      />

      <section className="bg-[#F8FAFC] py-8 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6">
          <Breadcrumb items={[
            { label: 'Calculators', href: '/calculators' },
            { label: 'Amazon Global Calculator', href: '/calculators/amazon-global-calculator' }
          ]} />
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FF9900]/10 flex items-center justify-center flex-shrink-0 mt-1">
              <Globe size={22} className="text-[#FF9900]" />
            </div>
            <div>
              <h1 className="text-4xl lg:text-5xl font-800 text-[#0B1F33] mb-3 leading-tight">
                Amazon Global Profit Calculator
              </h1>
              <p className="text-lg text-[#4B5563] max-w-3xl leading-relaxed">
                Calculate your net profit in INR for Amazon US, UK, UAE, Singapore, and Germany. Full breakdown of referral fees, FBA costs, VAT, shipping-to-warehouse, and exchange rate impact — designed for Indian D2C sellers going global.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-6">
              <Card>
                <h2 className="text-xl font-700 text-[#0B1F33] mb-5">Marketplace & Pricing</h2>
                <Select label="Target Marketplace" value={inputs.marketplace}
                  onChange={handleMarketplaceChange} options={MARKETPLACE_OPTIONS} />
                <div className="grid grid-cols-2 gap-4">
                  <Select label="Currency" value={inputs.currency}
                    onChange={v => update('currency', v)} options={CURRENCY_OPTIONS} />
                  <Input label="Exchange Rate (to ₹)" type="number" value={inputs.exchangeRate}
                    onChange={v => update('exchangeRate', Number(v))} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label={`Selling Price (${currencySymbol})`} type="number" value={inputs.sellingPrice}
                    onChange={v => update('sellingPrice', Number(v))} suffix={currencySymbol} />
                  <Input label="Product Cost (₹)" type="number" value={inputs.productCost}
                    onChange={v => update('productCost', Number(v))} suffix="₹" />
                </div>
                <Select label="Category" value={inputs.category}
                  onChange={v => update('category', v)} options={GLOBAL_CATEGORIES} />
              </Card>

              <Card>
                <h2 className="text-xl font-700 text-[#0B1F33] mb-5">Fulfillment & Costs</h2>
                <Select label="Fulfillment Type" value={inputs.fulfillmentType}
                  onChange={v => update('fulfillmentType', v as 'FBA' | 'FBM')}
                  options={[
                    { value: 'FBA', label: 'FBA (Fulfilled by Amazon)' },
                    { value: 'FBM', label: 'FBM (Fulfilled by Merchant)' },
                  ]} />
                <Input label="Weight (kg)" type="number" value={inputs.weight}
                  onChange={v => update('weight', Number(v))} suffix="kg" />
                <div className="grid grid-cols-3 gap-4">
                  <Input label="VAT / Tax Rate (%)" type="number" value={inputs.vatRate}
                    onChange={v => update('vatRate', Number(v))} suffix="%" />
                  <Input label="Shipping to Warehouse (₹)" type="number" value={inputs.shippingToWarehouseCost}
                    onChange={v => update('shippingToWarehouseCost', Number(v))} suffix="₹" />
                  <Input label="Return Rate (%)" type="number" value={inputs.returnRate}
                    onChange={v => update('returnRate', Number(v))} suffix="%" />
                </div>
                <div className="p-3 bg-[#FFF7ED] rounded-lg border border-[#FED7AA]">
                  <p className="text-xs text-[#92400E] font-500">
                    VAT rates: UK 20%, Germany 19%, UAE 5%, US/Singapore 0%. Update Shipping to Warehouse to reflect actual freight + customs cost per unit.
                  </p>
                </div>
              </Card>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <ResultCard label={`Net Revenue (${currencySymbol})`} value={results.netRevenue} positive={results.netRevenue >= 0} currency={currencySymbol} />
                <ResultCard label="Net Revenue (₹)" value={results.netRevenueINR} positive={results.netRevenueINR >= 0} currency="₹" />
                <ResultCard label="Net Profit (₹)" value={results.netProfitINR} positive={results.netProfitINR >= 0} currency="₹" />
                <ResultCard label="Net Margin" value={results.netMargin} positive={results.netMargin >= 0} isPercent />
              </div>

              <Card>
                <h3 className="text-lg font-700 text-[#0B1F33] mb-4">Complete Fee Breakdown</h3>
                <div className="space-y-0">
                  <div className="flex justify-between items-center py-2 border-b border-[#E5E7EB]">
                    <span className="text-[#6B7280] text-sm">Selling Price</span>
                    <div className="text-right">
                      <div className="font-600 text-[#0B1F33]">{currencySymbol} {inputs.sellingPrice.toFixed(2)}</div>
                      <div className="text-xs text-[#9CA3AF]">≈ ₹{results.sellingPriceINR.toFixed(0)}</div>
                    </div>
                  </div>
                  <FeeRow label="Referral Fee" valueLocal={results.referralFee} valueINR={results.referralFeeINR}
                    currency={currencySymbol} tooltip="Category-based % of selling price in local currency." />
                  {inputs.fulfillmentType === 'FBA' && (
                    <FeeRow label="FBA Fee" valueLocal={results.fbaFee} valueINR={results.fbaFeeINR}
                      currency={currencySymbol} tooltip="Weight-based FBA fulfillment fee in local currency." />
                  )}
                  {inputs.vatRate > 0 && (
                    <FeeRow label={`VAT (${inputs.vatRate}%)`} valueLocal={results.vatAmount} valueINR={results.vatAmountINR}
                      currency={currencySymbol} tooltip="VAT charged on selling price. Consult tax advisor for compliance requirements." />
                  )}
                  <div className="flex justify-between items-center py-2 border-b border-[#E5E7EB]">
                    <span className="text-[#6B7280] text-sm">Shipping to Warehouse</span>
                    <div className="text-right">
                      <div className="font-600 text-[#B91C1C]">-₹{inputs.shippingToWarehouseCost.toFixed(2)}</div>
                      <div className="text-xs text-[#9CA3AF]">India → {inputs.marketplace}</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-[#E5E7EB]">
                    <span className="text-[#6B7280] text-sm">Return Cost</span>
                    <div className="text-right">
                      <div className="font-600 text-[#B91C1C]">-₹{results.returnCost.toFixed(2)}</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center py-3 border-t-2 border-[#0F172A] mt-1">
                    <span className="font-700 text-[#0B1F33]">Total Fees (₹)</span>
                    <span className="font-700 text-[#B91C1C]">-₹{results.totalFeesINR.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-3 bg-[#F0F4F8] px-4 rounded-lg mt-2">
                    <span className="font-600 text-[#0B1F33]">Net Revenue (₹)</span>
                    <span className="font-700 text-[#0B1F33]">₹{results.netRevenueINR.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                    <span className="text-[#6B7280] text-sm">Product Cost</span>
                    <span className="font-600 text-[#B91C1C]">-₹{inputs.productCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-3 border-t-2 border-[#0F172A] mt-1">
                    <span className="font-700 text-[#0B1F33]">Net Profit (₹)</span>
                    <span className={`font-800 text-xl ${results.netProfitINR >= 0 ? 'text-[#166534]' : 'text-[#B91C1C]'}`}>
                      ₹{results.netProfitINR.toFixed(2)}
                    </span>
                  </div>
                </div>
              </Card>

              <Card className="bg-[#F8FAFC]">
                <h3 className="text-base font-700 text-[#0B1F33] mb-2">Global Expansion Assessment</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed mb-4">
                  {results.netMargin >= 20
                    ? `Strong ${results.netMargin.toFixed(1)}% global margin. Your product economics support Amazon ${inputs.marketplace} expansion. Consider scaling inventory and investing in advertising.`
                    : results.netMargin >= 10
                    ? `Moderate ${results.netMargin.toFixed(1)}% margin for ${inputs.marketplace}. Optimize shipping-to-warehouse costs, consider FBM if FBA fees are eroding margin, or test a higher selling price.`
                    : `${results.netMargin.toFixed(1)}% margin is insufficient for sustainable global expansion. Review your product cost, selling price, and fulfillment strategy before committing to inventory.`}
                </p>
                <Link href="/contact"><Button className="w-full">Book a Global Expansion Strategy Call</Button></Link>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16">
        <div className="max-w-4xl mx-auto px-6">
          <article>
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-5">Amazon Global Selling for Indian Brands: A Complete Profit Guide</h2>
            <p className="text-[#4B5563] leading-relaxed mb-5">
              Amazon global marketplaces offer Indian D2C brands a significant opportunity to access high-purchasing-power international consumers while leveraging India's manufacturing cost advantage. A product with ₹400 manufacturing cost that sells for ₹999 in India might sell for $18-25 in the US — potentially delivering 3-5x the profit per unit. However, accurately calculating this global profit requires accounting for referral fees, FBA charges, VAT obligations, forex conversion, and shipping to international warehouses.
            </p>
            <p className="text-[#4B5563] leading-relaxed mb-8">
              This <strong className="text-[#0B1F33]">Amazon global profit calculator for Indian sellers</strong> consolidates all these variables into a single, clear calculation — showing you both local currency margins and INR equivalent profit, so you can directly compare the economics of selling globally versus on Indian marketplaces.
            </p>

            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4">Amazon US vs UK vs UAE: Which Global Marketplace is Best for Indian Sellers?</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              Amazon US is the largest marketplace by GMV and offers the highest price realization for most categories. Fashion, home decor, yoga products, and tech accessories perform particularly well. US referral fees are competitive (8-17%), FBA is well-established, and the Indian diaspora creates a natural buyer base for subcultural products. However, competition is intense and advertising costs are high.
            </p>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              Amazon UK has a premium buyer base with high per-transaction values. UK VAT (20%) must be managed carefully, but the market is less competitive than the US for many Indian product categories. UK is particularly strong for ethnic fashion, spice and food products, and home textiles. The GBP exchange rate provides strong INR conversion for Indian exporters.
            </p>
            <p className="text-[#4B5563] leading-relaxed mb-8">
              Amazon UAE (amazon.ae) is emerging as a strong option for Indian brands due to geographic proximity (3-5 day shipping), large Indian expat buyer base, 5% VAT (lowest), and a less saturated competitive landscape. UAE is excellent for premium home products, electronics accessories, beauty, and fashion. Many Indian brands are finding UAE to be the easiest global marketplace to launch profitably.
            </p>

            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4">Shipping to Amazon Global Warehouses: Cost Optimization</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              Shipping from India to global Amazon warehouses is one of the largest variable costs in global expansion. Air freight is fast (5-10 days to US/UK) but expensive at $4-8 per kg. Sea freight is 8-15x cheaper but takes 25-40 days to the US, making it suitable only for non-perishable, non-seasonal products with predictable demand. DHL, FedEx, and Aramex offer competitive rates for commercial quantities.
            </p>
            <p className="text-[#4B5563] leading-relaxed mb-8">
              For the UAE, sea freight takes just 7-14 days making it viable for most products. Use our calculator to input your actual per-unit shipping cost to see its impact on net margin. As a starting point, budget ₹100-200 per unit for air freight to US/UK for lightweight products (under 500g) and ₹60-100 per unit for UAE. These costs improve significantly with volume.
            </p>

            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4">VAT and Tax Compliance for Indian Amazon Global Sellers</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              VAT compliance is the most complex aspect of Amazon global selling for Indian brands. Amazon now collects VAT on behalf of non-EU/UK sellers for B2C transactions in many cases under digital marketplace rules. However, for B2B transactions or high-volume sellers, direct VAT registration may be required. Always engage a cross-border tax advisor before committing to large inventory shipments.
            </p>
            <p className="text-[#4B5563] leading-relaxed">
              The US has no federal VAT but has state-level sales tax which Amazon collects through marketplace facilitator laws in most states. Singapore's GST is 9% (2024). UAE VAT is 5%. Germany VAT is 19%. This calculator allows you to model the impact of these VAT rates on your profit to understand the financial implications before engaging compliance infrastructure.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-8">Frequently Asked Questions</h2>
          <FAQ items={faqItems} />
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-12">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-2xl font-700 text-[#0B1F33] mb-6">Related Calculators</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/calculators/amazon-india-profit-calculator" className="flex items-center justify-between px-6 py-4 bg-white border border-[#E5E7EB] rounded-xl hover:shadow-md transition-shadow">
              <span className="font-600 text-[#0B1F33]">Amazon India Profit Calculator</span>
              <ArrowRight size={18} className="text-[#6B7280]" />
            </Link>
            <Link href="/calculators/flipkart-seller-fee-calculator" className="flex items-center justify-between px-6 py-4 bg-white border border-[#E5E7EB] rounded-xl hover:shadow-md transition-shadow">
              <span className="font-600 text-[#0B1F33]">Flipkart Fee Calculator</span>
              <ArrowRight size={18} className="text-[#6B7280]" />
            </Link>
            <Link href="/calculators/meesho-profit-calculator" className="flex items-center justify-between px-6 py-4 bg-white border border-[#E5E7EB] rounded-xl hover:shadow-md transition-shadow">
              <span className="font-600 text-[#0B1F33]">Meesho Profit Calculator</span>
              <ArrowRight size={18} className="text-[#6B7280]" />
            </Link>
            <Link href="/calculators" className="flex items-center justify-between px-6 py-4 bg-white border border-[#E5E7EB] rounded-xl hover:shadow-md transition-shadow">
              <span className="font-600 text-[#0B1F33]">All Calculators</span>
              <ArrowRight size={18} className="text-[#6B7280]" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
