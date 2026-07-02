import { useState } from 'react';
import { ChevronRight, Tag, Package, FileText, Search, Smartphone, AlertCircle, CheckCircle, ArrowRight, HelpCircle } from 'lucide-react';
import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { navigate } from '../../router';

const faqData = [
  {
    q: 'Where is the barcode number on a Myntra product?',
    a: 'The barcode number is usually printed on the product tag attached to the item, on the outer packaging label, or on the invoice slip inside the parcel. Check all three if you cannot find it on the tag.',
  },
  {
    q: 'How do I find the barcode number on a Myntra product?',
    a: 'Look at the main product tag hanging from the garment or attached to the box. The barcode is a series of black vertical lines with a number printed below it. If the tag is missing, check the poly bag label or the Myntra invoice inside the parcel.',
  },
  {
    q: 'What if the Myntra barcode is missing?',
    a: 'If the barcode is missing from the tag, check the outer packaging and the invoice slip. For returns, you can still initiate a return using the order ID in the Myntra app. Contact Myntra support if you face issues.',
  },
  {
    q: 'Why is the Myntra barcode not scanning?',
    a: 'Common reasons: the barcode is blurred or torn, the camera lens is dirty, the lighting is poor, or the scanner app needs an update. Try scanning in bright light, clean the camera lens, and try Google Lens as a backup.',
  },
  {
    q: 'Is the Myntra product code the same as the barcode number?',
    a: 'Not always. The barcode number is the numeric code under the barcode lines, while the product code (also called style ID or SKU) is a separate identifier. They may appear on the same tag but are different numbers used for different purposes.',
  },
  {
    q: 'Can I return a Myntra item if the barcode is damaged?',
    a: 'Yes, in most cases. Myntra return eligibility is based on your order, not the barcode condition. Initiate the return through the app using your order ID. If the delivery person needs to scan and cannot, mention the barcode damage and they will usually note it.',
  },
  {
    q: 'Where is the barcode on a Myntra packet or outer packaging?',
    a: 'On the outer plastic poly bag or shipping label, there is usually a barcode with your order details. This is the shipping barcode, different from the product barcode on the item tag inside.',
  },
  {
    q: 'How should Myntra sellers print barcode labels properly?',
    a: 'Sellers should print barcodes at the recommended DPI (usually 300 DPI minimum), ensure the barcode is not stretched or compressed, use good quality label paper, and verify the barcode scans correctly before attaching it to the product.',
  },
  {
    q: 'Does Myntra use QR codes or regular barcodes?',
    a: 'Myntra products can have both. Regular barcodes (linear barcodes) are most common on product tags. Some packaging or seller labels may use QR codes. Both carry product identification information.',
  },
  {
    q: 'What should I do if there are multiple barcodes on the same packet?',
    a: 'Multiple barcodes usually mean one is the product barcode and another is the shipping or order barcode. For product identification and returns, use the barcode on the product tag inside. For delivery and tracking, the outer label barcode is used.',
  },
];

