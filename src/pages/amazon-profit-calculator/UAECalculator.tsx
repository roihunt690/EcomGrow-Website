import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { Link } from '../../router';
import { AmazonCountryCalculator } from '../../components/AmazonCountryCalculator';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import { ArrowRight, CheckCircle, AlertTriangle, TrendingUp, Globe, Calculator, FileText, BarChart2 } from 'lucide-react';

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
    question: 'How does VAT work for Amazon UAE sellers?',
    answer: 'The UAE introduced a 5% VAT in January 2018. It is the lowest VAT rate among all major Amazon marketplaces. UAE consumer prices are usually shown excluding VAT, with tax added at checkout. Sellers with UAE annual revenue above AED 375,000 must register for VAT with the Federal Tax Authority (FTA). Amazon UAE collects and remits VAT on behalf of overseas sellers under marketplace facilitator rules. This means most international sellers do not need to handle UAE VAT directly.'
  },
  {
    question: 'What are Amazon UAE FBA fees?',
    answer: 'Amazon UAE FBA fees are charged in AED. Small standard items typically cost AED 11 to AED 15 per unit. Medium items range from AED 15 to AED 22, and large items can be AED 22 to AED 40 depending on weight and dimensions. UAE FBA fees are higher in USD terms than US or EU fees due to Gulf region logistics costs. However, UAE selling prices are also higher, which keeps margins healthy for well-priced products.'
  },
  {
    question: 'What import duties apply for selling on Amazon UAE?',
    answer: 'The UAE charges a standard 5% customs duty on most imported goods. The UAE is part of the GCC Customs Union, which means the same tariff applies across UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, and Oman. Some categories have 0% duty such as certain food products and pharmaceuticals. Others like tobacco and alcohol have much higher duty rates. Import duty is calculated on the CIF value, meaning cost plus insurance plus freight, and must be included in your landed cost calculation before pricing.'
  },
  {
    question: 'What are the advantages of selling on Amazon UAE?',
    answer: 'Amazon UAE offers several strong advantages. UAE consumers have high purchasing power with a GDP per capita of around USD 50,000. The VAT rate is only 5%, which is the lowest among major Amazon marketplaces. There is no personal income tax in the UAE, meaning all seller profit is take-home income. Competition is lower than US or EU markets in many categories. The AED is pegged to the USD, which removes currency risk for USD-based sellers. UAE consumers also value brand quality and are less price-sensitive than most other global markets.'
  },
  {
    question: 'What are product compliance requirements for Amazon UAE?',
    answer: 'UAE requires ESMA certification for many product categories including electronics, electrical appliances, and certain food products. Electronics must carry the UAE and GCC conformity mark. Cosmetics require registration with UAE authorities through the CPNP system. Food products may require MoHAP approval for any health claims. Arabic language labeling is required for food, cosmetics, and several consumer product categories sold in the UAE. Always check current ESMA and MoHAP requirements before sending inventory to Amazon UAE.'
  },
  {
    question: 'Which categories perform best on Amazon UAE?',
    answer: 'Consumer electronics perform well because high-income UAE consumers upgrade devices regularly. Premium beauty and skincare is strong due to a well-established beauty culture in the Gulf. Home and furniture spending is high, driven by large residential expenditures. Health and wellness products and sportswear also perform well. Premium and mid-premium pricing works better in UAE than in most other markets. Products that would be too expensive for Western or South Asian markets can find strong demand among UAE consumers.'
  },
  {
    question: 'Can I sell on both Amazon UAE and Amazon Saudi Arabia simultaneously?',
    answer: 'Yes. Amazon\'s Middle East unified Seller Central account allows you to manage both UAE on amazon.ae and Saudi Arabia on amazon.sa from one dashboard. However, each country has separate VAT registration requirements, separate product compliance certifications, and potentially different inventory planning. Most sellers start with UAE first because of its stronger logistics infrastructure, then add Saudi Arabia as a natural expansion step once UAE operations are stable.'
  },
  {
    question: 'What is the AED USD exchange rate risk for Amazon UAE?',
    answer: 'The UAE Dirham is pegged to the USD at a fixed rate of 3.6725 AED per USD. This peg has been in place since 1997 and is considered one of the most stable currency arrangements in the world. For USD-based sellers this eliminates exchange rate risk entirely. For EUR or GBP-based sellers, USD/EUR and USD/GBP exchange rate movements apply indirectly through the USD peg. Compared to currencies like the Australian dollar, Japanese yen, or Brazilian real, the AED is exceptionally stable for international sellers.'
  },
];

