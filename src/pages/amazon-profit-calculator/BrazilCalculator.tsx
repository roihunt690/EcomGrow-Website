import {
  ArrowRight, CheckCircle, AlertTriangle, TrendingUp,
  DollarSign, BarChart2, Package, Info, XCircle
} from 'lucide-react';
import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { Link } from '../../router';
import { AmazonCountryCalculator } from '../../components/AmazonCountryCalculator';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';

const CATEGORIES = [
  { label: 'Electronics', referralFee: 8 },
  { label: 'Fashion & Apparel', referralFee: 16 },
  { label: 'Home & Kitchen', referralFee: 15 },
  { label: 'Beauty & Personal Care', referralFee: 15 },
  { label: 'Books', referralFee: 15 },
  { label: 'Toys & Games', referralFee: 15 },
  { label: 'Sports & Outdoors', referralFee: 15 },
  { label: 'Grocery & Food', referralFee: 8 },
  { label: 'Health & Wellness', referralFee: 15 },
  { label: 'Automotive', referralFee: 12 },
];

const FAQ_ITEMS = [
  {
    q: 'What is ICMS tax in Brazil?',
    a: "ICMS (Imposto sobre Circulação de Mercadorias e Serviços) is a state-level tax in Brazil, typically ranging from 17% to 18% depending on the state. São Paulo charges 18%, Rio de Janeiro 20%. It is embedded in all product prices and directly reduces your effective revenue as a seller. Brazil has 27 states, each with their own ICMS rate, making inter-state transactions particularly complex.",
  },
  {
    q: "How does Brazil's complex tax system affect Amazon sellers?",
    a: "Brazil's cumulative tax burden — combining ICMS (17–18%), PIS/COFINS (3.65–9.25%), and other levies — can reach 30–45% of gross revenue in some categories. This is why the effective tax input in this calculator defaults to 30%. Using Amazon's platform reduces direct compliance work, but the embedded tax cost in Brazilian pricing is unavoidable and must be built into your margin model from the start.",
  },
  {
    q: 'What are the strongest categories on Amazon Brazil?',
    a: "Books, Electronics, Home and Kitchen, Beauty, and Toys and Games are the strongest performing categories on amazon.com.br. Brazilian consumers are value-conscious but will pay a premium for trusted international brands with strong review profiles. São Paulo and Rio de Janeiro are the primary demand centers, with growing purchase volumes from Belo Horizonte and Porto Alegre.",
  },
  {
    q: 'What is BRL currency risk for Amazon Brazil sellers?',
    a: "The Brazilian Real (BRL) has shown extreme volatility — it ranged from R$1.70 to R$6.00 against the USD over the past decade. Non-Brazilian sellers face significant currency conversion risk when withdrawing BRL earnings. Always model a 25–30% BRL depreciation scenario before committing to inventory for the Brazilian market. Target margins in BRL that still return acceptable profits in your home currency at conservative exchange rates.",
  },
  {
    q: "What are Brazil's import barriers for e-commerce sellers?",
    a: "Brazil has some of the highest import barriers globally. Import duties range from 20 to 60% on consumer goods, plus IPI, ICMS on imports (17–18%), and PIS/COFINS on imports (9.25%). The total effective import tax burden can reach 80 to 100% of customs value for electronics. Most successful Amazon Brazil sellers are Brazilian domestic producers or importers who hold stock locally — not cross-border shippers.",
  },
  {
    q: 'Can international sellers ship directly to Brazilian customers?',
    a: "Technically yes, but practically very difficult. Brazil's Receita Federal applies duties to all packages above USD 50, causing long customs delays (often 30 to 60 days) and high unexpected taxes for buyers. Brazilian consumers have poor experiences with international shipping. For serious Amazon Brazil operations, using locally-held inventory or a Brazilian importer partner is strongly recommended.",
  },
  {
    q: 'What is a realistic profit margin target for Amazon Brazil?',
    a: "Target 30 to 40% net margin before advertising, given the high tax burden and BRL currency risk. After advertising — typically 10 to 15% of revenue in competitive Brazilian categories — a final net margin of 18 to 25% in BRL provides adequate returns after currency conversion. Sellers using Simples Nacional (available for businesses under BRL 4.8M revenue) can reduce effective tax rates significantly and achieve better margins.",
  },
  {
    q: 'What is Nota Fiscal and why does it matter?',
    a: "Nota Fiscal (NF-e) is Brazil's mandatory electronic invoice system required for all commercial product transactions. Every item sold must have a corresponding NF-e transmitted to SEFAZ, the state tax authority. Amazon Brazil facilitates NF-e for FBA sellers through its automated systems, but understanding compliance requirements is critical. Non-compliance can result in product seizure and heavy financial penalties.",
  },
];

