import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { Link } from '../../router';
import { ProfitAuditForm } from '../../components/ProfitAuditForm';
import {
  ArrowRight,
  ChevronRight,
  CheckCircle,
  TrendingUp,
  AlertCircle,
  Info,
  Search,
  Image,
  Star,
  Tag,
  BarChart2,
  List,
  ArrowDown,
} from 'lucide-react';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is Amazon listing optimization?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Amazon listing optimization is the process of improving your product title, bullet points, description, images, backend keywords, and pricing to rank higher in Amazon search results and convert more visitors into buyers. It combines Amazon SEO and conversion rate optimization.',
      },
    },
    {
      '@type': 'Question',
      name: 'How to optimize a listing on Amazon?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'To optimize a listing on Amazon: (1) Research keywords using tools like Helium 10 or Brand Analytics, (2) Include primary keywords in your title, (3) Write benefit-focused bullet points, (4) Add high-quality main image and lifestyle photos, (5) Fill all backend keyword fields, (6) Price competitively for your category.',
      },
    },
    {
      '@type': 'Question',
      name: 'How to optimize Amazon product listing?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Optimizing an Amazon product listing involves keyword research, title optimization with main keywords near the front, 6–7 high-quality images including lifestyle and infographic shots, benefit-driven bullet points, a detailed description, and fully populated backend search terms. Listings with A+ Content see up to 8% higher conversion rates.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are the best Amazon listing optimization tools?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The best Amazon listing optimization tools include Helium 10 (keyword research, listing grader), Jungle Scout (keyword tracking, competitor analysis), DataDive (data-driven keyword prioritization), and Amazon Brand Analytics (free for brand-registered sellers — shows actual search term data and click share).',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does Amazon SEO take?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Amazon SEO results typically take 2–8 weeks to show measurable improvement after a listing is optimized. Initial keyword indexing can happen within days, but ranking improvement depends on sales velocity, click-through rate, and conversion rate signals accumulating over time. New listings with advertising support tend to see faster rank movement.',
      },
    },
  ],
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Amazon Listing Optimization Guide',
  description:
    'Learn how to optimize your Amazon product listing to rank higher, improve conversion rates, and increase sales. Complete step-by-step guide with checklist, templates, and tools.',
  author: { '@type': 'Organization', name: 'EcomGrow' },
  publisher: { '@type': 'Organization', name: 'EcomGrow' },
  datePublished: '2026-03-05',
  dateModified: '2026-03-05',
};

