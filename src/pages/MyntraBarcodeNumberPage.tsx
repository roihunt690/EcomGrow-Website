import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  Tag, Package, FileText, Search, CheckCircle,
  ArrowRight, ChevronDown, ShoppingBag, Store, ShoppingCart
} from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';

const FAQ_ITEMS = [
  {
    q: 'How do I get a barcode for Myntra selling?',
    a: 'Get an EAN-13 barcode from GS1 India at gs1india.org or from an authorized barcode reseller. Every product variant — each size and colour — needs its own unique barcode before you can list on Myntra.',
  },
  {
    q: 'Can I create my own barcode for Myntra?',
    a: 'No. Myntra does not accept self-generated random barcodes for product listings. You must use GS1-issued EAN-13 or GTIN barcodes from an authorized provider.',
  },
  {
    q: 'How much does a Myntra barcode cost?',
    a: 'GS1 India pricing varies by quantity. Authorized resellers offer individual EAN barcodes from ₹500 to ₹2,000. Visit gs1india.org for current official pricing.',
  },
  {
    q: 'Where is the barcode on my Myntra order?',
    a: 'Check the product tag first, then the outer polybag label, then the invoice slip inside the packet. One of these three will always have a readable barcode.',
  },
  {
    q: 'Do I need a separate barcode for each size on Myntra?',
    a: 'Yes. Every variant — each size and colour combination — must have its own unique EAN barcode. Sharing barcodes across variants causes dispatch rejection and return disputes.',
  },
  {
    q: 'What barcode format does Myntra accept?',
    a: 'Myntra accepts EAN-13, UPC-A, and GTIN barcodes from authorized providers like GS1 India. Self-generated codes are not accepted for catalog listings.',
  },
  {
    q: 'My Myntra barcode is not scanning — what do I do?',
    a: 'For buyers: Try Google Lens in bright light. If torn or blurred, use the invoice barcode for returns. For sellers: Reprint at 300 DPI on a flat surface and test scan before dispatch.',
  },
  {
    q: 'Is a GS1 barcode mandatory for all Myntra sellers?',
    a: 'For most categories yes. Some sellers in certain categories may use Myntra-assigned internal barcodes during onboarding. Check your seller panel or contact your Myntra account manager.',
  },
];

const SCHEMA_DATA_ARTICLE = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'How to Get a Myntra Barcode — Complete Guide for Sellers and Buyers',
  description: 'Want to get a Myntra barcode? Sellers need EAN or GS1 barcodes before listing. Buyers find it on the product tag, polybag, or invoice. Step-by-step guide for both — with fixes for common problems.',
  url: 'https://ecomgrow.in/how-to-get-myntra-barcode',
  datePublished: '2026-01-01',
  dateModified: '2026-04-01',
  author: { '@type': 'Organization', name: 'EcomGrow', url: 'https://ecomgrow.in' },
  publisher: { '@type': 'Organization', name: 'EcomGrow', url: 'https://ecomgrow.in' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://ecomgrow.in/how-to-get-myntra-barcode' },
};

