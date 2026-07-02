import { Globe, ArrowRight, TrendingUp, Shield, Calculator, BarChart2 } from 'lucide-react';
import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { Link } from '../../router';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';

const COUNTRIES = [
  { key: 'us', name: 'United States', flag: '🇺🇸', currency: 'USD ($)', marketplace: 'amazon.com', path: '/amazon-profit-calculator/us', note: 'Largest marketplace. No federal VAT.' },
  { key: 'germany', name: 'Germany', flag: '🇩🇪', currency: 'EUR (€)', marketplace: 'amazon.de', path: '/amazon-profit-calculator/germany', note: 'Highest EU volume. 19% VAT.' },
  { key: 'uk', name: 'United Kingdom', flag: '🇬🇧', currency: 'GBP (£)', marketplace: 'amazon.co.uk', path: '/amazon-profit-calculator/uk', note: 'Post-Brexit import rules. 20% VAT.' },
  { key: 'japan', name: 'Japan', flag: '🇯🇵', currency: 'JPY (¥)', marketplace: 'amazon.co.jp', path: '/amazon-profit-calculator/japan', note: 'High conversion, 10% Consumption Tax.' },
  { key: 'india', name: 'India', flag: '🇮🇳', currency: 'INR (₹)', marketplace: 'amazon.in', path: '/amazon-profit-calculator/india', note: 'Fast growing. 18% GST on fees.' },
  { key: 'canada', name: 'Canada', flag: '🇨🇦', currency: 'CAD ($)', marketplace: 'amazon.ca', path: '/amazon-profit-calculator/canada', note: 'HST/GST varies by province.' },
  { key: 'france', name: 'France', flag: '🇫🇷', currency: 'EUR (€)', marketplace: 'amazon.fr', path: '/amazon-profit-calculator/france', note: '2nd largest EU market. 20% TVA.' },
  { key: 'italy', name: 'Italy', flag: '🇮🇹', currency: 'EUR (€)', marketplace: 'amazon.it', path: '/amazon-profit-calculator/italy', note: 'Strong fashion & home demand. 22% IVA.' },
  { key: 'spain', name: 'Spain', flag: '🇪🇸', currency: 'EUR (€)', marketplace: 'amazon.es', path: '/amazon-profit-calculator/spain', note: 'Growing mid-market. 21% IVA.' },
  { key: 'australia', name: 'Australia', flag: '🇦🇺', currency: 'AUD ($)', marketplace: 'amazon.com.au', path: '/amazon-profit-calculator/australia', note: 'Expanding marketplace. 10% GST.' },
  { key: 'uae', name: 'UAE', flag: '🇦🇪', currency: 'AED', marketplace: 'amazon.ae', path: '/amazon-profit-calculator/uae', note: 'No income tax. 5% VAT.' },
  { key: 'saudi-arabia', name: 'Saudi Arabia', flag: '🇸🇦', currency: 'SAR', marketplace: 'amazon.sa', path: '/amazon-profit-calculator/saudi-arabia', note: 'Rapid e-commerce growth. 15% VAT.' },
  { key: 'mexico', name: 'Mexico', flag: '🇲🇽', currency: 'MXN', marketplace: 'amazon.com.mx', path: '/amazon-profit-calculator/mexico', note: 'Latin America hub. 16% IVA.' },
  { key: 'netherlands', name: 'Netherlands', flag: '🇳🇱', currency: 'EUR (€)', marketplace: 'amazon.nl', path: '/amazon-profit-calculator/netherlands', note: 'EU logistics hub. 21% BTW.' },
  { key: 'brazil', name: 'Brazil', flag: '🇧🇷', currency: 'BRL (R$)', marketplace: 'amazon.com.br', path: '/amazon-profit-calculator/brazil', note: 'Largest LATAM market. Complex tax.' },
];

