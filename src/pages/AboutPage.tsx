import { useState } from 'react';
import { Target, TrendingUp, Users, Award, CheckCircle, ChevronDown, ArrowRight, BarChart2, ShieldCheck, Layers } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { navigate } from '../router';

const faqData = [
  {
    question: 'What does EcomGrow specialize in?',
    answer: 'EcomGrow specializes in ecommerce profit optimization and marketplace growth strategy for brands operating across Amazon, Flipkart, Meesho, and D2C channels. We focus on unit economics, contribution margin improvement, and performance marketing that drives sustainable, profitable scaling. Every engagement is anchored in real data — not vanity metrics. We help brands understand their true profitability before investing further in growth, ensuring that scaling does not erode margins.'
  },
  {
    question: 'Do you work only with ecommerce brands?',
    answer: 'Yes. EcomGrow works exclusively with ecommerce brands and marketplace sellers. Our entire methodology — from fee structure analysis to ROAS optimization — is built for brands operating on digital marketplaces or through D2C channels. We do not take on general marketing or offline retail accounts. This focused approach allows us to deliver deeper, more specialized expertise than generalist agencies. Our team understands marketplace algorithms, seller fee structures, and D2C performance marketing at a depth that broad-spectrum agencies simply cannot match.'
  },
  {
    question: 'Do you help Amazon and Flipkart sellers?',
    answer: 'Yes. We work extensively with Amazon India sellers, Flipkart brand partners, and Meesho suppliers. Our services include Amazon PPC management, listing optimization, Flipkart growth strategy, and fee-to-margin analysis for marketplace sellers. We have worked with 200+ ecommerce brands across these platforms and understand the nuances of each marketplace ecosystem. Whether you are scaling a single SKU or managing a multi-category portfolio, we provide tailored growth strategies based on your specific marketplace positioning and profitability targets.'
  },
  {
    question: 'How is EcomGrow different from other marketing agencies?',
    answer: 'Most agencies optimize for spend and impressions. We optimize for profit. Our approach starts with understanding your unit economics — product cost, marketplace fees, logistics, returns, and contribution margin — before we make a single recommendation. We build structured testing systems, maintain radical transparency in reporting, and take ownership of outcomes rather than just activity. We also integrate marketplace and D2C growth into a single coherent strategy, rather than treating them as separate silos. This integrated, profit-first approach is what separates us from conventional performance marketing agencies.'
  },
  {
    question: 'Do you offer performance marketing consultation?',
    answer: 'Yes. We offer strategic performance marketing consultation for ecommerce brands at all stages of growth. Our consultation process covers channel strategy, ROAS benchmarking, budget allocation, return rate analysis, and marketplace profitability audits. Whether you need a one-time strategic review or an ongoing growth partnership, we can structure an engagement that fits your needs. We also offer a free initial discovery call to understand your business, assess your current performance, and identify the highest-impact opportunities for profitable scaling.'
  }
];

