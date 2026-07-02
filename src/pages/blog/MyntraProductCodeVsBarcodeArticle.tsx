import { useState } from 'react';
import { ChevronRight, Tag, Barcode, ArrowRight, CheckCircle, Lightbulb, AlertCircle, ScanLine, FileText } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Breadcrumb } from '../../components/Breadcrumb';
import { navigate } from '../../router';

const faqData = [
  {
    q: 'Is the Myntra product code the same as the barcode number?',
    a: 'No. The barcode is used for scanning and logistics — it is the numeric string printed under the black barcode lines. The product code (also called style ID or SKU) is a separate alphanumeric identifier used for cataloging and identifying the exact item and variant. Both can appear on the same tag but serve entirely different purposes.',
  },
  {
    q: 'Where can I find the product code on Myntra?',
    a: 'You can find the product code in your Myntra order details, on the product listing page under item information, or on the product tag itself. It is usually labelled as "Style ID", "SKU", "Article No", or "Product Code" depending on the brand.',
  },
  {
    q: 'Where can I find the barcode number on a Myntra product?',
    a: 'The barcode number is printed below the barcode lines on the product tag, on the outer packaging label, or on the invoice slip inside your parcel. If you cannot find it in one place, check all three — the number should appear in at least one of them.',
  },
  {
    q: 'Which code do I need for a Myntra return?',
    a: 'For a standard return, you do not need to provide either code manually. Just initiate the return through the Myntra app using your order ID. The delivery agent scans the barcode during pickup. However, if there is a dispute — such as a wrong item being sent — you may need the product code to help support verify what was actually delivered.',
  },
  {
    q: 'Can the barcode number and product code ever be the same?',
    a: 'Technically possible but very unlikely. Barcode numbers are usually long numeric strings (like EAN-13 with 13 digits), while product codes are shorter alphanumeric identifiers. They are designed for different systems and almost never match.',
  },
  {
    q: 'What should I do if the barcode and product code on a Myntra tag do not match the item I received?',
    a: 'This usually means you received the wrong item. Raise a "wrong item received" return request through the Myntra app immediately. Take photos of the tag and item as evidence before initiating the return. Both the barcode and product code on the tag can help support verify the discrepancy.',
  },
  {
    q: 'Do Myntra sellers need to print both a barcode and a product code?',
    a: 'Yes. Sellers need to attach a barcode label that meets Myntra\'s scanning requirements for warehouse and delivery operations. The product code is used internally to match listings, inventory, and orders. Both need to be accurate and consistent — errors in either can lead to returns, inventory problems, or account flags.',
  },
];

const comparisonRows = [
  { feature: 'Type', barcode: 'Numeric', productCode: 'Alphanumeric' },
  { feature: 'Primary use', barcode: 'Scanning (machines read it)', productCode: 'Item identification' },
  { feature: 'Return use', barcode: 'Yes — scanned at pickup', productCode: 'Sometimes — for dispute resolution' },
  { feature: 'Format example', barcode: '8901234567890 (EAN-13)', productCode: 'NM132456M or STYLE-001-M' },
  { feature: 'Location', barcode: 'Tag, outer packet, invoice', productCode: 'App, invoice, tag' },
  { feature: 'Used by', barcode: 'Warehouse, delivery agents', productCode: 'Catalog, inventory, support' },
];

