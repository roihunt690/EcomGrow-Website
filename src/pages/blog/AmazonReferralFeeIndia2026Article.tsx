import { useState } from 'react';
import { SEOHead } from '../../components/SEOHead';
import { Breadcrumb } from '../../components/Breadcrumb';
import { Link } from '../../router';
import { FAQ } from '../../components/FAQ';
import {
  CheckCircle,
  ChevronRight,
  TrendingUp,
  AlertTriangle,
  Calculator,
  Clock,
  Calendar,
  User,
  List,
  Zap,
} from 'lucide-react';

const CANONICAL = 'https://ecomgrow.in/blog/amazon-referral-fee-india-2026-category-wise';

const tocItems = [
  { id: 'what-is-referral-fee', label: 'What Is Amazon Referral Fee?' },
  { id: 'march-2026-update', label: 'March 2026 Zero-Fee Update (Under ₹1,000)' },
  { id: 'category-wise-list', label: 'Category-wise Referral Fee List 2026' },
  { id: 'all-deductions', label: 'All Amazon Deductions Explained' },
  { id: 'wrong-category', label: 'Wrong Category: The Silent Profit Killer' },
  { id: 'price-below-1000', label: 'Should You Price Below ₹1,000?' },
  { id: 'easy-ship-vs-fba', label: 'Easy Ship vs FBA: Cost Comparison' },
  { id: 'monthly-audit', label: 'How to Audit Referral Fees Monthly' },
  { id: 'calculators', label: 'Free Profit Calculators' },
  { id: 'faq', label: 'Frequently Asked Questions' },
];

