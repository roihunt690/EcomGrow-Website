import { ArrowRight, Clock, BarChart2, TrendingUp, ShieldCheck, Layers, ChevronRight, CheckCircle, AlertCircle } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { navigate } from '../router';

const upcomingTools = [
  {
    title: 'Amazon vs Flipkart Profit Calculator',
    desc: 'Compare net profit, commission rates, and fulfilment costs side-by-side across Amazon India and Flipkart for the same product.',
    tags: ['Amazon', 'Flipkart', 'Profit'],
    href: '/marketplace-comparison-tools/amazon-vs-flipkart-profit-calculator',
    live: true,
  },
  {
    title: 'Amazon vs Meesho Seller Profit Calculator',
    desc: 'Understand the real margin difference between selling on Amazon and Meesho after accounting for commissions, returns, and logistics.',
    tags: ['Amazon', 'Meesho', 'Margin'],
    href: '/marketplace-comparison-tools/amazon-vs-meesho-profit-calculator',
    live: true,
  },
  {
    title: 'Flipkart vs Meesho Commission Comparison',
    desc: 'A direct commission and fee structure comparison for sellers active on both Flipkart and Meesho, broken down by category.',
    tags: ['Flipkart', 'Meesho', 'Commission'],
  },
  {
    title: 'Amazon FBA vs Easy Ship Profit Calculator',
    desc: 'Calculate which fulfilment method — Amazon FBA or Easy Ship — delivers better net margin for your specific product and weight slab.',
    tags: ['Amazon FBA', 'Easy Ship', 'Fulfilment'],
    href: '/marketplace-comparison-tools/fba-vs-easy-ship-profit-calculator',
    live: true,
  },
  {
    title: 'Amazon vs Shopify Profit Comparison',
    desc: 'Compare the total cost of selling the same product on Amazon marketplace versus a direct-to-consumer Shopify store.',
    tags: ['Amazon', 'Shopify', 'D2C'],
  },
  {
    title: 'Marketplace vs D2C Profit Calculator',
    desc: 'A comprehensive comparison of marketplace selling versus running your own D2C channel — fees, margins, CAC, and contribution profit.',
    tags: ['Marketplace', 'D2C', 'Strategy'],
    href: '/marketplace-comparison-tools/marketplace-vs-d2c-profit-calculator',
    live: true,
  },
];

const whyMatters = [
  {
    icon: <BarChart2 size={20} className="text-[#0B1F33]" />,
    title: 'Commission Rates Vary Significantly',
    desc: 'Amazon, Flipkart, and Meesho each charge different referral fees by category. The same product can carry a 5% to 18% commission depending on where you sell it.',
  },
  {
    icon: <Layers size={20} className="text-[#0B1F33]" />,
    title: 'Shipping and Fulfilment Costs Differ',
    desc: 'FBA, Easy Ship, self-ship, and Flipkart Fulfilment each carry distinct per-shipment charges. These costs compound quickly at volume.',
  },
  {
    icon: <AlertCircle size={20} className="text-[#0B1F33]" />,
    title: 'Hidden Fees Erode Margins Silently',
    desc: 'Storage fees, return shipping charges, closing fees, and GST on marketplace services are frequently overlooked by sellers when calculating profit.',
  },
  {
    icon: <TrendingUp size={20} className="text-[#0B1F33]" />,
    title: 'Return Rates Impact Net Profitability',
    desc: 'Meesho sellers often face high return rates. Amazon easy ship has different return cost structures from FBA. Without comparison, sellers choose poorly.',
  },
  {
    icon: <ShieldCheck size={20} className="text-[#0B1F33]" />,
    title: 'GST Structure Affects Net Takeaway',
    desc: 'TCS (Tax Collected at Source) on marketplace payouts and GST on advertising are real costs that reduce the amount you actually receive.',
  },
  {
    icon: <CheckCircle size={20} className="text-[#0B1F33]" />,
    title: 'Channel Mix Decisions Need Data',
    desc: 'Many sellers spread inventory across channels without knowing which platform generates the highest net margin per order. Comparison tools fix this.',
  },
];