const REFERRAL_FEES = [
  { category: 'Electronics', rate: '8%' },
  { category: 'Fashion & Apparel', rate: '15%' },
  { category: 'Home & Kitchen', rate: '15%' },
  { category: 'Beauty & Personal Care', rate: '8%' },
  { category: 'Books', rate: '15%' },
  { category: 'Toys & Games', rate: '15%' },
  { category: 'Health & Wellness', rate: '8%' },
  { category: 'Sports & Outdoors', rate: '15%' },
  { category: 'Grocery & Food', rate: '8%' },
  { category: 'Automotive', rate: '12%' },
];

const COMMON_MISTAKES = [
  { title: 'Ignoring VAT entirely', desc: 'Even at 5%, VAT on a AED 99 product is AED 4.95. Multiply across thousands of units and this becomes a significant cost that cuts directly into margin.' },
  { title: 'Forgetting advertising spend', desc: 'Many sellers calculate profit without including their Amazon PPC spend. Advertising cost per unit must be part of your profitability model before you scale.' },
  { title: 'Not accounting for returns', desc: 'Even a 3% return rate adds a real cost per unit. Returns involve FBA processing fees and often unsellable inventory that never recovers its full value.' },
  { title: 'Using wrong referral fee percentage', desc: 'Referral fees vary by category. Electronics is 8% while Fashion is 15%. Using the wrong rate gives you a false profit figure that leads to bad pricing decisions.' },
  { title: 'Ignoring shipping to warehouse', desc: 'The cost of getting your product from factory to Amazon UAE fulfillment center must be included in your unit economics. Many sellers forget this until they run out of cash.' },
  { title: 'Assuming revenue equals profit', desc: 'A product selling for AED 99 does not give you AED 99 in profit. After all fees, VAT, product cost, shipping, and ads, your net might be AED 15 to AED 25 on a well-optimized product.' },
  { title: 'Pricing too low without checking margin', desc: 'Competitive pricing feels smart but pricing below the margin threshold destroys the business. Use this calculator to find your floor price before listing.' },
];

const RELATED_TOOLS = [
  { label: 'Amazon Saudi Arabia Profit Calculator', href: '/amazon-profit-calculator/saudi-arabia', desc: 'Calculate fees and margin for amazon.sa with 15% VAT.' },
  { label: 'Amazon Global Profit Calculator Hub', href: '/amazon-profit-calculator', desc: 'Compare profit across 15 Amazon marketplaces worldwide.' },
  { label: 'Amazon India Profit Calculator', href: '/amazon-profit-calculator/india', desc: 'Calculate Amazon.in FBA fees, GST, and seller margin in INR.' },
  { label: 'Amazon US Profit Calculator', href: '/amazon-profit-calculator/us', desc: 'Model FBA economics for amazon.com with USD pricing.' },
  { label: 'Amazon UK Profit Calculator', href: '/amazon-profit-calculator/uk', desc: 'Calculate seller profit on amazon.co.uk with 20% VAT.' },
  { label: 'Amazon Germany Profit Calculator', href: '/amazon-profit-calculator/germany', desc: 'FBA fees and margin for amazon.de with 19% VAT.' },
  { label: 'Amazon FBA Fees and Profit Guide', href: '/guides/amazon-fba-fees-and-profit', desc: 'Full breakdown of how Amazon FBA fees work globally.' },
  { label: 'Amazon vs Flipkart Comparison', href: '/marketplace-comparison/amazon-vs-flipkart', desc: 'Compare fees and seller experience across two major marketplaces.' },
];

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ecomgrow.in/' },
    { '@type': 'ListItem', position: 2, name: 'Amazon Profit Calculator', item: 'https://ecomgrow.in/amazon-profit-calculator' },
    { '@type': 'ListItem', position: 3, name: 'UAE', item: 'https://ecomgrow.in/amazon-profit-calculator/uae' },
  ]
};

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map(item => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer }
  }))
};

const WEBPAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Amazon UAE Profit Calculator | FBA Fees, VAT and Seller Margin Tool 2026',
  description: 'Use this Amazon UAE Profit Calculator to calculate FBA fees, referral fees, VAT, storage cost, ad cost, and net seller margin in AED. Built for Amazon UAE sellers who want clear profit estimates.',
  url: 'https://ecomgrow.in/amazon-profit-calculator/uae',
  breadcrumb: BREADCRUMB_SCHEMA,
};

export function UAECalculator() {
  return (
    <>
      <SEOHead
        title="Amazon UAE Profit Calculator | FBA Fees, VAT and Seller Margin Tool 2026"
        description="Use this Amazon UAE Profit Calculator to calculate FBA fees, referral fees, VAT, storage cost, ad cost, and net seller margin in AED. Built for Amazon UAE sellers who want clear profit estimates."
        canonical="https://ecomgrow.in/amazon-profit-calculator/uae"
        keywords="amazon uae profit calculator, amazon fba calculator uae, amazon seller profit calculator uae, amazon uae fba fees, amazon uae referral fee, amazon uae vat calculator, amazon uae seller margin tool"
        schema={[WEBPAGE_SCHEMA, FAQ_SCHEMA, BREADCRUMB_SCHEMA]}
      />

      {/* Hero / Above the Fold */}
      <section className="bg-[#F2F4F8] py-8 border-b border-[#E6ECF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumb items={[
            { label: 'Amazon Profit Calculator', href: '/amazon-profit-calculator' },
            { label: 'UAE', href: '/amazon-profit-calculator/uae' }
          ]} />
          <div className="max-w-3xl mt-4">
            <span className="inline-flex items-center gap-1.5 bg-[#0B1F33] text-white text-xs font-600 px-3 py-1.5 rounded-full mb-5">
              amazon.ae &middot; AED &middot; 5% VAT
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-[#0B1F33] mb-4 leading-tight tracking-tight">
              Amazon UAE Profit Calculator
            </h1>
            <p className="text-lg sm:text-xl text-[#334E68] font-500 mb-4 leading-snug">
              Calculate Amazon UAE FBA fees, VAT, ad cost, and seller profit in AED within seconds.
            </p>
            <p className="text-base text-[#5E7F99] leading-relaxed mb-6 max-w-2xl">
              Use this Amazon UAE Profit Calculator to estimate your real net profit after referral fee, fulfillment fee, storage fee, VAT, return cost, shipping cost, product cost, and advertising spend. This tool is built for Amazon sellers who want to understand margins clearly before scaling on amazon.ae.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 bg-[#0B1F33] text-white font-600 text-sm px-6 py-3 rounded-xl hover:bg-[#1a3550] transition-colors">
                  Request Profit Audit
                  <ArrowRight size={16} />
                </button>
              </Link>
              <p className="text-sm text-[#8CA9C0]">
                Understand your actual Amazon UAE margin before you invest in inventory and ads
              </p>
            </div>
            <p className="mt-5 text-xs text-[#8CA9C0] font-500 tracking-wide uppercase">
              Built for serious marketplace sellers by EcomGrow Marketplace Intelligence
            </p>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-white border-b border-[#E6ECF2] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {[
              { icon: <CheckCircle size={15} className="text-[#059669]" />, text: '5% UAE VAT included' },
              { icon: <CheckCircle size={15} className="text-[#059669]" />, text: 'Real AED-denominated fee structure' },
              { icon: <CheckCircle size={15} className="text-[#059669]" />, text: 'FBA + referral + storage + ads' },
              { icon: <CheckCircle size={15} className="text-[#059669]" />, text: 'Return rate cost modeled' },
              { icon: <CheckCircle size={15} className="text-[#059669]" />, text: 'AED/USD peg stable' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                {item.icon}
                <span className="text-xs font-500 text-[#334E68]">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-12 bg-white" id="calculator">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AmazonCountryCalculator
            countryKey="uae"
            currencySymbol="AED"
            currencyCode="AED"
            defaultInputs={{ sellingPrice: 99, productCost: 25, shippingCost: 8, referralFeePercent: 15, fbaFulfillmentFee: 13, storageFee: 1.5, vatGstPercent: 5, advertisingCost: 8, returnRatePercent: 3 }}
            categories={CATEGORIES}
            vatLabel="VAT (5%)"
          />
        </div>
      </section>

      {/* How to Use */}
      <section className="py-16 bg-[#F8FAFB]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-700 text-[#0B1F33] mb-3">How to Use the Amazon UAE Profit Calculator</h2>
          <p className="text-[#5E7F99] mb-8 text-base leading-relaxed">
            Follow these steps to get an accurate profit estimate for your Amazon UAE product. Each field matters — skipping any of them will give you an incomplete picture of your real margin.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { step: '1', title: 'Enter your selling price in AED', desc: 'This is the price you plan to list on amazon.ae. Use your target price or current listed price.' },
              { step: '2', title: 'Add your product cost', desc: 'Enter your per-unit cost of goods. Include manufacturing or wholesale cost. Do not include shipping here.' },
              { step: '3', title: 'Add shipping to warehouse cost', desc: 'Enter the cost per unit to get your product from factory or warehouse to Amazon UAE\'s fulfillment center.' },
              { step: '4', title: 'Choose your category and referral fee', desc: 'Select your product category. The referral fee percentage will auto-fill. You can also override it manually.' },
              { step: '5', title: 'Add FBA fulfillment fee and storage fee', desc: 'Enter the FBA fee Amazon charges to pick, pack, and ship your product, plus any monthly storage fees for your inventory.' },
              { step: '6', title: 'Set VAT percentage', desc: 'UAE VAT is 5%. This is already pre-filled. Only change this if your products have a different VAT treatment.' },
              { step: '7', title: 'Add advertising cost per unit', desc: 'Enter your estimated Amazon PPC or advertising spend per unit sold. Even a rough estimate is better than leaving it blank.' },
              { step: '8', title: 'Set return rate', desc: 'Enter how many units out of 100 are typically returned. A realistic starting point for UAE is 2 to 4 percent.' },
            ].map((item) => (
              <div key={item.step} className="flex gap-4 bg-white border border-[#E6ECF2] rounded-xl p-5">
                <div className="flex-shrink-0 w-8 h-8 bg-[#0B1F33] text-white rounded-full flex items-center justify-center text-sm font-700">
                  {item.step}
                </div>
                <div>
                  <div className="font-600 text-[#0B1F33] text-sm mb-1">{item.title}</div>
                  <div className="text-[#5E7F99] text-sm leading-relaxed">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 bg-[#EAF4FD] border border-[#B3D6EF] rounded-xl p-5">
            <div className="flex items-start gap-3">
              <TrendingUp size={18} className="text-[#0B1F33] mt-0.5 shrink-0" />
              <p className="text-sm text-[#334E68] leading-relaxed">
                After filling in all fields, the calculator instantly shows your net profit, profit percentage, net revenue, contribution margin, and a full Amazon UAE fee breakdown. Use these results to decide if your current pricing is viable or if you need to adjust costs or selling price before investing in inventory.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Example Calculation */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-700 text-[#0B1F33] mb-3">Example Calculation for an Amazon UAE Seller</h2>
          <p className="text-[#5E7F99] mb-8 text-base leading-relaxed">
            Here is a real-world example showing how a seller selling a home product at AED 99 arrives at a net profit of AED 23.07. Understanding this breakdown is essential before running ads or sending stock to Amazon UAE warehouses.
          </p>
          <div className="bg-[#F8FAFB] border border-[#E6ECF2] rounded-2xl overflow-hidden">
            <div className="bg-[#0B1F33] text-white px-6 py-4">
              <div className="flex items-center gap-2">
                <Calculator size={16} />
                <span className="font-600 text-sm">Home &amp; Kitchen product on amazon.ae — AED 99 selling price</span>
              </div>
            </div>
            <div className="divide-y divide-[#E6ECF2]">
              {[
                { label: 'Selling Price', value: 'AED 99.00', note: 'Your listed price on amazon.ae', type: 'positive' },
                { label: 'Referral Fee (15%)', value: '– AED 14.85', note: 'Amazon\'s commission on the sale', type: 'negative' },
                { label: 'FBA Fulfillment Fee', value: '– AED 13.00', note: 'Pick, pack, and ship by Amazon UAE', type: 'negative' },
                { label: 'Monthly Storage Fee', value: '– AED 1.50', note: 'Per unit storage in Amazon UAE warehouse', type: 'negative' },
                { label: 'VAT (5%)', value: '– AED 4.95', note: 'UAE Value Added Tax at 5%', type: 'negative' },
                { label: 'Return Cost (est. 3%)', value: '– AED 0.63', note: 'Cost of handling returned units', type: 'negative' },
                { label: 'Product Cost (COGS)', value: '– AED 25.00', note: 'Your manufacturing or wholesale cost', type: 'negative' },
                { label: 'Shipping to Warehouse', value: '– AED 8.00', note: 'Cost to send inventory to Amazon UAE', type: 'negative' },
                { label: 'Advertising Cost / Unit', value: '– AED 8.00', note: 'Amazon PPC spend allocated per unit', type: 'negative' },
              ].map((row, i) => (
                <div key={i} className="flex items-center justify-between px-6 py-3.5">
                  <div>
                    <span className="text-sm font-500 text-[#334E68]">{row.label}</span>
                    <span className="ml-2 text-xs text-[#8CA9C0]">{row.note}</span>
                  </div>
                  <span className={`text-sm font-600 ${row.type === 'positive' ? 'text-[#059669]' : 'text-[#DC2626]'}`}>{row.value}</span>
                </div>
              ))}
              <div className="flex items-center justify-between px-6 py-4 bg-[#F0F7F4]">
                <div>
                  <span className="text-base font-700 text-[#0B1F33]">Net Profit</span>
                  <span className="ml-2 text-sm text-[#5E7F99]">after all costs and fees</span>
                </div>
                <span className="text-xl font-800 text-[#059669]">AED 23.07</span>
              </div>
            </div>
          </div>
          <div className="mt-6 bg-white border border-[#E6ECF2] rounded-xl p-5">
            <p className="text-sm text-[#334E68] leading-relaxed">
              This seller earns AED 23.07 on each unit sold, which is a profit margin of approximately 23.3%. That is a healthy margin for a AED 99 product on amazon.ae. Notice that Amazon fees alone (referral, FBA, storage, VAT, return) total AED 34.93. This is why sellers who skip the profit calculation step often discover they are losing money only after scaling. Always model your numbers before investing in inventory or increasing your ad budget.
            </p>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-16 bg-[#F8FAFB]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-700 text-[#0B1F33] mb-3">Amazon UAE Fee Structure and VAT Explained</h2>
          <p className="text-[#5E7F99] mb-8 text-base leading-relaxed">
            Understanding every fee Amazon UAE charges is the first step to building a profitable business on amazon.ae. Here is a clear breakdown of each cost component.
          </p>

          <div className="space-y-6">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-6">
              <h3 className="font-700 text-[#0B1F33] mb-3 text-base">Referral Fees by Category</h3>
              <p className="text-sm text-[#5E7F99] mb-4 leading-relaxed">
                Amazon UAE charges a referral fee as a percentage of your selling price for every unit sold. The rate varies by category. Using the wrong rate in your calculations leads to inaccurate profit forecasts.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {REFERRAL_FEES.map((item) => (
                  <div key={item.category} className="flex items-center justify-between bg-[#F8FAFB] rounded-lg px-3 py-2.5 border border-[#E6ECF2]">
                    <span className="text-xs font-500 text-[#334E68]">{item.category}</span>
                    <span className="text-xs font-700 text-[#0B1F33] ml-2">{item.rate}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white border border-[#E6ECF2] rounded-xl p-6">
                <h3 className="font-700 text-[#0B1F33] mb-2 text-base">FBA Fulfillment Fee</h3>
                <p className="text-sm text-[#5E7F99] leading-relaxed">
                  Amazon charges this per unit to pick, pack, and ship your product to the UAE customer. Small standard items typically cost AED 11 to AED 15. Medium items AED 15 to AED 22. Larger or heavier items can be AED 22 to AED 40 or more. The fee depends on the size tier Amazon assigns to your product based on dimensions and weight.
                </p>
              </div>
              <div className="bg-white border border-[#E6ECF2] rounded-xl p-6">
                <h3 className="font-700 text-[#0B1F33] mb-2 text-base">Monthly Storage Cost</h3>
                <p className="text-sm text-[#5E7F99] leading-relaxed">
                  Amazon charges a monthly storage fee for each unit sitting in their UAE fulfillment center. This fee is typically small on a per-unit basis but adds up if inventory does not sell quickly. Slow-moving inventory can significantly erode margins through accumulated storage charges. Plan your send-in quantities carefully to avoid overstocking.
                </p>
              </div>
              <div className="bg-white border border-[#E6ECF2] rounded-xl p-6">
                <h3 className="font-700 text-[#0B1F33] mb-2 text-base">VAT in UAE at 5%</h3>
                <p className="text-sm text-[#5E7F99] leading-relaxed">
                  The UAE has a 5% VAT rate, introduced in January 2018. This is significantly lower than European markets where VAT ranges from 19% to 25%. Amazon UAE adds VAT at checkout rather than embedding it in the listed price. For a AED 99 product, VAT is AED 4.95. Amazon collects and remits VAT on behalf of marketplace sellers in many cases, reducing the compliance burden for overseas sellers.
                </p>
              </div>
              <div className="bg-white border border-[#E6ECF2] rounded-xl p-6">
                <h3 className="font-700 text-[#0B1F33] mb-2 text-base">Why Fee Visibility Matters</h3>
                <p className="text-sm text-[#5E7F99] leading-relaxed">
                  Amazon UAE sellers often underestimate total fees. Referral fee, FBA fee, storage, VAT, and return costs combined can easily account for 35% to 45% of your selling price. If your product cost and shipping add another 30% to 35%, the margin left before ads is already very thin. Knowing your exact fee structure before you price your product is the difference between a profitable launch and a loss-making one.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why UAE */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-700 text-[#0B1F33] mb-3">Why Amazon UAE Is Attractive for Sellers</h2>
          <p className="text-[#5E7F99] mb-8 text-base leading-relaxed">
            Amazon UAE is one of the most underserved major marketplaces in the world relative to the purchasing power of its consumer base. Here is why experienced sellers are paying attention to amazon.ae.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                icon: <TrendingUp size={18} className="text-[#059669]" />,
                title: 'High-income consumer base',
                desc: 'The UAE has one of the highest GDP per capita figures in the world at approximately USD 50,000. Consumers have strong disposable income and are willing to pay for quality products. This supports higher price points than most other Amazon markets.'
              },
              {
                icon: <CheckCircle size={18} className="text-[#059669]" />,
                title: 'Low VAT compared to Europe',
                desc: 'At 5%, UAE VAT is four to five times lower than EU rates. This means less tax drag on your margin and simpler compliance for sellers. Amazon facilitates VAT collection for many seller types, reducing the administrative burden further.'
              },
              {
                icon: <Globe size={18} className="text-[#059669]" />,
                title: 'USD-pegged AED currency',
                desc: 'The AED has been pegged to the USD at 3.6725 since 1997. This removes exchange rate volatility for USD-based sellers entirely. Unlike markets such as Japan, Australia, or Brazil, AED-denominated revenue converts to a predictable USD amount every time.'
              },
              {
                icon: <BarChart2 size={18} className="text-[#059669]" />,
                title: 'Less competition than mature markets',
                desc: 'Amazon UAE is far less saturated than amazon.com or amazon.de. Many product categories have fewer competing listings and less price compression. Sellers who establish strong reviews and product quality early have a meaningful first-mover advantage.'
              },
              {
                icon: <FileText size={18} className="text-[#059669]" />,
                title: 'No personal income tax',
                desc: 'The UAE does not charge personal income tax. This means seller profit is retained in full. For sellers operating through UAE business entities, the corporate tax rate introduced in 2023 is 9% above AED 375,000 threshold, which is still far below rates in most Western countries.'
              },
              {
                icon: <TrendingUp size={18} className="text-[#059669]" />,
                title: 'Growing ecommerce adoption',
                desc: 'UAE ecommerce is growing at 15% to 20% annually. The customer base is digitally sophisticated and comfortable with online shopping. Amazon UAE is the leading marketplace in the country, ahead of Noon and other local players, giving sellers access to the most important channel in the market.'
              },
            ].map((item, i) => (
              <div key={i} className="border border-[#E6ECF2] rounded-xl p-5 flex gap-4">
                <div className="flex-shrink-0 mt-0.5">{item.icon}</div>
                <div>
                  <div className="font-600 text-[#0B1F33] text-sm mb-1.5">{item.title}</div>
                  <div className="text-sm text-[#5E7F99] leading-relaxed">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENA Expansion */}
      <section className="py-16 bg-[#F8FAFB]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-700 text-[#0B1F33] mb-3">UAE Cross-Border and MENA Expansion Opportunity</h2>
          <p className="text-[#5E7F99] mb-6 text-base leading-relaxed">
            For sellers thinking beyond UAE, amazon.ae provides a practical first step into the broader Middle East and North Africa market. Here is what to know before building a MENA expansion strategy.
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-6">
              <h3 className="font-700 text-[#0B1F33] mb-2 text-base">Dubai as a Global Logistics Hub</h3>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Dubai is one of the most connected logistics hubs in the world. Its proximity to major shipping lanes and strong air freight infrastructure means that inventory sent to UAE can reach customers across the GCC within two to four days. For sellers using Amazon FBA in UAE, this also means your stock is well-positioned for cross-border delivery into Saudi Arabia, Qatar, Kuwait, and Oman as Amazon expands fulfillment across the region.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-6">
              <h3 className="font-700 text-[#0B1F33] mb-2 text-base">Testing Demand Before Scaling to Saudi Arabia</h3>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Saudi Arabia is the largest ecommerce market in the MENA region, but it also has more complex regulatory requirements, a higher VAT rate of 15%, and a different consumer behaviour profile. Many experienced sellers use UAE as a test market first. If a product sells well and reviews accumulate on amazon.ae, that is a strong positive signal for Saudi Arabia viability. The Amazon Middle East unified account makes cross-listing straightforward once UAE is established.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-6">
              <h3 className="font-700 text-[#0B1F33] mb-2 text-base">GCC Customs Union Advantage</h3>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                The GCC Customs Union means that goods imported into the UAE at 5% duty can often circulate within the broader GCC with simplified customs processes. This is not a guarantee of zero additional duties on every movement, but it does mean UAE can serve as a cost-effective regional entry point. Sellers with strong UAE traction should work with a logistics partner familiar with GCC cross-border trade rules before committing to a multi-country inventory strategy.
              </p>
            </div>
          </div>
          <div className="mt-5 bg-[#EAF4FD] border border-[#B3D6EF] rounded-xl p-5">
            <p className="text-sm text-[#334E68] leading-relaxed">
              <span className="font-600">Practical recommendation:</span> Start with UAE. Get your fees, pricing, and conversion rate right. Build at least 20 to 30 reviews. Then evaluate Saudi Arabia expansion based on actual UAE performance data, not projections.
            </p>
          </div>
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-700 text-[#0B1F33] mb-3">Common Mistakes Amazon UAE Sellers Make While Calculating Profit</h2>
          <p className="text-[#5E7F99] mb-8 text-base leading-relaxed">
            Most profit miscalculations are not complex errors. They are simple omissions that add up to significant losses. Here are the most common mistakes to avoid.
          </p>
          <div className="space-y-3">
            {COMMON_MISTAKES.map((item, i) => (
              <div key={i} className="flex gap-4 border border-[#E6ECF2] rounded-xl p-5 bg-white hover:border-[#B3D6EF] transition-colors">
                <div className="flex-shrink-0 mt-0.5">
                  <AlertTriangle size={16} className="text-[#D97706]" />
                </div>
                <div>
                  <div className="font-600 text-[#0B1F33] text-sm mb-1">{item.title}</div>
                  <div className="text-sm text-[#5E7F99] leading-relaxed">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-[#F8FAFB]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-700 text-[#0B1F33] mb-3">Frequently Asked Questions About Amazon UAE Profit and Fees</h2>
          <p className="text-[#5E7F99] mb-8 text-base leading-relaxed">
            These are the most common questions sellers have before getting started on amazon.ae.
          </p>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item, i) => (
              <div key={i} className="bg-white border border-[#E6ECF2] rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-[#F2F4F8]">
                  <h3 className="font-600 text-[#0B1F33] text-base">{item.question}</h3>
                </div>
                <div className="px-6 py-4">
                  <p className="text-sm text-[#5E7F99] leading-relaxed">{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Tools */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-700 text-[#0B1F33] mb-3">Related Amazon Seller Tools</h2>
          <p className="text-[#5E7F99] mb-8 text-base leading-relaxed">
            Explore these related calculators and guides to get a complete picture of your Amazon selling economics across multiple marketplaces.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {RELATED_TOOLS.map((tool) => (
              <Link key={tool.href} href={tool.href} className="group flex items-start gap-4 px-5 py-4 bg-white border border-[#E6ECF2] rounded-xl hover:border-[#0B1F33] hover:shadow-sm transition-all">
                <div className="flex-shrink-0 mt-0.5">
                  <Calculator size={15} className="text-[#8CA9C0] group-hover:text-[#0B1F33] transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-600 text-[#0B1F33] text-sm mb-0.5">{tool.label}</div>
                  <div className="text-xs text-[#8CA9C0] leading-relaxed">{tool.desc}</div>
                </div>
                <ArrowRight size={14} className="text-[#C4D4E2] group-hover:text-[#0B1F33] transition-colors mt-0.5 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Profit Audit */}
      <section className="py-16 bg-[#0B1F33]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="inline-block bg-white/10 text-white text-xs font-600 px-3 py-1.5 rounded-full mb-4 tracking-wide uppercase">
              EcomGrow Marketplace Intelligence
            </span>
            <h2 className="text-2xl sm:text-3xl font-700 text-white mb-4">Need Help Improving Amazon UAE Margins?</h2>
            <p className="text-[#8CA9C0] text-base leading-relaxed max-w-xl mx-auto mb-2">
              Our marketplace analysts review your full Amazon UAE cost structure, identify margin leakage, and build a fee reduction and pricing improvement roadmap specific to your product category.
            </p>
            <p className="text-[#8CA9C0] text-sm leading-relaxed max-w-xl mx-auto">
              We cover profit audit, fee analysis, ad spend efficiency, and a margin improvement action plan. Used by 200+ D2C and marketplace brands.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <ProfitAuditForm />
          </div>
          <div className="text-center mt-6">
            <Link href="/contact">
              <button className="inline-flex items-center gap-2 bg-white text-[#0B1F33] font-600 text-sm px-6 py-3 rounded-xl hover:bg-[#F2F4F8] transition-colors">
                Request Profit Audit
                <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
