import { useState } from 'react';
import { Link } from '../../router';
import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { FAQ } from '../../components/FAQ';
import { CheckCircle, ChevronRight, Search } from 'lucide-react';

function extractASIN(url: string): string | null {
  const patterns = [
    /\/dp\/([A-Z0-9]{10})/i,
    /\/gp\/product\/([A-Z0-9]{10})/i,
    /\/ASIN\/([A-Z0-9]{10})/i,
    /asin=([A-Z0-9]{10})/i,
    /\/([A-Z0-9]{10})(?:\/|\?|$)/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1].toUpperCase();
  }
  return null;
}

function ASINFinder() {
  const [inputUrl, setInputUrl] = useState('');
  const [asin, setAsin] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleFind = () => {
    setError('');
    setAsin(null);
    if (!inputUrl.trim()) {
      setError('Please paste an Amazon product URL.');
      return;
    }
    const result = extractASIN(inputUrl.trim());
    if (result) {
      setAsin(result);
    } else {
      setError('Could not find an ASIN in this URL. Please make sure it is a valid Amazon product URL.');
    }
  };

  return (
    <div className="bg-white border border-[#E6ECF2] rounded-2xl p-6 md:p-8">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 bg-[#0B1F33] rounded-xl flex items-center justify-center">
          <Search className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="font-700 text-[#0B1F33]">Free ASIN Finder Tool</p>
          <p className="text-sm text-[#5E7F99]">Paste any Amazon product URL to extract the ASIN</p>
        </div>
      </div>
      <div className="mb-4">
        <input
          type="text"
          value={inputUrl}
          onChange={(e) => { setInputUrl(e.target.value); setAsin(null); setError(''); }}
          placeholder="e.g. https://www.amazon.in/dp/B08N5WRWNW"
          className="w-full border border-[#E6ECF2] rounded-xl px-4 py-3 text-sm text-[#0B1F33] placeholder-[#A8C0D6] focus:outline-none focus:ring-2 focus:ring-[#0B1F33] focus:border-transparent transition"
        />
      </div>
      <button
        onClick={handleFind}
        className="w-full bg-[#0B1F33] text-white font-700 text-sm py-3 rounded-xl hover:bg-[#0D2A47] transition-colors"
      >
        Find ASIN
      </button>
      {error && (
        <p className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          {error}
        </p>
      )}
      {asin && (
        <div className="mt-4 bg-[#F2F4F8] border border-[#E6ECF2] rounded-xl px-5 py-4">
          <p className="text-xs font-700 text-[#5E7F99] uppercase tracking-wide mb-1">ASIN Found</p>
          <p className="text-2xl font-800 text-[#0B1F33] tracking-widest">{asin}</p>
        </div>
      )}
    </div>
  );
}

const identifierRows = [
  { id: 'ASIN', usedBy: 'Amazon', length: '10 characters', purpose: 'Amazon-specific product identifier', scope: 'Amazon only' },
  { id: 'SKU', usedBy: 'Seller', length: 'Custom (any)', purpose: 'Internal seller stock identifier', scope: 'Your account only' },
  { id: 'UPC', usedBy: 'Retail (North America)', length: '12 digits', purpose: 'Product barcode for retail', scope: 'Global (N. America)' },
  { id: 'EAN', usedBy: 'Global retail', length: '13 digits', purpose: 'International product barcode', scope: 'Global' },
  { id: 'ISBN', usedBy: 'Books', length: '13 digits', purpose: 'Identifier for books only', scope: 'Books globally' },
];

export function AmazonASINPage() {
  const faqItems = [
    {
      question: 'What is an Amazon ASIN number?',
      answer:
        'An ASIN (Amazon Standard Identification Number) is a unique 10-character alphanumeric code that Amazon assigns to every product in its catalog. It always starts with the letter B. Amazon uses it to track, identify, and organize products across all its marketplaces.',
    },
    {
      question: 'Where can I find the ASIN for any Amazon product?',
      answer:
        'You can find the ASIN in three places: in the product page URL after "/dp/" (e.g., amazon.in/dp/B08N5WRWNW), in the Product Information section at the bottom of the product page, or inside Seller Central under Manage Inventory next to each listing.',
    },
    {
      question: 'Is ASIN the same as SKU?',
      answer:
        'No. ASIN is assigned by Amazon and is shared by all sellers listing the same product. SKU (Stock Keeping Unit) is your own internal code that you create in Seller Central to manage your specific inventory. One ASIN can have multiple seller SKUs.',
    },
    {
      question: 'Can I choose my own ASIN?',
      answer:
        'No. Amazon automatically generates the ASIN when you create a new product listing. You cannot choose or change your ASIN. If your product already exists on Amazon, you must list against the existing ASIN rather than creating a new one.',
    },
    {
      question: 'Can I create an ASIN without a UPC or EAN barcode?',
      answer:
        'Yes, in some cases. Amazon offers GTIN exemptions for certain brands and product categories. You can apply for an exemption through Brand Registry or the Seller Central exemption request process. Category-specific exemptions are also available for handmade and certain branded products.',
    },
    {
      question: 'Does every country on Amazon have the same ASIN?',
      answer:
        'Not always. ASINs can differ between Amazon marketplaces. A product on Amazon.in may have a different ASIN than the same product on Amazon.com. When selling globally, always verify the correct ASIN on each specific marketplace.',
    },
    {
      question: 'What happens if I create a duplicate ASIN?',
      answer:
        'Amazon does not allow duplicate product listings. If you create a listing for a product that already exists, Amazon may suppress or remove your listing. Always search for an existing ASIN before creating a new one. Duplicate listings can also lead to account warnings.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="What Is Amazon ASIN Number? How to Find, Use & Check ASIN (2026 Guide) | EcomGrow"
        description="Learn what an Amazon ASIN number is, where to find it, and how to use it for product tracking, search, and listing optimization."
        canonical="https://ecomgrow.in/blog/amazon-asin-number"
        keywords="amazon asin number, what is asin amazon, amazon asin finder, how to find asin amazon india, asin vs sku, asin vs upc"
      />

      <Breadcrumb
        items={[
          { label: 'Blog', href: '/blog' },
          { label: 'Amazon ASIN Number', href: '/blog/amazon-asin-number' },
        ]}
      />

      {/* Hero */}
      <section className="bg-[#0B1F33] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-sm font-600 text-[#A8C0D6] uppercase tracking-wide mb-4">
            Amazon Seller Guide · 2026
          </span>
          <h1 className="text-4xl sm:text-5xl font-800 text-white mb-5 leading-tight">
            What Is Amazon ASIN Number? How to Find, Use & Check ASIN
          </h1>
          <p className="text-lg text-[#A8C0D6] leading-relaxed max-w-2xl">
            Amazon ASIN number is a unique identifier used to track products on Amazon. In this guide, you will learn what an ASIN is, where to find it, and how to use it effectively.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        {/* ASIN Finder Tool */}
        <div className="mb-14">
          <ASINFinder />
        </div>

        {/* What Is ASIN */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">What Is Amazon ASIN Number?</h2>
          <div className="bg-[#F2F4F8] border-l-4 border-[#0B1F33] rounded-r-xl px-5 py-4 mb-5">
            <p className="text-[#0B1F33] font-700 text-sm mb-1">Definition</p>
            <p className="text-[#374151] text-base leading-relaxed">
              ASIN stands for <strong>Amazon Standard Identification Number</strong>. It is a unique 10-character alphanumeric code that Amazon assigns to every product listed on its platform. It always starts with the letter "B" — for example, <strong>B08N5WRWNW</strong>.
            </p>
          </div>
          <p className="text-[#374151] leading-relaxed mb-4">
            Amazon uses ASINs to organize hundreds of millions of products in its catalog. When multiple sellers list the same product, they all share one ASIN. This keeps reviews, ratings, and product details consolidated in a single place.
          </p>
          <p className="text-[#374151] leading-relaxed">
            Exception: For books, the ASIN matches the ISBN (International Standard Book Number) rather than a B-prefixed code.
          </p>
        </section>

        {/* How to Find ASIN */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">How to Find Amazon ASIN Number</h2>
          <p className="text-[#5E7F99] mb-6">There are three ways to find the ASIN for any Amazon product.</p>
          <div className="space-y-4">
            {[
              {
                step: '1',
                title: 'Check the Product URL',
                detail: 'Open the product page on Amazon. Look at the URL in your browser address bar. The ASIN appears right after "/dp/". For example: amazon.in/dp/B08N5WRWNW — the ASIN is B08N5WRWNW.',
                note: 'Fastest method — works on any device without logging in.',
              },
              {
                step: '2',
                title: 'Product Details Section',
                detail: 'Scroll to the bottom of any Amazon product page. Look for the "Product Information" or "Technical Details" section. The ASIN is listed there directly alongside other product specs.',
                note: 'Useful when the URL is a shortened or redirected link.',
              },
              {
                step: '3',
                title: 'Amazon Seller Central',
                detail: 'Log in to Seller Central and go to Inventory → Manage Inventory. The ASIN is shown next to each product listing alongside your SKU. You can also search by product name or barcode to find the ASIN.',
                note: 'Required for sellers managing their own catalog.',
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-4 rounded-2xl border border-[#E6ECF2] p-5">
                <div className="w-8 h-8 bg-[#0B1F33] text-white rounded-full flex items-center justify-center font-700 text-sm shrink-0 mt-0.5">
                  {item.step}
                </div>
                <div>
                  <p className="font-700 text-[#0B1F33] mb-1">{item.title}</p>
                  <p className="text-[#374151] text-sm leading-relaxed mb-2">{item.detail}</p>
                  <p className="text-xs text-[#5E7F99] bg-[#F2F4F8] px-3 py-1.5 rounded-lg inline-block">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* What Is ASIN Used For */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">What Is ASIN Used For?</h2>
          <p className="text-[#374151] leading-relaxed mb-6">
            ASINs are not just tracking codes. They are the foundation of almost every seller activity on Amazon.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                title: 'Product Identification',
                desc: 'Every product on Amazon is uniquely identified by its ASIN. It prevents duplicate listings and keeps product data — title, images, specs — consistent across all sellers.',
              },
              {
                title: 'Listing Management',
                desc: 'When you add inventory on Seller Central, you match it to an existing ASIN or create a new one. The ASIN links your offer to the correct product detail page.',
              },
              {
                title: 'Advertising (PPC)',
                desc: 'All Amazon PPC campaigns — Sponsored Products, Sponsored Brands, Sponsored Display — target at the ASIN level. You bid on keywords or competitor ASINs to drive traffic.',
              },
              {
                title: 'Search Tracking',
                desc: 'You can track your ASIN\'s organic rank for specific keywords, monitor Buy Box status, and measure conversion rates. Tools like Brand Analytics use ASIN as the primary identifier.',
              },
              {
                title: 'FBA Inventory',
                desc: 'When you send products to Amazon\'s fulfillment centers, shipments are organized and tracked by ASIN. Amazon uses it to reconcile received units and manage warehouse placement.',
              },
              {
                title: 'Customer Reviews',
                desc: 'All reviews for a product consolidate under one ASIN. When multiple sellers list against the same ASIN, they all share the same review pool and rating.',
              },
            ].map((card) => (
              <div key={card.title} className="rounded-2xl border border-[#E6ECF2] p-5">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                  <p className="font-700 text-[#0B1F33] text-sm">{card.title}</p>
                </div>
                <p className="text-[#5E7F99] text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Example of ASIN */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">Example of Amazon ASIN</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            An ASIN is always 10 characters long. It starts with the letter "B" followed by 9 alphanumeric characters.
          </p>
          <div className="bg-[#F2F4F8] rounded-2xl border border-[#E6ECF2] p-6 mb-5">
            <p className="text-xs font-700 text-[#5E7F99] uppercase tracking-wide mb-3">Example ASIN</p>
            <p className="text-3xl font-800 text-[#0B1F33] tracking-widest mb-3">B08N5WRWNW</p>
            <div className="flex flex-wrap gap-3">
              <span className="bg-white border border-[#E6ECF2] text-[#5E7F99] text-xs px-3 py-1.5 rounded-lg">Starts with B</span>
              <span className="bg-white border border-[#E6ECF2] text-[#5E7F99] text-xs px-3 py-1.5 rounded-lg">10 characters total</span>
              <span className="bg-white border border-[#E6ECF2] text-[#5E7F99] text-xs px-3 py-1.5 rounded-lg">Letters + Numbers only</span>
              <span className="bg-white border border-[#E6ECF2] text-[#5E7F99] text-xs px-3 py-1.5 rounded-lg">Uppercase always</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex gap-4 text-sm">
              <span className="font-700 text-[#0B1F33] w-32 shrink-0">Where to find</span>
              <span className="text-[#374151]">amazon.in/dp/<strong>B08N5WRWNW</strong>/ref=...</span>
            </div>
            <div className="flex gap-4 text-sm">
              <span className="font-700 text-[#0B1F33] w-32 shrink-0">Format</span>
              <span className="text-[#374151]">B + 9 alphanumeric characters (e.g., B0ABC123DE)</span>
            </div>
            <div className="flex gap-4 text-sm">
              <span className="font-700 text-[#0B1F33] w-32 shrink-0">Exception</span>
              <span className="text-[#374151]">Books use ISBN as their ASIN</span>
            </div>
          </div>
        </section>

        {/* ASIN vs SKU vs UPC */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">ASIN vs SKU vs UPC</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            Sellers often confuse these identifiers. Each serves a different purpose. Here is a clear comparison:
          </p>
          <div className="overflow-x-auto rounded-2xl border border-[#E6ECF2]">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-[#0B1F33] text-white">
                  <th className="px-4 py-3 font-700">Identifier</th>
                  <th className="px-4 py-3 font-700">Assigned By</th>
                  <th className="px-4 py-3 font-700">Length</th>
                  <th className="px-4 py-3 font-700">Scope</th>
                  <th className="px-4 py-3 font-700">Purpose</th>
                </tr>
              </thead>
              <tbody>
                {identifierRows.map((row, i) => (
                  <tr key={row.id} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]'}>
                    <td className="px-4 py-3 font-700 text-[#0B1F33]">{row.id}</td>
                    <td className="px-4 py-3 text-[#5E7F99]">{row.usedBy}</td>
                    <td className="px-4 py-3 text-[#5E7F99]">{row.length}</td>
                    <td className="px-4 py-3 text-[#5E7F99]">{row.scope}</td>
                    <td className="px-4 py-3 text-[#5E7F99]">{row.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#5E7F99] mt-4">
            Key takeaway: ASIN is for Amazon's catalog. SKU is for your own inventory management. UPC/EAN are required to create a new ASIN unless you have a GTIN exemption.
          </p>
        </section>

        {/* How to Create a New ASIN */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">How to Create a New ASIN on Amazon</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            If your product does not already exist on Amazon, you need to create a new listing. Amazon automatically generates the ASIN when it is approved.
          </p>
          <div className="space-y-3 mb-5">
            {[
              { step: '1', label: 'Log in to Seller Central', desc: 'Go to sellercentral.amazon.in (India) or sellercentral.amazon.com and sign in to your account.' },
              { step: '2', label: 'Go to Inventory → Add a Product', desc: 'Click the Inventory menu at the top, then select "Add a Product" from the dropdown.' },
              { step: '3', label: 'Search for your product', desc: 'Type your product name, brand, or barcode. If the product already exists on Amazon, it will appear — match to that ASIN instead.' },
              { step: '4', label: 'Select "I\'m adding a product not sold on Amazon"', desc: 'If your product is genuinely new and not in Amazon\'s catalog, choose this option to create a fresh ASIN.' },
              { step: '5', label: 'Select the correct product category', desc: 'Choose the most relevant category carefully. This affects your referral fee percentage and product discoverability.' },
              { step: '6', label: 'Enter all product details', desc: 'Fill in product title, brand, description, bullet points, images, price, and inventory quantity.' },
              { step: '7', label: 'Add UPC or EAN barcode', desc: 'Enter the product barcode. Amazon uses this to verify uniqueness. If you don\'t have one, apply for a GTIN exemption first.' },
              { step: '8', label: 'Submit for review', desc: 'Submit the listing. Once approved, Amazon automatically generates a unique ASIN for your product — you cannot choose it yourself.' },
            ].map((item) => (
              <div key={item.step} className="flex gap-3 items-start bg-[#F9FAFB] border border-[#E6ECF2] rounded-xl px-4 py-3">
                <span className="w-6 h-6 bg-[#0B1F33] text-white rounded-full flex items-center justify-center text-xs font-700 shrink-0 mt-0.5">
                  {item.step}
                </span>
                <div>
                  <p className="font-700 text-[#0B1F33] text-sm">{item.label}</p>
                  <p className="text-[#5E7F99] text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4">
            <p className="text-sm text-[#374151]">
              <strong>Important:</strong> You cannot choose or modify your ASIN. Amazon assigns it automatically. Never copy an ASIN from another product — this creates a duplicate listing and violates Amazon's policies.
            </p>
          </div>
        </section>

        {/* Internal Links */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Related Tools and Guides</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: '/calculators/amazon-india-profit-calculator', label: 'Amazon India Profit Calculator', desc: 'Calculate your net profit per ASIN after all Amazon fees.' },
              { href: '/calculators/amazon-fba-calculator', label: 'Amazon FBA Calculator', desc: 'Estimate FBA fulfillment fees for your product by size and weight.' },
              { href: '/calculators/amazon-storage-fee-calculator-india', label: 'Amazon Storage Fee Calculator', desc: 'Calculate monthly and long-term storage fees for your FBA inventory.' },
              { href: '/marketplace-comparison/fba-vs-self-fulfilled', label: 'FBA vs Self Fulfilled (FBM)', desc: 'Decide which fulfillment model fits your product and margin.' },
              { href: '/guide/amazon-fba-fees-and-profit-guide', label: 'Amazon FBA Fees & Profit Guide', desc: 'Full breakdown of every fee Amazon charges sellers in India.' },
              { href: '/guide/amazon-listing-optimization-guide', label: 'Amazon Listing Optimization Guide', desc: 'Improve your ASIN ranking with better titles and content.' },
              { href: '/calculators/amazon-break-even-acos-calculator', label: 'Amazon Break-Even ACOS Calculator', desc: 'Find the max ACOS you can afford for any ASIN.' },
              { href: '/blog/how-to-calculate-amazon-profit-margin', label: 'How to Calculate Amazon Profit Margin', desc: 'Step-by-step guide to calculating true profitability per ASIN.' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between rounded-2xl border border-[#E6ECF2] bg-white px-5 py-4 hover:border-[#0B1F33] hover:bg-[#F2F4F8] transition-colors group"
              >
                <div>
                  <p className="font-700 text-[#0B1F33] text-sm">{link.label}</p>
                  <p className="text-xs text-[#5E7F99] mt-0.5">{link.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#5E7F99] group-hover:text-[#0B1F33] transition-colors shrink-0 ml-3" />
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-6">Frequently Asked Questions</h2>
          <FAQ items={faqItems} />
        </section>

        {/* Bottom CTA */}
        <div className="bg-[#0B1F33] rounded-2xl px-6 py-10 text-center">
          <p className="text-white font-800 text-2xl mb-3">Calculate Your Amazon Profit Per ASIN</p>
          <p className="text-[#A8C0D6] text-sm mb-6 max-w-md mx-auto">
            Use our free calculators to find your exact profit margin, FBA fees, and break-even price for any product.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/calculators/amazon-india-profit-calculator"
              className="inline-block bg-white text-[#0B1F33] font-700 text-sm px-6 py-3 rounded-xl hover:bg-[#F2F4F8] transition-colors"
            >
              Amazon India Profit Calculator
            </Link>
            <Link
              href="/calculators/amazon-fba-calculator"
              className="inline-block border border-white/30 text-white font-600 text-sm px-6 py-3 rounded-xl hover:bg-white/10 transition-colors"
            >
              Amazon FBA Calculator
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
