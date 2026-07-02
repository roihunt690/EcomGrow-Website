import { useState } from 'react';
import { ArrowRight, TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { Button } from '../components/Button';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ } from '../components/FAQ';
import { SEOHead } from '../components/SEOHead';
import { Link } from '../router';
import { calculateAmazonIndiaProfit } from '../utils/calculators';
import { AmazonCalculatorInputs } from '../types';

export function AmazonIndiaCalculator() {
  const [inputs, setInputs] = useState<AmazonCalculatorInputs>({
    sellingPrice: 1000,
    productCost: 500,
    category: 'Electronics',
    weight: 0.5,
    length: 10,
    width: 10,
    height: 10,
    fulfillmentType: 'FBA',
    shippingType: 'Local',
    gstEnabled: true
  });

  const results = calculateAmazonIndiaProfit(inputs);

  const faqItems = [
    {
      question: 'How do I calculate real profit on Amazon?',
      answer: 'Real profit = Selling Price minus all Amazon fees (referral, closing, FBA, shipping) minus 18% GST on those fees, minus your complete product cost. Product cost must include manufacturing, packaging, quality checks, freight to warehouse, and a buffer for returns. Most sellers who say they are profitable have not included all of these. Use this calculator to get the true number, then subtract your average advertising cost per unit to arrive at actual net profit.'
    },
    {
      question: 'What is a safe profit margin for Amazon sellers?',
      answer: 'A 25-30% net margin before advertising is the minimum safe threshold for competitive categories. This allows 10-15% for PPC spend while leaving 10-15% actual profit. In low-competition niches, 20% pre-ad margin can work if your advertising costs are low. Anything below 20% before ads is structurally fragile — one price war, one return spike, or one fee increase can push you into losses immediately.'
    },
    {
      question: 'Why do most Amazon sellers lose money?',
      answer: 'Three core reasons. First, they calculate margin incorrectly — omitting GST on fees, ignoring closing fees, or using incomplete product cost. Second, they launch ads before establishing unit profitability, so every sale generates a loss that advertising spend accelerates. Third, they chase revenue rather than margin, scaling products that look good on GMV but generate negative cash flow. Fixing your unit economics before scaling is non-negotiable.'
    },
    {
      question: 'Should I calculate profit before running ads?',
      answer: 'Always. Advertising does not fix poor unit economics — it amplifies them. If your base margin (before ads) is 15%, and your category requires 12% ACoS to be competitive, you have 3% left. At scale, that 3% will be consumed by returns, promotions, and fee adjustments. Calculate your breakeven ACoS first: it equals your net margin percentage. If your margin is 25%, your breakeven ACoS is 25%. Only run ads if your target ACoS is comfortably below that.'
    },
    {
      question: 'How do I know if my product is profitable?',
      answer: 'Run three numbers: base margin (fees + product cost only), ad-adjusted margin (subtract realistic PPC cost), and return-adjusted margin (subtract estimated return rate impact). A product is genuinely profitable only when all three numbers are positive. If base margin is strong but ad-adjusted margin turns negative, you either have a pricing problem or a product selection problem. Do not launch until all three pass.'
    },
    {
      question: 'What is the biggest mistake new Amazon sellers make?',
      answer: 'Treating revenue as a proxy for health. A seller doing ₹10 lakh per month with 8% net margin is losing money once ads, returns, and operational costs are factored in. The second mistake is sourcing inventory before validating profitability. Many sellers source first, list it, and discover the economics do not work only after they are sitting on stock. Validate margin at the unit level before committing a single rupee to inventory.'
    },
    {
      question: 'Is FBA always profitable?',
      answer: 'No. FBA makes sense when: your product is under 1 kg, your selling price supports the fee load, your inventory turns quickly, and the Prime badge meaningfully improves your conversion rate. FBA becomes uneconomical for heavy products (above 2 kg), low-margin items (below ₹500), slow-moving inventory (storage fees compound), or categories where Prime badge has minimal conversion impact. For these cases, FBM or a third-party fulfillment partner often provides better unit economics.'
    },
    {
      question: 'How much margin is needed to scale safely?',
      answer: 'To scale without destroying cash flow, you need a minimum 30% pre-advertising margin. This gives you room to absorb a 10-12% ACoS, a 3-5% return rate, 2-3% promotional discounts, and still retain 10% net. Below 30%, scaling increases your cash burn without proportionally increasing profit. The sellers who scale well are not those who find the cheapest products — they are the ones who protect margin with discipline at every growth stage.'
    }
  ];

  return (
    <>
      <SEOHead
        title="Amazon Revenue Calculator India — Profit, Fees & FBA | EcomGrow"
        description="India's most accurate Amazon revenue calculator. Instantly calculate seller fees, FBA charges, commission & net profit. Trusted by 50,000+ Amazon sellers. Try free now!"
        ogTitle="Amazon Revenue Calculator India — Profit, Fees & FBA | EcomGrow"
        ogDescription="India's most accurate Amazon revenue calculator. Instantly calculate seller fees, FBA charges, commission & net profit. Trusted by 50,000+ Amazon sellers. Try free now!"
        canonical="https://ecomgrow.in/calculators/amazon-india-profit-calculator"
        keywords="amazon india profit calculator, amazon profit calculator india, amazon fba calculator india, amazon seller profit margin india, amazon referral fee calculator, amazon fba fees india 2026"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Amazon India Profit Calculator',
            url: 'https://ecomgrow.in/calculators/amazon-india-profit-calculator',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
            description: 'Free Amazon India profit calculator that calculates FBA fees, referral fees, GST impact, closing fees and net profit margin for Amazon India sellers.',
            provider: { '@type': 'Organization', name: 'EcomGrow', url: 'https://ecomgrow.in' },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ecomgrow.in' },
              { '@type': 'ListItem', position: 2, name: 'Calculators', item: 'https://ecomgrow.in/calculators' },
              { '@type': 'ListItem', position: 3, name: 'Amazon India Profit Calculator', item: 'https://ecomgrow.in/calculators/amazon-india-profit-calculator' },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'How do I calculate real profit on Amazon India?',
                acceptedAnswer: { '@type': 'Answer', text: 'Subtract referral fee, FBA or Easy Ship fee, closing fee, 18% GST on all fees, and your product cost from selling price. Our Amazon India Profit Calculator does this automatically and shows exact net profit and margin.' },
              },
              {
                '@type': 'Question',
                name: 'What is a good profit margin for Amazon India sellers?',
                acceptedAnswer: { '@type': 'Answer', text: 'A safe profit margin for Amazon India sellers is 25–30% net margin before advertising costs. This gives buffer for ACoS, returns, and promotions. Margins below 20% leave very little room for ads and scale.' },
              },
              {
                '@type': 'Question',
                name: 'What are Amazon India FBA fees in 2026?',
                acceptedAnswer: { '@type': 'Answer', text: 'Amazon India FBA fees in 2026 are weight-based. Products under 500g pay approximately ₹25–35, 500g–1kg pay ₹35–50, and above 1kg fees increase per kg. Use our calculator for the exact fee for your product.' },
              },
              {
                '@type': 'Question',
                name: 'Should I use FBA or Easy Ship on Amazon India?',
                acceptedAnswer: { '@type': 'Answer', text: 'FBA is better for high volume, small-to-medium products, and Prime eligibility. Easy Ship is better for larger or heavier products or lower volume sellers. Use our FBA vs Easy Ship Calculator to compare exact costs.' },
              },
              {
                '@type': 'Question',
                name: 'How does GST affect Amazon India profit?',
                acceptedAnswer: { '@type': 'Answer', text: 'Amazon charges 18% GST on all service fees — referral fee, FBA fee, closing fee, and shipping fee. This increases effective fee burden by 18%. Our calculator automatically includes GST impact so you see true net profit.' },
              },
              {
                '@type': 'Question',
                name: 'Why do most Amazon India sellers lose money?',
                acceptedAnswer: { '@type': 'Answer', text: 'Most sellers lose money because they miss: 18% GST on fees, return processing costs, long-term storage fees, advertising spend per unit, and working capital costs. Our calculator reveals all hidden costs upfront.' },
              },
              {
                '@type': 'Question',
                name: 'What is Amazon referral fee in India by category?',
                acceptedAnswer: { '@type': 'Answer', text: 'Amazon India referral fees: Electronics 7%, Mobile Accessories 15%, Home and Kitchen 15%, Fashion 15%, Beauty 13%, Sports 10%, Toys 15%, Grocery 4–9%. Use our calculator to see exact profit for your category.' },
              },
              {
                '@type': 'Question',
                name: 'Is FBA always profitable on Amazon India?',
                acceptedAnswer: { '@type': 'Answer', text: 'FBA is not always profitable. Heavy or large products can have FBA fees that exceed margin. Products with low selling price (under ₹300) often become unprofitable with FBA. Always calculate using our Amazon FBA Calculator India before choosing.' },
              },
            ],
          },
        ]}
      />

      <section className="bg-[#F8FAFC] py-8 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6">
          <Breadcrumb
            items={[
              { label: 'Calculators', href: '/calculators' },
              { label: 'Amazon India Profit Calculator', href: '/calculators/amazon-india-profit-calculator' }
            ]}
          />
          <h1 className="text-4xl lg:text-5xl font-bold text-[#0B0B0C] mb-4 leading-tight">
            Amazon India Profit Calculator — Free FBA &amp; Fee Calculator (2026)
          </h1>
          <p className="text-lg text-[#6B7280] max-w-3xl leading-relaxed">
            Use this free Amazon India Profit Calculator to calculate your exact net profit before listing any product on Amazon.in. All you need to do is enter your selling price, product cost, category, weight, and fulfillment type and you will instantly get a complete breakdown of Amazon referral fees, FBA fees, closing fees, 18% GST impact, settlement amount, net profit, and ROI. Our Amazon revenue calculator is trusted by Amazon sellers in India for accurate, data-driven pricing decisions. Updated for 2026 Amazon fee structure.
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <Card>
                <h2 className="text-2xl font-semibold text-[#0B0B0C] mb-6">
                  Product Details
                </h2>

                <Input
                  label="Selling Price"
                  type="number"
                  value={inputs.sellingPrice}
                  onChange={(value) => setInputs({ ...inputs, sellingPrice: Number(value) })}
                  suffix="₹"
                />

                <Input
                  label="Product Cost"
                  type="number"
                  value={inputs.productCost}
                  onChange={(value) => setInputs({ ...inputs, productCost: Number(value) })}
                  suffix="₹"
                />

                <Select
                  label="Category"
                  value={inputs.category}
                  onChange={(value) => setInputs({ ...inputs, category: value })}
                  options={[
                    { value: 'Electronics', label: 'Electronics (7%)' },
                    { value: 'Fashion', label: 'Fashion (15%)' },
                    { value: 'Home & Kitchen', label: 'Home & Kitchen (15%)' },
                    { value: 'Beauty', label: 'Beauty (13%)' },
                    { value: 'Books', label: 'Books (15%)' },
                    { value: 'Toys', label: 'Toys (12%)' },
                    { value: 'Sports', label: 'Sports (10%)' },
                    { value: 'Groceries', label: 'Groceries (8%)' }
                  ]}
                />

                <Input
                  label="Weight (kg)"
                  type="number"
                  value={inputs.weight}
                  onChange={(value) => setInputs({ ...inputs, weight: Number(value) })}
                  suffix="kg"
                />

                <div className="grid grid-cols-3 gap-4 mb-4">
                  <Input
                    label="Length (cm)"
                    type="number"
                    value={inputs.length}
                    onChange={(value) => setInputs({ ...inputs, length: Number(value) })}
                  />
                  <Input
                    label="Width (cm)"
                    type="number"
                    value={inputs.width}
                    onChange={(value) => setInputs({ ...inputs, width: Number(value) })}
                  />
                  <Input
                    label="Height (cm)"
                    type="number"
                    value={inputs.height}
                    onChange={(value) => setInputs({ ...inputs, height: Number(value) })}
                  />
                </div>

                <Select
                  label="Fulfillment Type"
                  value={inputs.fulfillmentType}
                  onChange={(value) => setInputs({ ...inputs, fulfillmentType: value as 'FBA' | 'FBM' })}
                  options={[
                    { value: 'FBA', label: 'FBA (Fulfilled by Amazon)' },
                    { value: 'FBM', label: 'FBM (Fulfilled by Merchant)' }
                  ]}
                />

                <Select
                  label="Shipping Type"
                  value={inputs.shippingType}
                  onChange={(value) => setInputs({ ...inputs, shippingType: value as any })}
                  options={[
                    { value: 'Local', label: 'Local' },
                    { value: 'Regional', label: 'Regional' },
                    { value: 'National', label: 'National' }
                  ]}
                />

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="gst"
                    checked={inputs.gstEnabled}
                    onChange={(e) => setInputs({ ...inputs, gstEnabled: e.target.checked })}
                    className="w-5 h-5 rounded border-[#E5E7EB]"
                  />
                  <label htmlFor="gst" className="text-sm font-semibold text-[#0B0B0C]">
                    Include GST (18%)
                  </label>
                </div>
              </Card>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <Card className={results.netProfit >= 0 ? 'border-l-4 border-l-[#166534]' : 'border-l-4 border-l-[#B91C1C]'}>
                  <div className="text-sm text-[#6B7280] mb-1">Settlement</div>
                  <div className="text-3xl font-bold text-[#0B0B0C]">
                    ₹{results.settlement.toFixed(2)}
                  </div>
                </Card>

                <Card className={results.netProfit >= 0 ? 'border-l-4 border-l-[#166534]' : 'border-l-4 border-l-[#B91C1C]'}>
                  <div className="text-sm text-[#6B7280] mb-1">Net Profit</div>
                  <div className={`text-3xl font-bold flex items-center gap-2 ${results.netProfit >= 0 ? 'text-[#166534]' : 'text-[#B91C1C]'}`}>
                    {results.netProfit >= 0 ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
                    ₹{results.netProfit.toFixed(2)}
                  </div>
                </Card>

                <Card className={results.netMargin >= 0 ? 'border-l-4 border-l-[#166534]' : 'border-l-4 border-l-[#B91C1C]'}>
                  <div className="text-sm text-[#6B7280] mb-1">Net Margin</div>
                  <div className={`text-3xl font-bold ${results.netMargin >= 0 ? 'text-[#166534]' : 'text-[#B91C1C]'}`}>
                    {results.netMargin.toFixed(1)}%
                  </div>
                </Card>

                <Card className={results.roi >= 0 ? 'border-l-4 border-l-[#166534]' : 'border-l-4 border-l-[#B91C1C]'}>
                  <div className="text-sm text-[#6B7280] mb-1">ROI</div>
                  <div className={`text-3xl font-bold ${results.roi >= 0 ? 'text-[#166534]' : 'text-[#B91C1C]'}`}>
                    {results.roi.toFixed(1)}%
                  </div>
                </Card>
              </div>

              <Card>
                <h3 className="text-xl font-semibold text-[#0B0B0C] mb-4">
                  Detailed Fee Breakdown
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                    <span className="text-[#6B7280]">Selling Price</span>
                    <span className="font-semibold text-[#0B0B0C]">₹{inputs.sellingPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                    <span className="text-[#6B7280]">Referral Fee</span>
                    <span className="font-semibold text-[#B91C1C]">-₹{results.referralFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                    <span className="text-[#6B7280]">Closing Fee</span>
                    <span className="font-semibold text-[#B91C1C]">-₹{results.closingFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                    <span className="text-[#6B7280]">Shipping Fee</span>
                    <span className="font-semibold text-[#B91C1C]">-₹{results.shippingFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                    <span className="text-[#6B7280]">FBA Fee</span>
                    <span className="font-semibold text-[#B91C1C]">-₹{results.fbaFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                    <span className="text-[#6B7280]">GST Impact (18%)</span>
                    <span className="font-semibold text-[#B91C1C]">-₹{results.gstImpact.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-3 border-t-2 border-[#0F172A] mt-2">
                    <span className="font-semibold text-[#0B0B0C]">Total Fees</span>
                    <span className="font-bold text-[#B91C1C]">-₹{results.totalFees.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-3 bg-[#F8FAFC] px-4 rounded-[10px]">
                    <span className="font-semibold text-[#0B0B0C]">Settlement Amount</span>
                    <span className="font-bold text-[#0B0B0C]">₹{results.settlement.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                    <span className="text-[#6B7280]">Product Cost</span>
                    <span className="font-semibold text-[#B91C1C]">-₹{inputs.productCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-3 border-t-2 border-[#0F172A] mt-2">
                    <span className="font-bold text-[#0B0B0C]">Net Profit</span>
                    <span className={`font-bold text-xl ${results.netProfit >= 0 ? 'text-[#166534]' : 'text-[#B91C1C]'}`}>
                      ₹{results.netProfit.toFixed(2)}
                    </span>
                  </div>
                </div>
              </Card>

              <Card className="bg-[#F8FAFC]">
                <h3 className="text-lg font-semibold text-[#0B0B0C] mb-3">
                  Profitability Analysis
                </h3>
                <p className="text-[#6B7280] mb-4 leading-relaxed">
                  {results.netMargin >= 20 ? (
                    <>Your product shows strong profitability with a {results.netMargin.toFixed(1)}% net margin. This healthy margin provides adequate buffer for advertising spend, promotional discounts, and sustainable scaling on Amazon India.</>
                  ) : results.netMargin >= 10 ? (
                    <>Your margin of {results.netMargin.toFixed(1)}% is moderate. Consider optimizing product cost, increasing selling price, or choosing lighter packaging to improve profitability and create room for marketing spend.</>
                  ) : results.netMargin >= 0 ? (
                    <>Your margin of {results.netMargin.toFixed(1)}% is thin. Review your cost structure and pricing strategy carefully. This margin leaves minimal room for advertising and makes scaling difficult on Amazon.</>
                  ) : (
                    <>Your product is currently unprofitable with a {results.netMargin.toFixed(1)}% margin. You need to either reduce product costs significantly or increase your selling price to make this viable for Amazon India.</>
                  )}
                </p>
                <Link href="/contact">
                  <Button className="w-full">Get Free Profitability Audit</Button>
                </Link>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16">
        <div className="max-w-4xl mx-auto px-6">
          <article className="max-w-none">

            <div className="mb-14">
              <h2 className="text-3xl font-bold text-[#0B0B0C] mb-5">How to Use the Amazon India Profit Calculator</h2>
              <p className="text-[#374151] leading-relaxed mb-4">
                Our Amazon revenue calculator, India tool helps sellers optimize for margin per unit first, then volume. Using this amazon profit calculator, you can analyze different category selections and understand that choosing a 15% referral fee category over a 7% category is a permanent cost disadvantage on every unit you ever sell.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                The second lever is packaging engineering. A product at 490g pays ₹25 in FBA fees. At 510g it jumps a weight tier and pays ₹32. That ₹7 difference is ₹14,000 per month at 2,000 units — entirely avoidable with tighter packaging specs. Our amazon profit calculator FBA feature helps you calculate these exact fee differences before sourcing.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                Third, negotiate cost reduction into your supplier contract from the start. A 5% reduction at 3x volume, agreed upfront, delivers real margin improvement without changing your pricing or product at all.
              </p>
              <div className="bg-white border-l-4 border-[#0F172A] pl-5 py-3 my-6 rounded-r-lg">
                <p className="text-[#374151] font-medium">Before changing any variable, calculate its per-unit impact and multiply by monthly volume. Small improvements at scale become material profit lines.</p>
              </div>
            </div>

            <div className="mb-14">
              <h2 className="text-3xl font-bold text-[#0B0B0C] mb-5">Amazon India Fee Structure 2026 (FBA + Easy Ship)</h2>
              <p className="text-[#374151] leading-relaxed mb-4">
                Amazon India's fee structure in 2026 comprises three main components: referral fee, FBA/Easy Ship fee, and closing fee. Each is calculated separately and 18% GST is applied on top of all fees combined.
              </p>

              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-[#0B0B0C] mb-4">Amazon Referral Fee by Category</h3>
                <p className="text-[#374151] leading-relaxed mb-4">
                  Referral fees are a percentage of the selling price charged on every sale. Rates vary by category and are applied before any other deductions.
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse bg-white rounded-[12px] overflow-hidden shadow-sm border border-[#E5E7EB]">
                    <thead>
                      <tr className="bg-[#0F172A] text-white">
                        <th className="text-left px-5 py-3 font-semibold text-sm">Category</th>
                        <th className="text-left px-5 py-3 font-semibold text-sm">Referral Fee</th>
                        <th className="text-left px-5 py-3 font-semibold text-sm">Closing Fee</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['Electronics', '7%', '₹26'],
                        ['Mobile Accessories', '15%', '₹26'],
                        ['Home & Kitchen', '15%', '₹14'],
                        ['Fashion & Apparel', '15%', '₹14'],
                        ['Beauty & Personal Care', '13%', '₹14'],
                        ['Sports & Outdoors', '10%', '₹14'],
                        ['Toys & Games', '15%', '₹14'],
                        ['Grocery & Food', '4–9%', '₹6'],
                      ].map(([cat, ref, close], i) => (
                        <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'}>
                          <td className="px-5 py-3 text-[#374151] text-sm">{cat}</td>
                          <td className="px-5 py-3 text-[#374151] text-sm font-medium">{ref}</td>
                          <td className="px-5 py-3 text-[#374151] text-sm">{close}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-[#6B7280] mt-2">Updated April 2026 — Use calculator above for exact fee calculation</p>
              </div>

              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-[#0B0B0C] mb-4">FBA Fees India — Weight-Based Breakdown</h3>
                <p className="text-[#374151] leading-relaxed mb-4">
                  FBA fees are charged per unit based on product weight. Products under 500g pay approximately ₹25–35, 500g–1kg pays ₹35–50, and fees increase for heavier products. You can enter your exact weight on this FBA calculator India for precise calculation.
                </p>
              </div>

              <div className="mb-4">
                <h3 className="text-2xl font-semibold text-[#0B0B0C] mb-4">Closing Fee Structure</h3>
                <p className="text-[#374151] leading-relaxed mb-4">
                  Closing fees are flat per-order charges that vary by category. Electronics and Mobile Accessories carry a ₹26 closing fee per unit, while most other categories pay ₹14. Grocery and Food items have a lower ₹6 closing fee.
                </p>
              </div>
            </div>

            <div className="mb-14">
              <h2 className="text-3xl font-bold text-[#0B0B0C] mb-5">Hidden Costs the Amazon Profit Calculator Reveals</h2>
              <p className="text-[#374151] leading-relaxed mb-4">
                Amazon Seller Central only shows you platform fees whereas our amazon profit calculator india identifies the six hidden cost categories that silently compress your actual margin beyond what standard dashboards display. The Amazon India Profit Calculator breaks down FBA costs, GST impact, and return processing fees accurately.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                <strong className="text-[#0B0B0C]">Return processing costs.</strong> Fashion return rates run 10-20%. At 15% returns with a ₹60 processing fee on a ₹400 product, your effective cost per unit sold rises by ₹70+. That single variable can drop a 20% margin product into single digits.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                <strong className="text-[#0B0B0C]">Long-term storage fees.</strong> Inventory past 180 days in Amazon's warehouse incurs extra charges. Set a hard rule: no SKU stays beyond 120 days without a price change or promotional push. Use the amazon profit calculator FBA section to monitor how storage fees impact your profitability.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                <strong className="text-[#0B0B0C]">Inbound freight and prep.</strong> Delhi-to-Mumbai sourcing adds ₹15-30 per unit in freight. Labeling, bundling, and prep are additional. None of this appears in your Amazon dashboard, all of it belongs in your unit cost.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                <strong className="text-[#0B0B0C]">Account subscriptions.</strong> At 50 units/month, the ₹999 Professional plan costs ₹20 per unit. At 500 units it is ₹2. Low-volume sellers frequently ignore this fixed cost.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                <strong className="text-[#0B0B0C]">Coupons and deals.</strong> A 10% coupon on ₹999 costs ₹99.90 in revenue plus a ₹20-60 clip fee — ₹120-160 per redemption. Run these only when you have data showing rank lift that justifies the cost.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                <strong className="text-[#0B0B0C]">Working capital cost.</strong> Inventory funded at 18-24% annual interest carries a 3-4% financing cost per 60-day turn cycle. Most P&L models omit this entirely.
              </p>
            </div>

            <div className="mb-14">
              <h2 className="text-3xl font-bold text-[#0B0B0C] mb-5">Pricing Strategy Using Calculator Results</h2>
              <p className="text-[#374151] leading-relaxed mb-4">
                Profitable sellers use the amazon profit calculator to price based on unit economics, not competitor prices. Three strategic steps based on your calculator results-
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                <strong className="text-[#0B0B0C]">Step 1  Minimum viable price.</strong> Find the price at which you hit your target margin (25-30%) after all fees and product costs. If your product costs ₹350 and fees at ₹999 are ₹280, your net is ₹369, a 37% margin. That is your floor, do not sell below it.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                <strong className="text-[#0B0B0C]">Step 2  Competitive ceiling.</strong> Check the top 10 listings for your primary keyword. If the category median is ₹799 and your viable floor is ₹999, the market does not support your economics. Do not launch.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                <strong className="text-[#0B0B0C]">Step 3 Positioning gap.</strong> If the category runs ₹499-₹799, a ₹1,199 listing with clearly differentiated value such as better packaging, added accessory, a longer warranty often converts well because it stands apart from commodity competition.
              </p>
              <div className="bg-white border-l-4 border-[#0F172A] pl-5 py-3 my-6 rounded-r-lg">
                <p className="text-[#374151] font-medium">Never compete on price without a structural cost advantage. It is a race to zero margin.</p>
              </div>
            </div>

            <div className="mb-14">
              <h2 className="text-3xl font-bold text-[#0B0B0C] mb-5">Real Profit Margin Benchmarks by Category</h2>
              <p className="text-[#374151] leading-relaxed mb-4">
                These are real-world benchmarks, not theoretical. Referral fee rates, return rates, and competitive density all vary and all affect your actual margin. You can use the Amazon Calculator to determine your exact benchmarks.
              </p>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-[#0B0B0C] mb-3">Electronics (7% Referral Fee)</h3>
                <p className="text-[#374151] leading-relaxed">
                  Net margins of 15-25% are achievable, but 5-8% return rates and brand competition compress real profitability. Independent sellers fare best in accessories and peripherals, not core devices.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-[#0B0B0C] mb-3">Home &amp; Kitchen (15% Referral Fee)</h3>
                <p className="text-[#374151] leading-relaxed">
                  One of the strongest categories for independent sellers. Net margins of 25-40% are common for differentiated products. Return rates are low (2-4%) and the category is fragmented enough for new entrants to compete.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-[#0B0B0C] mb-3">Fashion &amp; Apparel (15% Referral Fee)</h3>
                <p className="text-[#374151] leading-relaxed">
                  Deceptively difficult. A 30% gross margin before returns can shrink to under 15% after return costs at 10-20% return rates. Succeed here by focusing on size-standardized, low-return-risk products.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-[#0B0B0C] mb-3">Beauty &amp; Personal Care (13% Referral Fee)</h3>
                <p className="text-[#374151] leading-relaxed">
                  Margins of 25-35% are realistic but require compliance investment (BIS, CDSCO). The category rewards brand loyalty — repeat buyers reduce advertising dependency over time.
                </p>
              </div>
            </div>

            <div className="mb-14">
              <h2 className="text-3xl font-bold text-[#0B0B0C] mb-5">Profit vs Revenue Thinking — The Mistake Most Sellers Make</h2>
              <p className="text-[#374151] leading-relaxed mb-4">
                Revenue tells you how busy you are. Profit tells you whether the business is viable. Conflating the two is the most common and most damaging mistake in marketplace selling.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                Seller A does ₹50 lakh/month at 8% margin with ₹4 lakh profit. Seller B does ₹20 lakh/month at 25% margin with ₹5 lakh profit. Seller B earns more, carries less inventory risk, and operates with far less working capital strain.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                Amazon accelerates the revenue trap. Volume drives rank, rank drives volume and the feedback loop pushes sellers to chase GMV at the expense of margin. The business feels healthy until the cash flow statement says otherwise.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                Before increasing ad spend to grow volume, confirm that each incremental unit at your current ACoS generates positive cash flow. If it does not, fix the unit economics first.
              </p>
              <div className="bg-white border-l-4 border-[#0F172A] pl-5 py-3 my-6 rounded-r-lg">
                <p className="text-[#374151] font-medium">The right growth metric is monthly net profit per SKU — not GMV. Build dashboards around what actually matters.</p>
              </div>
            </div>

            <div className="mb-14">
              <h2 className="text-3xl font-bold text-[#0B0B0C] mb-5">Advertising (ACoS) Impact on Amazon Profit</h2>
              <p className="text-[#374151] leading-relaxed mb-4">
                Amazon has shifted toward paid visibility. For most categories, advertising is not optional, it is a cost of doing business that belongs in your unit economics from day one. The amazon FBA calculator, India helps you factor advertising costs accurately into profitability planning.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                Your breakeven ACoS equals your net margin percentage. At 28% pre-ad margin, you break even on advertising at 28% ACoS. Every point below that is profit. Every point above is a loss. Calculate your exact breakeven with the Amazon India Profit Calculator before you set a single bid.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                ACoS alone is incomplete, Amazon attributes sales to the last ad click and can overstate efficiency. Use TACoS (total ad spend divided by total revenue, organic + paid) for a more accurate picture. Target TACoS of 8-12% in established categories.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                Practical shortcut: if your product sells at ₹1,200 with ₹240 of margin (20%), your maximum viable ad spend per unit is ₹240. Divide by your average click-to-conversion rate to find your maximum cost-per-click. This grounds your bid strategy in unit economics rather than arbitrary budget targets.
              </p>
            </div>

            <div className="mb-14">
              <h2 className="text-3xl font-bold text-[#0B0B0C] mb-5">Master Unit Economics with Amazon Profit Calculator India</h2>
              <p className="text-[#374151] leading-relaxed mb-4">
                Unit economics means understanding every cost and revenue element tied to selling exactly one unit. Our amazon calculator for seller breaks down these layers precisely. Every pricing, advertising, and scaling decision should flow from your calculator results and this model.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                <strong className="text-[#0B0B0C]">Layer 1 — Gross revenue:</strong> Your selling price on Amazon.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                <strong className="text-[#0B0B0C]">Layer 2 — Platform costs:</strong> Referral fee, closing fee, FBA fee, shipping fee, and 18% GST on all of those. Our amazon profit calculator india tool handles layer two precisely. The result is your settlement amount.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                <strong className="text-[#0B0B0C]">Layer 3 — Product costs:</strong> Manufacturing, packaging, QC, inbound freight, and a return reserve. Return reserve = return rate × return processing cost. At 5% returns and ₹80 per return, reserve = ₹4 per unit sold.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                <strong className="text-[#0B0B0C]">Layer 4 — Marketing and overhead:</strong> Average ad spend per unit sold (total ad spend ÷ total units) plus proportional account fees. This is where most models break down, sellers calculate product-level profitability and exclude the costs that fund visibility.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                Subtract all four layers from selling price,that is your true net profit per unit. Multiply by monthly volume to get net profit by SKU and build this for every product you sell.
              </p>
            </div>

            <div className="mb-6">
              <h2 className="text-3xl font-bold text-[#0B0B0C] mb-5">Scale Safely Using Amazon Profit Calculator Data</h2>
              <p className="text-[#374151] leading-relaxed mb-4">
                Scaling without margin destruction requires discipline across three areas.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                <strong className="text-[#0B0B0C]">Cost management.</strong> Volume should reduce per-unit product cost through supplier negotiations, it should not increase your per-unit fee burden. If FBA fees grow faster than revenue as you scale, packaging or product mix has drifted. Find it and fix it.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                <strong className="text-[#0B0B0C]">Inventory management.</strong> Overstocking is the fastest way to destroy margin at scale. Keep no more than 60 days of forward stock until you have six months of velocity data. Doubling an inventory order to chase growth and then sitting on unsold stock with accumulating storage fees  can be prevented.
              </p>
              <p className="text-[#374151] leading-relaxed mb-4">
                <strong className="text-[#0B0B0C]">Channel diversification.</strong> At scale, Amazon's advertising costs constrain growth. Sellers who preserve margin build demand outside Amazon such as websites, WhatsApp Commerce, social media and treat Amazon as one channel among several. Every direct sale removes a 15-20% fee load. That recovered margin funds further growth without increasing ad dependency.
              </p>
              <div className="bg-white border-l-4 border-[#0F172A] pl-5 py-3 my-6 rounded-r-lg">
                <p className="text-[#374151] font-medium">Never scale broken unit economics. Scaling amplifies both the good and the bad. If you are losing at 100 units/month, you will lose faster at 1,000.</p>
              </div>
            </div>

          </article>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#0B0B0C] mb-8">
            Frequently Asked Questions
          </h2>

          <FAQ items={faqItems} />
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-12">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-semibold text-[#0B0B0C] mb-6">
            Related Calculators
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/calculators/flipkart-seller-fee-calculator" className="flex items-center justify-between px-6 py-4 bg-white border border-[#E5E7EB] rounded-[12px] hover:shadow-md transition-shadow">
              <span className="font-semibold text-[#0B0B0C]">Flipkart Seller Fee Calculator</span>
              <ArrowRight size={20} className="text-[#6B7280]" />
            </Link>
            <Link href="/marketplace-comparison-tools/fba-vs-easy-ship-profit-calculator" className="flex items-center justify-between px-6 py-4 bg-white border border-[#E5E7EB] rounded-[12px] hover:shadow-md transition-shadow">
              <span className="font-semibold text-[#0B0B0C]">FBA vs Easy Ship Calculator</span>
              <ArrowRight size={20} className="text-[#6B7280]" />
            </Link>
            <Link href="/marketplace-comparison-tools/amazon-vs-flipkart-profit-calculator" className="flex items-center justify-between px-6 py-4 bg-white border border-[#E5E7EB] rounded-[12px] hover:shadow-md transition-shadow">
              <span className="font-semibold text-[#0B0B0C]">Amazon vs Flipkart Profit Calculator</span>
              <ArrowRight size={20} className="text-[#6B7280]" />
            </Link>
            <Link href="/calculators/amazon-acos-calculator" className="flex items-center justify-between px-6 py-4 bg-white border border-[#E5E7EB] rounded-[12px] hover:shadow-md transition-shadow">
              <span className="font-semibold text-[#0B0B0C]">Amazon ACoS Calculator</span>
              <ArrowRight size={20} className="text-[#6B7280]" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
