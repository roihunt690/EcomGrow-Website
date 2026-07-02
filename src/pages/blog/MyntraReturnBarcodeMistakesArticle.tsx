import { useState } from 'react';
import { ChevronRight, AlertTriangle, CheckCircle, ArrowRight, HelpCircle, XCircle, Info } from 'lucide-react';
import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { navigate } from '../../router';

const faqData = [
  {
    q: 'What is the most common Myntra return barcode mistake?',
    a: 'Removing the product tag before deciding to return is the single most common mistake. Once the tag with the barcode is off, the return process can get complicated — the delivery agent may flag it, and Myntra may reject the pickup. Always leave the tag on until you are sure you want to keep the item.',
  },
  {
    q: 'Can I return a Myntra item if the barcode is torn?',
    a: 'Yes, in most cases. Myntra returns are initiated through the app using your order ID, not the barcode. However, if the delivery agent needs to verify the item during pickup and cannot scan the barcode, it may cause a delay. Take a photo of the damaged barcode and keep your invoice as backup. Contact Myntra support if the pickup is refused.',
  },
  {
    q: 'Why does the packet barcode not match the product tag?',
    a: 'The outer packaging has a shipping barcode that identifies your order and shipment. The product tag has a product barcode that identifies the specific item. These are two different barcodes serving different purposes. A mismatch between them can happen if a seller ships the wrong item or makes a packing error. If you notice this, raise a "wrong item received" return request.',
  },
  {
    q: 'What should I do if my Myntra barcode is not scanning?',
    a: 'First, clean your phone camera lens and try again in bright light. If that does not work, try Google Lens — it handles faded or slightly damaged barcodes better than most scanner apps. You can also manually note the number printed below the barcode lines. For returns, you do not need to scan the barcode yourself — the delivery agent handles that.',
  },
  {
    q: 'Is the barcode number the same as the product code on Myntra?',
    a: 'No, they are different. The barcode number is the numeric code printed below the barcode lines and is used by machines for scanning and identification. The product code (style ID or SKU) is a separate alphanumeric identifier used by Myntra and the brand for cataloging. Both may appear on the same tag but serve different purposes.',
  },
  {
    q: 'Which barcode should I check first on a Myntra parcel?',
    a: 'Start with the product tag inside the parcel — this is the most important barcode for identifying what you received. The outer packaging barcode is the shipping/order barcode, which is useful for tracking but not for product verification. If the product tag is missing, check the poly bag label and then the invoice slip.',
  },
  {
    q: 'How can sellers avoid barcode mistakes on Myntra?',
    a: 'Print at high resolution (300 DPI minimum), verify each barcode scans before attaching it, match the barcode to the correct size and colour variant before packing, and never reuse old barcode stickers from previous shipments. A quick scan test before sealing the package catches most mistakes before they reach the customer.',
  },
  {
    q: 'What happens if Myntra detects a barcode mismatch during a return?',
    a: 'If there is a barcode mismatch on a Myntra return — meaning the item returned does not match what was ordered — Myntra may reject the return, flag the account, or delay the refund while investigating. The returned item may be sent back to you. This is why it is important to return the exact item in the original condition with the original tag intact.',
  },
];

