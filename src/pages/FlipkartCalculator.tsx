import { useState } from 'react';
import { ArrowRight, TrendingUp, TrendingDown, Info } from 'lucide-react';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { Button } from '../components/Button';
import { Breadcrumb } from '../components/Breadcrumb';
import { FAQ } from '../components/FAQ';
import { SEOHead } from '../components/SEOHead';
import { Link } from '../router';
import { calculateFlipkartProfit, FlipkartInputs } from '../utils/calculators';

const FLIPKART_CATEGORIES = [
  { value: 'Electronics', label: 'Electronics (5.5%)' },
  { value: 'Mobile Phones', label: 'Mobile Phones (3%)' },
  { value: 'Large Appliances', label: 'Large Appliances (4%)' },
  { value: 'Fashion', label: 'Fashion (13%)' },
  { value: 'Footwear', label: 'Footwear (12%)' },
  { value: 'Home & Furniture', label: 'Home & Furniture (11%)' },
  { value: 'Beauty & Personal Care', label: 'Beauty & Personal Care (12%)' },
  { value: 'Books & Media', label: 'Books & Media (10%)' },
  { value: 'Toys & Baby', label: 'Toys & Baby (10%)' },
  { value: 'Sports & Fitness', label: 'Sports & Fitness (9%)' },
  { value: 'Groceries', label: 'Groceries (6%)' },
  { value: 'Automotive', label: 'Automotive (7%)' },
];

function ResultCard({ label, value, positive, isPercent = false }: { label: string; value: number; positive?: boolean; isPercent?: boolean }) {
  const color = positive === undefined ? 'text-[#0B1F33]' : positive ? 'text-[#166534]' : 'text-[#B91C1C]';
  const border = positive === undefined ? '' : positive ? 'border-l-4 border-l-[#166534]' : 'border-l-4 border-l-[#B91C1C]';
  return (
    <Card className={border}>
      <div className="text-sm text-[#6B7280] mb-1 font-500">{label}</div>
      <div className={`text-2xl font-800 flex items-center gap-2 ${color}`}>
        {positive !== undefined && (positive ? <TrendingUp size={20} /> : <TrendingDown size={20} />)}
        {isPercent ? `${value.toFixed(1)}%` : `₹${value.toFixed(2)}`}
      </div>
    </Card>
  );
}

function FeeRow({ label, value, tooltip, bold = false }: { label: string; value: number; tooltip?: string; bold?: boolean }) {
  return (
    <div className={`flex justify-between items-center py-2 border-b border-[#E5E7EB] ${bold ? 'border-t-2 border-t-[#0F172A] mt-1' : ''}`}>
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
      <span className={`font-600 ${bold ? 'text-[#0B1F33] text-lg' : 'text-[#B91C1C]'}`}>
        {value === 0 ? '₹0.00' : `-₹${value.toFixed(2)}`}
      </span>
    </div>
  );
}