export function AmazonReferralFeeIndia2026Article() {
  const [tocOpen, setTocOpen] = useState(false);

  const faqItems = [
    {
      question: 'Are all products under ₹1,000 eligible for zero referral fee on Amazon India?',
      answer:
        "As of March 16, 2026, zero referral fees apply across 1,800+ categories for products priced under ₹1,000. However, some specific ASINs — particularly in Beauty — have reported that the zero fee did not apply automatically even after repricing below ₹1,000. Always verify at the ASIN level in Seller Central.",
    },
    {
      question: 'Is referral fee calculated on selling price or MRP?',
      answer:
        'It is calculated on the selling price — the actual price at which the product is sold, including any shipping charges the customer pays.',
    },
    {
      question: 'If my product was in the wrong category and I was overcharged, will Amazon refund the difference?',
      answer:
        'Yes. If you can demonstrate that your product was mapped to the wrong fee category, Amazon will process a refund for the overcharged amount. Raise a case with Seller Support and provide the correct Browse Node as evidence.',
    },
    {
      question: 'Has the closing fee also been removed for products under ₹1,000?',
      answer:
        'No. Only the referral fee has been set to zero for qualifying products. Closing fees and weight handling / shipping fees still apply on every order.',
    },
    {
      question: 'How do I calculate my total Amazon deductions — referral fee, closing fee, FBA fee, and GST — all together?',
      answer:
        'Use a calculator that accounts for all these components simultaneously. The EcomGrow Amazon India Profit Calculator handles all fee layers automatically and gives you your real per-unit profit in seconds.',
    },
    {
      question: 'What is the highest referral fee Amazon India charges?',
      answer:
        'Warranty and Protection Plans carry a 38% referral fee — the highest across all categories. For standard product categories, fees range from 5% to 17% depending on the category and price band.',
    },
    {
      question: 'Does GST apply on Amazon referral fees?',
      answer:
        '18% GST applies on Amazon\'s service fees (referral + closing + shipping). This is not an additional tax on your product — it is GST on the service Amazon provides you. It is deducted from your settlement but is claimable as input tax credit in your GST return.',
    },
    {
      question: 'What changed in Amazon India referral fees in March 2026?',
      answer:
        'Effective March 16, 2026, Amazon India reduced referral fees to 0% for products priced under ₹1,000 across 1,800+ categories — up from only 135 categories under the previous ₹300 threshold. Additionally, fees were reduced by 4–9.5% in select high-demand categories above ₹1,000, Easy Ship fees dropped 20%+ for sub-₹300 products, and multi-unit shipments in one box now save 90%+ on the second unit.',
    },
  ];

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'Amazon Referral Fee India 2026: Category-wise Complete List (Electronics, Clothing, FMCG & More)',
      description:
        "Complete category-wise Amazon referral fee list for India 2026, including the March 2026 zero-fee update for products under ₹1,000, calculation examples, and profit optimization strategies.",
      author: { '@type': 'Organization', name: 'EcomGrow', url: 'https://ecomgrow.in' },
      publisher: {
        '@type': 'Organization',
        name: 'EcomGrow',
        logo: { '@type': 'ImageObject', url: 'https://ecomgrow.in/modigold.png' },
      },
      datePublished: '2026-05-09',
      dateModified: '2026-05-09',
      mainEntityOfPage: { '@type': 'WebPage', '@id': CANONICAL },
      url: CANONICAL,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ecomgrow.in' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://ecomgrow.in/blog' },
        { '@type': 'ListItem', position: 3, name: 'Amazon Referral Fee India 2026', item: CANONICAL },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Amazon Referral Fee India 2026: Category-wise Complete List | EcomGrow"
        description="Discover Amazon India's complete referral fee list for 2026 including Electronics, Fashion, FMCG, Automotive & more. Includes March 2026 zero-fee update. Calculate your exact Amazon profit using our free tools."
        canonical={CANONICAL}
        keywords="amazon referral fee india 2026, amazon seller fees india 2026, amazon commission rate india, amazon referral fee list india, amazon india fee structure 2026, amazon seller commission india, amazon referral charges 2026"
        ogType="article"
        schema={schemas}
      />

      <Breadcrumb
        items={[
          { label: 'Blog', href: '/blog' },
          { label: 'Amazon Referral Fee India 2026', href: '/blog/amazon-referral-fee-india-2026-category-wise' },
        ]}
      />

      {/* Hero */}
      <section className="bg-[#0B1F33] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-sm font-600 text-[#A8C0D6] uppercase tracking-wide mb-4">
            Amazon Seller Guide · 2026
          </span>
          <h1 className="text-4xl sm:text-5xl font-800 text-white mb-5 leading-tight">
            Amazon Referral Fee India 2026: Category-wise Complete List
          </h1>
          <p className="text-lg text-[#A8C0D6] leading-relaxed max-w-2xl mb-8">
            Electronics, Clothing, FMCG, Automotive and more — every category, every rate, plus the March 2026 zero-fee expansion. Know your true cost before you list a single product.
          </p>
          <div className="flex flex-wrap items-center gap-5 text-sm text-[#7EB8E0]">
            <span className="flex items-center gap-1.5">
              <User size={14} />
              EcomGrow Editorial Team
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={14} />
              Last Updated: May 2026
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} />
              10 min read
            </span>
            <span className="bg-[#1A3A55] text-[#7EB8E0] px-3 py-0.5 rounded-full text-xs font-600">
              Amazon India · Fee Guide
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        {/* Table of Contents */}
        <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl mb-12 overflow-hidden">
          <button
            onClick={() => setTocOpen(!tocOpen)}
            className="w-full flex items-center justify-between px-6 py-4 text-left"
            aria-expanded={tocOpen}
          >
            <span className="flex items-center gap-2 font-700 text-[#0B1F33]">
              <List size={16} />
              Table of Contents
            </span>
            <ChevronRight
              size={16}
              className={`text-[#5E7F99] transition-transform duration-200 ${tocOpen ? 'rotate-90' : ''}`}
            />
          </button>
          {tocOpen && (
            <ol className="px-6 pb-5 space-y-2 border-t border-[#E6ECF2] pt-4">
              {tocItems.map((item, i) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="flex items-center gap-2 text-sm text-[#1A6FA6] hover:text-[#0B1F33] transition-colors py-1"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <span className="w-5 h-5 rounded-full bg-[#0B1F33] text-white text-xs flex items-center justify-center shrink-0 font-700">
                      {i + 1}
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          )}
        </div>

        {/* Intro */}
        <section className="mb-12">
          <p className="text-[#374151] leading-relaxed mb-4">
            If you sell on Amazon India, one number impacts your profit more than almost anything else — the <strong>referral fee</strong>.
          </p>
          <p className="text-[#374151] leading-relaxed mb-4">
            It applies to every single sale. It varies by category. And if you miscalculate it — even slightly — you end up thinking you are profitable when you actually are not.
          </p>
          <p className="text-[#374151] leading-relaxed">
            In this guide you will find the complete category-wise referral fee list for Amazon India 2026, everything that changed with the March 16, 2026 update, real calculation examples, and a free calculator to find your exact net profit in seconds.
          </p>
        </section>

        {/* What Is Referral Fee */}
        <section id="what-is-referral-fee" className="mb-12 scroll-mt-20">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">What Is Amazon Referral Fee?</h2>
          <p className="text-[#374151] leading-relaxed mb-4">
            The referral fee is the commission Amazon charges on every sale you make through its marketplace. Think of it as the cost of accessing Amazon's platform, customer base, and trust.
          </p>
          <div className="bg-[#F2F4F8] border border-[#E6ECF2] rounded-xl px-5 py-4 mb-5">
            <p className="font-700 text-[#0B1F33] mb-2">Formula</p>
            <p className="font-mono text-sm bg-white border border-[#E6ECF2] rounded-lg px-4 py-2">
              Referral Fee = Selling Price × Category Referral Fee %
            </p>
            <p className="text-sm text-[#5E7F99] mt-3">
              <strong className="text-[#0B1F33]">Example:</strong> You sell a Baby Apparel product for ₹1,450 at a 7% referral fee:
              ₹1,450 × 7% = <strong className="text-[#0B1F33]">₹101.50</strong>
            </p>
          </div>
          <p className="text-[#374151] leading-relaxed">
            Amazon deducts this directly from your payout. This is why knowing your category's referral fee <strong>before</strong> you set your selling price is non-negotiable.
          </p>
        </section>

        {/* March 2026 Update */}
        <section id="march-2026-update" className="mb-12 scroll-mt-20">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Biggest Update: March 16, 2026 — Zero Referral Fee Extended to ₹1,000</h2>
          <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mb-6">
            <div className="flex items-start gap-3">
              <Zap className="w-5 h-5 text-green-700 mt-0.5 shrink-0" />
              <div>
                <p className="font-700 text-green-800 mb-3">What changed effective March 16, 2026</p>
                <ul className="space-y-2">
                  {[
                    'Products priced under ₹1,000 → 0% referral fee across 1,800+ categories',
                    'Products priced above ₹1,000 → referral fees reduced by 4% to 9.5% in select high-demand categories',
                    'Easy Ship fees reduced by 20%+ for products priced under ₹300',
                    'Multi-unit shipments in one box → 90%+ savings on fees for the second unit',
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-[#374151]">
                      <CheckCircle size={13} className="text-green-600 mt-0.5 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <p className="text-[#374151] leading-relaxed mb-4">
            Previously, zero referral fee only applied to products under ₹300 across 135 categories. The March 2026 update expanded this more than 10x — covering over 12.5 crore products.
          </p>
          <p className="text-[#374151] leading-relaxed mb-4">
            <strong>What this means in plain terms:</strong> If you sell Fashion, Home & Kitchen, Toys, Grocery, Personal Care, or dozens of other categories with products priced under ₹1,000 — your referral fee is now zero.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 text-sm">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
              <p className="text-[#374151]">
                <strong>Important:</strong> Some Beauty ASINs have reported that the zero fee did not apply automatically even after repricing below ₹1,000. This can be ASIN-specific. Always verify at the product level in your Seller Central dashboard before making pricing decisions.
              </p>
            </div>
          </div>
        </section>

        {/* Category-wise Tables */}
        <section id="category-wise-list" className="mb-12 scroll-mt-20">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-2">Amazon Referral Fee 2026: Complete Category-wise List</h2>
          <p className="text-[#374151] leading-relaxed mb-6">
            All rates are effective as of May 2026. Rates above ₹1,000 apply when the March 2026 zero-fee threshold is exceeded. Always verify your exact sub-category rate in Seller Central.
          </p>

          {/* Electronics */}
          <h3 className="text-lg font-700 text-[#0B1F33] mb-3">Electronics & Accessories</h3>
          <div className="overflow-x-auto rounded-2xl border border-[#E6ECF2] mb-4" role="region" aria-label="Electronics referral fee rates">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-[#0B1F33] text-white">
                  <th scope="col" className="px-4 py-3 font-700">Category</th>
                  <th scope="col" className="px-4 py-3 font-700">Up to ₹1,000</th>
                  <th scope="col" className="px-4 py-3 font-700">Above ₹1,000</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Computers & Accessories', '0%', '5–8%'],
                  ['Mobile Phones', '0%', '5%'],
                  ['Camera & Photography', '0%', '8%'],
                  ['Earphones & Headphones', '0%', '8%'],
                  ['Televisions', '0%', '8%'],
                  ['Networking Devices', '0%', '5%'],
                  ['Software', '0%', '15%'],
                ].map(([cat, low, high], i) => (
                  <tr key={cat} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]'}>
                    <td className="px-4 py-3 font-600 text-[#0B1F33]">{cat}</td>
                    <td className="px-4 py-3 font-700 text-green-600">{low}</td>
                    <td className="px-4 py-3 text-[#374151]">{high}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 mb-7 text-sm text-[#374151]">
            <strong>Real Example:</strong> ₹798 earphones via Easy Ship — referral fee = ₹0. Add closing fee (~₹30) + weight handling (~₹44) = total Amazon deduction of roughly ₹74, or about 9% of revenue.
          </div>

          {/* Fashion */}
          <h3 className="text-lg font-700 text-[#0B1F33] mb-3">Fashion & Apparel</h3>
          <div className="overflow-x-auto rounded-2xl border border-[#E6ECF2] mb-4" role="region" aria-label="Fashion referral fee rates">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-[#0B1F33] text-white">
                  <th scope="col" className="px-4 py-3 font-700">Category</th>
                  <th scope="col" className="px-4 py-3 font-700">Up to ₹1,000</th>
                  <th scope="col" className="px-4 py-3 font-700">Above ₹1,000</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Apparel – Men, Women, Kids', '0%', '7%'],
                  ['Apparel – Baby', '0%', '7%'],
                  ['Sarees & Ethnic Wear', '0%', '7%'],
                  ['Fashion Jewellery', '0%', '12%'],
                  ['Footwear', '0%', '12%'],
                  ['Watches', '0%', '13%'],
                  ['Luggage & Bags', '0%', '14%'],
                ].map(([cat, low, high], i) => (
                  <tr key={cat} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]'}>
                    <td className="px-4 py-3 font-600 text-[#0B1F33]">{cat}</td>
                    <td className="px-4 py-3 font-700 text-green-600">{low}</td>
                    <td className="px-4 py-3 text-[#374151]">{high}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 mb-7 text-sm text-[#374151]">
            <strong>Real Example:</strong> A fashion jewellery necklace set priced at ₹999 via Easy Ship — the seller saves ₹224 per unit compared to pre-March 2026 fees. That is a 69% drop in total selling fees per unit.
          </div>

          {/* Home & Kitchen */}
          <h3 className="text-lg font-700 text-[#0B1F33] mb-3">Home & Kitchen</h3>
          <div className="overflow-x-auto rounded-2xl border border-[#E6ECF2] mb-7" role="region" aria-label="Home and Kitchen referral fee rates">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-[#0B1F33] text-white">
                  <th scope="col" className="px-4 py-3 font-700">Category</th>
                  <th scope="col" className="px-4 py-3 font-700">Up to ₹1,000</th>
                  <th scope="col" className="px-4 py-3 font-700">Above ₹1,000</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Home & Kitchen – General', '0%', '10–15%'],
                  ['Furniture – Standard', '0%', '12%'],
                  ['Large Furniture', '0%', 'Verify by sub-category'],
                  ['Bedsheets & Pillows', '0%', '10%'],
                  ['Kitchen Tools & Appliances', '0%', '10%'],
                  ['Lighting', '0%', '10%'],
                  ['Shelves, Cabinets & Racks', '0%', 'Verify by sub-category'],
                ].map(([cat, low, high], i) => (
                  <tr key={cat} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]'}>
                    <td className="px-4 py-3 font-600 text-[#0B1F33]">{cat}</td>
                    <td className="px-4 py-3 font-700 text-green-600">{low}</td>
                    <td className="px-4 py-3 text-[#374151]">{high}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Grocery & FMCG */}
          <h3 className="text-lg font-700 text-[#0B1F33] mb-3">Grocery & FMCG</h3>
          <div className="overflow-x-auto rounded-2xl border border-[#E6ECF2] mb-4" role="region" aria-label="Grocery and FMCG referral fee rates">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-[#0B1F33] text-white">
                  <th scope="col" className="px-4 py-3 font-700">Category</th>
                  <th scope="col" className="px-4 py-3 font-700">Up to ₹1,000</th>
                  <th scope="col" className="px-4 py-3 font-700">Above ₹1,000</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Grocery – General', '0%', '5%'],
                  ['Dried Fruits & Nuts', '0%', '0% (special slab)'],
                  ['Edible Oils', '0%', '5%'],
                  ['Packaged Foods', '0%', '5%'],
                  ['Health Supplements', '0%', '5–10%'],
                ].map(([cat, low, high], i) => (
                  <tr key={cat} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]'}>
                    <td className="px-4 py-3 font-600 text-[#0B1F33]">{cat}</td>
                    <td className="px-4 py-3 font-700 text-green-600">{low}</td>
                    <td className="px-4 py-3 text-[#374151]">{high}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-7 text-sm text-[#374151]">
            <strong>Note:</strong> Grocery categories often carry a minimum referral fee floor regardless of the percentage. Verify your exact slab in Seller Central before setting your price.
          </div>

          {/* Healthcare */}
          <h3 className="text-lg font-700 text-[#0B1F33] mb-3">Healthcare & Personal Care</h3>
          <div className="overflow-x-auto rounded-2xl border border-[#E6ECF2] mb-4" role="region" aria-label="Healthcare and Personal Care referral fee rates">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-[#0B1F33] text-white">
                  <th scope="col" className="px-4 py-3 font-700">Category</th>
                  <th scope="col" className="px-4 py-3 font-700">Up to ₹1,000</th>
                  <th scope="col" className="px-4 py-3 font-700">Above ₹1,000</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Healthcare – General', '0%', 'Reduced (4–9.5% cut applied)'],
                  ['Personal Care – General', '0%', 'Reduced (4–9.5% cut applied)'],
                  ['Menstrual Cups, Diagnostic Kits', '0%', 'Health & Household – Regulated'],
                  ['Contact Lenses', '0%', 'Verify by sub-category'],
                  ['Beauty & Skincare', '0%', '~15% (verify for your sub-category)'],
                ].map(([cat, low, high], i) => (
                  <tr key={cat} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]'}>
                    <td className="px-4 py-3 font-600 text-[#0B1F33]">{cat}</td>
                    <td className="px-4 py-3 font-700 text-green-600">{low}</td>
                    <td className="px-4 py-3 text-[#374151]">{high}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-7 text-sm text-[#374151]">
            <strong>Important:</strong> Some Beauty ASINs have reported that reducing price below ₹1,000 did not automatically trigger the zero referral fee. This can be ASIN-specific. Always verify at the product level in Seller Central before making pricing decisions.
          </div>

          {/* Automotive */}
          <h3 className="text-lg font-700 text-[#0B1F33] mb-3">Automotive</h3>
          <div className="overflow-x-auto rounded-2xl border border-[#E6ECF2] mb-7" role="region" aria-label="Automotive referral fee rates">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-[#0B1F33] text-white">
                  <th scope="col" className="px-4 py-3 font-700">Category</th>
                  <th scope="col" className="px-4 py-3 font-700">Up to ₹1,000</th>
                  <th scope="col" className="px-4 py-3 font-700">Above ₹1,000</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Car & Bike Parts, Brakes, Engine Parts', '0%', '5%'],
                  ['Automotive Cleaning & Care Products', '0%', '13%'],
                  ['Floor Mats, Seat Covers, Riding Gear', '0%', '14%'],
                  ['Automotive Styling & Body Fittings', '0%', '16%'],
                ].map(([cat, low, high], i) => (
                  <tr key={cat} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]'}>
                    <td className="px-4 py-3 font-600 text-[#0B1F33]">{cat}</td>
                    <td className="px-4 py-3 font-700 text-green-600">{low}</td>
                    <td className="px-4 py-3 text-[#374151]">{high}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Toys, Pet, Others */}
          <h3 className="text-lg font-700 text-[#0B1F33] mb-3">Toys, Pet Care & Other Categories</h3>
          <div className="overflow-x-auto rounded-2xl border border-[#E6ECF2] mb-7" role="region" aria-label="Toys, pet care, and other category referral fee rates">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-[#0B1F33] text-white">
                  <th scope="col" className="px-4 py-3 font-700">Category</th>
                  <th scope="col" className="px-4 py-3 font-700">Up to ₹1,000</th>
                  <th scope="col" className="px-4 py-3 font-700">Above ₹1,000</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Toys & Games', '0%', '12%'],
                  ['Pet Accessories', '0%', 'Reduced (March 2026 update)'],
                  ['Pet Care – Food & Supplies', '0%', 'Reduced'],
                  ['Sports & Fitness', '0%', '10%'],
                  ['Gym Weights', '0%', 'Verify by sub-category'],
                  ['Books', '0%', '12–15%'],
                ].map(([cat, low, high], i) => (
                  <tr key={cat} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]'}>
                    <td className="px-4 py-3 font-600 text-[#0B1F33]">{cat}</td>
                    <td className="px-4 py-3 font-700 text-green-600">{low}</td>
                    <td className="px-4 py-3 text-[#374151]">{high}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Jewellery Special */}
          <h3 className="text-lg font-700 text-[#0B1F33] mb-3">Jewellery & Special Categories</h3>
          <div className="overflow-x-auto rounded-2xl border border-[#E6ECF2] mb-2" role="region" aria-label="Jewellery and special category referral fee rates">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-[#0B1F33] text-white">
                  <th scope="col" className="px-4 py-3 font-700">Category</th>
                  <th scope="col" className="px-4 py-3 font-700">Referral Fee</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Jewellery – Gold Coins', '2% (minimum — special slab)'],
                  ['Fine Jewellery', '~5% (verify in Seller Central)'],
                  ['Warranty & Protection Plans', '38% (highest across all categories)'],
                ].map(([cat, rate], i) => (
                  <tr key={cat} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]'}>
                    <td className="px-4 py-3 font-600 text-[#0B1F33]">{cat}</td>
                    <td className={`px-4 py-3 font-700 ${cat === 'Warranty & Protection Plans' ? 'text-red-600' : 'text-[#374151]'}`}>{rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#5E7F99] mt-2">
            Rates are approximate. Always verify current rates in Amazon Seller Central before pricing decisions. GST at 18% applies on all referral fee amounts.
          </p>
        </section>

        {/* All Amazon Deductions */}
        <section id="all-deductions" className="mb-12 scroll-mt-20">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Referral Fee Is Just One Part — Here Is Everything Amazon Deducts</h2>
          <p className="text-[#374151] leading-relaxed mb-6">
            The referral fee does not come alone. Every sale on Amazon India has up to four types of charges.
          </p>

          <h3 className="text-lg font-700 text-[#0B1F33] mb-3">1. Closing Fee</h3>
          <p className="text-[#374151] text-sm leading-relaxed mb-3">A fixed fee charged per unit sold, based on the product price slab:</p>
          <div className="overflow-x-auto rounded-2xl border border-[#E6ECF2] mb-6" role="region" aria-label="Amazon closing fee by price slab">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-[#0B1F33] text-white">
                  <th scope="col" className="px-4 py-3 font-700">Price Range</th>
                  <th scope="col" className="px-4 py-3 font-700">Closing Fee (Easy Ship / Self Ship)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['₹0 – ₹300', '₹20'],
                  ['₹300 – ₹500', '₹26'],
                  ['₹500 – ₹1,000', '₹26–₹45 (slab-wise)'],
                  ['Above ₹1,000', 'Higher slabs — check Seller Central'],
                ].map(([range, fee], i) => (
                  <tr key={range} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]'}>
                    <td className="px-4 py-3 font-600 text-[#0B1F33]">{range}</td>
                    <td className="px-4 py-3 text-[#374151]">{fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-700 text-[#0B1F33] mb-3">2. Weight Handling / Shipping Fee</h3>
          <div className="space-y-2 mb-6">
            {[
              'Amazon uses actual weight vs volumetric weight — whichever is higher',
              'Volumetric Weight = (Length × Breadth × Height in cm) ÷ 5,000',
              'Minimum chargeable weight for standard items: 500g',
              'Charges increase in 500g increments beyond that',
            ].map((point) => (
              <div key={point} className="flex items-start gap-2 text-sm text-[#374151]">
                <CheckCircle size={13} className="text-[#5E7F99] mt-0.5 shrink-0" />
                {point}
              </div>
            ))}
          </div>

          <h3 className="text-lg font-700 text-[#0B1F33] mb-3">3. GST on Amazon Fees</h3>
          <div className="space-y-2 mb-6">
            {[
              '18% GST applies on Amazon\'s service fees (referral + closing + shipping)',
              'This is not an additional tax on your product — it is GST on the service Amazon provides you',
              'It is deducted from your settlement but is claimable as input tax credit in your GST return',
            ].map((point) => (
              <div key={point} className="flex items-start gap-2 text-sm text-[#374151]">
                <CheckCircle size={13} className="text-[#5E7F99] mt-0.5 shrink-0" />
                {point}
              </div>
            ))}
          </div>

          <div className="bg-[#0B1F33] rounded-2xl px-5 py-5">
            <p className="text-white font-700 mb-2">Your True Net Profit Formula</p>
            <p className="font-mono text-sm text-[#A8C0D6] bg-white/10 rounded-lg px-4 py-3 leading-relaxed">
              Net Profit = Selling Price − Referral Fee − Closing Fee − Shipping Fee − GST on Fees − Product Cost
            </p>
          </div>
        </section>

        {/* Wrong Category */}
        <section id="wrong-category" className="mb-12 scroll-mt-20">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Wrong Category Mapping: The Silent Profit Killer</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            This is one of the most common and costly mistakes Amazon sellers in India make — and most do not even realize it is happening. If your product is mapped to the wrong fee category, you could be paying a significantly higher referral fee than necessary on every single order.
          </p>
          <div className="bg-red-50 border border-red-200 rounded-xl px-5 py-4 mb-5">
            <p className="text-sm text-[#374151]">
              <strong>Example:</strong> A health product that belongs in "Healthcare" gets mapped to "General Merchandise." You end up paying 10–15% referral fee instead of the correct lower rate — on every order, every day.
            </p>
          </div>
          <p className="font-700 text-[#0B1F33] mb-3">How to check and fix it:</p>
          <div className="space-y-3">
            {[
              'Go to Seller Central → Manage Inventory and check the Browse Node (fee category) for each product',
              'Download your Fee Preview Report from Reports → Payments',
              'Compare the fee charged against the expected fee for the correct category',
              'If there is a mismatch, file a case with Seller Support and provide proof of the correct category',
            ].map((step, i) => (
              <div key={i} className="flex gap-4 rounded-xl border border-[#E6ECF2] bg-white px-4 py-3">
                <div className="w-6 h-6 bg-[#0B1F33] text-white rounded-full flex items-center justify-center font-700 text-xs shrink-0 mt-0.5">
                  {i + 1}
                </div>
                <p className="text-sm text-[#374151] leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-[#5E7F99] mt-4">
            A single category correction on a high-volume product can recover thousands of rupees per month.
          </p>
        </section>

        {/* Price Below 1000 */}
        <section id="price-below-1000" className="mb-12 scroll-mt-20">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Should You Price Below ₹1,000 to Unlock Zero Referral Fee?</h2>
          <p className="text-[#374151] leading-relaxed mb-6">
            After the March 2026 update, pricing just under ₹1,000 has become a legitimate pricing strategy — but it only makes sense when the numbers actually work in your favour.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-5">
            <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
              <p className="font-700 text-green-800 mb-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" /> The case for pricing below ₹1,000
              </p>
              <ul className="space-y-2">
                {[
                  'Zero referral fee = direct per-unit savings on every order',
                  'Lower price point can improve customer conversion rates',
                  'More competitive positioning against similar products',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#374151]">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <p className="font-700 text-amber-800 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> What you need to watch
              </p>
              <ul className="space-y-2">
                {[
                  'Closing fee and shipping fee still apply — you save only on referral fee',
                  'Compressing price may reduce absolute margin even if percentage looks better',
                  'Not every product or category sees the same benefit',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#374151]">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="bg-[#F2F4F8] border border-[#E6ECF2] rounded-xl px-5 py-4 text-sm text-[#374151]">
            <strong>The right approach:</strong> Run both price points through the calculator. Compare ₹999 vs ₹1,050 and see your actual net profit at each price. The answer is often different from what you expect intuitively.
          </div>
        </section>

        {/* Easy Ship vs FBA */}
        <section id="easy-ship-vs-fba" className="mb-12 scroll-mt-20">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Easy Ship vs FBA: How Does Referral Fee Impact Your Profit Differently?</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            The referral fee percentage is identical regardless of your fulfilment method. But the total cost structure is very different between Easy Ship and FBA.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-[#E6ECF2] mb-5" role="region" aria-label="Easy Ship vs FBA cost comparison for Rs 799 fashion item">
            <table className="w-full text-sm text-left">
              <caption className="text-left px-4 py-2 text-xs text-[#5E7F99] bg-[#F7F9FC] border-b border-[#E6ECF2]">Example: ₹799 Fashion Item</caption>
              <thead>
                <tr className="bg-[#0B1F33] text-white">
                  <th scope="col" className="px-4 py-3 font-700">Cost Component</th>
                  <th scope="col" className="px-4 py-3 font-700">Easy Ship</th>
                  <th scope="col" className="px-4 py-3 font-700">FBA</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Referral Fee', '₹0 (under ₹1,000)', '₹0 (under ₹1,000)'],
                  ['Closing Fee', '₹30', '₹40'],
                  ['Shipping / Weight Handling', '₹44', '₹44'],
                  ['Pick & Pack Fee', '—', '₹25'],
                ].map(([comp, es, fba], i) => (
                  <tr key={comp} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]'}>
                    <td className="px-4 py-3 font-600 text-[#0B1F33]">{comp}</td>
                    <td className="px-4 py-3 text-[#374151]">{es}</td>
                    <td className="px-4 py-3 text-[#374151]">{fba}</td>
                  </tr>
                ))}
                <tr className="bg-[#F2F4F8] font-700">
                  <td className="px-4 py-3 text-[#0B1F33]">Total Amazon Deduction</td>
                  <td className="px-4 py-3 text-[#0B1F33]">~₹74 (~9.3%)</td>
                  <td className="px-4 py-3 text-[#0B1F33]">~₹109 (~13.7%)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#374151] leading-relaxed">
            FBA costs more per unit — but Prime badge eligibility typically improves conversion by 30–40%, meaning you move significantly more units overall. Whether FBA is more profitable for your specific product depends on your category, sales velocity, and margin structure.
          </p>
        </section>

        {/* Monthly Audit */}
        <section id="monthly-audit" className="mb-12 scroll-mt-20">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">How to Audit Your Referral Fees Every Month</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            Fee errors happen more often than most sellers realise. Amazon processes millions of transactions, and incorrect charges do occur — most commonly on category mapping and weight-based FBA fees.
          </p>
          <div className="space-y-3">
            {[
              {
                step: '1',
                title: 'Download Transaction View report',
                desc: 'Seller Central → Reports → Payments → Download Transaction View report for the month.',
              },
              {
                step: '2',
                title: 'Filter and review the Referral Fee column',
                desc: 'Filter the Referral Fee column across all transactions for the month.',
              },
              {
                step: '3',
                title: 'Calculate expected fees',
                desc: 'For each product, calculate the expected referral fee based on your selling price and correct fee category.',
              },
              {
                step: '4',
                title: 'File reimbursement cases for overcharges',
                desc: 'If actual charged fee is higher than expected — file a reimbursement case with Seller Support.',
              },
              {
                step: '5',
                title: 'Audit FBA weight charges separately (FBA sellers)',
                desc: 'Also audit your weight handling charges. Incorrect product dimensions are the most common cause of FBA fee overcharges. Download your FBA Fee Preview report and cross-check against actual charges.',
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-4 rounded-2xl border border-[#E6ECF2] bg-white p-5">
                <div className="w-8 h-8 bg-[#0B1F33] text-white rounded-full flex items-center justify-center font-700 text-sm shrink-0 mt-0.5">
                  {item.step}
                </div>
                <div>
                  <p className="font-700 text-[#0B1F33] mb-1">{item.title}</p>
                  <p className="text-[#5E7F99] text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm text-[#5E7F99] mt-4">
            Even recovering ₹2–3 per unit on 500 monthly orders adds up to real, measurable money.
          </p>
        </section>

        {/* Calculators */}
        <section id="calculators" className="mb-12 scroll-mt-20">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Calculate Your Exact Amazon Profit</h2>
          <p className="text-[#374151] leading-relaxed mb-5">
            Referral fee is one layer of Amazon's fee stack. To see your real profit per unit, model the full cost including closing fees, FBA fees, storage, and COGS together.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              {
                href: '/calculators/amazon-india-profit-calculator',
                label: 'Amazon India Profit Calculator',
                desc: 'Full P&L model: selling price, COGS, all Amazon fees — real profit per unit.',
                highlight: true,
              },
              {
                href: '/calculators/amazon-fba-calculator',
                label: 'Amazon FBA Fee Calculator',
                desc: 'Calculate FBA fulfillment fee by product size tier and weight.',
                highlight: false,
              },
              {
                href: '/calculators/amazon-acos-calculator',
                label: 'Amazon ACoS Calculator',
                desc: 'Find your actual advertising cost of sale and profitability impact.',
                highlight: false,
              },
              {
                href: '/calculators/amazon-ppc-break-even-calculator',
                label: 'Amazon PPC Break-Even Calculator',
                desc: 'Calculate the ACoS at which your PPC campaigns break even.',
                highlight: false,
              },
              {
                href: '/marketplace-comparison-tools/fba-vs-easy-ship-profit-calculator',
                label: 'FBA vs Easy Ship Calculator',
                desc: 'Compare your true profit under FBA vs Easy Ship side by side.',
                highlight: false,
              },
              {
                href: '/calculators/amazon-storage-fee-calculator-india',
                label: 'Amazon Storage Fee Calculator',
                desc: 'Calculate monthly storage cost per unit based on product dimensions.',
                highlight: false,
              },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center justify-between rounded-2xl border px-5 py-4 transition-colors group ${
                  link.highlight
                    ? 'border-[#0B1F33] bg-[#0B1F33] hover:bg-[#0D2A47]'
                    : 'border-[#E6ECF2] bg-white hover:border-[#0B1F33] hover:bg-[#F2F4F8]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <Calculator className={`w-4 h-4 mt-0.5 shrink-0 ${link.highlight ? 'text-white' : 'text-[#5E7F99]'}`} />
                  <div>
                    <p className={`font-700 text-sm ${link.highlight ? 'text-white' : 'text-[#0B1F33]'}`}>{link.label}</p>
                    <p className={`text-xs mt-0.5 ${link.highlight ? 'text-[#A8C0D6]' : 'text-[#5E7F99]'}`}>{link.desc}</p>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 shrink-0 ml-3 ${link.highlight ? 'text-white' : 'text-[#5E7F99] group-hover:text-[#0B1F33]'} transition-colors`} />
              </Link>
            ))}
          </div>
        </section>

        {/* Key Takeaways */}
        <section className="mb-12">
          <div className="bg-[#0B1F33] rounded-2xl p-7">
            <div className="flex items-center gap-2 mb-5">
              <TrendingUp className="w-5 h-5 text-blue-300" />
              <p className="text-white font-800 text-lg">Key Takeaways</p>
            </div>
            <ul className="space-y-3">
              {[
                'As of March 16, 2026, products priced under ₹1,000 pay 0% referral fee across 1,800+ categories — a 10x expansion from the previous 135-category limit.',
                'Closing fees and weight handling still apply even when referral fee is zero. Your total Amazon deduction is not zero — model all fee layers together.',
                'GST at 18% is charged on Amazon\'s service fees (referral + closing + shipping) — always include this in your pricing floor.',
                'Wrong category mapping is a silent margin killer. Audit your Browse Node classification in Seller Central at least quarterly.',
                'FBA costs more per unit than Easy Ship but typically improves conversion 30–40% via Prime eligibility — model the full economics for your specific product.',
                'The most expensive mistake on Amazon India is selling without knowing your per-unit P&L. Use the profit calculator before you source, price, or launch anything.',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-blue-300 mt-0.5 shrink-0" />
                  <span className="text-[#A8C0D6] text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Related Resources */}
        <section className="mb-12">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-5">Related Amazon Seller Guides</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: '/blog/amazon-fba-fees-india-complete-guide', label: 'Amazon FBA Fees India 2026 – Complete Guide', desc: 'Full breakdown of all Amazon FBA fees: fulfillment, storage, returns, and hidden costs.' },
              { href: '/blog/how-to-calculate-amazon-profit-margin-india', label: 'How to Calculate Amazon Profit Margin', desc: 'Step-by-step guide to building a per-SKU P&L for Amazon India sellers.' },
              { href: '/guide/amazon-fba-fees-and-profit-guide', label: 'Amazon FBA Fees & Profit Guide', desc: 'Deep dive into every fee type and how to optimize them for higher margins.' },
              { href: '/marketplace-comparison/fba-vs-self-fulfilled', label: 'FBA vs Self Fulfilled (FBM)', desc: 'Side-by-side economics of FBA vs self-fulfillment for Amazon India sellers.' },
              { href: '/guide/how-to-reduce-acos-amazon', label: 'How to Reduce Amazon ACoS', desc: 'Cut advertising costs without sacrificing sales volume on Amazon India.' },
              { href: '/blog/amazon-ppc-strategy-india-2026', label: 'Amazon PPC Strategy India 2026', desc: 'Complete sponsored ads strategy for profitable Amazon advertising in India.' },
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
        <section id="faq" className="mb-12 scroll-mt-20">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-6">Frequently Asked Questions</h2>
          <FAQ items={faqItems} />
        </section>

        {/* Author */}
        <section className="mb-12">
          <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-2xl px-6 py-5 flex items-start gap-4">
            <div className="w-12 h-12 bg-[#0B1F33] rounded-full flex items-center justify-center shrink-0">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="font-700 text-[#0B1F33] mb-0.5">EcomGrow Editorial Team</p>
              <p className="text-xs text-[#5E7F99] mb-2">Commerce Intelligence · Amazon Seller Strategy</p>
              <p className="text-sm text-[#374151] leading-relaxed">
                The EcomGrow editorial team researches and publishes practical guides for Amazon India sellers, covering fee structures, profit modeling, PPC strategy, and marketplace operations. All content is reviewed against current Seller Central data and updated quarterly.
              </p>
              <p className="text-xs text-[#5E7F99] mt-2">
                Last Updated: May 2026 · Sources: Amazon India Seller Central, Amazon India Press Release (March 2026), Amazon India Fee & Policy Update effective March 16, 2026
              </p>
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <div className="bg-[#F7F9FC] border border-[#E6ECF2] rounded-xl px-5 py-4 mb-10 text-xs text-[#5E7F99] leading-relaxed">
          Fee data is indicative. Exact rates vary by sub-category, fulfilment type, product dimensions, and delivery zone. Always verify your specific rates in Seller Central or on Amazon's official seller fee page before making pricing or listing decisions.
        </div>

        {/* Bottom CTA */}
        <div className="bg-[#0B1F33] rounded-2xl px-6 py-10 text-center">
          <p className="text-white font-800 text-2xl mb-3">Know Your Real Profit Before You List</p>
          <p className="text-[#A8C0D6] text-sm mb-6 max-w-md mx-auto">
            Calculate referral fees, closing fees, FBA costs, COGS, and advertising — all at once — with our free Amazon India Profit Calculator.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/calculators/amazon-india-profit-calculator"
              className="inline-block bg-white text-[#0B1F33] font-700 text-sm px-6 py-3 rounded-xl hover:bg-[#F2F4F8] transition-colors"
            >
              Amazon India Profit Calculator
            </Link>
            <Link
              href="/guide/amazon-fba-fees-and-profit-guide"
              className="inline-block border border-white/30 text-white font-600 text-sm px-6 py-3 rounded-xl hover:bg-white/10 transition-colors"
            >
              Amazon FBA Fees Guide
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
