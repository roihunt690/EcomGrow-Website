import { useState } from 'react';
import { ChevronRight, Tag, Package, FileText, Smartphone, AlertCircle, CheckCircle, ArrowRight, HelpCircle, Camera, Search } from 'lucide-react';
import { SEOHead } from '../../components/SEOHead';
import { navigate } from '../../router';

const faqData = [
  {
    q: 'Can I return a Myntra item if the tag is missing?',
    a: 'Yes, in most cases you can still return the item. Myntra return eligibility is based on your order ID, not the physical tag. Raise the return through the Myntra app, explain that the tag is missing, and provide clear photos of the product and barcode label from the packaging.',
  },
  {
    q: 'What do I do if the Myntra return tag is removed or cut off?',
    a: 'First, do not panic. Check the outer packet label, the invoice slip inside, and the barcode on the product packaging. Take clear photos of everything and raise the return through the app. Mention in the return reason that the tag was missing when delivered.',
  },
  {
    q: 'Will Myntra reject my return if the tag is missing?',
    a: 'Myntra may reject the return if the product appears to have been used and the tag is missing. However, if the tag was missing at the time of delivery, you should raise the issue immediately and mention it clearly in your return request with photos as evidence.',
  },
  {
    q: 'Where can I find the barcode if the tag is missing?',
    a: 'Check the outer poly bag or shipping label, the invoice slip inside the parcel, and any sticker labels on the product box. The barcode number may also appear in your Myntra app order details under the item details section.',
  },
  {
    q: 'What photos should I take before raising a Myntra return?',
    a: 'Take photos of the full product, the outer packet and shipping label, the invoice slip, any barcode labels visible, the item from all sides, and any defect or reason for return. Good photos are your strongest evidence when raising a return.',
  },
  {
    q: 'How long do I have to raise a return on Myntra?',
    a: 'Myntra typically allows returns within 14 to 30 days of delivery depending on the product category. Check the return window mentioned in your order details in the Myntra app. Do not delay if the tag is missing, raise the issue as soon as possible.',
  },
  {
    q: 'What if the Myntra delivery partner scans the barcode and it does not work?',
    a: 'If the barcode on the product or packaging is damaged or unreadable, inform the delivery partner and note it down. You can also contact Myntra customer support and provide your order ID as alternative identification. The order ID is always available in the Myntra app.',
  },
  {
    q: 'Is the barcode on the Myntra packet the same as the product tag barcode?',
    a: 'No. The barcode on the outer shipping packet is a logistics or shipping barcode for delivery tracking. The barcode on the product tag inside is the product identification barcode. For returns, the product barcode is more relevant, but your order ID works for all return scenarios.',
  },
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
    headline: 'Myntra Return Tag Missing: What To Do',
    description: 'Learn what to do if your Myntra return tag is missing. Check barcode, packet, invoice, and order details before raising return or exchange.',
    url: 'https://ecomgrow.in/myntra-return-tag-missing-what-to-do',
    datePublished: '2026-03-11',
    dateModified: '2026-03-11',
    author: {
      '@type': 'Organization',
      name: 'EcomGrow',
      url: 'https://ecomgrow.in',
    },
    publisher: {
      '@type': 'Organization',
      name: 'EcomGrow',
      url: 'https://ecomgrow.in',
    },
    image: 'https://ecomgrow.in/modigold.png',
    keywords: 'myntra return tag missing, myntra tag removed return, myntra barcode tag missing, can I return Myntra item without tag, myntra return barcode missing',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqData.map(faq => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  },
];