const SCHEMA_DATA = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ecomgrow.in/' },
      { '@type': 'ListItem', position: 2, name: 'Amazon Profit Calculator', item: 'https://ecomgrow.in/amazon-profit-calculator' },
      { '@type': 'ListItem', position: 3, name: 'Brazil', item: 'https://ecomgrow.in/amazon-profit-calculator/brazil' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  },
];

export function BrazilCalculator() {
  return (
    <>
      <SEOHead
        title="Amazon Brazil Profit Calculator | FBA Fees, ICMS Tax & Seller Margin Tool 2026"
        description="Use this Amazon Brazil Profit Calculator to estimate real profit after ICMS taxes, FBA fees, referral fees, and advertising in BRL. Built for Amazon Brazil sellers."
        canonical="https://ecomgrow.in/amazon-profit-calculator/brazil"
        keywords="amazon brazil profit calculator, amazon fba calculator brazil, amazon brazil tax calculator, amazon brazil seller profit, amazon brazil fees, amazon.com.br margin calculator"
        schema={SCHEMA_DATA}
      />

      {/* Hero */}
      <section className="bg-[#F2F4F8] py-10 border-b border-[#E6ECF2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Breadcrumb items={[
            { label: 'Amazon Profit Calculator', href: '/amazon-profit-calculator' },
            { label: 'Brazil', href: '/amazon-profit-calculator/brazil' },
          ]} />
          <div className="mt-4 max-w-3xl">
            <div className="flex flex-wrap gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 bg-[#059669] text-white text-xs font-600 px-3 py-1.5 rounded-full">
                amazon.com.br &middot; BRL
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA] text-xs font-600 px-3 py-1.5 rounded-full">
                ICMS + Custo Brasil taxes
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-800 text-[#0B1F33] mb-4 leading-tight">
              Amazon Brazil Profit Calculator
            </h1>
            <p className="text-base sm:text-lg text-[#334E68] leading-relaxed mb-4">
              Use this Amazon Brazil Profit Calculator to estimate your real profit after taxes, Amazon fees, shipping, and advertising costs. Brazil has a complex tax system, so calculating your margin before selling is essential.
            </p>
            <p className="text-sm text-[#5E7F99] leading-relaxed mb-6 max-w-2xl">
              Brazil is Latin America's largest e-commerce market with 215 million consumers. But the "custo Brasil" — a cumulative tax burden of 30–45% across ICMS, PIS/COFINS, and other levies — makes accurate profit modeling non-negotiable before you list a single product.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#audit-form"
                className="inline-flex items-center gap-2 bg-[#0B1F33] text-white font-600 text-sm px-5 py-3 rounded-xl hover:bg-[#152B42] transition-colors"
              >
                Request Profit Audit
                <ArrowRight size={15} />
              </a>
              <span className="inline-flex items-center text-xs text-[#8CA9C0] font-500 py-3">
                Built by EcomGrow Marketplace Intelligence
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-12 bg-white border-b border-[#E6ECF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AmazonCountryCalculator
            countryKey="brazil"
            currencySymbol="R$"
            currencyCode="BRL"
            defaultInputs={{
              sellingPrice: 149,
              productCost: 38,
              shippingCost: 12,
              referralFeePercent: 15,
              fbaFulfillmentFee: 18,
              storageFee: 2,
              vatGstPercent: 30,
              advertisingCost: 15,
              returnRatePercent: 4,
            }}
            categories={CATEGORIES}
            vatLabel="Tax Burden (ICMS+)"
          />
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-16">

        {/* How to Use */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">How to Use the Amazon Brazil Profit Calculator</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Follow these steps to estimate your net profit on amazon.com.br. Brazil's multi-layer tax system requires each input to reflect local costs accurately.
          </p>
          <div className="space-y-3">
            {[
              { step: '1', title: 'Enter your selling price in BRL', desc: 'Enter the price you plan to list on Amazon Brazil. This is the full price the customer pays, in Brazilian Real. Brazilian consumers expect higher prices than equivalent products in the US or UK, partly because taxes are embedded in local retail pricing.' },
              { step: '2', title: 'Enter your product cost', desc: 'Include the full landed cost of your product in Brazil. If importing, this includes the purchase price plus import duties (20–60%), IPI, and ICMS on imports. Brazil\'s import costs are among the highest globally, so landed cost is typically much higher than the factory price alone.' },
              { step: '3', title: 'Enter inbound shipping cost', desc: 'The cost to ship goods to an Amazon Brazil FBA center. Domestic shipping within Brazil is expensive due to infrastructure challenges. International shipments face high import taxes on top of freight costs.' },
              { step: '4', title: 'Set the tax burden percentage', desc: 'The default is 30%, which reflects a typical combined ICMS, PIS, and COFINS burden for mid-size sellers. If you operate under Simples Nacional (available for businesses under BRL 4.8M revenue), your effective rate may be significantly lower — adjust this field accordingly.' },
              { step: '5', title: 'Select your category and referral fee', desc: 'Choose your product category. The referral fee auto-fills. Electronics and grocery are 8%, apparel is 16%, most other categories are 15%. Automotive is 12%. The referral fee is calculated on the full BRL selling price.' },
              { step: '6', title: 'Enter FBA fulfillment fee', desc: 'Amazon Brazil FBA fees are denominated in BRL. Small items start at approximately BRL 12–16 per unit. Medium items range from BRL 16–25. Fees are higher per unit than US or European equivalents due to Brazil\'s complex logistics infrastructure.' },
              { step: '7', title: 'Add advertising and review your result', desc: 'Enter your estimated advertising spend per unit. Amazon Brazil advertising is growing but CPCs are still lower than the US. Once all inputs are in, read your net profit and margin. If net profit is negative, the pricing or cost structure needs adjustment before launch.' },
            ].map((item) => (
              <div key={item.step} className="flex items-start gap-4 bg-white border border-[#E6ECF2] rounded-xl p-4">
                <div className="w-7 h-7 bg-[#0B1F33] text-white rounded-full flex items-center justify-center text-xs font-700 shrink-0">{item.step}</div>
                <div>
                  <div className="font-600 text-[#0B1F33] text-sm mb-1">{item.title}</div>
                  <p className="text-sm text-[#5E7F99] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Example Calculation */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Example Calculation for Amazon Brazil Seller</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Here is a worked example based on a Home and Kitchen product listed on amazon.com.br at BRL 149. This reflects realistic Brazil-specific costs, including the tax burden.
          </p>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl overflow-hidden mb-5">
            <div className="bg-[#0B1F33] px-5 py-3">
              <p className="text-white font-600 text-sm">Example: Home & Kitchen product at BRL 149.00</p>
            </div>
            <div className="divide-y divide-[#F2F4F8]">
              {[
                { label: 'Selling price', value: 'BRL 149.00', type: 'neutral' },
                { label: 'Tax burden — ICMS + PIS/COFINS (30%)', value: '− BRL 44.70', type: 'deduct', note: 'Combined state and federal tax embedded in price' },
                { label: 'Amazon referral fee (15%)', value: '− BRL 22.35', type: 'deduct' },
                { label: 'FBA fulfillment fee', value: '− BRL 18.00', type: 'deduct' },
                { label: 'Product cost (landed in Brazil)', value: '− BRL 38.00', type: 'deduct' },
                { label: 'Inbound shipping', value: '− BRL 12.00', type: 'deduct' },
                { label: 'Advertising cost', value: '− BRL 15.00', type: 'deduct' },
                { label: 'Storage fee', value: '− BRL 2.00', type: 'deduct' },
                { label: 'Net profit', value: '− BRL 3.05', type: 'loss' },
              ].map((row, i) => (
                <div key={i} className={`flex items-center justify-between px-5 py-3 ${row.type === 'profit' ? 'bg-[#ECFDF5]' : row.type === 'loss' ? 'bg-[#FEF2F2]' : ''}`}>
                  <div>
                    <span className="text-sm text-[#334E68] font-500">{row.label}</span>
                    {row.note && <p className="text-xs text-[#8CA9C0] mt-0.5">{row.note}</p>}
                  </div>
                  <span className={`text-sm font-700 ${row.type === 'deduct' ? 'text-[#DC2626]' : row.type === 'profit' ? 'text-[#059669]' : row.type === 'loss' ? 'text-[#DC2626]' : 'text-[#0B1F33]'}`}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-4 py-3.5 flex items-start gap-3 mb-4">
            <AlertTriangle size={14} className="text-[#DC2626] shrink-0 mt-0.5" />
            <p className="text-sm text-[#7F1D1D]">
              This example produces a loss. Brazil's 30% tax burden consumes nearly one third of gross revenue before any Amazon fee is paid. To become profitable, either raise the selling price to BRL 165 or reduce landed product cost below BRL 30.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: 'Net Profit', value: '− BRL 3.05', icon: <XCircle size={16} className="text-[#DC2626]" />, bg: 'bg-[#FEF2F2] border-[#FECACA]' },
              { label: 'Profit Margin', value: '−2.0%', icon: <TrendingUp size={16} className="text-[#DC2626]" />, bg: 'bg-[#FEF2F2] border-[#FECACA]' },
              { label: 'Total Fees + Tax', value: 'BRL 152.05', icon: <BarChart2 size={16} className="text-[#D97706]" />, bg: 'bg-[#FFFBEB] border-[#FDE68A]' },
            ].map((card, i) => (
              <div key={i} className={`border rounded-xl p-4 ${card.bg}`}>
                <div className="flex items-center gap-2 mb-1">{card.icon}<span className="text-xs font-600 text-[#5E7F99] uppercase tracking-wide">{card.label}</span></div>
                <div className="text-xl font-700 text-[#0B1F33]">{card.value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* What the Result Means */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">What This Calculation Means for Sellers</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Reading your profit output correctly is as important as getting accurate inputs. Here is how to act on your result.
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FEF2F2] rounded-lg flex items-center justify-center shrink-0">
                  <XCircle size={15} className="text-[#DC2626]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">If net profit is negative — your pricing is wrong</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                A negative result means your current selling price does not cover your costs after taxes and fees. This is common when sellers first run Brazil numbers, because the 30%+ tax burden is much larger than in US or UK markets. You have two options: increase the selling price or reduce your product landed cost. Do not launch until the calculator shows a positive margin.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <AlertTriangle size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">If margin is between 0% and 15% — review your ad spend</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                A thin positive margin before advertising disappears quickly once you start running Sponsored Product campaigns. On Amazon Brazil, advertising at 10–15% of revenue is typical for new product launches. If your pre-ad margin is below 15%, you have no headroom for ads. Either price higher or delay advertising until organic ranking builds.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                  <CheckCircle size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">If margin is above 25% — you have a viable Brazil product</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                A 25%+ net margin before advertising gives you room to run ads, absorb currency fluctuations, and still return acceptable profit after BRL to USD conversion. This is the target zone for Amazon Brazil. Use the remaining headroom to invest in advertising aggressively during the first 90 days to build review count and organic ranking.
              </p>
            </div>
            <div className="bg-[#EAF4FD] border border-[#B3D6EF] rounded-xl p-5">
              <div className="flex items-start gap-3">
                <Info size={14} className="text-[#0284C7] shrink-0 mt-0.5" />
                <p className="text-sm text-[#0C4A6E] leading-relaxed">
                  Always model your Brazil margin at both current BRL/USD rate and a rate 25% lower. Brazil's BRL has historically depreciated significantly. A product that looks profitable in BRL may return very little in USD if the exchange rate moves against you after inventory is committed.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Brazil Tax Environment */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Understanding Brazil's Complex Tax Environment</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Brazil's tax complexity is ranked among the most burdensome in the world. For Amazon sellers, understanding which taxes apply and at what rate is essential for accurate margin modeling.
          </p>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl overflow-hidden mb-5">
            <div className="px-5 py-3 bg-[#F2F4F8] border-b border-[#E6ECF2]">
              <p className="text-xs font-700 text-[#0B1F33] uppercase tracking-wide">Key Brazilian Taxes Affecting Sellers</p>
            </div>
            <div className="divide-y divide-[#F2F4F8]">
              {[
                { tax: 'ICMS', desc: 'State-level VAT on product circulation', rate: '17–20%', severity: 'high' },
                { tax: 'PIS/COFINS', desc: 'Federal social contribution taxes', rate: '3.65–9.25%', severity: 'medium' },
                { tax: 'IPI', desc: 'Industrialized products tax (varies by category)', rate: '0–300%', severity: 'high' },
                { tax: 'IRPJ / CSLL', desc: 'Corporate income and social contribution', rate: '25–34%', severity: 'medium' },
                { tax: 'Simples Nacional', desc: 'Simplified regime for small sellers (under BRL 4.8M)', rate: '4–19.5%', severity: 'low' },
              ].map((row, i) => (
                <div key={i} className="flex items-center justify-between px-5 py-3.5">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-sm font-700 text-[#0B1F33]">{row.tax}</span>
                      <span className={`text-[10px] font-700 px-2 py-0.5 rounded-full ${
                        row.severity === 'high' ? 'bg-[#FEF2F2] text-[#DC2626]' :
                        row.severity === 'medium' ? 'bg-[#FFFBEB] text-[#D97706]' :
                        'bg-[#ECFDF5] text-[#059669]'
                      }`}>{row.severity}</span>
                    </div>
                    <p className="text-xs text-[#8CA9C0]">{row.desc}</p>
                  </div>
                  <span className="text-sm font-700 text-[#0B1F33] ml-4 shrink-0">{row.rate}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <h3 className="font-600 text-[#0B1F33] text-sm mb-3">Simples Nacional: The Small Seller Advantage</h3>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Brazil's Simples Nacional regime allows businesses with up to BRL 4.8 million annual revenue to pay a simplified, lower effective tax rate of 4 to 19.5%. For new Amazon Brazil sellers, this can significantly reduce the tax burden versus the standard Lucro Real regime. If you qualify, your effective tax input in the calculator could be as low as 6 to 10% rather than 30%.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <h3 className="font-600 text-[#0B1F33] text-sm mb-3">Nota Fiscal: Mandatory for All Transactions</h3>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Every product sold on Amazon Brazil requires a Nota Fiscal (NF-e) — an electronic invoice transmitted to the state tax authority SEFAZ. Amazon FBA handles NF-e issuance automatically for registered sellers, but understanding the compliance requirements is important. Non-compliance results in product seizure and heavy financial penalties.
              </p>
            </div>
          </div>
        </section>

        {/* Market Dynamics */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Brazil E-Commerce Market Dynamics</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Brazil is not just a large market — it has unique dynamics that shape how sellers should position products and set prices.
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#EFF6FF] rounded-lg flex items-center justify-center shrink-0">
                  <BarChart2 size={15} className="text-[#0284C7]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Amazon vs MercadoLibre</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                MercadoLibre holds approximately 40% of Brazil's e-commerce market share. Amazon Brazil holds 10 to 15% but is growing rapidly. Amazon's positioning targets the premium consumer segment, particularly in São Paulo where the high-income consumer base is concentrated. Products positioned as premium international brands with strong reviews can command price premiums over domestic alternatives.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#FFFBEB] rounded-lg flex items-center justify-center shrink-0">
                  <Package size={15} className="text-[#D97706]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Import barriers and local inventory</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Brazil's import duties (20 to 60% on most consumer goods), combined with ICMS on imports and IPI, mean that importing products into Brazil adds 80 to 100% to your factory cost in some categories. The most successful Amazon Brazil sellers are domestic producers or registered Brazilian importers who hold local inventory — not cross-border shippers. If you are considering Brazil, local fulfillment is the only viable path for healthy margins.
              </p>
            </div>
            <div className="bg-white border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 bg-[#ECFDF5] rounded-lg flex items-center justify-center shrink-0">
                  <TrendingUp size={15} className="text-[#059669]" />
                </div>
                <h3 className="font-600 text-[#0B1F33] text-sm">Consumer behavior and pricing expectations</h3>
              </div>
              <p className="text-sm text-[#5E7F99] leading-relaxed">
                Brazilian consumers are price-sensitive but aspirational. They expect higher prices for international products because local pricing already embeds heavy tax costs. A product that retails at USD 15 in the US may need to be priced at BRL 120 to 180 in Brazil to remain profitable after taxes and fees. Setting prices correctly requires understanding local competitive pricing, not just converting from USD at the current exchange rate.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Frequently Asked Questions</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            The most common questions from sellers researching Amazon Brazil profitability, taxes, and fees.
          </p>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item, i) => (
              <div key={i} className="bg-white border border-[#E6ECF2] rounded-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-[#F2F4F8]">
                  <h3 className="font-600 text-[#0B1F33] text-sm">{item.q}</h3>
                </div>
                <div className="px-5 py-4">
                  <p className="text-sm text-[#5E7F99] leading-relaxed">{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related Tools */}
        <section>
          <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Related Tools</h2>
          <p className="text-sm text-[#5E7F99] leading-relaxed mb-6">
            Compare fees and margins across other Amazon marketplaces.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { label: 'Amazon Mexico Profit Calculator', href: '/amazon-profit-calculator/mexico', desc: 'IVA 16%, MXN currency, LATAM neighbor' },
              { label: 'Amazon UAE Profit Calculator', href: '/amazon-profit-calculator/uae', desc: '5% VAT, AED currency, growing market' },
              { label: 'Amazon UK Profit Calculator', href: '/amazon-profit-calculator/uk', desc: '20% VAT, GBP currency, post-Brexit fees' },
              { label: 'Amazon US Profit Calculator', href: '/amazon-profit-calculator/us', desc: 'No federal sales tax, largest marketplace' },
              { label: 'Amazon Canada Profit Calculator', href: '/amazon-profit-calculator/canada', desc: 'GST/HST structure, CAD currency' },
              { label: 'Amazon Global Calculator Hub', href: '/amazon-profit-calculator', desc: 'All 16 Amazon marketplaces' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-center justify-between gap-3 bg-white border border-[#E6ECF2] rounded-xl px-4 py-4 hover:border-[#0B1F33] hover:shadow-sm transition-all"
              >
                <div>
                  <div className="text-sm font-600 text-[#0B1F33] group-hover:underline mb-0.5">{link.label}</div>
                  <div className="text-xs text-[#8CA9C0]">{link.desc}</div>
                </div>
                <ArrowRight size={14} className="text-[#C4D4E2] group-hover:text-[#0B1F33] shrink-0 transition-colors" />
              </Link>
            ))}
          </div>
        </section>

      </div>

      {/* Audit CTA */}
      <section id="audit-form" className="py-16 bg-[#F2F4F8] border-t border-[#E6ECF2]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-2">Need Help Improving Your Amazon Brazil Profit?</h2>
            <p className="text-sm text-[#5E7F99] leading-relaxed max-w-xl mx-auto">
              EcomGrow helps Amazon sellers navigate Brazil's tax complexity, optimize pricing for BRL markets, and build sustainable profit models. Request a detailed profit audit for your Brazil expansion.
            </p>
          </div>
          <div className="bg-white border border-[#E6ECF2] rounded-2xl p-8 shadow-sm">
            <ProfitAuditForm />
          </div>
        </div>
      </section>
    </>
  );
}