function FAQItem({ faq, open, onToggle }: { faq: typeof faqData[0]; open: boolean; onToggle: () => void }) {
  return (
    <div className="border border-[#E6ECF2] rounded-xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full text-left px-5 py-4 flex items-start justify-between gap-4 hover:bg-[#F7F9FC] transition-colors"
      >
        <span className="font-semibold text-[#0B1F33] text-sm leading-snug">{faq.q}</span>
        <ChevronRight
          size={16}
          className={`text-[#6B7280] flex-shrink-0 mt-0.5 transition-transform duration-200 ${open ? 'rotate-90' : ''}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-4 bg-[#F7F9FC]">
          <p className="text-[#4B5563] text-sm leading-relaxed">{faq.a}</p>
        </div>
      )}
    </div>
  );
}

const schema = [
  {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'Myntra Product Code vs Barcode Number Explained (Key Differences + When to Use)',
    description: 'Understand the difference between Myntra product code and barcode number. Learn where to find each, when to use them, and how they affect returns, scanning, and order verification.',
    url: 'https://ecomgrow.in/myntra-product-code-vs-barcode-number',
    datePublished: '2026-03-11',
    dateModified: '2026-03-24',
    author: { '@type': 'Organization', name: 'EcomGrow' },
    publisher: { '@type': 'Organization', name: 'EcomGrow', logo: { '@type': 'ImageObject', url: 'https://ecomgrow.in/modigold.png' } },
    mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://ecomgrow.in/myntra-product-code-vs-barcode-number' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqData.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  },
];

export function MyntraProductCodeVsBarcodeArticle() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <Helmet>
        <title>Myntra Product Code vs Barcode Number Explained (Key Differences + When to Use)</title>
        <meta name="description" content="Understand the difference between Myntra product code and barcode number. Learn where to find each, when to use them, and how they affect returns, scanning, and order verification." />
        <meta name="keywords" content="myntra product code vs barcode, myntra barcode number, myntra product code, difference between barcode and product code myntra, myntra style id, myntra SKU" />
        <link rel="canonical" href="https://ecomgrow.in/myntra-product-code-vs-barcode-number" />
        <meta property="og:title" content="Myntra Product Code vs Barcode Number Explained (Key Differences + When to Use)" />
        <meta property="og:description" content="Understand the difference between Myntra product code and barcode number. Learn where to find each, when to use them, and how they affect returns, scanning, and order verification." />
        <meta property="og:url" content="https://ecomgrow.in/myntra-product-code-vs-barcode-number" />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Myntra Product Code vs Barcode Number Explained (Key Differences + When to Use)" />
        <meta name="twitter:description" content="Understand the difference between Myntra product code and barcode number. Learn where to find each, when to use them, and how they affect returns, scanning, and order verification." />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <div className="min-h-screen bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">

          <Breadcrumb items={[
            { label: 'Home', href: '/' },
            { label: 'Blog', href: '/blog' },
            { label: 'Myntra Product Code vs Barcode Number', href: '/myntra-product-code-vs-barcode-number' },
          ]} />

          <div className="mt-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-semibold uppercase tracking-wide text-[#92400E] bg-[#FEF3C7] px-2.5 py-1 rounded-full">Comparison Guide</span>
              <span className="text-xs text-[#6B7280]">Mar 2026</span>
              <span className="text-xs text-[#6B7280]">6 min read</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1F33] leading-tight mb-4">
              Myntra Product Code vs Barcode Number Explained
            </h1>
            <p className="text-lg text-[#4B5563] leading-relaxed">
              This page explains the difference between the Myntra product code and the barcode number — where to find each one, when to use them, and how they affect returns, scanning, and order verification.
            </p>
          </div>

          {/* Quick Summary */}
          <section className="mb-10" id="quick-summary">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-4">Quick Summary</h2>
            <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl p-5">
              <div className="flex items-start gap-3">
                <CheckCircle size={18} className="text-[#16A34A] flex-shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <p className="text-sm text-[#166534]">
                    <span className="font-semibold">Barcode</span> — a numeric code used for scanning at warehouses, during delivery, and at return pickups. Machines read it, not humans.
                  </p>
                  <p className="text-sm text-[#166534]">
                    <span className="font-semibold">Product code</span> — an alphanumeric identifier used to identify the specific item and variant in Myntra's catalog. It distinguishes size M from size L, blue from red.
                  </p>
                  <p className="text-sm text-[#166534]">
                    They are not the same number and are not interchangeable. Both can appear on the same tag — but serve completely different purposes.
                  </p>
                  <p className="text-sm text-[#166534]">
                    When returning an item, the barcode is scanned. When identifying the wrong size or variant received, the product code is what matters.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Comparison Table */}
          <section className="mb-10" id="comparison-table">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-4">Difference Between Myntra Product Code and Barcode</h2>
            <p className="text-[#4B5563] leading-relaxed mb-5">
              Here is a structured comparison so you can see the key differences at a glance.
            </p>

            <div className="overflow-x-auto rounded-xl border border-[#E6ECF2]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#0B1F33] text-white">
                    <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wide">Feature</th>
                    <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wide">
                      <div className="flex items-center gap-1.5">
                        <Barcode size={14} />
                        Barcode
                      </div>
                    </th>
                    <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wide">
                      <div className="flex items-center gap-1.5">
                        <Tag size={14} />
                        Product Code
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}>
                      <td className="px-5 py-3.5 font-semibold text-[#0B1F33] text-xs uppercase tracking-wide border-r border-[#E6ECF2]">{row.feature}</td>
                      <td className="px-5 py-3.5 text-[#1E3A8A] border-r border-[#E6ECF2]">{row.barcode}</td>
                      <td className="px-5 py-3.5 text-[#7C2D12]">{row.productCode}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Which One Should You Use */}
          <section className="mb-10" id="which-to-use">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-4">Which One Should You Use?</h2>
            <p className="text-[#4B5563] leading-relaxed mb-5">
              The answer depends on what you are trying to do. Here is the clearest way to think about it:
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-[#EFF6FF] rounded-xl p-5 border border-[#BFDBFE]">
                <div className="flex items-center gap-2 mb-3">
                  <ScanLine size={18} className="text-[#1D4ED8]" />
                  <span className="font-bold text-[#1E40AF] text-sm">Use the barcode when:</span>
                </div>
                <ul className="space-y-2">
                  {[
                    'Scanning or verifying an item physically',
                    'Checking a return or delivery label',
                    'Confirming the correct item is packed',
                    'A delivery agent or warehouse needs to scan during operations',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[#1E3A8A]">
                      <ArrowRight size={13} className="text-[#3B82F6] flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#FFF7ED] rounded-xl p-5 border border-[#FED7AA]">
                <div className="flex items-center gap-2 mb-3">
                  <FileText size={18} className="text-[#C2410C]" />
                  <span className="font-bold text-[#C2410C] text-sm">Use the product code when:</span>
                </div>
                <ul className="space-y-2">
                  {[
                    'Identifying the exact item, size, or colour variant',
                    'Matching order details to inventory records',
                    'Verifying a catalog listing or product reference',
                    'Raising a support dispute for a wrong item received',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[#7C2D12]">
                      <ArrowRight size={13} className="text-[#F97316] flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Are they the same */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-3">Are the Product Code and Barcode Number the Same Thing?</h2>
            <p className="text-[#4B5563] leading-relaxed mb-3">
              No. They serve completely different purposes and are almost never the same number.
            </p>
            <p className="text-[#4B5563] leading-relaxed mb-3">
              Think of it this way: the barcode number is like a postal address — it helps the system route and scan the item quickly. The product code is like a name — it identifies exactly what the item is.
            </p>
            <p className="text-[#4B5563] leading-relaxed">
              Both can appear on the same product tag, but they communicate different things to different parts of the system. Mixing them up can cause problems — especially for sellers managing inventory or buyers raising return disputes.
            </p>
          </section>

          {/* Where to find barcode */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-3">Where to Find the Barcode Number</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              The barcode number appears in three main places. Check all three if you cannot find it in the first:
            </p>
            <div className="space-y-3 mb-4">
              {[
                {
                  label: 'Product tag on the item',
                  desc: 'Look for the barcode lines and the numeric string printed directly below them on the hanging tag or sticker.',
                },
                {
                  label: 'Outer packaging or poly bag label',
                  desc: 'The outer packet has a shipping label with a barcode. This may be a delivery barcode — but the product barcode number is usually also printed nearby.',
                },
                {
                  label: 'Invoice slip inside the parcel',
                  desc: 'Myntra includes an invoice in most parcels. The barcode or barcode number is often printed on this slip.',
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 bg-[#F7F9FC] rounded-lg p-4">
                  <span className="w-6 h-6 rounded-full bg-[#0B1F33] text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                  <div>
                    <p className="font-semibold text-[#0B1F33] text-sm mb-0.5">{item.label}</p>
                    <p className="text-sm text-[#4B5563]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-[#4B5563]">
              For a detailed walkthrough,{' '}
              <a href="/where-is-barcode-number-on-myntra-product" className="text-[#0B6FBF] underline hover:text-[#0851A0] transition-colors font-medium">this guide on where to find the barcode number on a Myntra product</a>{' '}
              explains each location step by step.
            </p>
          </section>

          {/* Where to find product code */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-3">Where to Find the Myntra Product Code</h2>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              The product code is accessible in several places depending on whether you are a buyer or a seller:
            </p>
            <ul className="space-y-2 mb-4">
              {[
                { label: 'Myntra app or website', desc: 'Go to your order, tap on the item, and look for "Style ID" or "Product Code" in the item details.' },
                { label: 'Product tag', desc: 'Often printed alongside the barcode, sometimes labelled as "Style", "Article No", or "SKU".' },
                { label: 'Invoice slip', desc: 'The product code may appear on the invoice inside your parcel as part of the order line items.' },
                { label: 'Seller portal', desc: 'For sellers, accessible in inventory management, catalog listings, and order management sections.' },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#4B5563]">
                  <CheckCircle size={15} className="text-[#16A34A] flex-shrink-0 mt-0.5" />
                  <span><span className="font-semibold text-[#0B1F33]">{item.label}</span> — {item.desc}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Returns */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-3">Which One Matters for Returns?</h2>
            <p className="text-[#4B5563] leading-relaxed mb-3">
              For a standard return on Myntra, you do not need to provide either code manually. Returns are processed through the app using your order ID, and the delivery agent scans the barcode at pickup.
            </p>
            <p className="text-[#4B5563] leading-relaxed mb-3">
              However, the barcode becomes critical if there is a dispute. If the barcode on the returned item does not match the original order, Myntra may flag the return. This is why it is important to return the exact item with the original tag and barcode intact.
            </p>
            <p className="text-[#4B5563] leading-relaxed">
              The product code matters when you received the wrong item or wrong size. Support teams use it to verify exactly what was sent versus what was ordered. See the{' '}
              <a href="/how-to-get-myntra-barcode" className="text-[#0B6FBF] underline hover:text-[#0851A0] transition-colors font-medium">Myntra barcode number guide</a>{' '}
              for more on how returns and scanning work.
            </p>
          </section>

          {/* Real examples */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-4">Real Situations Where This Distinction Matters</h2>
            <div className="space-y-4">
              {[
                {
                  title: 'Buyer sees two codes on the tag and gets confused',
                  body: 'A customer opens their parcel and sees a long numeric code and a shorter alphanumeric code on the same tag. The answer: the numeric one under the black lines is the barcode number. The other is the product code or SKU.',
                },
                {
                  title: 'Seller needs to confirm the correct size before packing',
                  body: 'A Myntra seller has a size S and a size M of the same garment. The barcodes look similar. The seller checks the product code to confirm each variant before packing — without this step, the wrong size ships.',
                },
                {
                  title: 'Barcode visible but product code needed to identify variant',
                  body: 'A customer contacts support claiming they received the wrong colour. Support asks for the product code to look up the exact variant ordered. The barcode alone does not tell you the colour — the product code does.',
                },
                {
                  title: 'Outer packet label does not match inner product tag',
                  body: 'A buyer notices the barcode on the outer packet does not match the barcode on the product tag inside. This typically means the wrong item was shipped. Raise a "wrong item received" return request and photograph both codes before returning.',
                },
              ].map((item, i) => (
                <div key={i} className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-5">
                  <div className="flex items-start gap-3">
                    <AlertCircle size={16} className="text-[#D97706] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#92400E] text-sm mb-1">{item.title}</p>
                      <p className="text-sm text-[#92400E]">{item.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Sellers */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-3">Which One Matters More for Sellers?</h2>
            <p className="text-[#4B5563] leading-relaxed mb-3">
              Both matter equally, and errors in either can cause real operational problems:
            </p>
            <ul className="space-y-2 mb-4">
              <li className="flex items-start gap-2.5 text-sm text-[#4B5563]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0B6FBF] flex-shrink-0 mt-1.5" />
                A wrong or unreadable barcode means the item cannot be scanned in Myntra's warehouse — leading to delays, rejections, or items going missing in inventory.
              </li>
              <li className="flex items-start gap-2.5 text-sm text-[#4B5563]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0B6FBF] flex-shrink-0 mt-1.5" />
                A wrong product code means the item links to the wrong catalog listing — causing wrong items to be packed, catalog errors, and customer complaints.
              </li>
              <li className="flex items-start gap-2.5 text-sm text-[#4B5563]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0B6FBF] flex-shrink-0 mt-1.5" />
                Sellers must ensure both codes are accurate and consistent across the tag, the catalog listing, and the shipment label.
              </li>
            </ul>
          </section>

          {/* Internal link CTA */}
          <section className="mb-10">
            <div className="bg-[#F0F7FF] border border-[#BFDBFE] rounded-xl p-6">
              <div className="flex items-start gap-3 mb-3">
                <Lightbulb size={18} className="text-[#1D4ED8] flex-shrink-0 mt-0.5" />
                <h2 className="text-base font-bold text-[#0B1F33]">Looking for more detail on Myntra barcodes?</h2>
              </div>
              <p className="text-sm text-[#4B5563] leading-relaxed mb-3">
                The{' '}
                <a href="/how-to-get-myntra-barcode" className="text-[#0B6FBF] underline hover:text-[#0851A0] transition-colors font-medium">Myntra barcode number guide</a>{' '}
                covers everything from where to find the barcode to how sellers should handle barcode-related errors.
              </p>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                To understand exactly where the barcode number appears on the product, tag, or packaging, see{' '}
                <a href="/where-is-barcode-number-on-myntra-product" className="text-[#0B6FBF] underline hover:text-[#0851A0] transition-colors font-medium">where is the barcode number on a Myntra product</a>.
              </p>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-2">Frequently Asked Questions</h2>
            <p className="text-sm text-[#6B7280] mb-5">Common questions about Myntra product codes and barcode numbers.</p>
            <div className="space-y-3">
              {faqData.map((faq, i) => (
                <FAQItem
                  key={i}
                  faq={faq}
                  open={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                />
              ))}
            </div>
          </section>

          <div className="border-t border-[#E6ECF2] pt-6 mt-8">
            <button
              onClick={() => navigate('/blog')}
              className="flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#0B1F33] transition-colors"
            >
              <ArrowRight size={14} className="rotate-180" />
              Back to all articles
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