export function GlobalHubPage() {
  return (
    <>
      <SEOHead
        title="Amazon Profit Calculator 2026 – FBA Fees & Seller Margin for 15 Global Marketplaces"
        description="Free Amazon profit calculators for 15 global marketplaces including US, UK, Germany, Japan, India, Canada, UAE, and more. Calculate FBA fees, VAT, referral fees, and exact net profit. Built for Indian exporters and global sellers."
        canonical="https://ecomgrow.in/amazon-profit-calculator"
        keywords="amazon profit calculator, amazon fba calculator, amazon global profit calculator 2026, amazon seller fee calculator, amazon profit calculator us uk germany japan, amazon international fee calculator, amazon marketplace profit calculator india"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Amazon Global Profit Calculator',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            description: 'Free Amazon profit calculators for 15 global marketplaces. Calculate FBA fees, VAT, referral fees, and net profit across US, UK, Germany, Japan, India, Canada, UAE, and more.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
            url: 'https://ecomgrow.in/amazon-profit-calculator',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Which Amazon marketplace has the highest profit margin for Indian sellers?',
                acceptedAnswer: { '@type': 'Answer', text: 'UAE (amazon.ae) typically offers the best starting margins for Indian sellers due to the 5% VAT rate, no customs duty on most categories, large Indian diaspora, and proximity. US (amazon.com) offers the highest absolute profit due to market size but requires higher competition management. Germany and UK are strong for premium product categories.' },
              },
              {
                '@type': 'Question',
                name: 'How do Amazon referral fees differ across countries?',
                acceptedAnswer: { '@type': 'Answer', text: 'Amazon referral fees vary by both country and category. Electronics: US 8%, UK 7.14%, Germany 7-10%. Fashion: US 17%, UK 15.3%, Germany 15%. Home: US 15%, UK 15.3%, Germany 15%. Local VAT/GST is charged additionally on all fees. Japan, Australia and Middle East markets have their own distinct fee schedules.' },
              },
              {
                '@type': 'Question',
                name: 'What is the best Amazon marketplace for beginners to start selling internationally?',
                acceptedAnswer: { '@type': 'Answer', text: 'UAE is the recommended starting point for Indian sellers entering international markets. Reasons: proximity (short shipping time), large Indian buyer community, straightforward VAT compliance (5% flat), English product listings accepted, and strong demand for Indian-origin products in beauty, food, fashion, and home categories.' },
              },
            ],
          },
        ]}
      />

      <section className="bg-[#F2F4F8] py-8 border-b border-[#E6ECF2]">
        <div className="max-w-7xl mx-auto px-6">
          <Breadcrumb items={[{ label: 'Amazon Profit Calculator', href: '/amazon-profit-calculator' }]} />
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-[#0B1F33] text-white text-xs font-600 px-3 py-1.5 rounded-full mb-4">
              <Globe size={12} />
              15 Global Marketplaces
            </div>
            <h1 className="text-4xl lg:text-5xl font-800 text-[#0B1F33] mb-4 leading-tight">
              Amazon Profit Calculator – Global FBA Fee & Seller Margin Tool 2026
            </h1>
            <p className="text-lg text-[#5E7F99] leading-relaxed max-w-3xl">
              The most comprehensive Amazon fee and profit calculator system covering 15 global marketplaces. Calculate your exact net profit, referral fees, FBA costs, VAT obligations, and contribution margin — before you invest in inventory or scale your ad spend.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-4 gap-6 mb-16">
            {[
              { icon: Calculator, label: '15 Calculators', sub: 'Country-specific tools' },
              { icon: BarChart2, label: 'Real-Time Results', sub: 'Instant fee breakdown' },
              { icon: Shield, label: 'Tax-Accurate', sub: 'VAT, GST & local tax' },
              { icon: TrendingUp, label: 'Profit Intelligence', sub: 'Margin optimization' },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="text-center p-6 border border-[#E6ECF2] rounded-xl">
                <div className="w-10 h-10 bg-[#F2F4F8] rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Icon size={20} className="text-[#0B1F33]" />
                </div>
                <div className="font-700 text-[#0B1F33] text-sm">{label}</div>
                <div className="text-xs text-[#8CA9C0] mt-0.5">{sub}</div>
              </div>
            ))}
          </div>

          <div className="mb-10">
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-2">Select Your Amazon Marketplace</h2>
            <p className="text-[#5E7F99] text-sm">Each calculator is built with country-specific fee structures, tax rules, and local market context.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {COUNTRIES.map(c => (
              <Link key={c.key} href={c.path} className="group flex items-start gap-4 p-5 border border-[#E6ECF2] rounded-xl hover:border-[#0B1F33] hover:shadow-subtle transition-all bg-white">
                <span className="text-3xl shrink-0">{c.flag}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-700 text-[#0B1F33] text-sm">{c.name}</span>
                    <ArrowRight size={14} className="text-[#8CA9C0] group-hover:text-[#0B1F33] group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                  <div className="text-xs text-[#8CA9C0] mt-0.5">{c.currency} · {c.marketplace}</div>
                  <div className="text-xs text-[#5E7F99] mt-1.5 leading-relaxed">{c.note}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F2F4F8]">
        <div className="max-w-4xl mx-auto px-6">
          <article className="prose max-w-none">
            <h2 className="text-3xl font-700 text-[#0B1F33] mb-6">Why Amazon Sellers Miscalculate Profit</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-6">
              Across every global Amazon marketplace, the most common seller mistake is underestimating the true cost of selling. Most sellers account for referral fees and product cost, but the real fee burden includes FBA fulfillment charges, monthly storage fees, VAT or GST obligations, return processing costs, and advertising spend. When these are not modeled together before launch, sellers discover margin problems only after scaling — a costly mistake.
            </p>
            <p className="text-[#5E7F99] leading-relaxed mb-6">
              The EcomGrow Global Amazon Profit Calculator System is designed to address this. By providing 15 dedicated country calculators, each reflecting local fee structures, tax rules, and marketplace dynamics, sellers can make informed sourcing and pricing decisions before committing capital. Whether you're selling on amazon.com, amazon.de, amazon.co.jp, or amazon.ae, the fee structures differ significantly and cannot be modeled with a single generic tool.
            </p>

            <h2 className="text-3xl font-700 text-[#0B1F33] mb-6 mt-12">How Amazon Fees Differ Across Global Marketplaces</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-6">
              Referral fees vary by category and marketplace. In the US, electronics carry an 8% referral fee while fashion attracts 17%. In Germany and UK, electronics referral fees drop to 7%. FBA fulfillment fees are denominated in local currency and reflect local logistics costs — a standard apparel item that costs $3.22 in FBA fees on amazon.com costs approximately £2.80 on amazon.co.uk and €3.00 on amazon.de.
            </p>
            <p className="text-[#5E7F99] leading-relaxed mb-6">
              Tax treatment differs fundamentally. European marketplaces require VAT registration and compliance — Germany at 19%, France and UK at 20%, Italy at 22%. Japan levies a 10% Consumption Tax. The UAE introduced 5% VAT in 2018. India applies 18% GST specifically on seller fees rather than the product transaction. Brazil has one of the most complex tax environments globally, with multiple cascading taxes. Each jurisdiction requires individual modeling, which is precisely why this system provides dedicated tools per country.
            </p>

            <h2 className="text-3xl font-700 text-[#0B1F33] mb-6 mt-12">Choosing the Right Global Marketplace</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-6">
              Marketplace selection should be driven by product-market fit, fee efficiency, and competitive density — not simply by marketplace size. The US market (amazon.com) offers the largest customer base but also the most competitive environment and highest advertising costs. European marketplaces like Germany and UK offer strong purchasing power with historically less saturated categories for niche products.
            </p>
            <p className="text-[#5E7F99] leading-relaxed mb-6">
              Emerging marketplaces like UAE, Saudi Arabia, and Mexico present significant growth opportunity with lower seller density. However, they come with currency exchange risk, import complexity, and different consumer buying behavior. Japan remains highly attractive for quality-focused products but requires localized listings and cultural adaptation. Each calculator in this system is accompanied by detailed market context to help inform your expansion strategy.
            </p>

            <h2 className="text-3xl font-700 text-[#0B1F33] mb-6 mt-12">About EcomGrow's Marketplace Revenue Intelligence System</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-6">
              This global calculator hub is part of EcomGrow's Marketplace Revenue Intelligence System — a structured research and analysis infrastructure built for serious Amazon sellers and D2C brands considering international expansion. The tools are used by brands managing $1M+ in annual Amazon revenue across multiple markets to stress-test pricing, model new market entry, and audit fee structures quarterly as Amazon updates its rates.
            </p>
            <p className="text-[#5E7F99] leading-relaxed mb-6">
              Beyond the calculators, EcomGrow offers full-service marketplace revenue optimization including fee audits, catalog architecture review, FBA vs FBM analysis, international expansion strategy, and ongoing P&L management. If your store's profit margins are unclear or declining, a structured audit often reveals 8–15% recoverable margin through fee optimization and operational changes alone.
            </p>
          </article>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-700 text-[#0B1F33] mb-3">Get a Detailed Marketplace Profit Review</h2>
            <p className="text-[#5E7F99] text-sm">EcomGrow Marketplace Revenue Review — Tell us about your store and our analysts will identify your profit leaks within 24 hours.</p>
          </div>
          <div className="border border-[#E6ECF2] rounded-2xl p-8 shadow-subtle">
            <ProfitAuditForm />
          </div>
        </div>
      </section>
    </>
  );
}