export function AmazonListingOptimizationGuide() {
  const breadcrumbItems = [
    { label: 'Guides', href: '/guides' },
    { label: 'Amazon Listing Optimization Guide', href: '/guide/amazon-listing-optimization-guide' },
  ];

  const internalLinks = [
    {
      href: '/blog/amazon-ppc-strategy-india-2026',
      title: 'Amazon PPC Strategy Guide',
      description: 'Build a profitable Amazon ad strategy and reduce your ACOS.',
    },
    {
      href: '/calculators/amazon-india-profit-calculator',
      title: 'Amazon India Profit Calculator',
      description: 'Model your true per-SKU margin before setting your price.',
    },
    {
      href: '/guide/amazon-fba-fees-and-profit-guide',
      title: 'Amazon FBA Fees and Profit Guide',
      description: 'Understand every fee layer before launching on Amazon.',
    },
    {
      href: '/guides/amazon-referral-fee-structure',
      title: 'Amazon Marketing Services Overview',
      description: 'Complete breakdown of Amazon India referral fees by category.',
    },
  ];

  return (
    <>
      <SEOHead
        title="Amazon Listing Optimization Guide 2026 | Step-by-Step for Indian Sellers | EcomGrow"
        description="Complete Amazon listing optimization guide: keyword research, title optimization, bullet points, images, backend keywords, and tools. Rank higher and convert more buyers on Amazon."
        canonical="https://ecomgrow.in/guide/amazon-listing-optimization-guide"
        keywords="amazon listing optimization, amazon listing optimization guide, amazon listing optimization tools, how to optimize listing on amazon, how to optimize amazon product listing, amazon SEO, amazon product listing optimization, amazon backend keywords, amazon product ranking, amazon title optimization, amazon bullet points optimization"
        schema={[articleSchema, faqSchema]}
      />

      {/* Hero */}
      <section className="bg-[#F2F4F8] py-12 px-6 border-b border-[#E6ECF2]">
        <div className="max-w-3xl mx-auto">
          <Breadcrumb items={breadcrumbItems} />
          <div className="mt-5 mb-6 flex flex-wrap gap-2">
            <span className="inline-block bg-blue-100 text-blue-700 text-xs font-700 px-3 py-1 rounded-full uppercase tracking-wide">
              Marketplace
            </span>
            <span className="inline-block bg-[#ECFDF5] text-[#065F46] text-xs font-700 px-3 py-1 rounded-full uppercase tracking-wide">
              Foundational
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-800 text-[#0B1F33] leading-tight mb-4">
            Amazon Listing Optimization Guide
          </h1>
          <p className="text-xl text-[#4B5563] leading-relaxed mb-5 font-400">
            Learn how to optimize your Amazon product listing to rank higher, improve conversion rates, and increase sales.
          </p>
          <p className="text-sm text-[#5E7F99] mb-6">
            EcomGrow Editorial Team &middot; March 2026 &middot; 20 min read
          </p>
          <p className="text-[#4B5563] leading-relaxed text-lg">
            Most Amazon sellers treat listing creation as a one-time task. Upload the photos, paste in some text, set a price, go live. The result is a listing that gets found occasionally, clicked rarely, and converted inconsistently. Amazon listing optimization changes that — systematically, measurably, and without requiring a bigger ad budget.
          </p>
        </div>
      </section>

      {/* Article Body */}
      <section className="bg-white">
        <div className="max-w-3xl mx-auto px-6 py-12">

          {/* Quick Summary Box */}
          <div className="bg-[#EFF6FF] border border-blue-200 rounded-2xl p-6 mb-10">
            <div className="flex items-center gap-2 mb-4">
              <Info size={18} className="text-blue-600 shrink-0" />
              <h2 className="text-lg font-700 text-[#0B1F33]">Amazon Listing Optimization in 30 Seconds</h2>
            </div>
            <p className="text-[#4B5563] text-sm mb-4 leading-relaxed">
              A fully optimized Amazon product listing does six things well:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                ['Use keywords in the title', 'Primary keyword within the first 80 characters'],
                ['Add high-quality images', '6–7 images including lifestyle and infographics'],
                ['Write benefit-driven bullet points', 'Lead with the benefit, follow with the feature'],
                ['Fill backend keywords', 'All search term fields fully populated'],
                ['Improve reviews actively', 'Enrol in Vine, use Request a Review button'],
                ['Optimise pricing', 'Price competitively within your category bracket'],
              ].map(([title, desc], i) => (
                <div key={i} className="flex items-start gap-2 bg-white rounded-xl p-3 border border-blue-100">
                  <CheckCircle size={15} className="text-blue-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-700 text-[#0B1F33]">{title}</p>
                    <p className="text-xs text-[#5E7F99] mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 1 */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            <span className="flex items-center gap-2"><Search size={20} className="text-[#113A63]" />What Is Amazon Listing Optimization?</span>
          </h2>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            Amazon listing optimization is the process of improving every element of a product listing — title, bullet points, description, images, backend keywords, and pricing — so that it ranks higher in Amazon search results and converts a greater proportion of visitors into buyers.
          </p>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            It combines two disciplines:
          </p>
          <ul className="space-y-2 mb-5">
            <li className="flex items-start gap-3">
              <CheckCircle size={16} className="text-[#5E7F99] mt-0.5 shrink-0" />
              <span className="text-[#4B5563]"><span className="font-700 text-[#0B1F33]">Amazon SEO</span> — making your listing discoverable by the A9/A10 algorithm through keyword relevance and performance signals.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle size={16} className="text-[#5E7F99] mt-0.5 shrink-0" />
              <span className="text-[#4B5563]"><span className="font-700 text-[#0B1F33]">CRO (Conversion Rate Optimization)</span> — turning visitors into buyers through compelling copy, great images, competitive pricing, and strong social proof.</span>
            </li>
          </ul>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            You need both. A listing that ranks but does not convert drains your advertising budget. A listing that converts well but is not findable leaves revenue on the table.
          </p>

          {/* Section 2 */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            <span className="flex items-center gap-2"><BarChart2 size={20} className="text-[#113A63]" />Why Amazon Listing Optimization Matters</span>
          </h2>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            Every element of your listing directly affects how much Amazon promotes your product and how many visitors buy it. Here is what an optimized Amazon product listing improves:
          </p>
          <ul className="space-y-3 mb-5">
            {[
              ['Visibility', 'Keyword-rich titles and backend fields tell Amazon what searches your product is relevant for. Better relevance signals = more impressions.'],
              ['Click-Through Rate', 'A compelling main image, competitive price, and strong title increase the percentage of shoppers who click your listing from search results.'],
              ['Conversion Rate', 'Benefit-focused bullet points, high-quality images, social proof (reviews), and A+ content persuade visitors to buy instead of leaving.'],
              ['Sales Velocity', 'Higher conversion rate means more sales per visit. Amazon\'s algorithm rewards sales velocity with higher organic ranking, creating a compounding effect.'],
            ].map(([title, body], i) => (
              <li key={i} className="border border-[#E6ECF2] rounded-xl p-4">
                <p className="font-700 text-[#0B1F33] mb-1">{title}</p>
                <p className="text-[#4B5563] text-sm leading-relaxed">{body}</p>
              </li>
            ))}
          </ul>

          {/* Section 3: Ranking Factors */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Amazon SEO Ranking Factors</h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Amazon product ranking is determined by a combination of relevance and performance signals. The core ranking factors are:
          </p>
          <div className="overflow-x-auto my-6">
            <table className="border-collapse w-full text-sm">
              <thead>
                <tr className="bg-[#0B1F33]">
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">Ranking Factor</th>
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">What It Means</th>
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">How to Improve It</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Keyword Relevance', 'Does Amazon understand what your product is?', 'Title, bullets, description, backend keywords'],
                  ['Click-Through Rate', 'Do shoppers click your listing from search?', 'Main image, price, title, review count'],
                  ['Conversion Rate', 'Do visitors buy after landing on your page?', 'Images, bullets, description, reviews, A+'],
                  ['Sales Velocity', 'How many units do you sell per day?', 'Organic rank, advertising, promotions'],
                  ['Reviews & Ratings', 'Do buyers trust your product?', 'Vine, Request a Review, product quality'],
                  ['Pricing', 'Are you competitive in your category?', 'Regular price audit vs top competitors'],
                  ['Inventory Availability', 'Is your product in stock?', 'Maintain FBA stock levels proactively'],
                ].map(([factor, meaning, improve], i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#0B1F33] font-700">{factor}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#4B5563]">{meaning}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#5E7F99] text-xs">{improve}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Ranking Flow */}
          <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-6 mb-8">
            <p className="text-sm font-700 text-[#5E7F99] uppercase tracking-wide mb-4">How Amazon Ranking Works</p>
            <div className="flex flex-col items-center gap-0">
              {[
                ['Keyword Relevance', 'Amazon understands what you sell'],
                ['Impressions', 'Your listing appears in search results'],
                ['Clicks', 'Shoppers click your listing (CTR)'],
                ['Conversion Rate', 'Visitors buy your product'],
                ['Sales Velocity', 'More units sold per day'],
                ['Higher Ranking', 'Amazon rewards you with more visibility'],
              ].map(([step, desc], i, arr) => (
                <div key={i} className="flex flex-col items-center w-full">
                  <div className={`w-full max-w-sm rounded-xl px-5 py-3 text-center ${i === arr.length - 1 ? 'bg-[#0B1F33] text-white' : 'bg-white border border-[#E6ECF2]'}`}>
                    <p className={`font-700 text-sm ${i === arr.length - 1 ? 'text-white' : 'text-[#0B1F33]'}`}>{step}</p>
                    <p className={`text-xs mt-0.5 ${i === arr.length - 1 ? 'text-blue-300' : 'text-[#5E7F99]'}`}>{desc}</p>
                  </div>
                  {i < arr.length - 1 && (
                    <ArrowDown size={16} className="text-[#8CA9C0] my-1" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Step-by-Step */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-2">Step-by-Step Amazon Listing Optimization Guide</h2>
          <p className="text-[#4B5563] leading-relaxed mb-6">
            Follow these seven steps in sequence. Each step builds on the previous one.
          </p>

          {/* Step 1 */}
          <div className="border border-[#E6ECF2] rounded-2xl p-6 mb-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-[#0B1F33] rounded-full flex items-center justify-center shrink-0">
                <span className="text-white text-xs font-700">1</span>
              </div>
              <h3 className="text-lg font-700 text-[#0B1F33]">Amazon Keyword Research</h3>
            </div>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
              Every optimization effort starts with knowing which keywords buyers use to find your product. Without solid keyword research, you are guessing at what to put in your title and backend fields.
            </p>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-3">How to find the right keywords:</p>
            <ul className="space-y-2">
              {[
                'Use Amazon Brand Analytics (free for brand-registered sellers) to see actual search volume and click share data.',
                'Use Helium 10 Cerebro to reverse-engineer competitor listings and find the keywords they rank for.',
                'Check Amazon\'s auto-suggest — what Amazon suggests as you type is a signal of real search behavior.',
                'Build a master keyword list sorted by search volume and relevance, then prioritise.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle size={14} className="text-[#5E7F99] mt-0.5 shrink-0" />
                  <span className="text-[#4B5563] text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Step 2 */}
          <div className="border border-[#E6ECF2] rounded-2xl p-6 mb-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-[#0B1F33] rounded-full flex items-center justify-center shrink-0">
                <span className="text-white text-xs font-700">2</span>
              </div>
              <h3 className="text-lg font-700 text-[#0B1F33]">Amazon Title Optimization</h3>
            </div>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
              Your title is the single highest-value field for Amazon SEO. It directly affects keyword indexing, click-through rate, and the first impression shoppers get of your product.
            </p>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
              <span className="font-700 text-[#0B1F33]">Title structure:</span> Brand + Main Keyword + Key Feature + Product Type + Size/Variant
            </p>
            <div className="bg-[#F7F9FC] rounded-xl p-4 mb-3">
              <p className="text-xs font-700 text-[#5E7F99] uppercase tracking-wide mb-3">Title Optimization Example</p>
              <div className="space-y-3">
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-xs font-700 text-red-600 mb-1">Poor Title</p>
                  <p className="text-sm text-[#0B1F33]">Bluetooth Speaker</p>
                </div>
                <div className="bg-[#ECFDF5] border border-green-200 rounded-lg p-3">
                  <p className="text-xs font-700 text-[#065F46] mb-1">Optimized Title</p>
                  <p className="text-sm text-[#0B1F33]">Portable Bluetooth Speaker 20W | Waterproof Wireless Speaker with 12-Hour Battery | Outdoor Travel Speaker with Deep Bass</p>
                </div>
              </div>
            </div>
            <ul className="space-y-2">
              {[
                'Put the primary keyword within the first 80 characters — that\'s what shows on mobile.',
                'Avoid special characters, promotional language ("Best", "Sale"), or subjective claims.',
                'Use sentence case, not ALL CAPS. Amazon may suppress all-caps titles.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle size={14} className="text-[#5E7F99] mt-0.5 shrink-0" />
                  <span className="text-[#4B5563] text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Step 3 */}
          <div className="border border-[#E6ECF2] rounded-2xl p-6 mb-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-[#0B1F33] rounded-full flex items-center justify-center shrink-0">
                <span className="text-white text-xs font-700">3</span>
              </div>
              <h3 className="text-lg font-700 text-[#0B1F33]">Amazon Bullet Points Optimization</h3>
            </div>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
              Most sellers use bullet points to list features. Buyers do not care about features — they care about what those features mean for their life. Lead with the benefit, then explain the feature that delivers it.
            </p>
            <div className="bg-[#F7F9FC] rounded-xl p-4 mb-3">
              <p className="text-xs font-700 text-[#5E7F99] uppercase tracking-wide mb-3">Bullet Point Structure</p>
              <div className="space-y-2">
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-xs font-700 text-red-600 mb-1">Feature-Only (Weak)</p>
                  <p className="text-sm text-[#0B1F33]">12-hour battery</p>
                </div>
                <div className="bg-[#ECFDF5] border border-green-200 rounded-lg p-3">
                  <p className="text-xs font-700 text-[#065F46] mb-1">Benefit-First (Strong)</p>
                  <p className="text-sm text-[#0B1F33]">PLAY ALL DAY WITHOUT RECHARGING — 12-hour battery life means you can take your music from morning commute to evening workouts without stopping to charge.</p>
                </div>
              </div>
            </div>
            <p className="text-[#4B5563] text-sm leading-relaxed">
              Use all 5 bullet points. Start each bullet with a bold all-caps headline (3–5 words) that captures the benefit. Include secondary keywords naturally across your bullets — Amazon indexes this field for search.
            </p>
          </div>

          {/* Step 4 */}
          <div className="border border-[#E6ECF2] rounded-2xl p-6 mb-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-[#0B1F33] rounded-full flex items-center justify-center shrink-0">
                <span className="text-white text-xs font-700">4</span>
              </div>
              <h3 className="text-lg font-700 text-[#0B1F33]">Product Description Optimization</h3>
            </div>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
              If you have A+ Content access (brand registered sellers), use it — it replaces the text description and can improve conversion by up to 8%. If not, write a structured product description.
            </p>
            <ul className="space-y-2">
              {[
                'Tell a short story: who is this product for, what problem does it solve, why is it the right choice.',
                'Use HTML formatting (line breaks, bold tags) to create scannable paragraphs — not a wall of text.',
                'Include long-tail keywords not already covered in your title or bullets.',
                'End with a clear reason to buy or a call to action.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle size={14} className="text-[#5E7F99] mt-0.5 shrink-0" />
                  <span className="text-[#4B5563] text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Step 5 */}
          <div className="border border-[#E6ECF2] rounded-2xl p-6 mb-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-[#0B1F33] rounded-full flex items-center justify-center shrink-0">
                <span className="text-white text-xs font-700">5</span>
              </div>
              <h3 className="text-lg font-700 text-[#0B1F33]">
                <span className="flex items-center gap-2"><Image size={17} className="text-[#113A63]" />Product Images Optimization</span>
              </h3>
            </div>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
              Images are your single highest-conversion lever. A buyer who cannot touch or test the product before purchase relies entirely on your images to make a decision.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                ['Main Image', 'Pure white background, product fills 85%+ of frame, no text or graphics. This is your click-through rate lever.'],
                ['Lifestyle Images', 'Show the product in use, in a real setting, with a real person. Builds emotional connection and demonstrates use case.'],
                ['Infographic Images', 'Highlight key specs, dimensions, and features with call-out text directly on the image. Buyers who don\'t read bullets still see your key points.'],
                ['Use Case Images', 'Demonstrate different scenarios the product is used in. Answers "is this right for me?" without requiring the buyer to read.'],
                ['Comparison Image', 'Show your product vs a generic alternative. Makes your differentiators immediately clear.'],
                ['Packaging & Contents', 'Show what is in the box. Reduces return rates by setting accurate expectations.'],
              ].map(([type, desc], i) => (
                <div key={i} className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-xl p-4">
                  <p className="font-700 text-[#0B1F33] text-sm mb-1">{type}</p>
                  <p className="text-xs text-[#4B5563] leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-[#4B5563] leading-relaxed mt-4">
              Upload at least 6 images. Amazon allows up to 9 on most categories. All images should be at least 1000x1000px for zoom functionality.
            </p>
          </div>

          {/* Step 6 */}
          <div className="border border-[#E6ECF2] rounded-2xl p-6 mb-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-[#0B1F33] rounded-full flex items-center justify-center shrink-0">
                <span className="text-white text-xs font-700">6</span>
              </div>
              <h3 className="text-lg font-700 text-[#0B1F33]">
                <span className="flex items-center gap-2"><Tag size={17} className="text-[#113A63]" />Amazon Backend Keywords</span>
              </h3>
            </div>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
              Amazon backend keywords are hidden search terms you add in Seller Central under the "Search Terms" field. Buyers never see them — but Amazon uses them to determine which searches your product should appear for.
            </p>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 mb-4">
              <AlertCircle size={16} className="text-amber-600 shrink-0 mt-0.5" />
              <p className="text-sm text-amber-800 leading-relaxed">
                <span className="font-700">Amazon backend keywords field is limited to 250 bytes.</span> Every character counts. Do not repeat keywords already in your title. Use synonyms, alternate spellings, and complementary search terms that did not fit in your title.
              </p>
            </div>
            <ul className="space-y-2">
              {[
                'Do not repeat keywords from your title — Amazon already indexes those.',
                'Include common misspellings if relevant to your category.',
                'Include keywords in other languages if your audience searches in multiple languages.',
                'Do not include competitor brand names — this violates Amazon policy.',
                'Separate words with spaces, not commas. Do not use hyphens between words.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle size={14} className="text-[#5E7F99] mt-0.5 shrink-0" />
                  <span className="text-[#4B5563] text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Step 7 */}
          <div className="border border-[#E6ECF2] rounded-2xl p-6 mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-[#0B1F33] rounded-full flex items-center justify-center shrink-0">
                <span className="text-white text-xs font-700">7</span>
              </div>
              <h3 className="text-lg font-700 text-[#0B1F33]">
                <span className="flex items-center gap-2"><Star size={17} className="text-[#113A63]" />Reviews and Ratings</span>
              </h3>
            </div>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
              Reviews are the most powerful conversion driver on Amazon. A product with 4.3 stars and 200 reviews almost always outperforms a product with 4.8 stars and 5 reviews. Volume and recency both matter.
            </p>
            <ul className="space-y-2">
              {[
                'Enrol in Amazon Vine (brand-registered sellers) to get up to 30 verified reviews on new launches.',
                'Use the "Request a Review" button in Seller Central for every order — it sends an Amazon-branded review request automatically.',
                'Respond to negative reviews professionally and quickly. It signals that your brand cares.',
                'Improving your product and packaging based on review feedback is the most sustainable way to improve star rating over time.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle size={14} className="text-[#5E7F99] mt-0.5 shrink-0" />
                  <span className="text-[#4B5563] text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 5: Checklist */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">
            <span className="flex items-center gap-2"><List size={20} className="text-[#113A63]" />Amazon Listing Optimization Checklist</span>
          </h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Before going live with any listing, run through this checklist. Each unchecked item is a missed opportunity:
          </p>
          <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-6 mb-8">
            <div className="space-y-3">
              {[
                ['Title', 'Primary keyword in first 80 characters, brand name included, 150–200 characters total'],
                ['Images', '6–7 images uploaded, main image on white background, at least one lifestyle and one infographic'],
                ['Bullet Points', 'All 5 used, benefit-first format, secondary keywords included naturally'],
                ['Product Description / A+', 'Storytelling format, HTML structured, long-tail keywords included'],
                ['Backend Keywords', 'All 250 bytes used, no repeats from title, synonyms and alternate spellings included'],
                ['Pricing', 'Within 10–15% of top 3 competitor prices in your category'],
                ['Reviews', 'Request a Review enabled, Vine enrolled if available for new launch'],
                ['Category & Browse Nodes', 'Correct primary and secondary categories selected for maximum browse traffic'],
              ].map(([area, desc], i) => (
                <div key={i} className="flex items-start gap-3 py-2 border-b border-[#E6ECF2] last:border-0">
                  <div className="w-5 h-5 rounded border-2 border-[#8CA9C0] mt-0.5 shrink-0 flex items-center justify-center bg-white">
                    <CheckCircle size={13} className="text-[#065F46]" />
                  </div>
                  <div>
                    <p className="font-700 text-[#0B1F33] text-sm">{area}</p>
                    <p className="text-xs text-[#5E7F99] mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 6: Scorecard */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Amazon Listing Optimization Scorecard</h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Use this scorecard to evaluate your current listing. Score each category from 1 (poor) to 10 (excellent). Anything below 7 in any category is a priority to fix.
          </p>
          <div className="overflow-x-auto my-6">
            <table className="border-collapse w-full text-sm">
              <thead>
                <tr className="bg-[#0B1F33]">
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">Category</th>
                  <th className="border border-[#1E3A52] px-4 py-3 text-left text-white font-700">What to Score</th>
                  <th className="border border-[#1E3A52] px-4 py-3 text-center text-white font-700">Score (1–10)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Title Optimization', 'Keyword placement, length, clarity, brand inclusion', ''],
                  ['Image Quality', 'Number, variety, resolution, lifestyle coverage', ''],
                  ['Bullet Points', 'Benefit-first language, keyword use, coverage', ''],
                  ['Keyword Placement', 'Title, bullets, description, backend all populated', ''],
                  ['Reviews Strength', 'Star rating, review count, recency of reviews', ''],
                  ['Pricing', 'Competitive within top 5 in category', ''],
                  ['A+ Content / Description', 'Story, visuals, long-tail coverage', ''],
                ].map(([cat, desc, score], i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#0B1F33] font-700">{cat}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#4B5563]">{desc}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-center">
                      <span className="inline-block w-8 h-8 rounded-lg bg-[#F2F4F8] border border-[#E6ECF2] text-[#8CA9C0] text-xs flex items-center justify-center">__</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#4B5563] leading-relaxed mb-5">
            A total score below 50 indicates significant listing gaps. A score above 60 suggests a solid foundation — but there is always room to improve specific categories.
          </p>

          {/* Section 7: Tools */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Best Amazon Listing Optimization Tools</h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            The right tools accelerate keyword research, reveal competitor gaps, and track ranking improvements over time:
          </p>
          <div className="space-y-4 mb-6">
            {[
              {
                name: 'Helium 10',
                type: 'Paid',
                desc: 'The most comprehensive Amazon seller toolkit. Cerebro for reverse ASIN lookups, Magnet for keyword research, Listing Builder for optimized copy, and Frankenstein for keyword processing. A strong choice for serious sellers.',
              },
              {
                name: 'Jungle Scout',
                type: 'Paid',
                desc: 'Strong keyword research and competitor analysis tools. Particularly useful for new product research and tracking rank movement. Keyword Scout shows search volume and estimated CPCs for advertising planning.',
              },
              {
                name: 'DataDive',
                type: 'Paid',
                desc: 'Data-driven keyword prioritization tool that aggregates keyword data from multiple sources. Particularly strong for identifying the highest-opportunity keywords across an entire competitor set.',
              },
              {
                name: 'Amazon Brand Analytics',
                type: 'Free (brand-registered)',
                desc: 'Amazon\'s own data tool showing actual search frequency rank, click share by ASIN, and conversion share. This is the most accurate source of Amazon search data available — use it before any paid tool. This is the best free amazon listing optimization tool available to registered brands.',
                highlight: true,
              },
              {
                name: 'Amazon Seller Central Revenue Calculator',
                type: 'Free',
                desc: 'Not a listing tool per se, but essential before optimization — confirm your margin is viable at your target price before investing in listing improvements.',
              },
            ].map((tool, i) => (
              <div key={i} className={`border rounded-xl p-5 ${tool.highlight ? 'border-blue-200 bg-[#EFF6FF]' : 'border-[#E6ECF2] bg-white'}`}>
                <div className="flex items-center gap-2 mb-2">
                  <p className="font-700 text-[#0B1F33]">{tool.name}</p>
                  <span className={`text-xs font-600 px-2 py-0.5 rounded-full ${tool.highlight ? 'bg-blue-200 text-blue-800' : 'bg-[#F2F4F8] text-[#5E7F99]'}`}>{tool.type}</span>
                </div>
                <p className="text-[#4B5563] text-sm leading-relaxed">{tool.desc}</p>
              </div>
            ))}
          </div>

          {/* Section 8: Mistakes */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Common Amazon Listing Optimization Mistakes</h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            These are the errors most commonly found in underperforming listings:
          </p>
          <ul className="space-y-3 mb-6">
            {[
              {
                title: 'Generic titles that miss the primary keyword',
                body: 'A title like "Water Bottle 1L" indexed only for broad terms. A title like "Insulated Stainless Steel Water Bottle 1L — Leakproof Vacuum Flask for Gym, Office & Travel" indexes for dozens of specific searches.',
              },
              {
                title: 'Low-quality or insufficient images',
                body: 'A single white-background image with no lifestyle or infographic shots can halve your conversion rate versus a competitor with 7 well-produced images. Images are the most direct CRO lever available.',
              },
              {
                title: 'Keyword stuffing',
                body: 'Repeating keywords unnaturally ("best bluetooth speaker bluetooth outdoor bluetooth") looks spammy to buyers and may violate Amazon\'s content guidelines. Write for the buyer first, optimize second.',
              },
              {
                title: 'Feature-only bullet points',
                body: 'Listing specs without explaining their benefit ("250g" instead of "Lightweight at 250g — fits in any pocket without bulk") fails to persuade the buyer that the feature matters to them.',
              },
              {
                title: 'Leaving backend keywords empty or under-filled',
                body: 'The 250-byte backend search terms field is prime indexing real estate. Many sellers leave it partially filled or repeat words already in their title — wasting the opportunity to capture additional search terms.',
              },
            ].map((item, i) => (
              <li key={i} className="border border-[#E6ECF2] rounded-xl p-4">
                <p className="text-[#0B1F33] font-700 mb-2 flex items-center gap-2">
                  <AlertCircle size={15} className="text-amber-500" />
                  {item.title}
                </p>
                <p className="text-[#4B5563] text-sm leading-relaxed">{item.body}</p>
              </li>
            ))}
          </ul>

          {/* Section 9: Before / After */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Before vs After Optimization — What Changes</h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Here is what typically happens to key metrics when a listing is properly optimized:
          </p>
          <div className="overflow-x-auto my-6">
            <table className="border-collapse w-full text-sm">
              <thead>
                <tr className="bg-[#F2F4F8]">
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Metric</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-center text-[#0B1F33] font-700">Before</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-center text-[#0B1F33] font-700">After</th>
                  <th className="border border-[#E6ECF2] px-4 py-3 text-left text-[#0B1F33] font-700">Primary Lever</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Impressions', '1,200/month', '4,800/month', 'Backend keywords + title keywords'],
                  ['Click-Through Rate', '1.2%', '3.1%', 'Main image + title + price'],
                  ['Conversion Rate', '6%', '14%', 'Images + bullets + reviews'],
                  ['Units Sold', '~86/month', '~660/month', 'All of the above compounding'],
                ].map(([metric, before, after, lever], i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#0B1F33] font-700">{metric}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-center text-red-500 font-600">{before}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-center text-[#065F46] font-700">{after}</td>
                    <td className="border border-[#E6ECF2] px-4 py-3 text-[#5E7F99] text-xs">{lever}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#5E7F99] mb-5">
            Results are illustrative and will vary by category, product, and market conditions. Improvements typically take 2–8 weeks to stabilize.
          </p>

          {/* Section 10: Templates */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Amazon Listing Optimization Templates</h2>
          <p className="text-[#4B5563] leading-relaxed mb-5">
            Copy these templates and adapt them for your product:
          </p>
          <div className="space-y-4 mb-8">
            <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-5">
              <p className="text-sm font-700 text-[#5E7F99] uppercase tracking-wide mb-3">Title Template</p>
              <div className="bg-[#0B1F33] rounded-xl p-4 font-mono text-sm text-blue-200">
                [Brand] + [Main Keyword] + [Key Feature] + [Product Type] + [Size/Variant/Use Case]
              </div>
              <p className="text-xs text-[#5E7F99] mt-3">Example: <span className="text-[#4B5563]">BoAt Rockerz Wireless Neckband 40-Hour Playtime Bluetooth Earphones with Mic for Gaming and Calls</span></p>
            </div>
            <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-5">
              <p className="text-sm font-700 text-[#5E7F99] uppercase tracking-wide mb-3">Bullet Point Template (per bullet)</p>
              <div className="bg-[#0B1F33] rounded-xl p-4 font-mono text-sm text-blue-200">
                BENEFIT HEADLINE IN CAPS — [Explain the benefit in 1 sentence]. [Feature that delivers it]. [Use case or scenario that makes it relevant].
              </div>
              <p className="text-xs text-[#5E7F99] mt-3">Example: <span className="text-[#4B5563]">NEVER RUN OUT MID-WORKOUT — 40-hour playtime on a single charge means you can go 5 days between charges at 2 hours of daily use. Perfect for gym-goers, commuters, and travellers.</span></p>
            </div>
            <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-5">
              <p className="text-sm font-700 text-[#5E7F99] uppercase tracking-wide mb-3">Backend Keywords Template</p>
              <div className="bg-[#0B1F33] rounded-xl p-4 font-mono text-sm text-blue-200">
                [synonym 1] [synonym 2] [alternate spelling] [use case keyword] [complementary product] [audience keyword] [long-tail phrase]
              </div>
              <p className="text-xs text-[#5E7F99] mt-3">Note: Separate by spaces, not commas. No repeat of title keywords. Max 250 bytes.</p>
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="bg-[#0B1F33] rounded-2xl p-6 text-white mt-10 mb-10">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={18} className="text-blue-300" />
              <h2 className="text-lg font-700 text-white">Key Takeaways</h2>
            </div>
            <ul className="space-y-3">
              {[
                'Amazon listing optimization combines SEO (being found) and CRO (converting visitors). You need both to grow profitably.',
                'Start every optimization with keyword research — without it, every other effort is guesswork.',
                'Your main image is the most important click-through rate lever. Invest in professional photography.',
                'Write bullet points benefit-first, not feature-first. Buyers care what it does for them.',
                'Fill all 250 bytes of backend keywords with non-repeating synonyms and alternate spellings.',
                'Amazon SEO takes 2–8 weeks to show ranking improvement. Pair optimization with sponsored ads to accelerate results.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle size={16} className="text-blue-300 mt-0.5 shrink-0" />
                  <span className="text-gray-200 leading-relaxed text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* FAQ Section */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4 mb-10">
            {[
              {
                q: 'What is Amazon listing optimization?',
                a: 'Amazon listing optimization is the process of improving your product title, bullet points, description, images, backend keywords, and pricing to rank higher in Amazon search results and convert more visitors into buyers. It combines Amazon SEO and conversion rate optimization.',
              },
              {
                q: 'How to optimize a listing on Amazon?',
                a: 'Optimize your Amazon listing in 7 steps: (1) Research keywords, (2) Write a keyword-rich title with your primary keyword in the first 80 characters, (3) Write benefit-first bullet points, (4) Add 6–7 high-quality images, (5) Fill backend keywords to 250 bytes, (6) Price competitively, (7) Generate early reviews through Vine or the Request a Review button.',
              },
              {
                q: 'How to optimize Amazon product listing?',
                a: 'A fully optimized Amazon product listing has a keyword-rich title, 6–7 images including lifestyle and infographic photos, 5 benefit-focused bullet points, a structured description or A+ Content, fully populated backend search terms, and a competitive price. Listings with A+ Content typically see 8% higher conversion rates.',
              },
              {
                q: 'What are the best Amazon listing optimization tools?',
                a: 'The best tools are: Amazon Brand Analytics (free, most accurate data), Helium 10 (comprehensive paid toolkit), Jungle Scout (keyword tracking and competitor analysis), and DataDive (keyword prioritization). For brand-registered sellers, Brand Analytics should always be the first tool used — it shows real Amazon search data.',
              },
              {
                q: 'How long does Amazon SEO take?',
                a: 'Amazon SEO results typically take 2–8 weeks to show measurable ranking improvement. Initial keyword indexing can happen within days, but rank movement depends on accumulating sales velocity, click-through rate, and conversion rate signals over time. Supporting your optimized listing with Sponsored Product ads accelerates this process significantly.',
              },
            ].map((item, i) => (
              <div key={i} className="border border-[#E6ECF2] rounded-xl p-5">
                <p className="font-700 text-[#0B1F33] mb-2">{item.q}</p>
                <p className="text-[#4B5563] text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          {/* Internal Links */}
          <h2 className="text-2xl font-700 text-[#0B1F33] mt-10 mb-4">Related Resources</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {internalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block border border-[#E6ECF2] rounded-2xl p-5 hover:border-[#113A63] hover:shadow-sm transition-all"
              >
                <p className="text-[#0B1F33] font-700 mb-1 flex items-center gap-1">
                  {link.title}
                  <ChevronRight size={14} className="text-[#5E7F99]" />
                </p>
                <p className="text-sm text-[#5E7F99] leading-relaxed">{link.description}</p>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F2F4F8] py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">
              Get Your Amazon Listing Audited by Experts
            </h2>
            <p className="text-[#5E7F99] leading-relaxed max-w-xl mx-auto">
              Our team reviews your full listing — title, keywords, images, copy, and backend fields — and delivers a prioritized action plan to improve rank and conversion. No fluff, just fixes.
            </p>
          </div>
          <ProfitAuditForm />
        </div>
      </section>
    </>
  );
}