export function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'EcomGrow',
      url: 'https://ecomgrow.in',
      description: 'Ecommerce and marketplace growth agency specializing in Amazon, Flipkart, Meesho, and D2C performance marketing in India.',
      foundingLocation: 'India',
      areaServed: 'India',
      knowsAbout: [
        'Amazon marketing',
        'Flipkart growth strategy',
        'Meesho seller scaling',
        'D2C performance marketing',
        'Ecommerce profit optimization',
        'Marketplace growth strategy'
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqData.map(f => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer
        }
      }))
    }
  ];

  return (
    <>
      <SEOHead
        title="About EcomGrow | Ecommerce & Marketplace Growth Experts India"
        description="Learn how EcomGrow helps ecommerce brands scale profitably across Amazon, Flipkart, Meesho and D2C channels using data-driven performance marketing and marketplace growth systems."
        canonical="https://ecomgrow.in/about"
        keywords="ecommerce marketing agency India, Amazon marketing agency, Flipkart growth experts, performance marketing agency, marketplace growth strategy, ecommerce profit optimisation, D2C performance marketing"
        schema={schema}
      />

      <div>
        <section className="bg-[#F7F9FC] py-20 border-b border-[#E6ECF2]">
          <div className="max-w-4xl mx-auto px-6">
            <Breadcrumb items={[{ label: 'About', href: '/about' }]} />
            <h1 className="text-5xl lg:text-6xl font-800 text-[#0B1F33] mb-6 leading-tight">
              About EcomGrow – Ecommerce &amp; Marketplace Growth Specialists
            </h1>
            <p className="text-xl text-[#4B5563] leading-relaxed font-400 max-w-3xl">
              EcomGrow is a specialist ecommerce marketing agency in India focused entirely on profitable growth for brands operating on Amazon, Flipkart, Meesho, and D2C channels. We combine data-driven performance marketing with deep marketplace expertise to help sellers and brands scale revenue without compromising contribution margin.
            </p>
          </div>
        </section>

        <section className="py-16 bg-white border-b border-[#E6ECF2]">
          <div className="max-w-4xl mx-auto px-6">
            <p className="text-lg text-[#4B5563] leading-relaxed mb-6">
              As a dedicated Amazon marketing agency and Flipkart growth partner, we work with ecommerce brands at the intersection of marketplace strategy and performance marketing. Our clients include emerging D2C brands, established Amazon sellers, Flipkart brand partners, and Meesho suppliers looking to move from revenue growth to profit-led scaling.
            </p>
            <p className="text-lg text-[#4B5563] leading-relaxed mb-6">
              Unlike generalist digital marketing agencies, EcomGrow is built exclusively for ecommerce. Every system we operate — from marketplace fee analysis to ROAS optimization — is purpose-built for brands selling on digital platforms. Our marketplace growth strategy frameworks are tested across 200+ brands and continuously refined with real performance data.
            </p>
            <p className="text-lg text-[#4B5563] leading-relaxed">
              We specialize in ecommerce profit optimisation at the unit economics level, ensuring that every rupee of ad spend, every logistics cost, and every marketplace fee is accounted for before we recommend scaling a channel. This is the standard of work we bring to every engagement.
            </p>
          </div>
        </section>

        <section className="py-16 bg-[#F7F9FC] border-b border-[#E6ECF2]">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-4">
              Our Mission – Profit-First Ecommerce Growth
            </h2>
            <p className="text-lg text-[#4B5563] leading-relaxed mb-8">
              Our mission is straightforward: help ecommerce brands and marketplace sellers scale profitably, not just quickly. Too many brands chase topline revenue while their unit economics deteriorate. We exist to change that.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: <BarChart2 size={22} className="text-[#0B1F33]" />, label: 'Unit Economics Clarity', desc: 'We map every cost — product, fulfillment, returns, marketplace fees — before recommending spend increases. Profit starts with knowing your numbers.' },
                { icon: <TrendingUp size={22} className="text-[#0B1F33]" />, label: 'Contribution Margin Focus', desc: 'We optimize for contribution margin, not just ROAS. A 5x ROAS means nothing if your net margin is negative after fees and returns.' },
                { icon: <Target size={22} className="text-[#0B1F33]" />, label: 'ROAS Improvement', desc: 'Systematic bid management, audience refinement, and creative testing to improve ad return across all channels.' },
                { icon: <ShieldCheck size={22} className="text-[#0B1F33]" />, label: 'Return Rate Control', desc: 'High return rates destroy profitability on marketplaces. We identify root causes and build systems to reduce return-related margin erosion.' },
                { icon: <Layers size={22} className="text-[#0B1F33]" />, label: 'Marketplace Profitability', desc: 'Deep fee structure analysis across Amazon, Flipkart, and Meesho to ensure you understand true net margin per SKU per channel.' },
                { icon: <Award size={22} className="text-[#0B1F33]" />, label: 'Sustainable Scaling', desc: 'We scale channels only when the underlying unit economics support it. Growth built on weak foundations breaks under pressure.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-5 bg-white rounded-xl border border-[#E6ECF2]">
                  <div className="w-10 h-10 bg-[#EFF4FA] rounded-lg flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-700 text-[#0B1F33] mb-1">{item.label}</p>
                    <p className="text-[#4B5563] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-white border-b border-[#E6ECF2]">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-4">
              What Makes EcomGrow Different?
            </h2>
            <p className="text-lg text-[#4B5563] leading-relaxed mb-8">
              The ecommerce marketing landscape is crowded with agencies that prioritize activity over outcomes. EcomGrow operates differently — every decision is anchored in data, every recommendation is tied to profitability.
            </p>
            <ul className="space-y-4">
              {[
                { title: 'Data-First Strategy', desc: 'Every recommendation is backed by actual marketplace performance data, fee structures, and contribution margin analysis — not templates or assumptions.' },
                { title: 'Integrated Marketplace + D2C Growth', desc: 'We manage Amazon, Flipkart, Meesho, and D2C channels as a coordinated strategy, not as isolated silos. This reduces CAC and improves brand-level profitability.' },
                { title: 'No Vanity Metrics', desc: 'We do not report impressions, clicks, or reach as measures of success. We report revenue, ROAS, net margin, and contribution margin — the numbers that actually matter.' },
                { title: 'Profit Clarity Before Scaling', desc: 'We always establish a clear profitability baseline before scaling ad spend. Scaling a leaky model makes losses worse, not better.' },
                { title: 'Structured Testing Systems', desc: 'Creative testing, audience testing, and bid strategy testing are run on structured frameworks — not guesswork. This builds a compounding knowledge base for every client account.' },
                { title: 'Founder-Built Expertise', desc: 'EcomGrow was founded by operators who have scaled their own ecommerce businesses. We understand cash flow constraints, inventory decisions, and the real pressure of marketplace competition.' }
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <CheckCircle size={20} className="text-[#0B1F33] flex-shrink-0 mt-0.5" />
                  <p className="text-[#4B5563]">
                    <span className="font-600 text-[#0B1F33]">{item.title}: </span>
                    {item.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-16 bg-[#F7F9FC] border-b border-[#E6ECF2]">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-4">
              Who We Work With
            </h2>
            <p className="text-lg text-[#4B5563] leading-relaxed mb-8">
              We partner exclusively with ecommerce brands and marketplace sellers who are serious about profitable growth. Our clients span multiple categories and platforms but share a common commitment to scaling with discipline.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {[
                { title: 'Amazon Sellers', desc: 'Amazon India sellers looking to improve PPC efficiency, listing rankings, and net margin per ASIN. From FBA sellers managing fee structures to FBM operators optimizing logistics costs.' },
                { title: 'Flipkart Brand Partners', desc: 'Flipkart registered brands and high-volume sellers seeking to improve product visibility, conversion rates, and profitability across their Flipkart catalog.' },
                { title: 'Meesho Suppliers', desc: 'Meesho suppliers scaling their catalog volumes and needing strategic pricing, return rate control, and listing optimization to maintain healthy margins.' },
                { title: 'D2C Brands', desc: 'Direct-to-consumer brands operating Shopify or WooCommerce stores seeking high-ROAS Meta Ads and Google Shopping performance campaigns.' },
                { title: 'Quick Commerce Brands', desc: 'Brands entering or scaling on quick commerce platforms like Blinkit, Zepto, and Swiggy Instamart who need integrated marketplace and demand generation strategies.' },
                { title: 'Multi-Channel Operators', desc: 'Ecommerce brands managing revenue across Amazon, Flipkart, D2C, and modern trade who need a unified growth strategy and consolidated performance reporting.' }
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl border border-[#E6ECF2] p-5">
                  <p className="font-700 text-[#0B1F33] mb-2">{item.title}</p>
                  <p className="text-[#4B5563] text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-[#4B5563] leading-relaxed">
              Our ideal clients are generating between ₹10 lakhs and ₹10+ crore in monthly ecommerce revenue and are ready to invest in a structured, long-term growth partnership. If you are searching for an ecommerce growth consultant, Amazon marketing agency, or Flipkart growth partner in India, we would like to understand your business.
            </p>
            <div className="mt-6">
              <a
                href="/services/marketplace-strategy"
                onClick={e => { e.preventDefault(); navigate('/services/marketplace-strategy'); }}
                className="inline-flex items-center gap-2 text-[#0B1F33] font-600 border-b border-[#0B1F33] pb-0.5 hover:opacity-70 transition-opacity"
              >
                Explore our marketplace growth strategy services
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white border-b border-[#E6ECF2]">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-4">
              Our Ecommerce Experience
            </h2>
            <p className="text-lg text-[#4B5563] leading-relaxed mb-8">
              EcomGrow's credentials come from real ecommerce work — not theoretical frameworks. Our track record is built from performance data across hundreds of brands and platforms.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {[
                { stat: '200+', label: 'Ecommerce Brands Served', desc: 'We have worked with over 200 ecommerce brands across India and international markets, spanning Amazon, Flipkart, Meesho, and D2C channels.' },
                { stat: '₹500+ Cr', label: 'Revenue Scaled', desc: 'Across our client base, we have contributed to scaling over ₹500 crore in ecommerce revenue through performance marketing and marketplace growth programs.' },
                { stat: '₹50+ Cr', label: 'Ad Spend Managed', desc: 'We have managed over ₹50 crore in advertising spend across Meta, Google, Amazon Ads, and Flipkart Ads with disciplined focus on profitable ROAS.' },
                { stat: 'Multi-Platform', label: 'Marketplace Ecosystem Depth', desc: 'Deep operational knowledge of Amazon Seller Central, Flipkart Seller Hub, Meesho Supplier Portal, and D2C platform ecosystems including Shopify and Nykaa.' }
              ].map((item, i) => (
                <div key={i} className="p-6 bg-[#F7F9FC] rounded-xl border border-[#E6ECF2]">
                  <p className="text-3xl font-800 text-[#0B1F33] mb-1">{item.stat}</p>
                  <p className="font-600 text-[#0B1F33] mb-2">{item.label}</p>
                  <p className="text-[#4B5563] text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              Our team has direct experience managing multi-channel performance campaigns across the Amazon India, Flipkart, and Meesho ecosystems. We understand the fee structures, algorithmic ranking systems, and advertising platforms of each marketplace at a depth that comes only from sustained, hands-on client work.
            </p>
            <p className="text-[#4B5563] leading-relaxed mb-6">
              We focus on measurable growth. Every engagement is structured around clear KPIs — ROAS targets, contribution margin benchmarks, return rate thresholds, and monthly revenue milestones. Ambiguity has no place in our reporting.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="/calculators/amazon-india-profit-calculator"
                onClick={e => { e.preventDefault(); navigate('/calculators/amazon-india-profit-calculator'); }}
                className="inline-flex items-center gap-2 text-[#0B1F33] font-600 border-b border-[#0B1F33] pb-0.5 hover:opacity-70 transition-opacity"
              >
                Use our Amazon profit calculator
                <ArrowRight size={16} />
              </a>
              <a
                href="/services/roi-optimization"
                onClick={e => { e.preventDefault(); navigate('/services/roi-optimization'); }}
                className="inline-flex items-center gap-2 text-[#0B1F33] font-600 border-b border-[#0B1F33] pb-0.5 hover:opacity-70 transition-opacity"
              >
                See our ROI optimization service
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="py-16 bg-[#F7F9FC] border-b border-[#E6ECF2]">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {faqData.map((faq, i) => (
                <div key={i} className="bg-white rounded-xl border border-[#E6ECF2] overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-[#F7F9FC] transition-colors"
                  >
                    <span className="font-600 text-[#0B1F33] text-base leading-snug">{faq.question}</span>
                    <ChevronDown
                      size={18}
                      className={`text-[#4B5563] flex-shrink-0 transition-transform duration-200 ${openFaq === i ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openFaq === i && (
                    <div className="px-6 pb-5">
                      <p className="text-[#4B5563] leading-relaxed text-base">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#0B1F33]">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-3xl lg:text-4xl font-800 text-white mb-4">
              Ready to Scale Your Ecommerce Brand Profitably?
            </h2>
            <p className="text-[#A0B4C8] text-lg mb-8">
              We focus on profit clarity, not just traffic.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/contact"
                onClick={e => { e.preventDefault(); navigate('/contact'); }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#0B1F33] rounded-lg font-700 hover:bg-[#EFF4FA] transition-colors duration-200 text-base"
              >
                Book a Growth Strategy Call
                <ArrowRight size={18} />
              </a>
              <a
                href="/services/marketplace-strategy"
                onClick={e => { e.preventDefault(); navigate('/services/marketplace-strategy'); }}
                className="inline-flex items-center gap-2 px-8 py-4 border border-[#A0B4C8] text-[#A0B4C8] rounded-lg font-600 hover:border-white hover:text-white transition-colors duration-200 text-base"
              >
                Explore Our Services
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