export function MyntraReturnTagMissingArticle() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <SEOHead
        title="Myntra Return Tag Missing: What To Do"
        description="Learn what to do if your Myntra return tag is missing. Check barcode, packet, invoice, and order details before raising return or exchange."
        canonical="https://ecomgrow.in/myntra-return-tag-missing-what-to-do"
        keywords="myntra return tag missing, myntra tag removed return, myntra barcode tag missing, can I return Myntra item without tag, myntra return barcode missing, myntra return exchange tag issue, barcode number on myntra product"
        schema={schema}
      />

      <div className="bg-white min-h-screen">
        <div className="bg-[#F7F9FC] border-b border-[#E6ECF2] py-3 px-4">
          <div className="max-w-3xl mx-auto">
            <nav className="flex items-center gap-1.5 text-xs text-[#6B7280]">
              <a href="/" onClick={e => { e.preventDefault(); navigate('/'); }} className="hover:text-[#0B1F33] transition-colors">Home</a>
              <ChevronRight size={12} />
              <a href="/blog" onClick={e => { e.preventDefault(); navigate('/blog'); }} className="hover:text-[#0B1F33] transition-colors">Blog</a>
              <ChevronRight size={12} />
              <span className="text-[#0B1F33] font-medium">Myntra Return Tag Missing</span>
            </nav>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 py-10">

          <div className="mb-8">
            <div className="inline-flex items-center gap-1.5 bg-[#FEF3C7] text-[#92400E] text-xs font-semibold px-3 py-1 rounded-full mb-4">
              <Tag size={12} />
              Myntra Help
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#0B1F33] leading-tight mb-4">
              Myntra Return Tag Missing: What To Do
            </h1>
            <p className="text-[#4B5563] text-base leading-relaxed">
              Missing return tag on a Myntra order? You are not the only one. This happens quite often and in most cases the return can still be done. Read this before you panic or give up on the return.
            </p>
          </div>

          <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-5 mb-8">
            <div className="flex items-center gap-2 mb-3">
              <Search size={16} className="text-[#2563EB]" />
              <span className="font-bold text-[#1D4ED8] text-sm uppercase tracking-wide">Quick Answer</span>
            </div>
            <p className="text-[#1E40AF] text-sm leading-relaxed font-medium">
              If your Myntra return tag is missing, do not throw away the packet. Check the outer shipping label, the invoice slip inside the parcel, and any barcode sticker on the product packaging. Then raise your return through the Myntra app using your order ID. You do not always need the physical tag to return an item.
            </p>
          </div>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-4">Why the Tag Matters for a Myntra Return</h2>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
              The return tag on a Myntra product serves as a quick verification tool. When a delivery partner or warehouse team picks up your return, they use the tag barcode to confirm the item matches the order.
            </p>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
              Without the tag, the verification step becomes manual. This can slow down your return, cause confusion, or in some cases lead to a rejection if the item cannot be matched to your order.
            </p>
            <p className="text-[#4B5563] text-sm leading-relaxed">
              That said, the tag is not the only way to verify an item. The outer packet label, invoice slip, and your order details in the app all carry the same information in different forms.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-4">Can You Return a Myntra Item Without the Tag?</h2>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
              In most cases, yes. Myntra's return policy is tied to your order, not the physical tag. You can initiate a return through the app using your order ID even if the tag is missing.
            </p>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
              However, there are situations where Myntra may decline the return:
            </p>
            <ul className="space-y-2 mb-3">
              {[
                'The tag appears to have been deliberately removed after use',
                'The item looks used and there is no tag to confirm it was returned unused',
                'The return window has passed',
                'The product category has a strict no-tag-no-return policy',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <AlertCircle size={14} className="text-[#F59E0B] flex-shrink-0 mt-0.5" />
                  <span className="text-[#4B5563] text-sm">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-[#4B5563] text-sm leading-relaxed">
              If the tag was missing when you received the parcel, report it immediately. That is a strong case for a return even without the tag.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-5">What to Check If the Tag Is Missing</h2>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-5">
              Before raising a return, check these four things carefully. Any one of them can help you complete the return even without the original tag.
            </p>

            <div className="space-y-4">
              <div className="border border-[#E6ECF2] rounded-xl p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-[#DBEAFE] rounded-full flex items-center justify-center flex-shrink-0">
                    <Package size={14} className="text-[#2563EB]" />
                  </div>
                  <h3 className="font-bold text-[#0B1F33] text-sm">1. Check the Outer Packet Label</h3>
                </div>
                <p className="text-[#4B5563] text-sm leading-relaxed">
                  The outer plastic poly bag or shipping cover has a label stuck on it with your name, address, and order details. This label usually has a barcode or QR code. Keep this bag safe. Do not throw it away before the return is complete.
                </p>
              </div>

              <div className="border border-[#E6ECF2] rounded-xl p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-[#DCFCE7] rounded-full flex items-center justify-center flex-shrink-0">
                    <FileText size={14} className="text-[#16A34A]" />
                  </div>
                  <h3 className="font-bold text-[#0B1F33] text-sm">2. Check the Invoice Slip Inside</h3>
                </div>
                <p className="text-[#4B5563] text-sm leading-relaxed">
                  Most Myntra orders come with a printed invoice or packing slip inside the parcel. This paper has your order number, item details, price, and in many cases a barcode. This is very useful for returns. Keep it safe.
                </p>
              </div>

              <div className="border border-[#E6ECF2] rounded-xl p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-[#FEF3C7] rounded-full flex items-center justify-center flex-shrink-0">
                    <Tag size={14} className="text-[#D97706]" />
                  </div>
                  <h3 className="font-bold text-[#0B1F33] text-sm">3. Check the Barcode on the Product or Packet</h3>
                </div>
                <p className="text-[#4B5563] text-sm leading-relaxed mb-2">
                  Even if the hanging tag is missing, many garments and products have a barcode sticker directly on the product, the inner packaging box, or the product polybag. Look carefully on all surfaces.
                </p>
                <p className="text-[#4B5563] text-sm leading-relaxed">
                  For more help on finding this, the{' '}
                  <a
                    href="/how-to-get-myntra-barcode"
                    onClick={e => { e.preventDefault(); navigate('/how-to-get-myntra-barcode'); }}
                    className="text-[#2563EB] hover:underline font-medium"
                  >
                    Myntra barcode number guide
                  </a>
                  {' '}covers all the places the barcode can appear on a product.
                </p>
              </div>

              <div className="border border-[#E6ECF2] rounded-xl p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-[#F3F4F6] rounded-full flex items-center justify-center flex-shrink-0">
                    <Smartphone size={14} className="text-[#6B7280]" />
                  </div>
                  <h3 className="font-bold text-[#0B1F33] text-sm">4. Check Order Details in the App</h3>
                </div>
                <p className="text-[#4B5563] text-sm leading-relaxed">
                  Open the Myntra app, go to My Orders, and find the item. The order ID, item details, size, and price are all there. You can raise a return directly from this screen without needing any physical document.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-4">What to Do Step by Step If the Tag Is Missing</h2>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-5">
              Follow these steps in order. This gives you the best chance of a smooth return even without the original tag.
            </p>

            <div className="space-y-3">
              {[
                {
                  step: '1',
                  title: 'Do not panic',
                  desc: 'Missing tags are common. In most cases the return still works. Stay calm and follow the steps below.',
                },
                {
                  step: '2',
                  title: 'Do not throw away the packet',
                  desc: 'Keep the outer shipping bag, the inner packaging, and all slips. These are your evidence. Throw nothing away until the return is complete.',
                },
                {
                  step: '3',
                  title: 'Check the invoice slip',
                  desc: 'Find the printed paper inside the parcel. Note down the order number and item name. This is useful when contacting Myntra support.',
                },
                {
                  step: '4',
                  title: 'Check for a barcode label',
                  desc: 'Look for any barcode on the product itself, on the inner packaging, or on the outer shipping label. The barcode number on Myntra product packaging is often enough for the return.',
                },
                {
                  step: '5',
                  title: 'Take clear photos',
                  desc: 'Photograph the full product, the outer packet, the invoice, and any barcode you can find. Good photos are essential evidence if Myntra questions the return.',
                },
                {
                  step: '6',
                  title: 'Compare item with your order details',
                  desc: 'Open the Myntra app and match the item, size, and colour with your order. Make sure you are returning the correct item.',
                },
                {
                  step: '7',
                  title: 'Raise return with correct explanation',
                  desc: 'In the app, raise the return and clearly mention that the tag was missing when the item was delivered. Attach photos if the app allows. Be honest and specific.',
                },
              ].map(item => (
                <div key={item.step} className="flex items-start gap-4 bg-[#F7F9FC] border border-[#E6ECF2] rounded-xl p-4">
                  <div className="w-7 h-7 bg-[#0B1F33] text-white rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">
                    {item.step}
                  </div>
                  <div>
                    <p className="font-semibold text-[#0B1F33] text-sm mb-1">{item.title}</p>
                    <p className="text-[#4B5563] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-4">What Photos to Take Before Raising Return</h2>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-4">
              Photos are your strongest protection when returning without a tag. Take these before you raise the return request.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { icon: Camera, label: 'Full product laid flat or on a hanger' },
                { icon: Package, label: 'Outer shipping packet and label' },
                { icon: FileText, label: 'Invoice slip with order number visible' },
                { icon: Tag, label: 'Any barcode label or sticker you find' },
                { icon: Search, label: 'Close-up of any defect or return reason' },
                { icon: Smartphone, label: 'App order screen showing item details' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-[#F7F9FC] border border-[#E6ECF2] rounded-lg p-3">
                  <item.icon size={14} className="text-[#2563EB] flex-shrink-0" />
                  <span className="text-[#0B1F33] text-sm font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-4">Common Mistakes Buyers Make</h2>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-4">
              These are the most common mistakes that make a tag-missing return much harder than it needs to be. Avoid all of these.
            </p>

            <div className="space-y-3">
              {[
                'Throwing away the outer packet before raising the return',
                'Removing remaining labels or stickers from the product',
                'Not taking any photos before raising the return',
                'Waiting too long and missing the return window',
                'Not mentioning that the tag was missing when delivered',
                'Returning a product without comparing it to order details first',
                'Ignoring the invoice slip and not using the order ID',
              ].map((mistake, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <AlertCircle size={14} className="text-[#EF4444] flex-shrink-0 mt-0.5" />
                  <span className="text-[#4B5563] text-sm">{mistake}</span>
                </div>
              ))}
            </div>

            <div className="bg-[#FFF7ED] border border-[#FED7AA] rounded-xl p-4 mt-4">
              <p className="text-[#92400E] text-sm leading-relaxed">
                If you want to avoid barcode and return confusion in the future, read about the{' '}
                <a
                  href="/common-myntra-return-barcode-mistakes"
                  onClick={e => { e.preventDefault(); navigate('/common-myntra-return-barcode-mistakes'); }}
                  className="text-[#C2410C] hover:underline font-semibold"
                >
                  common Myntra return barcode mistakes
                </a>
                {' '}that buyers make and how to avoid them.
              </p>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-5">Buyer Checklist Before Raising Return</h2>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-4">
              Go through this checklist before you tap Return in the app.
            </p>

            <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl p-5">
              <div className="space-y-3">
                {[
                  'Outer shipping packet is kept safe and not thrown away',
                  'Invoice slip is kept safe and order number is noted',
                  'Photos of the full product have been taken',
                  'Photos of the barcode label or sticker have been taken',
                  'Order details in the Myntra app have been checked',
                  'No remaining labels or stickers have been removed from the product',
                  'Return is being raised within the return window',
                  'Return reason clearly mentions that the tag was missing on delivery',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <CheckCircle size={14} className="text-[#16A34A] flex-shrink-0 mt-0.5" />
                    <span className="text-[#166534] text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-4">When to Contact Myntra Support</h2>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-4">
              Most returns can be raised through the app directly. But there are situations where contacting Myntra support is the right move.
            </p>

            <div className="space-y-3">
              {[
                { title: 'Tag was missing when delivered', desc: 'Report this to support immediately. This is a seller or logistics issue and Myntra should take it seriously.' },
                { title: 'Return was rejected due to missing tag', desc: 'Contact support and share your photos as evidence. Ask them to review the rejection.' },
                { title: 'Delivery partner refused pickup', desc: 'If the delivery agent refused to take the item back because of a missing tag, escalate through the app or call support.' },
                { title: 'You cannot find any barcode anywhere', desc: 'Support can verify your order through the order ID. You do not need the barcode in most cases if you have the order ID ready.' },
              ].map((item, i) => (
                <div key={i} className="border border-[#E6ECF2] rounded-xl p-4">
                  <p className="font-semibold text-[#0B1F33] text-sm mb-1">{item.title}</p>
                  <p className="text-[#4B5563] text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-4">What Sellers Should Know About Tag and Barcode Issues</h2>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
              If you are a Myntra seller and your buyer is facing a tag missing issue, this is usually a packaging or quality check problem on your end. Here is what to keep in mind.
            </p>

            <div className="space-y-3">
              {[
                { title: 'Always attach the tag securely', desc: 'Use proper tag guns or secure attachment methods. Tags that fall off during shipping create problems for buyers and increase your return dispute rate.' },
                { title: 'Print a clear barcode on all packaging', desc: 'Every product should have a readable barcode on the product tag and ideally on the inner packaging as a backup.' },
                { title: 'Include a clear invoice inside every parcel', desc: 'The invoice serves as a backup identifier. If the tag is missing, the invoice helps the buyer and Myntra support resolve the return quickly.' },
                { title: 'Understand barcode standards', desc: 'Make sure your barcodes are printed at the right resolution and are not blurred, stretched, or too small to scan.' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 border border-[#E6ECF2] rounded-xl p-4">
                  <ArrowRight size={14} className="text-[#2563EB] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0B1F33] text-sm mb-1">{item.title}</p>
                    <p className="text-[#4B5563] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-4 mt-4">
              <p className="text-[#1E40AF] text-sm leading-relaxed">
                Sellers looking for detailed guidance on barcodes can refer to the complete{' '}
                <a
                  href="/how-to-get-myntra-barcode"
                  onClick={e => { e.preventDefault(); navigate('/how-to-get-myntra-barcode'); }}
                  className="text-[#2563EB] hover:underline font-semibold"
                >
                  Myntra barcode number guide
                </a>
                {' '}which covers how barcodes work, where they appear, and how to verify them properly.
              </p>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-4">Where Exactly Is the Barcode on a Myntra Product?</h2>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
              If you are struggling to find any barcode at all, the location depends on the product type.
            </p>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
              For garments, the barcode is usually on the hanging tag attached to the item. For shoes, it is often on the box or the inside sole. For accessories and small items, it is usually on the packaging or a sticker label.
            </p>
            <p className="text-[#4B5563] text-sm leading-relaxed">
              For a full breakdown of barcode locations by product type, read the step-by-step guide on{' '}
              <a
                href="/where-is-barcode-number-on-myntra-product"
                onClick={e => { e.preventDefault(); navigate('/where-is-barcode-number-on-myntra-product'); }}
                className="text-[#2563EB] hover:underline font-medium"
              >
                where is barcode number on Myntra product
              </a>
              {'. '}It covers each product category with clear instructions.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-bold text-[#0B1F33] mb-5">Frequently Asked Questions</h2>
            <div className="space-y-2">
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

          <section className="mb-10">
            <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-5">
                <HelpCircle size={18} className="text-[#0B1F33]" />
                <h2 className="text-lg font-bold text-[#0B1F33]">Related Myntra Help Guides</h2>
              </div>
              <div className="space-y-4">
                <div className="border border-[#E6ECF2] rounded-xl bg-white p-4">
                  <a
                    href="/how-to-get-myntra-barcode"
                    onClick={e => { e.preventDefault(); navigate('/how-to-get-myntra-barcode'); }}
                    className="font-semibold text-[#2563EB] hover:underline text-sm block mb-1"
                  >
                    Myntra Barcode Number: Complete Guide
                  </a>
                  <p className="text-[#4B5563] text-sm">Complete help to find, scan, and verify the barcode number on a Myntra product.</p>
                </div>
                <div className="border border-[#E6ECF2] rounded-xl bg-white p-4">
                  <a
                    href="/where-is-barcode-number-on-myntra-product"
                    onClick={e => { e.preventDefault(); navigate('/where-is-barcode-number-on-myntra-product'); }}
                    className="font-semibold text-[#2563EB] hover:underline text-sm block mb-1"
                  >
                    Where Is Barcode Number on Myntra Product
                  </a>
                  <p className="text-[#4B5563] text-sm">Step by step guide to check tag, packet, and invoice for barcode location.</p>
                </div>
                <div className="border border-[#E6ECF2] rounded-xl bg-white p-4">
                  <a
                    href="/common-myntra-return-barcode-mistakes"
                    onClick={e => { e.preventDefault(); navigate('/common-myntra-return-barcode-mistakes'); }}
                    className="font-semibold text-[#2563EB] hover:underline text-sm block mb-1"
                  >
                    Common Myntra Return Barcode Mistakes
                  </a>
                  <p className="text-[#4B5563] text-sm">Common return mistakes that create barcode and tag confusion.</p>
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>
    </>
  );
}