function FAQItem({ faq, index, open, onToggle }: { faq: typeof faqData[0]; index: number; open: boolean; onToggle: () => void }) {
  return (
    <div className="border border-[#E6ECF2] rounded-xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full text-left px-5 py-4 flex items-start justify-between gap-4 hover:bg-[#F7F9FC] transition-colors"
      >
        <span className="font-600 text-[#0B1F33] text-sm leading-snug">{faq.q}</span>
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
    headline: 'Where Is Barcode Number on Myntra Product and How to Find It Easily',
    description: 'Find where the barcode number is on a Myntra product, how to scan it, and what to do if it is missing or not working.',
    url: 'https://ecomgrow.in/where-is-barcode-number-on-myntra-product',
    datePublished: '2026-03-11',
    dateModified: '2026-03-11',
    author: { '@type': 'Organization', name: 'EcomGrow', url: 'https://ecomgrow.in' },
    publisher: { '@type': 'Organization', name: 'EcomGrow', url: 'https://ecomgrow.in' },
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

export function WhereisBarcodeOnMyntraArticle() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <SEOHead
        title="Where Is Barcode Number on Myntra Product"
        description="Find where the barcode number is on a Myntra product, how to scan it, and what to do if it is missing or not working."
        canonical="https://ecomgrow.in/where-is-barcode-number-on-myntra-product"
        keywords="where is barcode number on myntra product, barcode on myntra product, how to find barcode number on myntra product, myntra barcode number, myntra barcode not scanning, barcode on myntra packet, myntra return barcode"
        schema={schema}
      />

      <section className="bg-[#F2F4F8] py-12 px-6 border-b border-[#E6ECF2]">
        <div className="max-w-3xl mx-auto">
          <Breadcrumb items={[
            { label: 'Blog', href: '/blog' },
            { label: 'Where Is Barcode on Myntra Product', href: '/where-is-barcode-number-on-myntra-product' },
          ]} />
          <div className="mt-4 mb-5">
            <span className="inline-block bg-[#0B1F33]/10 text-[#0B1F33] text-xs font-700 px-3 py-1 rounded-full uppercase tracking-wide">
              Myntra Guide
            </span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-800 text-[#0B1F33] leading-tight mb-4">
            Where Is Barcode Number on Myntra Product and How to Find It Easily
          </h1>
          <p className="text-sm text-[#5E7F99] mb-5">EcomGrow Editorial Team &middot; March 2026 &middot; 6 min read</p>
          <p className="text-[#4B5563] leading-relaxed text-lg">
            The barcode number on a Myntra product is usually on the product tag attached to the item, the outer packaging label, or the invoice slip inside the parcel. Some products may have a QR code instead of a standard barcode. This guide shows you exactly where to look and what to do if you cannot find it.
          </p>
        </div>
      </section>

      <div className="bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">

          <div className="bg-[#F0F7FF] border border-[#BDD7F5] rounded-xl p-5 mb-10">
            <h2 className="text-base font-800 text-[#0B1F33] mb-3 flex items-center gap-2">
              <Search size={16} className="text-[#2563EB]" />
              Quick Answer
            </h2>
            <p className="text-[#374151] text-sm leading-relaxed">
              On most Myntra products, the barcode number is printed on the <strong>product tag</strong> (the small card or sticker attached to the item). If that is missing, check the <strong>outer poly bag label</strong> or the <strong>invoice slip</strong> inside the parcel. The number below the barcode lines is your barcode number. For a complete guide on finding and using the barcode, see the{' '}
              <a
                href="/how-to-get-myntra-barcode"
                onClick={e => { e.preventDefault(); navigate('/how-to-get-myntra-barcode'); }}
                className="text-[#2563EB] underline underline-offset-2 hover:text-[#1D4ED8] font-600"
              >
                Myntra barcode number guide
              </a>.
            </p>
          </div>

          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Where to Find Barcode on a Myntra Product</h2>
          <p className="text-[#4B5563] leading-relaxed mb-6 text-sm">
            There are three main places to look. Check them in this order — it saves time.
          </p>

          <div className="space-y-5 mb-10">
            <div className="bg-[#F7F9FC] rounded-xl border border-[#E6ECF2] p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-[#0B1F33] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Tag size={15} className="text-white" />
                </div>
                <h3 className="font-700 text-[#0B1F33]">On the Product Tag</h3>
              </div>
              <p className="text-[#4B5563] text-sm leading-relaxed">
                This is the most reliable place. For clothing, the barcode is usually on the main hanging tag or a smaller secondary tag. For footwear, check the tag inside the shoe box or the label on the sole. For accessories and bags, look at the tag attached to the item with a string or sticker.
              </p>
              <p className="text-[#4B5563] text-sm leading-relaxed mt-2">
                The barcode appears as a set of black vertical lines with a number printed just below them. That number below the lines is the barcode number.
              </p>
            </div>

            <div className="bg-[#F7F9FC] rounded-xl border border-[#E6ECF2] p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-[#0B1F33] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Package size={15} className="text-white" />
                </div>
                <h3 className="font-700 text-[#0B1F33]">On the Outer Packaging Label</h3>
              </div>
              <p className="text-[#4B5563] text-sm leading-relaxed">
                The outer plastic poly bag or shipping box has a label with order details. This label usually has a barcode too, but this is mostly the <em>shipping barcode</em> — it identifies your shipment, not the product itself. It can still be useful if the product tag is missing.
              </p>
              <p className="text-[#4B5563] text-sm leading-relaxed mt-2">
                Do not throw away the outer packaging before checking this label if you think the product barcode might be missing.
              </p>
            </div>

            <div className="bg-[#F7F9FC] rounded-xl border border-[#E6ECF2] p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-[#0B1F33] rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText size={15} className="text-white" />
                </div>
                <h3 className="font-700 text-[#0B1F33]">On the Invoice Slip Inside the Parcel</h3>
              </div>
              <p className="text-[#4B5563] text-sm leading-relaxed">
                Myntra usually includes an invoice or packing slip inside the bag. This slip contains order details and sometimes the product code or barcode. If the product tag is torn or missing, the invoice can help identify the product during return or exchange.
              </p>
              <p className="text-[#4B5563] text-sm leading-relaxed mt-2">
                Keep the invoice until you are sure you do not need to return or exchange the item.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">Barcode vs Product Code on Myntra</h2>
          <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
            These two are often confused, but they are not the same thing.
          </p>
          <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
            The <strong>barcode number</strong> is the number printed below the barcode lines. It is a machine-readable identifier tied to a specific product unit. Scan it with a barcode scanner or Google Lens and it returns product information.
          </p>
          <p className="text-[#4B5563] text-sm leading-relaxed mb-6">
            The <strong>product code</strong> (also called style ID or SKU) is a separate alphanumeric code assigned by Myntra or the brand. It identifies the style and variant but is used differently from the barcode. On some tags you will find both. On others, only one. For more on this, the{' '}
            <a
              href="/how-to-get-myntra-barcode"
              onClick={e => { e.preventDefault(); navigate('/how-to-get-myntra-barcode'); }}
              className="text-[#2563EB] underline underline-offset-2 hover:text-[#1D4ED8] font-600"
            >
              find barcode on Myntra product
            </a>{' '}page explains both in detail.
          </p>

          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">How to Scan the Barcode Number</h2>
          <p className="text-[#4B5563] text-sm leading-relaxed mb-4">
            You do not need a special device. Your phone camera is enough.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {[
              {
                icon: <Smartphone size={18} className="text-[#0B1F33]" />,
                title: 'Google Lens',
                desc: 'Open Google Lens, point at the barcode, and it will identify the product. Works even if the barcode is slightly faded. Available on Android and iOS.',
              },
              {
                icon: <Search size={18} className="text-[#0B1F33]" />,
                title: 'Barcode Scanner App',
                desc: 'Free apps like QR & Barcode Scanner on Android or iOS work well. Open the app, point at the barcode, and the number is decoded instantly.',
              },
              {
                icon: <Smartphone size={18} className="text-[#0B1F33]" />,
                title: 'Phone Camera',
                desc: 'Some phone cameras (like iPhone in iOS 16+) can scan QR codes and barcodes directly. Open the camera app and point it at the barcode.',
              },
            ].map((item, i) => (
              <div key={i} className="bg-[#F7F9FC] rounded-xl border border-[#E6ECF2] p-4">
                <div className="w-8 h-8 bg-white border border-[#E6ECF2] rounded-lg flex items-center justify-center mb-3">
                  {item.icon}
                </div>
                <p className="font-700 text-[#0B1F33] text-sm mb-1.5">{item.title}</p>
                <p className="text-[#4B5563] text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">What to Do if Barcode Is Missing or Not Scanning</h2>
          <p className="text-[#4B5563] text-sm leading-relaxed mb-4">
            Before panicking, try these steps one by one:
          </p>

          <div className="space-y-3 mb-8">
            {[
              { step: 'Check all tags again', desc: 'Sometimes there are two or three tags on the item. The barcode may be on a smaller secondary tag.' },
              { step: 'Check the outer packet', desc: 'The poly bag label often has a barcode. It may not be the product barcode but can help with returns.' },
              { step: 'Check the invoice', desc: 'The invoice slip inside usually has the product name and code. This can serve as proof of purchase for returns.' },
              { step: 'Try better lighting', desc: 'Barcodes are hard to scan in dim light. Take the product near a window or under a bright lamp and try again.' },
              { step: 'Clean your camera lens', desc: 'A smudged lens blurs the barcode. Wipe the lens with a soft cloth and try scanning again.' },
              { step: 'Use Google Lens', desc: 'Google Lens is better at reading damaged or faded barcodes than most scanner apps. If other tools fail, try this.' },
              { step: 'Note the product code from invoice', desc: 'If nothing works, the product code on the invoice or the order details in the Myntra app can usually identify your product for return or exchange purposes.' },
            ].map((item, i) => (
              <div key={i} className="flex gap-3 bg-[#F7F9FC] rounded-lg p-4 border border-[#E6ECF2]">
                <div className="w-6 h-6 bg-[#0B1F33] text-white rounded flex items-center justify-center flex-shrink-0 text-xs font-800">{i + 1}</div>
                <div>
                  <p className="font-700 text-[#0B1F33] text-sm mb-0.5">{item.step}</p>
                  <p className="text-[#4B5563] text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">Why Barcode Matters for Return and Exchange</h2>
          <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
            When you initiate a return on Myntra, the delivery agent may scan the barcode on the product before picking it up. This scan confirms that the item being returned matches the order. It is a simple verification step that protects both the buyer and the seller.
          </p>
          <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
            For sellers, barcode integrity is especially important. If the barcode is missing, torn, or scanned incorrectly during a return, it can cause reconciliation issues and delay refunds or replacements.
          </p>
          <p className="text-[#4B5563] text-sm leading-relaxed mb-6">
            Even if you are a buyer, it is good practice to not remove or damage the product tag — including the barcode — until you are sure you want to keep the item. Myntra's return window is typically 14 to 30 days depending on the category.
          </p>

          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">Common Barcode Problems and Quick Fixes</h2>
          <p className="text-[#4B5563] text-sm leading-relaxed mb-4">
            Here are real problems buyers and sellers face, with practical fixes for each.
          </p>

          <div className="space-y-3 mb-10">
            {[
              {
                problem: 'Barcode sticker is torn or peeled',
                fix: 'Check if the number is still readable below the torn part. If yes, enter it manually. If not, use the product code on the invoice for returns.',
              },
              {
                problem: 'Barcode is blurred or printed poorly',
                fix: 'Try scanning in very bright light at different angles. Google Lens handles blurred barcodes better than regular scanner apps.',
              },
              {
                problem: 'Multiple barcodes on one packet',
                fix: 'The barcode on the product tag is the product barcode. The barcode on the outer packaging is the shipping barcode. Use the product tag barcode for product identification.',
              },
              {
                problem: 'Tag is completely missing',
                fix: 'Check the invoice slip for the product code and order details. For returns, use the order ID in the Myntra app — you usually do not need the barcode to initiate a return.',
              },
              {
                problem: 'QR code not opening properly',
                fix: 'Try Google Lens instead of a barcode app. Make sure your phone camera is focused and the QR code is fully visible in the frame without shadows.',
              },
              {
                problem: 'Wrong barcode on wrong size or colour',
                fix: 'This is a seller error. If you received the wrong item, raise a return request citing "wrong item received." Do not scan or remove any tags as you will need to return the item.',
              },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl border border-[#E6ECF2] p-4 flex gap-3">
                <AlertCircle size={15} className="text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-700 text-[#0B1F33] text-sm mb-1">{item.problem}</p>
                  <p className="text-[#4B5563] text-sm leading-relaxed">
                    <span className="font-600 text-[#374151]">Fix: </span>{item.fix}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#F0F7FF] border border-[#BDD7F5] rounded-xl p-6 mb-10">
            <h2 className="text-lg font-800 text-[#0B1F33] mb-3">Helpful Myntra Barcode Resource</h2>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-4">
              If you want a deeper understanding of how Myntra barcodes work — including how sellers should generate and attach them, what to do when barcodes are rejected, and how the system works for both buyers and sellers — this resource covers everything in one place.
            </p>
            <a
              href="/how-to-get-myntra-barcode"
              onClick={e => { e.preventDefault(); navigate('/how-to-get-myntra-barcode'); }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1F33] text-white rounded-lg font-700 text-sm hover:bg-[#0D2A47] transition-colors"
            >
              Read: Myntra Barcode Number Guide
              <ArrowRight size={15} />
            </a>
          </div>

          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Frequently Asked Questions</h2>
          <div className="space-y-3 mb-10">
            {faqData.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                index={i}
                open={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? null : i)}
              />
            ))}
          </div>

          <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#0B1F33] rounded-lg flex items-center justify-center flex-shrink-0">
                <HelpCircle size={18} className="text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-800 text-[#0B1F33] mb-2">Need Help With Myntra Selling or Cataloging?</h2>
                <p className="text-[#4B5563] text-sm leading-relaxed mb-4">
                  Getting your barcode right is just one part of selling well on Myntra. If you need help with listing quality, catalog setup, marketplace operations, or growing your Myntra sales, EcomGrow works with brands to improve their marketplace presence and results.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="/contact"
                    onClick={e => { e.preventDefault(); navigate('/contact'); }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1F33] text-white rounded-lg font-700 text-sm hover:bg-[#0D2A47] transition-colors"
                  >
                    Talk to EcomGrow
                    <ArrowRight size={14} />
                  </a>
                  <a
                    href="/how-to-get-myntra-barcode"
                    onClick={e => { e.preventDefault(); navigate('/how-to-get-myntra-barcode'); }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#D1D9E0] text-[#374151] rounded-lg font-600 text-sm hover:bg-white transition-colors"
                  >
                    Barcode number on Myntra product
                    <ChevronRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>

      </div>
      </div>
    </>
  );
}