export function FlipkartCalculator() {
  const [inputs, setInputs] = useState<FlipkartInputs>({
    sellingPrice: 999,
    productCost: 450,
    category: 'Fashion',
    weight: 0.5,
    sellerTier: 'Standard',
    fulfillmentType: 'Flipkart Fulfillment',
    shippingZone: 'Zonal',
    gstRate: 18,
    returnRate: 5,
  });

  const results = calculateFlipkartProfit(inputs);

  const update = (key: keyof FlipkartInputs, value: string | number) =>
    setInputs(prev => ({ ...prev, [key]: value }));

  const faqItems = [
    {
      question: 'How are Flipkart seller charges calculated in India?',
      answer: 'Flipkart seller charges include four components: commission fee (3–13% by category with tier discounts), fixed fee (per-order based on price tier), collection fee (payment processing, ₹15–35), and shipping charges (weight and zone based). All components attract 18% GST. This Flipkart calculator adds all four automatically so you see your true net margin.'
    },
    {
      question: 'What is the Flipkart commission fee and how does it differ by category?',
      answer: 'The Flipkart commission fee ranges from 3% (mobile phones) to 13% (fashion). Electronics are 5.5%, groceries 6%, home & furniture 11%, beauty 12%. Gold seller tier gets 10% off commission rates; Silver tier gets 5% off. See the full Flipkart commission fee chart section above for the complete breakdown.'
    },
    {
      question: 'What is Flipkart fixed fee and collection fee?',
      answer: 'Fixed fee is a flat per-order charge based on selling price tier — typically ₹20 to ₹50. Collection fee is the payment gateway processing charge ranging from ₹15 to ₹35. Together they form a significant portion of total Flipkart seller charges, especially for products priced below ₹500.'
    },
    {
      question: 'What are Flipkart shipping charges for sellers?',
      answer: 'Flipkart seller shipping charges are calculated by product weight and delivery zone — local, zonal, or national. Flipkart Fulfillment (FF) charges are bundled into the fee structure. Self Ship charges depend on your courier partner. Use the Flipkart fee calculator above to model both options.'
    },
    {
      question: 'What is a good profit margin for Flipkart sellers?',
      answer: '20–25% net margin is healthy for Flipkart sellers. Below 15% leaves very little room for returns, advertising, and price competition. Use this Flipkart profit calculator to stress-test your margins before launching any product on the platform.'
    },
    {
      question: 'How do Flipkart seller return charges affect profitability?',
      answer: 'Flipkart seller return charges include reverse logistics cost and potential product damage. High-return categories like fashion can see 15–25% return rates, significantly impacting net margin. Enter your expected return rate in this Flipkart margin calculator to get a realistic profit estimate.'
    },
    {
      question: 'Does GST apply to Flipkart seller fees?',
      answer: 'Yes — all Flipkart seller charges attract 18% GST. GST-registered sellers can claim this back as Input Tax Credit (ITC); unregistered sellers absorb it as a direct cost. This Flipkart fee calculator models the GST impact in the complete breakdown so nothing is hidden.'
    },
    {
      question: 'How does seller tier affect Flipkart fees?',
      answer: 'Gold tier Flipkart sellers receive a 10% discount on commission fees; Silver tier gets 5% off. At high order volumes this meaningfully improves net margin. Select your seller tier in this Flipkart seller commission calculator to see the exact rupee impact on your profitability.'
    },
  ];

  return (
    <>
      <SEOHead
        title="Flipkart Seller Fee Calculator — Commission, Shipping & Profit 2026"
        description="Free Flipkart seller fee calculator. Calculate commission fee, fixed fee, collection fee, shipping charges, GST impact & net profit instantly. Updated 2026."
        ogTitle="Flipkart Seller Fee Calculator — Commission, Shipping & Profit 2026"
        ogDescription="Calculate your exact Flipkart seller charges — commission, fixed fee, collection fee, shipping & GST impact. Free profit calculator for Indian sellers. Updated 2026."
        canonical="https://ecomgrow.in/calculators/flipkart-seller-fee-calculator"
        keywords="flipkart calculator, flipkart seller charges, seller commission calculator, flipkart profit calculator, flipkart fee calculator, flipkart shipping charges, flipkart commission fee chart, flipkart margin calculator"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Flipkart Seller Fee & Margin Calculator',
            description: 'Calculate Flipkart seller charges including commission fee, fixed fee, collection fee, shipping charges and GST impact for Indian sellers',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
            url: 'https://ecomgrow.in/calculators/flipkart-seller-fee-calculator',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'How are Flipkart seller charges calculated in India?',
                acceptedAnswer: { '@type': 'Answer', text: 'Flipkart seller charges include commission fee (3–13% by category), fixed fee (per order), collection fee (₹15–35), and shipping charges (weight and zone based). All fees attract 18% GST.' },
              },
              {
                '@type': 'Question',
                name: 'What are Flipkart shipping charges for sellers?',
                acceptedAnswer: { '@type': 'Answer', text: 'Flipkart seller shipping charges are calculated by product weight and delivery zone — local, zonal, or national. FF and Self Ship have different charge structures.' },
              },
              {
                '@type': 'Question',
                name: 'What is a good profit margin for Flipkart sellers?',
                acceptedAnswer: { '@type': 'Answer', text: '20–25% net margin is healthy for Flipkart sellers. Below 15% leaves little room for returns, ads, or price competition.' },
              },
              {
                '@type': 'Question',
                name: 'Does GST apply to Flipkart seller fees?',
                acceptedAnswer: { '@type': 'Answer', text: 'Yes — all Flipkart seller charges attract 18% GST. GST-registered sellers can claim Input Tax Credit (ITC); unregistered sellers absorb it as a direct cost.' },
              },
              {
                '@type': 'Question',
                name: 'How do Flipkart seller return charges affect profitability?',
                acceptedAnswer: { '@type': 'Answer', text: 'Flipkart seller return charges include reverse logistics and product damage costs. Fashion categories can see 15–25% return rates, significantly impacting net margin.' },
              },
            ],
          },
        ]}
      />

      <section className="bg-[#F8FAFC] py-8 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6">
          <Breadcrumb items={[
            { label: 'Calculators', href: '/calculators' },
            { label: 'Flipkart Fee Calculator', href: '/calculators/flipkart-seller-fee-calculator' }
          ]} />
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#047BD5]/10 flex items-center justify-center flex-shrink-0 mt-1">
              <span className="text-[#047BD5] font-800 text-lg">F</span>
            </div>
            <div>
              <h1 className="text-4xl lg:text-5xl font-800 text-[#0B1F33] mb-3 leading-tight">
                Flipkart Seller Fee &amp; Margin Calculator — Commission, Shipping &amp; Profit
              </h1>
              <p className="text-lg text-[#4B5563] max-w-3xl leading-relaxed">
                Calculate your exact Flipkart seller charges — commission fee, fixed fee, collection fee, shipping charges, and return costs. Full GST impact included. Built for Indian D2C sellers and Flipkart marketplace sellers in 2026.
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
                <h2 className="text-xl font-700 text-[#0B1F33] mb-5">Product & Pricing Details</h2>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Selling Price (₹)" type="number" value={inputs.sellingPrice}
                    onChange={v => update('sellingPrice', Number(v))} suffix="₹" />
                  <Input label="Product Cost (₹)" type="number" value={inputs.productCost}
                    onChange={v => update('productCost', Number(v))} suffix="₹" />
                </div>
                <Select label="Category" value={inputs.category}
                  onChange={v => update('category', v)} options={FLIPKART_CATEGORIES} />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Weight (kg)" type="number" value={inputs.weight}
                    onChange={v => update('weight', Number(v))} suffix="kg" />
                  <div>
                    <Select label="Seller Tier" value={inputs.sellerTier}
                      onChange={v => update('sellerTier', v as FlipkartInputs['sellerTier'])}
                      options={[
                        { value: 'Gold', label: 'Gold (10% discount)' },
                        { value: 'Silver', label: 'Silver (5% discount)' },
                        { value: 'Standard', label: 'Standard' },
                      ]} />
                    <p className="text-xs text-gray-500 mt-1">Gold/Silver tiers reduce your Flipkart commission fee</p>
                  </div>
                </div>
              </Card>

              <Card>
                <h2 className="text-xl font-700 text-[#0B1F33] mb-5">Fulfillment & Shipping</h2>
                <div>
                  <Select label="Fulfillment Type" value={inputs.fulfillmentType}
                    onChange={v => update('fulfillmentType', v as FlipkartInputs['fulfillmentType'])}
                    options={[
                      { value: 'Flipkart Fulfillment', label: 'Flipkart Fulfillment (FF)' },
                      { value: 'Self Ship', label: 'Self Ship' },
                    ]} />
                  <p className="text-xs text-gray-500 mt-1 mb-4">FF includes Flipkart shipping charges in the fee structure</p>
                </div>
                <Select label="Shipping Zone" value={inputs.shippingZone}
                  onChange={v => update('shippingZone', v as FlipkartInputs['shippingZone'])}
                  options={[
                    { value: 'Local', label: 'Local (same city)' },
                    { value: 'Zonal', label: 'Zonal (same region)' },
                    { value: 'National', label: 'National (pan India)' },
                  ]} />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="GST Rate (%)" type="number" value={inputs.gstRate}
                    onChange={v => update('gstRate', Number(v))} suffix="%" />
                  <Input label="Return Rate (%)" type="number" value={inputs.returnRate}
                    onChange={v => update('returnRate', Number(v))} suffix="%" />
                </div>
              </Card>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <ResultCard label="Net Revenue" value={results.netRevenue} positive={results.netRevenue >= 0} />
                <ResultCard label="Net Profit" value={results.netProfit} positive={results.netProfit >= 0} />
                <ResultCard label="Net Margin" value={results.netMargin} positive={results.netMargin >= 0} isPercent />
                <ResultCard label="ROI" value={results.roi} positive={results.roi >= 0} isPercent />
              </div>

              <Card>
                <h3 className="text-lg font-700 text-[#0B1F33] mb-4">Complete Fee Breakdown</h3>
                <div className="space-y-0">
                  <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                    <span className="text-[#6B7280] text-sm">Selling Price</span>
                    <span className="font-600 text-[#0B1F33]">₹{inputs.sellingPrice.toFixed(2)}</span>
                  </div>
                  <FeeRow label="Commission Fee" value={results.commissionFee}
                    tooltip="Flipkart seller commission — category % of selling price, reduced for Gold/Silver seller tiers" />
                  <FeeRow label="Fixed Fee" value={results.fixedFee}
                    tooltip="Fixed charge per order based on selling price tier." />
                  <FeeRow label="Collection Fee" value={results.collectionFee}
                    tooltip="Payment processing fee based on order value." />
                  <FeeRow label="Shipping Fee" value={results.shippingFee}
                    tooltip="Flipkart seller shipping charges based on product weight and delivery zone (local/zonal/national)" />
                  <FeeRow label={`GST on Fees (${inputs.gstRate}%)`} value={results.gstOnFees}
                    tooltip="GST charged on all seller fees. GST-registered sellers can claim ITC." />
                  <FeeRow label="Return Cost (estimated)" value={results.returnCost}
                    tooltip="Estimated reverse logistics and product damage cost based on your return rate." />
                  <FeeRow label="Total Fees" value={results.totalFees} bold />
                  <div className="flex justify-between py-3 bg-[#F0F4F8] px-4 rounded-lg mt-2">
                    <span className="font-600 text-[#0B1F33]">Net Revenue</span>
                    <span className="font-700 text-[#0B1F33]">₹{results.netRevenue.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                    <span className="text-[#6B7280] text-sm">Product Cost</span>
                    <span className="font-600 text-[#B91C1C]">-₹{inputs.productCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-3 border-t-2 border-[#0F172A] mt-1">
                    <span className="font-700 text-[#0B1F33]">Net Profit</span>
                    <span className={`font-800 text-xl ${results.netProfit >= 0 ? 'text-[#166534]' : 'text-[#B91C1C]'}`}>
                      ₹{results.netProfit.toFixed(2)}
                    </span>
                  </div>
                </div>
              </Card>

              <Card className="bg-[#F8FAFC]">
                <h3 className="text-base font-700 text-[#0B1F33] mb-2">Margin Health Analysis</h3>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-3 h-3 rounded-full ${results.netMargin >= 20 ? 'bg-[#166534]' : results.netMargin >= 12 ? 'bg-[#D97706]' : 'bg-[#B91C1C]'}`} />
                  <span className="text-sm font-600 text-[#0B1F33]">
                    {results.netMargin >= 20 ? 'Strong – ready to scale' : results.netMargin >= 12 ? 'Moderate – optimize before scaling' : 'Thin – requires repricing or cost reduction'}
                  </span>
                </div>
                <p className="text-[#6B7280] text-sm leading-relaxed mb-4">
                  {results.netMargin >= 20
                    ? `Your ${results.netMargin.toFixed(1)}% margin on Flipkart is healthy. You have room for advertising spend and promotional campaigns while maintaining profitability at scale.`
                    : results.netMargin >= 12
                    ? `Your ${results.netMargin.toFixed(1)}% margin is workable but tight. Consider increasing selling price, reducing product cost, or switching to a lighter SKU to improve buffer for ad spend.`
                    : `Your ${results.netMargin.toFixed(1)}% margin is critically low. Review your product cost, consider a higher price point, or evaluate if Flipkart is the right channel for this SKU.`}
                </p>
                <Link href="/contact"><Button className="w-full">Get a Free Profit Audit</Button></Link>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16">
        <div className="max-w-4xl mx-auto px-6">
          <article>
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-5">Flipkart Seller Charges &amp; Fee Structure Explained (2026)</h2>
            <p className="text-[#4B5563] leading-relaxed mb-5">
              The Flipkart fee calculator helps Indian D2C brands understand their complete cost structure before setting a selling price. Flipkart seller charges include four main components: commission fee, fixed fee, collection fee, and shipping charges; all of which have 18% GST. Many sellers only focus on commission while ignoring how fixed and collection fees erode margins on low to mid-priced products. A product at ₹599 in the Fashion category can carry a 25–35% total fee burden before product cost, making a reliable Flipkart profit calculator essential for sustainable selling. This tool gives you full transparency on every Flipkart seller charge so you can price confidently from day one.
            </p>

            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4">Flipkart Commission Fee Chart by Category (2026)</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              The Flipkart commission fee chart varies significantly by category. Mobile phones carry the lowest rate at 3%, electronics at 5.5%, large appliances at 4%, and groceries at 6%. Mid-range Flipkart seller charges for commission apply to automotive (7%), sports &amp; fitness (9%), toys &amp; baby (10%), books &amp; media (10%), and home &amp; furniture (11%). The highest rates are footwear (12%), beauty &amp; personal care (12%), and fashion (13%). Flipkart's seller tier program reduces these rates, gold sellers get 10% off commission, Silver sellers get 5% off. Your Flipkart seller commission calculator results automatically reflect your tier discount. Maintaining strong seller metrics directly improves net profit.
            </p>

            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4">Flipkart Fixed Fee, Collection Fee &amp; Seller Charges Breakdown</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              Fixed fee and collection fee are the most overlooked Flipkart seller charges yet they are brutal on lower-priced products. For a ₹299 product, fixed fee (₹20) plus collection fee (₹15) equals ₹35, which is 11.7% of selling price before commission even applies. The collection fee covers payment gateway processing and ranges from ₹15 to ₹35 based on order value. Combined with 18% GST on all Flipkart seller fees, a ₹499 fashion product can carry ₹120–150 in total marketplace charges. Use this Flipkart calculator to model the complete charge structure before finalising your price.
            </p>

            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4">Flipkart Shipping Charges: Fulfillment vs Self Ship — Which Wins?</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              Flipkart seller shipping charges differ significantly between Flipkart Fulfillment (FF) and Self Ship. FF delivers better listing visibility via the Flipkart Assured badge, typically lifting conversion by 15–25% but requires advance inventory at Flipkart warehouses and incurs storage fees for slow-moving SKUs. Self Ship avoids Flipkart delivery charges for warehousing but usually converts lower. For seasonal products, high-margin items, or low-volume SKUs, Self Ship often delivers better net profitability. For fast-moving goods with consistent demand, FF is the stronger growth option. Use this Flipkart selling calculator to compare both fulfillment types before deciding.
            </p>

            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4">GST on Flipkart Seller Fees — What Actually Hits Your Margin</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              All Flipkart seller charges attract 18% GST. For GST-registered sellers, this is fully recoverable as Input Tax Credit (ITC) and does not hit net margin. For sellers below the GST threshold or those with GST-exempt products, this 18% on fees adds 2–5% of selling price directly to cost. Product-level GST collected from buyers is entirely separate. What this Flipkart margin calculator models is the GST on marketplace fees, a seller-side cost that is commonly missed in rough margin calculations. Always keep input and output GST clearly separated in your accounts.
            </p>

            <h2 className="text-2xl font-700 text-[#0B1F33] mb-4">Flipkart Pricing Strategy for Healthy Profit Margins</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              Sustainable Flipkart selling starts with working backwards from your target margin. Use this Flipkart seller profit calculator to find your minimum viable price: set your target net margin (20–25% recommended), add your product cost, then add total Flipkart seller charges from the calculator. Compare the result against the competitive price range on Flipkart. If market price does not support your minimum, the product may not be viable without cost restructuring. Reserve 8–15% of selling price for Flipkart Ads if you plan paid campaigns. Brands pricing for 30%+ gross margin before Flipkart fees have the strongest ability to scale profitably through paid promotion.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-8">Frequently Asked Questions — Flipkart Seller Charges &amp; Calculator</h2>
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
            <Link href="/calculators/meesho-profit-calculator" className="flex items-center justify-between px-6 py-4 bg-white border border-[#E5E7EB] rounded-xl hover:shadow-md transition-shadow">
              <span className="font-600 text-[#0B1F33]">Meesho Profit Calculator</span>
              <ArrowRight size={18} className="text-[#6B7280]" />
            </Link>
            <Link href="/calculators/amazon-global-calculator" className="flex items-center justify-between px-6 py-4 bg-white border border-[#E5E7EB] rounded-xl hover:shadow-md transition-shadow">
              <span className="font-600 text-[#0B1F33]">Amazon Global Calculator</span>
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