const SCHEMA_DATA_FAQ = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map(item => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

const SELLER_MISTAKES = [
  { title: 'Using same barcode for multiple size variants', fix: 'Every size needs its own unique EAN barcode.' },
  { title: 'Low quality or blurred barcode printing', fix: 'Print at 300 DPI minimum. Test scan before dispatch.' },
  { title: 'Placing barcode on curved or folded packaging', fix: 'Always use a flat surface. Avoid seams and edges.' },
  { title: 'Barcode sticker falling off during transit', fix: 'Use strong adhesive labels. Test before bulk packing.' },
  { title: 'Entering barcode number wrong in seller panel', fix: 'Copy-paste from barcode generator. Never type manually.' },
];

const BUYER_LOCATIONS = [
  {
    icon: <Tag size={20} className="text-[#F97316]" />,
    title: 'Product Tag or Price Tag',
    text: 'The paper or plastic tag attached directly to the item. Look for black vertical lines with a number printed below. That number is your barcode. May be labelled EAN or UPC.',
  },
  {
    icon: <Package size={20} className="text-[#F97316]" />,
    title: 'Outer Polybag or Box Label',
    text: 'The label on the outside of your delivery bag or box. Contains the same barcode that was scanned at the Myntra warehouse during packing.',
  },
  {
    icon: <FileText size={20} className="text-[#F97316]" />,
    title: 'Invoice Slip Inside the Packet',
    text: 'Open the packet and find the packing slip. The barcode is printed next to the product name, size, and style code. Most reliable backup if the product tag barcode is damaged.',
  },
  {
    icon: <Search size={20} className="text-[#F97316]" />,
    title: 'Myntra App — Order Details',
    text: 'Open Myntra app → Orders → Select your order. Some orders show a code in the tracking section. Not always available but worth checking last.',
  },
];

function AccordionItem({ q, a, defaultOpen = false }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-[#E2E8F0] rounded-xl overflow-hidden">
      <button
        className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left bg-white hover:bg-[#F8FAFC] transition-colors"
        onClick={() => setOpen(o => !o)}
      >
        <span className="font-semibold text-[#1E293B] text-sm">{q}</span>
        <ChevronDown
          size={18}
          className={`text-[#F97316] flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div className={`overflow-hidden transition-all duration-200 ${open ? 'max-h-96' : 'max-h-0'}`}>
        <p className="px-6 py-4 text-sm text-[#475569] leading-relaxed border-t border-[#E2E8F0]">{a}</p>
      </div>
    </div>
  );
}

export function MyntraBarcodeNumberPage() {
  return (
    <>
      <Helmet>
        <title>How to Get Myntra Barcode — For Sellers and Buyers (2026 Complete Guide)</title>
        <meta name="description" content="Want to get a Myntra barcode? Sellers need EAN or GS1 barcodes before listing. Buyers find it on the product tag, polybag, or invoice. Step-by-step guide for both — with fixes for common problems." />
        <meta name="keywords" content="how to get myntra barcode, myntra barcode for sellers, myntra ean barcode, myntra barcode number, where is barcode on myntra product, myntra seller barcode guide" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <link rel="canonical" href="https://ecomgrow.in/how-to-get-myntra-barcode" />
        <meta property="og:title" content="How to Get Myntra Barcode — For Sellers and Buyers (2026 Complete Guide)" />
        <meta property="og:description" content="Want to get a Myntra barcode? Sellers need EAN or GS1 barcodes before listing. Buyers find it on the product tag, polybag, or invoice. Step-by-step guide for both — with fixes for common problems." />
        <meta property="og:url" content="https://ecomgrow.in/how-to-get-myntra-barcode" />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="EcomGrow" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="How to Get Myntra Barcode — For Sellers and Buyers (2026 Complete Guide)" />
        <meta name="twitter:description" content="Want to get a Myntra barcode? Sellers need EAN or GS1 barcodes before listing. Buyers find it on the product tag, polybag, or invoice. Step-by-step guide for both — with fixes for common problems." />
        <script type="application/ld+json">{JSON.stringify(SCHEMA_DATA_ARTICLE)}</script>
        <script type="application/ld+json">{JSON.stringify(SCHEMA_DATA_FAQ)}</script>
      </Helmet>

      {/* HERO */}
      <section className="bg-white border-b border-[#E2E8F0] py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Breadcrumb items={[
            { label: 'How to Get Myntra Barcode', href: '/how-to-get-myntra-barcode' }
          ]} />

          <div className="mt-6">
            <span className="inline-block bg-[#F97316] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-5">
              Quick Answer
            </span>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E293B] leading-tight mb-6">
              How to Get a Myntra Barcode — Complete Guide for Sellers and Buyers
            </h1>

            <div className="border-l-4 border-[#F97316] bg-[#FFF7ED] rounded-r-xl px-5 py-5 mb-6">
              <p className="text-sm text-[#1E293B] leading-relaxed mb-2">
                <strong>For sellers:</strong> Get an EAN barcode from GS1 India (starts with 890) or an authorized barcode provider. Each size and colour variant needs a unique barcode before you can list on Myntra.
              </p>
              <p className="text-sm text-[#1E293B] leading-relaxed">
                <strong>For buyers:</strong> You do not need to get a barcode — it is already on your product tag, outer polybag, or invoice slip inside the packet.
              </p>
            </div>

            <p className="text-xs text-[#94A3B8]">Last updated: April 2026 · By EcomGrow</p>
          </div>
        </div>
      </section>

      {/* SECTION 1 — SELECTOR */}
      <section className="py-12 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-extrabold text-[#1E293B] mb-2">Are You a Seller or a Buyer? Start Here.</h2>
          <p className="text-sm text-[#64748B] mb-8">Two types of people search this question — and the answer is completely different for each.</p>

          <div className="grid sm:grid-cols-2 gap-4">
            <a
              href="#seller-guide"
              className="group flex items-start gap-4 p-6 rounded-xl border-2 border-[#E2E8F0] hover:border-[#F97316] bg-white transition-all duration-150"
              style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}
            >
              <div className="w-12 h-12 rounded-xl bg-[#FFF7ED] flex items-center justify-center flex-shrink-0">
                <Store size={22} className="text-[#F97316]" />
              </div>
              <div>
                <div className="font-bold text-[#1E293B] text-base mb-1">I Am a Seller</div>
                <div className="text-sm text-[#64748B]">I want to list products on Myntra and need to get a barcode for my products before I can go live.</div>
              </div>
            </a>

            <a
              href="#buyer-guide"
              className="group flex items-start gap-4 p-6 rounded-xl border-2 border-[#E2E8F0] hover:border-[#F97316] bg-white transition-all duration-150"
              style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}
            >
              <div className="w-12 h-12 rounded-xl bg-[#FFF7ED] flex items-center justify-center flex-shrink-0">
                <ShoppingBag size={22} className="text-[#F97316]" />
              </div>
              <div>
                <div className="font-bold text-[#1E293B] text-base mb-1">I Am a Buyer</div>
                <div className="text-sm text-[#64748B]">I ordered something on Myntra and need to find the barcode on my package for a return or exchange.</div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 2 — SELLER GUIDE */}
      <section className="py-14 bg-white border-b border-[#E2E8F0]" id="seller-guide">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-[#FFF7ED] flex items-center justify-center">
              <Store size={16} className="text-[#F97316]" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#1E293B]">How to Get a Myntra Barcode — Seller Guide</h2>
          </div>
          <p className="text-sm text-[#64748B] mb-10 leading-relaxed">
            If you sell on Myntra, every product variant — every size, every colour — must have a unique barcode before Myntra approves your listing. Here is exactly how to get one.
          </p>

          {/* Step 1 */}
          <div className="mb-12">
            <h3 className="text-lg font-bold text-[#1E293B] mb-5 flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-[#F97316] text-white text-xs font-bold flex items-center justify-center">1</span>
              Understand What Barcode Type Myntra Accepts
            </h3>
            <div className="overflow-x-auto rounded-xl border border-[#E2E8F0]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#1E293B] text-white">
                    <th className="text-left px-5 py-3 font-semibold">Barcode Type</th>
                    <th className="text-left px-5 py-3 font-semibold">Format</th>
                    <th className="text-left px-5 py-3 font-semibold">Accepted on Myntra</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['EAN-13', '13-digit number', 'Yes — most common', true],
                    ['UPC-A', '12-digit number', 'Yes', true],
                    ['GTIN', 'Global Trade Item Number', 'Yes', true],
                    ['QR Code', 'Square pattern', 'Sometimes alongside barcode', null],
                    ['Self-generated random code', 'Any', 'No — rejected', false],
                  ].map(([type, format, accepted, ok], i) => (
                    <tr key={i} className={i % 2 === 1 ? 'bg-[#F8FAFC]' : 'bg-white'}>
                      <td className="px-5 py-3 text-[#1E293B] font-medium">{type as string}</td>
                      <td className="px-5 py-3 text-[#475569]">{format as string}</td>
                      <td className={`px-5 py-3 font-medium ${ok === false ? 'text-red-600' : ok === true ? 'text-green-700' : 'text-[#64748B]'}`}>{accepted as string}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 bg-[#F97316] text-white rounded-xl px-5 py-4">
              <p className="text-sm font-semibold leading-relaxed">
                Key Rule: Each size and colour variant must have its own unique barcode. You cannot use the same barcode for a Medium and a Large. Myntra will reject your dispatch if variants share barcodes.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="mb-12">
            <h3 className="text-lg font-bold text-[#1E293B] mb-5 flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-[#F97316] text-white text-xs font-bold flex items-center justify-center">2</span>
              Get Your Barcode From an Authorized Source
            </h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                {
                  label: 'Option A — GS1 India (Most Trusted)',
                  body: 'GS1 India is the only officially authorized barcode provider in India. Indian barcodes from GS1 start with 890.',
                  details: ['Website: gs1india.org', 'Cost: Varies by number of barcodes needed', 'Time: 3 to 7 business days', 'Best for: Brands selling across multiple platforms'],
                },
                {
                  label: 'Option B — Authorized Barcode Resellers',
                  body: 'Several authorized resellers provide GS1-compatible EAN barcodes at lower cost for small sellers.',
                  details: ['Search: buy EAN barcode India on Google', 'Cost: ₹500 to ₹2,000 for a set', 'Time: Instant to 24 hours', 'Best for: Small sellers, single SKU products'],
                },
                {
                  label: 'Option C — Myntra Seller Panel',
                  body: 'Some product categories allow sellers to use Myntra-generated barcodes or internal SKU codes during onboarding.',
                  details: ['Check: Seller panel → Catalog → Listing → Barcode', 'Contact your Myntra account manager to confirm if your category is exempted.'],
                },
              ].map((opt, i) => (
                <div key={i} className="bg-white border border-[#E2E8F0] rounded-xl p-5" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                  <h4 className="font-bold text-[#1E293B] text-sm mb-2">{opt.label}</h4>
                  <p className="text-xs text-[#64748B] leading-relaxed mb-3">{opt.body}</p>
                  <ul className="space-y-1">
                    {opt.details.map((d, j) => (
                      <li key={j} className="text-xs text-[#475569]">· {d}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Step 3 */}
          <div className="mb-12">
            <h3 className="text-lg font-bold text-[#1E293B] mb-5 flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-[#F97316] text-white text-xs font-bold flex items-center justify-center">3</span>
              Apply the Barcode Label Correctly
            </h3>
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
              <ul className="space-y-3">
                {[
                  'Print at minimum 300 DPI — sharp black on white background',
                  'Place on outer polybag or box on a flat clean surface',
                  'Never place on folds, seams, curves, or transparent areas',
                  'Each label must show EAN number, size, colour, and MRP',
                  'Do not cover barcode with tape, stickers, or other labels',
                  'Test scan every new batch before bulk dispatch',
                  'Never reuse a barcode from a different product or variant',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[#1E293B]">
                    <CheckCircle size={16} className="text-[#22C55E] flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Step 4 */}
          <div className="mb-12">
            <h3 className="text-lg font-bold text-[#1E293B] mb-5 flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-[#F97316] text-white text-xs font-bold flex items-center justify-center">4</span>
              Enter Barcode in Myntra Seller Panel
            </h3>
            <ol className="space-y-3 mb-4">
              {[
                'Log in to Myntra Seller Portal',
                'Go to Catalog → Add New Listing',
                'Under Product Details find the Barcode or EAN field',
                'Enter your EAN-13 number exactly as printed on the label',
                'Each variant gets its own barcode entry',
                'Submit for review — Myntra verifies before approving listing',
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[#1E293B]">
                  <span className="w-6 h-6 rounded-full bg-[#1E293B] text-white text-xs font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
            <div className="border-l-4 border-[#EF4444] bg-[#FEF2F2] rounded-r-xl px-5 py-4">
              <p className="text-sm text-[#1E293B] font-semibold mb-1">Warning</p>
              <p className="text-sm text-[#475569] leading-relaxed">
                Wrong barcode entry = listing rejection. Mismatched barcode at dispatch = order cancellation. Always double-check EAN number matches the physical label exactly.
              </p>
            </div>
          </div>

          {/* Seller Mistakes Accordion */}
          <div>
            <h3 className="text-lg font-bold text-[#1E293B] mb-5">Common Seller Barcode Mistakes — Avoid These</h3>
            <div className="space-y-3">
              {SELLER_MISTAKES.map((m, i) => (
                <AccordionItem key={i} q={`Mistake ${i + 1}: ${m.title}`} a={`Fix: ${m.fix}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — BUYER GUIDE */}
      <section className="py-14 bg-[#F8FAFC] border-b border-[#E2E8F0]" id="buyer-guide">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-[#FFF7ED] flex items-center justify-center">
              <ShoppingCart size={16} className="text-[#F97316]" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#1E293B]">How to Get a Myntra Barcode — Buyer Guide</h2>
          </div>

          <h3 className="text-lg font-bold text-[#1E293B] mt-8 mb-2">You Already Have It — Here Is Where to Find It</h3>
          <p className="text-sm text-[#64748B] mb-8 leading-relaxed">
            If you ordered from Myntra, you do not need to get a barcode. It is already on your package. Check these four locations in order — most people find it in under 30 seconds.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-12">
            {BUYER_LOCATIONS.map((loc, i) => (
              <div key={i} className="bg-white rounded-xl border border-[#E2E8F0] p-5" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-[#FFF7ED] rounded-xl flex items-center justify-center flex-shrink-0">
                    {loc.icon}
                  </div>
                  <div>
                    <div className="text-xs text-[#F97316] font-bold uppercase tracking-wide mb-0.5">Location {i + 1}</div>
                    <h4 className="font-bold text-[#1E293B] text-sm">{loc.title}</h4>
                  </div>
                </div>
                <p className="text-sm text-[#64748B] leading-relaxed">{loc.text}</p>
              </div>
            ))}
          </div>

          {/* Scan Methods */}
          <h3 className="text-lg font-bold text-[#1E293B] mb-5">How to Scan Your Myntra Barcode — 3 Free Methods</h3>
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            {[
              {
                method: 'Method 1',
                title: 'Google Lens (Recommended)',
                steps: ['Open Google Lens on your phone', 'Point camera at the barcode or QR code', 'Tap Scan', 'The barcode number appears on screen'],
                note: 'Works even on slightly blurred or damaged barcodes.',
              },
              {
                method: 'Method 2',
                title: 'Free Barcode Scanner App',
                steps: ['Search Barcode Scanner on Play Store or App Store', 'Install any free app with 4 star rating or above', 'Open and point at barcode', 'Number appears instantly on screen'],
                note: null,
              },
              {
                method: 'Method 3',
                title: 'UPI App (Paytm, PhonePe, or GPay)',
                steps: ['Open any UPI app with scan any code feature', 'Point camera at the barcode', 'Code or product details appear if supported'],
                note: null,
              },
            ].map((m, i) => (
              <div key={i} className="bg-white border border-[#E2E8F0] rounded-xl p-5" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                <div className="text-xs font-bold text-[#F97316] uppercase tracking-wide mb-1">{m.method}</div>
                <h4 className="font-bold text-[#1E293B] text-sm mb-3">{m.title}</h4>
                <ol className="space-y-2 mb-3">
                  {m.steps.map((s, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs text-[#475569]">
                      <span className="w-4 h-4 bg-[#1E293B] text-white rounded flex items-center justify-center flex-shrink-0 text-[10px] font-bold">{j + 1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
                {m.note && <p className="text-xs text-[#64748B] italic">{m.note}</p>}
              </div>
            ))}
          </div>

          <div className="bg-[#F97316] text-white rounded-xl px-5 py-4 mb-12">
            <p className="text-sm font-semibold">
              Tip: After scanning you will see a number — that is your barcode. Write it down before starting a return or exchange request. You may need it if the courier asks for product verification.
            </p>
          </div>

          {/* Missing barcode */}
          <h3 className="text-lg font-bold text-[#1E293B] mb-5">Barcode Missing on Your Myntra Order? Do This.</h3>
          <ol className="space-y-3 mb-6">
            {[
              'Check all 4 locations listed above thoroughly',
              'If still not found — use the invoice slip barcode. It is always accepted by Myntra for returns.',
              'If invoice is also missing — open Myntra app → Orders → Contact Support → explain missing barcode',
              'Take clear photos of item, packaging, and all tags before initiating any return or exchange',
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-[#1E293B]">
                <span className="w-6 h-6 rounded-full bg-[#1E293B] text-white text-xs font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>

          <div className="border-l-4 border-[#22C55E] bg-[#F0FDF4] rounded-r-xl px-5 py-4">
            <p className="text-sm text-[#1E293B] font-semibold mb-1">Good to know</p>
            <p className="text-sm text-[#475569] leading-relaxed">
              A missing product tag barcode does NOT block your return. The invoice slip barcode is fully accepted by Myntra. Your order details and original packaging are sufficient.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4 — FAQ */}
      <section className="py-14 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-extrabold text-[#1E293B] mb-2">Frequently Asked Questions</h2>
          <p className="text-sm text-[#64748B] mb-8">Common questions from sellers and buyers about Myntra barcodes.</p>
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem key={i} q={item.q} a={item.a} defaultOpen={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — RELATED GUIDES */}
      <section className="py-14 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-extrabold text-[#1E293B] mb-8">Related Guides</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: 'Where Is the Barcode on a Myntra Product?', text: 'Step-by-step walkthrough — tag, packet, and invoice.', href: '/where-is-barcode-number-on-myntra-product' },
              { title: 'Common Myntra Return Barcode Mistakes', text: 'Avoid errors that block returns and exchanges.', href: '/common-myntra-return-barcode-mistakes' },
              { title: 'Myntra Product Code vs Barcode Number', text: 'Exact difference between these two codes with examples.', href: '/myntra-product-code-vs-barcode-number' },
              { title: 'Myntra Return Tag Missing — What to Do', text: 'Step-by-step fix if your return tag is missing.', href: '/myntra-return-tag-missing' },
            ].map((guide, i) => (
              <Link
                key={i}
                href={guide.href}
                className="group flex items-center justify-between gap-4 bg-white border border-[#E2E8F0] rounded-xl px-5 py-4 hover:border-[#F97316] hover:shadow-sm transition-all"
                style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}
              >
                <div>
                  <div className="font-semibold text-[#1E293B] text-sm group-hover:text-[#F97316] transition-colors mb-1">{guide.title}</div>
                  <div className="text-xs text-[#94A3B8]">{guide.text}</div>
                </div>
                <ArrowRight size={16} className="text-[#CBD5E1] group-hover:text-[#F97316] flex-shrink-0 transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — CTA */}
      <section className="py-16 bg-[#1E293B]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
            Selling on Myntra? Get Your Catalog and Barcodes Right.
          </h2>
          <p className="text-[#94A3B8] text-sm leading-relaxed mb-8 max-w-xl mx-auto">
            EcomGrow helps Myntra sellers with barcode compliance, catalog setup, listing quality, fee analysis, and full marketplace growth strategy across Amazon, Flipkart, Myntra, and all major Indian marketplaces.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <button className="inline-flex items-center gap-2 bg-[#F97316] text-white font-semibold text-sm px-6 py-3 rounded-xl hover:bg-[#EA6C00] transition-colors">
                Book a Free Strategy Call
                <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/calculators/myntra-profit-calculator" className="text-[#F97316] text-sm font-semibold hover:underline">
              Calculate Your Myntra Profitability →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