function FAQItem({ faq, open, onToggle }: { faq: typeof faqData[0]; open: boolean; onToggle: () => void }) {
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
    headline: 'Common Myntra Return Barcode Mistakes',
    description: 'Learn the most common Myntra return barcode mistakes, why they happen, and how buyers and sellers can avoid return and exchange issues.',
    url: 'https://ecomgrow.in/common-myntra-return-barcode-mistakes',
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

const comparisonData = [
  {
    issue: 'Tag removed before return',
    meaning: 'Barcode is gone — pickup agent cannot verify the item',
    action: 'Keep all tags intact until you decide to keep the product',
  },
  {
    issue: 'Barcode sticker torn or peeled',
    meaning: 'Scanner cannot read it; return may be flagged',
    action: 'Photograph the barcode before it tears; use invoice as backup',
  },
  {
    issue: 'Packet barcode not matching item tag',
    meaning: 'Wrong item was likely packed inside the parcel',
    action: 'Raise a "wrong item received" return — do not remove any tags',
  },
  {
    issue: 'Multiple barcode labels on same packet',
    meaning: 'Confusing to scan; risk of scanning the wrong one',
    action: 'Use the product tag barcode for identification, outer label for shipping',
  },
  {
    issue: 'Barcode not scanning on camera',
    meaning: 'Poor print quality, dirt, or bad lighting',
    action: 'Use Google Lens in bright light; clean camera lens first',
  },
  {
    issue: 'Wrong barcode on wrong size/colour',
    meaning: 'Seller packing error — item you got is not what you ordered',
    action: 'Return as "wrong item received" with all original tags untouched',
  },
  {
    issue: 'Invoice slip thrown away too early',
    meaning: 'No backup if product tag is missing during return',
    action: 'Keep invoice until the return or exchange window closes',
  },
];

export function MyntraReturnBarcodeMistakesArticle() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <SEOHead
        title="Common Myntra Return Barcode Mistakes"
        description="Learn the most common Myntra return barcode mistakes, why they happen, and how buyers and sellers can avoid return and exchange issues."
        canonical="https://ecomgrow.in/common-myntra-return-barcode-mistakes"
        keywords="myntra return barcode issue, barcode mismatch on myntra return, barcode not scanning on myntra return, wrong barcode on myntra product, myntra return tag missing, myntra barcode sticker damaged, myntra exchange barcode issue, where is barcode number on myntra product"
        schema={schema}
      />

      <section className="bg-[#F2F4F8] py-12 px-6 border-b border-[#E6ECF2]">
        <div className="max-w-3xl mx-auto">
          <Breadcrumb items={[
            { label: 'Blog', href: '/blog' },
            { label: 'Common Myntra Return Barcode Mistakes', href: '/common-myntra-return-barcode-mistakes' },
          ]} />
          <div className="mt-4 mb-5">
            <span className="inline-block bg-[#0B1F33]/10 text-[#0B1F33] text-xs font-700 px-3 py-1 rounded-full uppercase tracking-wide">
              Myntra Guide
            </span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-800 text-[#0B1F33] leading-tight mb-4">
            Common Myntra Return Barcode Mistakes
          </h1>
          <p className="text-sm text-[#5E7F99] mb-5">EcomGrow Editorial Team &middot; March 2026 &middot; 7 min read</p>
          <p className="text-[#4B5563] leading-relaxed text-lg">
            A surprising number of Myntra returns get delayed, rejected, or flagged — not because of policy issues, but because of small barcode mistakes. Removed tags, damaged stickers, mismatched barcodes, a thrown-away invoice. This guide walks through every common mistake and how to avoid each one.
          </p>
        </div>
      </section>

      <section className="py-10 px-6 bg-white">
        <div className="max-w-3xl mx-auto">

          <div className="bg-[#F0F7FF] border border-[#BDD7F5] rounded-xl p-5 mb-8">
            <h2 className="text-sm font-800 text-[#0B1F33] mb-2 flex items-center gap-2 uppercase tracking-wide">
              <Info size={15} className="text-[#2563EB]" />
              Who This Guide Is For
            </h2>
            <ul className="space-y-1.5 text-[#374151] text-sm">
              <li className="flex items-start gap-2"><CheckCircle size={14} className="text-[#16A34A] flex-shrink-0 mt-0.5" /> Buyers returning a Myntra product</li>
              <li className="flex items-start gap-2"><CheckCircle size={14} className="text-[#16A34A] flex-shrink-0 mt-0.5" /> Sellers packing Myntra orders</li>
              <li className="flex items-start gap-2"><CheckCircle size={14} className="text-[#16A34A] flex-shrink-0 mt-0.5" /> Catalog teams checking barcode mismatches</li>
              <li className="flex items-start gap-2"><CheckCircle size={14} className="text-[#16A34A] flex-shrink-0 mt-0.5" /> Anyone facing barcode scan issues during return or exchange</li>
            </ul>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-10">
            <h2 className="text-base font-800 text-[#0B1F33] mb-2 flex items-center gap-2">
              <AlertTriangle size={15} className="text-amber-500" />
              Quick Answer
            </h2>
            <p className="text-[#374151] text-sm leading-relaxed">
              The most common Myntra return barcode mistake is removing the product tag before deciding to return. The second most common is sending the item back in the wrong packet. Keep the original tag and original packaging until the return is complete. For a full explanation of how Myntra barcodes work, see the{' '}
              <a
                href="/how-to-get-myntra-barcode"
                onClick={e => { e.preventDefault(); navigate('/how-to-get-myntra-barcode'); }}
                className="text-[#2563EB] underline underline-offset-2 hover:text-[#1D4ED8] font-600"
              >
                Myntra barcode number guide
              </a>.
            </p>
          </div>

          <h2 className="text-2xl font-800 text-[#0B1F33] mb-3">Why the Barcode Matters in Myntra Returns</h2>
          <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
            When you initiate a return, Myntra sends a delivery agent to pick up the product. Before accepting it, the agent scans the barcode on the product tag. This scan confirms that what is being returned matches the order in Myntra's system.
          </p>
          <p className="text-[#4B5563] text-sm leading-relaxed mb-3">
            At the warehouse, the returned item is scanned again. If the barcode is missing, damaged, or mismatched, the system cannot reconcile the return properly. This triggers a manual review, which slows everything down — sometimes by days, sometimes longer.
          </p>
          <p className="text-[#4B5563] text-sm leading-relaxed mb-8">
            For sellers, a barcode mismatch on a return can mean a dispute, a delayed refund from Myntra, or an item returned to you without explanation. Understanding where mistakes happen is the easiest way to prevent them.
          </p>

          <h2 className="text-2xl font-800 text-[#0B1F33] mb-6">The Most Common Mistakes</h2>

          <div className="space-y-5 mb-10">

            <div className="border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-start gap-3 mb-2">
                <XCircle size={17} className="text-red-500 flex-shrink-0 mt-0.5" />
                <h3 className="font-700 text-[#0B1F33]">1. Removing the Tag Before the Return</h3>
              </div>
              <p className="text-[#4B5563] text-sm leading-relaxed pl-6">
                This is the most avoidable mistake. The product tag — with the barcode — gets removed the moment someone tries on the item or opens the packaging properly. Once it is off, there is often no way to reattach it cleanly.
              </p>
              <p className="text-[#4B5563] text-sm leading-relaxed pl-6 mt-2">
                The fix is simple: leave the tag on until you are 100% sure you want to keep the product. Myntra's return window is usually 14 to 30 days depending on the category. That is enough time to decide.
              </p>
            </div>

            <div className="border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-start gap-3 mb-2">
                <XCircle size={17} className="text-red-500 flex-shrink-0 mt-0.5" />
                <h3 className="font-700 text-[#0B1F33]">2. Sending the Product in the Wrong Packet</h3>
              </div>
              <p className="text-[#4B5563] text-sm leading-relaxed pl-6">
                If you ordered multiple items, it is easy to mix up which item goes into which return packet. The outer packaging barcode is linked to a specific order. Putting item A into item B's original bag will create a mismatch at the warehouse — even if both items are perfectly fine.
              </p>
              <p className="text-[#4B5563] text-sm leading-relaxed pl-6 mt-2">
                Always match the product to its original packaging before handing it over to the pickup agent. If the original packaging is unavailable, pack it cleanly and make sure the product tag is visible inside.
              </p>
            </div>

            <div className="border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-start gap-3 mb-2">
                <XCircle size={17} className="text-red-500 flex-shrink-0 mt-0.5" />
                <h3 className="font-700 text-[#0B1F33]">3. Barcode Sticker Torn or Damaged</h3>
              </div>
              <p className="text-[#4B5563] text-sm leading-relaxed pl-6">
                A torn barcode sticker is not always the buyer's fault. Sometimes the sticker is poorly printed or applied, and it peels partially during transit. If this happens to you, take a photo of the damaged barcode as soon as you notice it — before initiating the return.
              </p>
              <p className="text-[#4B5563] text-sm leading-relaxed pl-6 mt-2">
                That photo, along with your invoice, gives you documentation if the return pickup is challenged. You can also contact Myntra support to flag the issue before the pickup happens.
              </p>
            </div>

            <div className="border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-start gap-3 mb-2">
                <XCircle size={17} className="text-red-500 flex-shrink-0 mt-0.5" />
                <h3 className="font-700 text-[#0B1F33]">4. Packet Barcode Not Matching Item Tag</h3>
              </div>
              <p className="text-[#4B5563] text-sm leading-relaxed pl-6">
                This is a barcode mismatch on a Myntra return — and it usually means the seller packed the wrong item inside. You ordered a blue shirt in size M, but inside the packet was a different style or size with a different barcode on the tag.
              </p>
              <p className="text-[#4B5563] text-sm leading-relaxed pl-6 mt-2">
                If this happens, do not remove any tags. Raise a return request citing "wrong item received." Include photos of the outer label and the product tag barcode. Myntra support will guide the next steps. For a detailed explanation of{' '}
                <a
                  href="/how-to-get-myntra-barcode"
                  onClick={e => { e.preventDefault(); navigate('/how-to-get-myntra-barcode'); }}
                  className="text-[#2563EB] underline underline-offset-2 hover:text-[#1D4ED8] font-600"
                >
                  where to find barcode on Myntra product
                </a>
                , that resource is helpful for identifying which barcode is which.
              </p>
            </div>

            <div className="border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-start gap-3 mb-2">
                <XCircle size={17} className="text-red-500 flex-shrink-0 mt-0.5" />
                <h3 className="font-700 text-[#0B1F33]">5. Multiple Barcode Labels Causing Confusion</h3>
              </div>
              <p className="text-[#4B5563] text-sm leading-relaxed pl-6">
                Some Myntra parcels have multiple barcodes — one on the product tag, one on the outer poly bag, sometimes one on the invoice. This is normal. Each serves a different purpose.
              </p>
              <p className="text-[#4B5563] text-sm leading-relaxed pl-6 mt-2">
                The product tag barcode identifies the item. The outer label barcode identifies the shipment and order. Scanning the wrong one does not give useful product information. When in doubt, always refer to the barcode on the tag attached directly to the product.
              </p>
            </div>

            <div className="border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-start gap-3 mb-2">
                <XCircle size={17} className="text-red-500 flex-shrink-0 mt-0.5" />
                <h3 className="font-700 text-[#0B1F33]">6. Barcode Not Scanning Properly</h3>
              </div>
              <p className="text-[#4B5563] text-sm leading-relaxed pl-6">
                A barcode that does not scan is usually a lighting, lens, or print quality issue — not a broken barcode. Try in bright natural light, clean your phone camera lens, and use Google Lens rather than a generic scanner app. Google Lens handles faded prints and slightly damaged barcodes much better.
              </p>
              <p className="text-[#4B5563] text-sm leading-relaxed pl-6 mt-2">
                If you still cannot scan it, manually note the number printed below the barcode lines. That number is the barcode number itself — you do not always need to scan it.
              </p>
            </div>

            <div className="border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-start gap-3 mb-2">
                <XCircle size={17} className="text-red-500 flex-shrink-0 mt-0.5" />
                <h3 className="font-700 text-[#0B1F33]">7. QR Code Opens But Shows No Useful Detail</h3>
              </div>
              <p className="text-[#4B5563] text-sm leading-relaxed pl-6">
                Some Myntra products use QR codes instead of standard barcodes. When you scan them, you might get a URL or a string of text that does not immediately tell you the product name. This is expected — the QR code links to internal data, not a public product page.
              </p>
              <p className="text-[#4B5563] text-sm leading-relaxed pl-6 mt-2">
                For return purposes, the delivery agent's scanner handles this internally. You do not need to read the QR code yourself to process a return.
              </p>
            </div>

            <div className="border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-start gap-3 mb-2">
                <XCircle size={17} className="text-red-500 flex-shrink-0 mt-0.5" />
                <h3 className="font-700 text-[#0B1F33]">8. Wrong Barcode on Wrong Size</h3>
              </div>
              <p className="text-[#4B5563] text-sm leading-relaxed pl-6">
                This is a seller-side error: the barcode tag says size M, but the physical product is size L. Or the barcode is from a different colour variant. Buyers who notice this receive the wrong item effectively — the barcode on the tag does not match the product they are holding.
              </p>
              <p className="text-[#4B5563] text-sm leading-relaxed pl-6 mt-2">
                For sellers, this typically happens when barcode labels are printed in bulk and attached without checking size and colour against the physical garment. A simple step — scanning each barcode after attaching it and confirming the product details — catches this before shipping.
              </p>
            </div>

            <div className="border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-start gap-3 mb-2">
                <XCircle size={17} className="text-red-500 flex-shrink-0 mt-0.5" />
                <h3 className="font-700 text-[#0B1F33]">9. Throwing Away the Invoice Slip Too Early</h3>
              </div>
              <p className="text-[#4B5563] text-sm leading-relaxed pl-6">
                The invoice slip inside the Myntra parcel has your order details, product name, and sometimes a product code. If the product tag barcode is missing or damaged, the invoice is your backup for identifying the item during a return.
              </p>
              <p className="text-[#4B5563] text-sm leading-relaxed pl-6 mt-2">
                Keep the invoice until the return window has closed and any active return or exchange is complete. It takes up almost no space and can save you a lot of trouble.
              </p>
            </div>

            <div className="border border-[#E6ECF2] rounded-xl p-5">
              <div className="flex items-start gap-3 mb-2">
                <XCircle size={17} className="text-red-500 flex-shrink-0 mt-0.5" />
                <h3 className="font-700 text-[#0B1F33]">10. Not Taking Photos Before the Return</h3>
              </div>
              <p className="text-[#4B5563] text-sm leading-relaxed pl-6">
                Before handing anything to the pickup agent, take two photos: one of the product with the tag visible, and one of the outer packaging label. These are your proof if there is any dispute about the return later.
              </p>
              <p className="text-[#4B5563] text-sm leading-relaxed pl-6 mt-2">
                This takes 30 seconds and has saved many buyers from return disputes. Make it a habit.
              </p>
            </div>

          </div>

          <div className="bg-[#FFF7ED] border border-orange-200 rounded-xl p-6 mb-10">
            <h2 className="text-lg font-800 text-[#0B1F33] mb-4 flex items-center gap-2">
              <AlertTriangle size={17} className="text-orange-500" />
              How Barcode Mistakes Delay Myntra Returns in Real Life
            </h2>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-4">
              Here is what actually happens when a barcode issue enters the return process:
            </p>
            <div className="space-y-4">
              <div>
                <p className="font-700 text-[#0B1F33] text-sm mb-1">Pickup verification problem</p>
                <p className="text-[#4B5563] text-sm leading-relaxed">The delivery agent's handheld scanner cannot read the barcode. They may refuse the pickup, or mark it as a "scan failure" and proceed anyway — but the item enters the return pipeline with a flag attached. That flag triggers a manual review at the warehouse, which takes time.</p>
              </div>
              <div>
                <p className="font-700 text-[#0B1F33] text-sm mb-1">Warehouse mismatch</p>
                <p className="text-[#4B5563] text-sm leading-relaxed">If the barcode scanned at pickup does not match the expected return barcode in Myntra's system, the item goes into a pending review queue. Your refund is on hold until the team manually reconciles the return — which can take 3 to 10 business days.</p>
              </div>
              <div>
                <p className="font-700 text-[#0B1F33] text-sm mb-1">Seller dispute</p>
                <p className="text-[#4B5563] text-sm leading-relaxed">For marketplace sellers on Myntra, a barcode mismatch on a returned item can trigger a dispute. The seller may claim the returned item is not what they shipped. Without clear documentation, resolving this takes even longer and may affect seller payout timelines.</p>
              </div>
              <div>
                <p className="font-700 text-[#0B1F33] text-sm mb-1">Exchange delay</p>
                <p className="text-[#4B5563] text-sm leading-relaxed">Myntra exchange barcode issues are particularly frustrating because the exchange is only shipped after the return is verified. Any delay in verifying the returned item pushes the exchange back by the same amount. A barcode problem on the return can mean waiting a week longer for your new item.</p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-800 text-[#0B1F33] mb-4">Quick Reference: Issue, What It Means, What to Do</h2>
          <p className="text-[#4B5563] text-sm leading-relaxed mb-5">
            Use this as a quick check if something looks wrong with your Myntra return barcode.
          </p>
          <div className="overflow-x-auto mb-10">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[#0B1F33] text-white">
                  <th className="text-left px-4 py-3 font-700 text-xs uppercase tracking-wide rounded-tl-xl">Issue</th>
                  <th className="text-left px-4 py-3 font-700 text-xs uppercase tracking-wide">What It Means</th>
                  <th className="text-left px-4 py-3 font-700 text-xs uppercase tracking-wide rounded-tr-xl">What to Do</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}>
                    <td className="px-4 py-3 text-[#0B1F33] font-600 border-b border-[#E6ECF2] align-top">{row.issue}</td>
                    <td className="px-4 py-3 text-[#4B5563] border-b border-[#E6ECF2] align-top">{row.meaning}</td>
                    <td className="px-4 py-3 text-[#4B5563] border-b border-[#E6ECF2] align-top">{row.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
            <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl p-5">
              <h2 className="text-base font-800 text-[#166534] mb-4 flex items-center gap-2">
                <CheckCircle size={16} className="text-[#16A34A]" />
                Buyer Checklist Before Return
              </h2>
              <ul className="space-y-2.5">
                {[
                  'Product tag with barcode is still attached',
                  'Tag is undamaged and barcode is readable',
                  'Item is in original packaging or clean packaging',
                  'Packaging matches the correct order (not mixed up)',
                  'Invoice slip is kept safe',
                  'Photos taken of product with tag visible',
                  'Photos taken of outer label barcode',
                  'Return request raised correctly in Myntra app',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#374151]">
                    <CheckCircle size={13} className="text-[#16A34A] flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-5">
              <h2 className="text-base font-800 text-[#1E40AF] mb-4 flex items-center gap-2">
                <CheckCircle size={16} className="text-[#2563EB]" />
                Seller Checklist to Avoid Barcode Mistakes
              </h2>
              <ul className="space-y-2.5">
                {[
                  'Print barcodes at 300 DPI or higher',
                  'Verify each barcode scans before attaching',
                  'Match barcode to correct size and colour variant',
                  'Do not reuse barcode stickers from old stock',
                  'Attach barcode on flat, clean surface — no folds',
                  'Pack the correct item inside each branded poly bag',
                  'Do a final scan check after packing and before sealing',
                  'Keep a record linking order ID to barcode used',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#374151]">
                    <CheckCircle size={13} className="text-[#2563EB] flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-[#F0F7FF] border border-[#BDD7F5] rounded-xl p-6 mb-10">
            <h2 className="text-lg font-800 text-[#0B1F33] mb-3">Need More Detail on Myntra Barcodes?</h2>
            <p className="text-[#4B5563] text-sm leading-relaxed mb-4">
              If you need a full breakdown of where to find every barcode on a Myntra product — tag, outer packaging, invoice — and what each one is for, the{' '}
              <a
                href="/how-to-get-myntra-barcode"
                onClick={e => { e.preventDefault(); navigate('/how-to-get-myntra-barcode'); }}
                className="text-[#2563EB] underline underline-offset-2 hover:text-[#1D4ED8] font-600"
              >
                Myntra barcode help guide
              </a>
              {' '}covers all of it, including what to do when barcodes are missing or not scanning.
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
                <h2 className="text-lg font-800 text-[#0B1F33] mb-2">Selling on Myntra and Need Help?</h2>
                <p className="text-[#4B5563] text-sm leading-relaxed mb-4">
                  Getting barcodes right is just one part of running a smooth Myntra operation. If you need help with catalog setup, marketplace strategy, or improving your overall ecommerce profitability, EcomGrow works directly with D2C brands to fix what is draining their margins.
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
                    href="/marketplace"
                    onClick={e => { e.preventDefault(); navigate('/marketplace'); }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#D1D9E0] text-[#374151] rounded-lg font-600 text-sm hover:bg-white transition-colors"
                  >
                    Marketplace Services
                    <ChevronRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