const schema = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Marketplace Comparison Tools for Ecommerce Sellers | EcomGrow',
    description: 'Compare commissions, fees and profitability across Amazon, Flipkart, Meesho and D2C channels. Free marketplace comparison tools for Indian ecommerce sellers.',
    url: 'https://ecomgrow.in/marketplace-comparison-tools',
    publisher: {
      '@type': 'Organization',
      name: 'EcomGrow',
      url: 'https://ecomgrow.in',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Upcoming Marketplace Comparison Tools',
    description: 'Comparison calculators for Amazon, Flipkart, Meesho, Shopify and D2C profit analysis',
    itemListElement: upcomingTools.map((tool, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: tool.title,
      description: tool.desc,
    })),
  },
];

export function MarketplaceComparisonToolsPage() {
  return (
    <>
      <SEOHead
        title="Marketplace Comparison Tools for Ecommerce Sellers | EcomGrow"
        description="Compare commissions, fees and profitability across Amazon, Flipkart, Meesho and D2C channels. Free marketplace comparison tools built for Indian ecommerce sellers and brands."
        canonical="https://ecomgrow.in/marketplace-comparison-tools"
        keywords="marketplace comparison tools, Amazon vs Flipkart seller comparison, Amazon vs Meesho profit comparison, Flipkart vs Amazon commission comparison, marketplace profit comparison for sellers, best marketplace for ecommerce sellers India"
        schema={schema}
      />

      <div>
        <section className="bg-[#F7F9FC] py-20 border-b border-[#E6ECF2]">
          <div className="max-w-4xl mx-auto px-6">
            <Breadcrumb items={[{ label: 'Marketplace Comparison Tools', href: '/marketplace-comparison-tools' }]} />
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-600 px-3 py-1.5 rounded-full mb-6">
              <Clock size={13} />
              Tools Launching Soon
            </div>
            <h1 className="text-5xl lg:text-6xl font-800 text-[#0B1F33] mb-6 leading-tight">
              Marketplace Comparison Tools for Ecommerce Sellers
            </h1>
            <p className="text-xl text-[#4B5563] leading-relaxed mb-4 max-w-3xl">
              Compare commissions, fees and profitability across Amazon, Flipkart, Meesho and other ecommerce platforms before choosing where to sell.
            </p>
            <p className="text-base text-[#6B7280] italic mb-8">
              "Galat marketplace choose karna matlab profit ka loss. Yeh tools aapko sahi decision lene mein help karenge."
            </p>
            <a
              href="/marketplace-comparison-tools/amazon-vs-flipkart-profit-calculator"
              onClick={e => { e.preventDefault(); navigate('/marketplace-comparison-tools/amazon-vs-flipkart-profit-calculator'); }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#0B1F33] text-white rounded-lg font-600 text-base hover:bg-[#0D2A47] transition-colors"
            >
              Try Amazon vs Flipkart Calculator
              <ArrowRight size={18} />
            </a>
            <p className="mt-3 text-xs text-[#9CA3AF]">First comparison tool is live. More launching soon.</p>
          </div>
        </section>

        <section className="py-16 bg-white border-b border-[#E6ECF2]">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-4">
              Why Marketplace Comparison Matters
            </h2>
            <p className="text-lg text-[#4B5563] leading-relaxed mb-4">
              Every marketplace in India operates on a different fee model. Amazon charges referral fees, FBA storage and fulfilment fees, and closing charges. Flipkart has its own commission slab system plus shipping fees. Meesho works on a thin-commission model but comes with high return rates that eat into margins.
            </p>
            <p className="text-lg text-[#4B5563] leading-relaxed mb-10">
              Sellers who do not compare platforms systematically often discover — too late — that a product with a 25% gross margin on paper becomes a loss-making SKU on a specific marketplace after all fees are counted. These tools are built to prevent that.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {whyMatters.map((item, i) => (
                <div key={i} className="flex gap-4 p-5 bg-[#F7F9FC] rounded-xl border border-[#E6ECF2]">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0 border border-[#E6ECF2]">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-700 text-[#0B1F33] mb-1 text-sm">{item.title}</p>
                    <p className="text-[#4B5563] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-[#F7F9FC] border-b border-[#E6ECF2]">
          <div className="max-w-4xl mx-auto px-6">
            <div className="mb-10">
              <h2 className="text-3xl font-800 text-[#0B1F33] mb-3">
                Marketplace Comparison Tools
              </h2>
              <p className="text-lg text-[#4B5563] leading-relaxed max-w-2xl">
                Each tool is built to give sellers a clear, data-backed answer to the question: which platform gives me the best net margin for this product? The first tool is live now — more launching soon.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {upcomingTools.map((tool, i) => {
                const cardContent = (
                  <>
                    <div className="absolute top-3 right-3">
                      {tool.live ? (
                        <span className="inline-flex items-center gap-1 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-700 px-2 py-0.5 rounded-full uppercase tracking-wide">
                          Live
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 bg-amber-50 border border-amber-200 text-amber-600 text-[10px] font-700 px-2 py-0.5 rounded-full uppercase tracking-wide">
                          <Clock size={9} />
                          Coming Soon
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-700 text-[#0B1F33] mb-2 pr-20 leading-snug">
                      {tool.title}
                    </h3>
                    <p className="text-[#4B5563] text-sm leading-relaxed flex-1 mb-4">{tool.desc}</p>
                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {tool.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-600 bg-[#EFF4FA] text-[#3D6080] px-2 py-0.5 rounded-md">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </>
                );
                return tool.live && tool.href ? (
                  <a
                    key={i}
                    href={tool.href}
                    onClick={e => { e.preventDefault(); navigate(tool.href!); }}
                    className="bg-white rounded-xl border border-emerald-200 p-5 flex flex-col relative overflow-hidden hover:border-[#0B1F33] hover:shadow-sm transition-all cursor-pointer"
                  >
                    {cardContent}
                  </a>
                ) : (
                  <div
                    key={i}
                    className="bg-white rounded-xl border border-[#E6ECF2] p-5 flex flex-col relative overflow-hidden"
                  >
                    {cardContent}
                  </div>
                );
              })}
            </div>
            <div className="mt-8 p-5 bg-white rounded-xl border border-[#E6ECF2] flex items-start gap-3">
              <AlertCircle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
              <p className="text-[#4B5563] text-sm leading-relaxed">
                All comparison tools above are currently in development and will be launched in phases. Each tool is being built with real marketplace fee data and tested with live seller accounts before release. Join our mailing list or check back regularly for updates.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white border-b border-[#E6ECF2]">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-4">
              How These Tools Help Ecommerce Sellers
            </h2>
            <p className="text-lg text-[#4B5563] leading-relaxed mb-8">
              These are not generic fee calculators. Each tool is designed to answer a specific strategic question that sellers face when deciding where to list a product or how to allocate inventory.
            </p>
            <div className="space-y-5">
              {[
                {
                  heading: 'Choose the Right Marketplace Before You Launch',
                  body: 'Before listing a new product, use comparison tools to model your expected net margin on each platform. A product that works on Amazon may break even or lose money on Flipkart once shipping and return costs are factored in. Make channel decisions with data, not intuition.',
                },
                {
                  heading: 'Understand Your Real Margins After All Fees',
                  body: 'Most sellers calculate profit as selling price minus product cost. That is incomplete. Marketplace comparison tools account for referral fees, weight handling charges, closing fees, return costs, TCS, and advertising to show you actual contribution margin.',
                },
                {
                  heading: 'Identify Hidden Fees Before They Compound',
                  body: 'At low volume, hidden fees are annoying. At high volume, they are business-threatening. FBA long-term storage fees, Flipkart penalty charges, and Meesho prepaid return deductions are common margin drains that sellers only discover after the fact.',
                },
                {
                  heading: 'Compare Platforms Before Scaling Ad Spend',
                  body: 'Scaling ad spend on the wrong marketplace accelerates losses. These tools help sellers confirm that a platform is structurally profitable before increasing advertising budgets — the most common mistake in ecommerce scaling.',
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-5 bg-[#F7F9FC] rounded-xl border border-[#E6ECF2]">
                  <div className="w-7 h-7 bg-[#0B1F33] text-white rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-800">
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-700 text-[#0B1F33] mb-1">{item.heading}</p>
                    <p className="text-[#4B5563] text-sm leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-[#F7F9FC] border-b border-[#E6ECF2]">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-3">
              Free Profit Calculators Available Now
            </h2>
            <p className="text-lg text-[#4B5563] leading-relaxed mb-8">
              While the comparison tools are being built, use our existing single-platform profit calculators to understand your fee structure and net margin on each marketplace today.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                {
                  title: 'Amazon India Profit Calculator',
                  desc: 'Calculate your net profit on Amazon India after referral fees, weight handling, closing fees, and FBA charges.',
                  href: '/calculators/amazon-india-profit-calculator',
                  label: 'Open Amazon Calculator',
                },
                {
                  title: 'Flipkart Fee Calculator',
                  desc: 'Understand your real margin on Flipkart after marketplace commission, shipping, and fulfilment fee deductions.',
                  href: '/calculators/flipkart-seller-fee-calculator',
                  label: 'Open Flipkart Calculator',
                },
                {
                  title: 'Meesho Profit Calculator',
                  desc: 'Calculate Meesho seller profit after commission, return shipping deductions, and payment settlement timelines.',
                  href: '/calculators/meesho-profit-calculator',
                  label: 'Open Meesho Calculator',
                },
              ].map((calc, i) => (
                <div key={i} className="bg-white rounded-xl border border-[#E6ECF2] p-5 flex flex-col">
                  <p className="font-700 text-[#0B1F33] mb-2 leading-snug">{calc.title}</p>
                  <p className="text-[#4B5563] text-sm leading-relaxed flex-1 mb-4">{calc.desc}</p>
                  <a
                    href={calc.href}
                    onClick={e => { e.preventDefault(); navigate(calc.href); }}
                    className="inline-flex items-center gap-1.5 text-[#0B1F33] font-600 text-sm border-b border-[#0B1F33] pb-0.5 hover:opacity-70 transition-opacity self-start"
                  >
                    {calc.label}
                    <ChevronRight size={14} />
                  </a>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <a
                href="/calculators"
                onClick={e => { e.preventDefault(); navigate('/calculators'); }}
                className="inline-flex items-center gap-2 text-[#0B1F33] font-600 border-b border-[#0B1F33] pb-0.5 hover:opacity-70 transition-opacity"
              >
                View all 19 free marketplace calculators
                <ArrowRight size={16} />
              </a>
            </div>
            <div className="mt-10 p-5 bg-white rounded-xl border border-[#E6ECF2]">
              <p className="text-xs text-[#6B7280] leading-relaxed">
                <span className="font-600 text-[#0B1F33]">Used by ecommerce founders and marketplace sellers across India.</span> These tools are built and maintained by the EcomGrow ecommerce team, drawing on real fee data from Amazon Seller Central, Flipkart Seller Hub, and Meesho Supplier Portal. Updated regularly as marketplace fee structures change.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#0B1F33]">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-3xl lg:text-4xl font-800 text-white mb-4">
              Calculate Your Marketplace Profit Today
            </h2>
            <p className="text-[#A0B4C8] text-lg mb-3">
              While comparison tools are launching soon, our individual marketplace calculators are live and free to use.
            </p>
            <p className="text-[#6B8FA8] text-sm mb-8">
              Har marketplace ka commission alag hota hai — understand yours before you scale.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/calculators"
                onClick={e => { e.preventDefault(); navigate('/calculators'); }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#0B1F33] rounded-lg font-700 hover:bg-[#EFF4FA] transition-colors duration-200 text-base"
              >
                Go to Marketplace Calculators
                <ArrowRight size={18} />
              </a>
              <a
                href="/contact"
                onClick={e => { e.preventDefault(); navigate('/contact'); }}
                className="inline-flex items-center gap-2 px-8 py-4 border border-[#A0B4C8] text-[#A0B4C8] rounded-lg font-600 hover:border-white hover:text-white transition-colors duration-200 text-base"
              >
                Talk to a Marketplace Expert
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
