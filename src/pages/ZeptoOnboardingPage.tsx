import { Helmet } from 'react-helmet-async';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';
import { ProfitAuditForm } from '../components/ProfitAuditForm';
import { ArrowRight, ChevronRight, CheckCircle, TrendingUp, Clock, FileCheck, Users, DollarSign, Zap, AlertCircle, BookOpen } from 'lucide-react';

export function ZeptoOnboardingPage() {
  const breadcrumbItems = [
    { label: 'Guides', href: '/guides' },
    { label: 'Zepto Onboarding', href: '/guides/zepto-onboarding-guide' },
  ];

  const internalLinks = [
    {
      href: '/guides/blinkit-onboarding-agency',
      title: 'Blinkit Onboarding Guide',
      description: 'Complete guide to seller onboarding on Blinkit, the fastest-growing quick commerce platform.',
    },
    {
      href: '/marketplace-page',
      title: 'Quick Commerce Strategy',
      description: 'Strategies for selling on multiple quick commerce platforms and maximizing hyperlocal demand.',
    },
    {
      href: '/services/marketplace-strategy',
      title: 'Marketplace Strategy Service',
      description: 'Expert guidance on expanding your presence across quick commerce platforms.',
    },
    {
      href: '/services/profitability-audit',
      title: 'Quick Commerce Profitability Audit',
      description: 'Audit your Zepto unit economics and identify margin optimization opportunities.',
    },
  ];

  const faqData = [
    {
      question: 'How do I start selling on Zepto?',
      answer: 'Apply through Zepto\'s seller portal at seller.zepto.com. You\'ll need GST registration, PAN card, FSSAI license (for food/beverage), valid bank account, and brand authorization if you\'re selling third-party brands. Once submitted, Zepto\'s verification team reviews your documents and conducts business verification.',
    },
    {
      question: 'What documents are required for Zepto onboarding?',
      answer: 'Required documents include: GST registration certificate (active and in good standing), PAN card, FSSAI license (if selling food/beverage products), cancelled cheque or bank statement, brand authorization or manufacturing certificate, trade license or business registration, and address proof. Additional documents may be required based on product category.',
    },
    {
      question: 'How long does Zepto onboarding take?',
      answer: 'The complete Zepto onboarding process typically takes 30–60 days from application submission. Documentation verification takes 5–7 days, business verification takes 7–14 days, category manager approval takes 7–14 days, and SKU approval takes 7–14 days. Timeline varies based on document completeness and category availability.',
    },
    {
      question: 'What commission does Zepto charge sellers?',
      answer: 'Zepto commission ranges from 8–30% depending on the product category. Electronics and premium categories typically attract 20–30% commission, while FMCG and essentials are at 8–15%. Commission is deducted from your settlement along with inwarding charges, storage fees, and promotional spending.',
    },
    {
      question: 'Can D2C brands sell on Zepto?',
      answer: 'Yes, D2C brands can sell on Zepto if they meet eligibility criteria: GST registered, products fit quick commerce demand, ability to maintain consistent inventory in dark stores, and agreement to competitive commission rates. D2C brands often see strong repeat purchase behavior on Zepto due to the convenience factor and younger, digitally-native customer base.',
    },
    {
      question: 'What products perform best on Zepto?',
      answer: 'High-performing categories on Zepto include: packaged snacks, beverages, personal care, beauty products, household essentials, electronics accessories, and ready-to-eat foods. Products with high repeat purchase velocity (weekly or more frequent orders) perform exceptionally well due to Zepto\'s urgency-driven customer base.',
    },
    {
      question: 'How does inventory supply work for Zepto sellers?',
      answer: 'You inward inventory in bulk to Zepto\'s dark stores in your city. Dark stores are hyperlocal fulfillment centers managed by Zepto. Once inwarded, Zepto manages the 10-minute delivery logistics. You set inventory levels based on demand forecasts, and Zepto handles real-time stock visibility and customer fulfillment.',
    },
    {
      question: 'Is GST mandatory for Zepto onboarding?',
      answer: 'Yes, GST registration is mandatory for selling on Zepto. You cannot apply without an active GST certificate. Even if you\'re below the GST threshold for other channels, you must register to list on Zepto. Zepto verifies your GST registration during the onboarding process.',
    },
  ];

  const steps = [
    {
      number: '1',
      title: 'Application & Registration',
      duration: '2–3 days',
      description: 'Submit basic business info and documents on Zepto seller portal. Automated verification checks GST validity and document completeness.',
      icon: FileCheck,
    },
    {
      number: '2',
      title: 'Business Verification',
      duration: '7–14 days',
      description: 'Zepto validates GST, PAN, bank details, and business address. Be responsive to phone verification calls and provide any additional information requested.',
      icon: CheckCircle,
    },
    {
      number: '3',
      title: 'Category Manager Approval',
      duration: '5–10 days',
      description: 'Category manager reviews your brand fit, pricing strategy, and supply chain capacity. They may negotiate commission rates and inventory terms.',
      icon: Users,
    },
    {
      number: '4',
      title: 'Product Listing Submission',
      duration: '5–10 days',
      description: 'Submit product catalog with titles, descriptions, images, prices, and barcodes. Zepto reviews for compliance with category requirements and quality standards.',
      icon: BookOpen,
    },
    {
      number: '5',
      title: 'Warehouse Onboarding',
      duration: '5–10 days',
      description: 'Get assigned to dark store locations and inward first inventory batch (300–1,500 units typically). Set up ongoing inventory replenishment process.',
      icon: Zap,
    },
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: 'High-Intent Customers',
      description: 'Users actively searching for products with 10-minute delivery expectations and zero friction to purchase.'
    },
    {
      icon: Clock,
      title: '3–6x Repeat Purchases',
      description: 'Quick commerce customers order 3–6x more frequently than traditional ecommerce due to convenience and speed.'
    },
    {
      icon: Zap,
      title: 'Rapid Inventory Turnover',
      description: 'Fast-moving inventory means lower storage costs, reduced markdown risk, and better cash flow.'
    },
    {
      icon: DollarSign,
      title: 'Instant Customer Access',
      description: '10-minute delivery removes final purchase barriers for price-sensitive and convenience-seeking customers.'
    },
  ];

  const documents = [
    { name: 'GST Certificate', required: true, reason: 'Verified against GSTIN records. Must be active and in good standing.' },
    { name: 'PAN Card', required: true, reason: 'Cross-verified with income tax records for identity validation.' },
    { name: 'FSSAI License', required: false, reason: 'Mandatory only for food, beverage, or FMCG products.' },
    { name: 'Bank Account Details', required: true, reason: 'Cancelled cheque or statement. Name must match GST registration.' },
    { name: 'Brand Authorization', required: false, reason: 'Required if selling third-party brands. Notarized letter from manufacturer.' },
    { name: 'Trade License', required: true, reason: 'Business registration from RoC or municipal authority.' },
    { name: 'Address Proof', required: true, reason: 'Utility bill or property tax document matching GST address.' },
  ];

  const fees = [
    {
      name: 'Commission',
      range: '8–30% by category',
      details: 'Electronics & Premium: 20–30%, FMCG & Essentials: 8–15%. Negotiable during category manager approval.'
    },
    {
      name: 'Inwarding Charges',
      range: 'Rs 300–1,500 per batch',
      details: 'One-time fee per inventory inward. Covers logistics, quality checks, and system entry for dark store placement.'
    },
    {
      name: 'Storage Charges',
      range: 'Rs 0.5–3 per unit/month',
      details: 'Applies if inventory doesn\'t sell within 30 days. Incentivizes high inventory velocity and prevents stockouts.'
    },
    {
      name: 'Promotional Spend',
      range: 'Rs 3,000–40,000/month',
      details: 'Optional but recommended for new brands. Covers homepage placement, search featured spots, and promotional banners.'
    },
  ];

  const challenges = [
    {
      title: 'Documentation Mismatches',
      tip: 'Audit all documents 30 days before applying. Ensure GST name matches PAN, bank account, and business registration. Common issue: registered name vs operating name.'
    },
    {
      title: 'Category Manager Negotiation',
      tip: 'Prepare pricing flexibility and supply chain documentation upfront. Be ready to negotiate commission and minimum inventory quantities based on category demand.'
    },
    {
      title: 'Inventory Planning Errors',
      tip: 'Plan initial inventory carefully. Under-order leads to missed sales; over-order leads to storage costs and markdowns. Analyze similar products\' velocity in advance.'
    },
    {
      title: 'Barcode Compliance',
      tip: 'Ensure all products have valid barcodes. Zepto scans barcodes for inventory tracking. Missing or invalid barcodes cause SKU rejection. Test all codes before submission.'
    },
    {
      title: 'Supply Chain Readiness',
      tip: 'Build inventory management capabilities. You must replenish Zepto dark stores weekly or bi-weekly based on demand. Failure to maintain stock leads to customer refunds and rating drops.'
    },
  ];

  const roiHuntServices = [
    {
      title: 'Zepto Onboarding Consulting',
      icon: FileCheck,
      description: 'Complete documentation audit and guided application. Accelerate approval in 30 days vs 60–90 typical.',
    },
    {
      title: 'Category Manager Coordination',
      icon: Users,
      description: 'Direct relationships with Zepto category managers. Negotiate better commission rates and favorable inventory terms.',
    },
    {
      title: 'Catalog Optimization',
      icon: BookOpen,
      description: 'Optimize product titles, descriptions, images, and pricing for Zepto algorithm. First-cycle approval for all SKUs.',
    },
    {
      title: 'Quick Commerce Growth Strategy',
      icon: TrendingUp,
      description: 'Category-specific tactics for inventory placement, pricing strategy, and promotional sequencing on Zepto.',
    },
    {
      title: 'Performance Marketing Support',
      icon: Zap,
      description: 'Post-launch advertising campaigns and spend optimization for sustainable scaling and customer acquisition.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Zepto Seller Onboarding Guide for Brands</title>
        <meta name="description" content="Complete Zepto seller onboarding guide for brands. Learn documents, fees, dark store setup, commission & launch strategy to maximize quick commerce growth." />
        <meta name="keywords" content="zepto onboarding, zepto seller onboarding, how to sell on zepto, zepto seller registration, zepto onboarding process, zepto onboarding fees" />
        <link rel="canonical" href="https://ecomgrow.in/guides/zepto-onboarding-guide" />
        <meta property="og:title" content="Zepto Seller Onboarding Guide for Brands" />
        <meta property="og:description" content="Complete Zepto seller onboarding guide for brands. Learn documents, fees, dark store setup, commission & launch strategy to maximize quick commerce growth." />
        <meta property="og:url" content="https://ecomgrow.in/guides/zepto-onboarding-guide" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Zepto Seller Onboarding Guide for Brands" />
        <meta name="twitter:description" content="Complete Zepto seller onboarding guide for brands. Learn documents, fees, dark store setup, commission & launch strategy to maximize quick commerce growth." />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0B1F33] via-[#113A63] to-[#0B1F33] py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <Breadcrumb items={breadcrumbItems} />
          <div className="mt-6 mb-6">
            <span className="inline-block bg-amber-500/20 text-amber-300 text-xs font-700 px-4 py-1.5 rounded-full uppercase tracking-wide border border-amber-500/40">
              Quick Commerce Guide
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-800 text-white leading-tight mb-6">
            Zepto Onboarding Guide for Brands
          </h1>
          <p className="text-lg text-gray-200 leading-relaxed mb-6 max-w-2xl">
            Complete guide to Zepto seller onboarding — from documentation to dark store integration. Learn why brands are choosing quick commerce and how to maximize repeat purchase velocity on Zepto.
          </p>
          <div className="flex items-center gap-6 text-gray-300 text-sm">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-amber-400" />
              <span>18 min read</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={16} className="text-amber-400" />
              <span>Expert verified</span>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="bg-white py-16 px-6 border-b border-[#E6ECF2]">
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-[#4B5563] leading-relaxed mb-6">
            Zepto onboarding is transforming how D2C brands, manufacturers, and authorized distributors reach high-intent customers in India's fastest-growing quick commerce market. With 10-minute delivery and a customer base that repeats 3–6x more frequently than traditional ecommerce, Zepto has become essential for brands seeking profitable growth.
          </p>
          <p className="text-lg text-[#4B5563] leading-relaxed mb-6">
            This guide walks you through the entire Zepto seller registration process—from initial application through your first profitable launch. Whether you're a manufacturer, D2C brand, or distributor, you'll find step-by-step instructions, cost breakdowns, common pitfalls, and EcomGrow's proven acceleration strategies.
          </p>
        </div>
      </section>

      {/* What is Zepto */}
      <section className="bg-[#F2F4F8] py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-6">What is Zepto and How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              { label: 'Dark Store Network', value: 'Hyperlocal fulfillment centers within 1–2 km radius' },
              { label: 'Delivery Promise', value: '10-minute delivery window for all orders' },
              { label: 'Repeat Velocity', value: '3–6x higher than traditional ecommerce' },
            ].map((stat, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-[#E6ECF2]">
                <p className="text-[#5E7F99] text-sm font-600 uppercase mb-2">{stat.label}</p>
                <p className="text-[#0B1F33] font-700 text-lg">{stat.value}</p>
              </div>
            ))}
          </div>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            Zepto operates through a network of dark stores—micro-fulfillment centers positioned within customer neighborhoods across major Indian cities. This hyperlocal model enables the 10-minute delivery promise while maintaining healthy margins. Unlike traditional ecommerce, quick commerce is driven by urgency and convenience, creating repeat purchase patterns 3–6x higher than marketplace models.
          </p>
          <p className="text-[#4B5563] leading-relaxed">
            Zepto's algorithm prioritizes high-velocity products and bestsellers, giving brands visibility without heavy paid advertising spend. The platform generates unmatched repeat purchase velocity because customers use Zepto for everyday essentials, impulse purchases, and convenience items—creating an acquisition engine where first-time customer costs are recovered within 2–3 purchases.
          </p>
        </div>
      </section>

      {/* Why Brands Choose Zepto */}
      <section className="bg-white py-16 px-6 border-b border-[#E6ECF2]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-3">Why Brands Should Sell on Zepto</h2>
          <p className="text-[#5E7F99] text-lg mb-10 leading-relaxed">
            Zepto has become India's fastest-growing quick commerce platform with unmatched repeat purchase behavior and high-intent customers ready to buy instantly.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <div key={i} className="bg-gradient-to-br from-[#F2F4F8] to-white rounded-2xl p-6 border border-[#E6ECF2] hover:border-blue-300 hover:shadow-md transition-all">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 rounded-lg p-3 flex-shrink-0">
                      <Icon className="w-6 h-6 text-[#113A63]" />
                    </div>
                    <div>
                      <p className="text-[#0B1F33] font-700 mb-2">{benefit.title}</p>
                      <p className="text-[#5E7F99] leading-relaxed text-sm">{benefit.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section 1 */}
      <section className="bg-[#F2F4F8] px-6 py-12">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-50 to-amber-50 rounded-2xl p-8 border-l-4 border-blue-500">
          <div className="flex items-start gap-4">
            <Zap className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <p className="text-[#0B1F33] font-800 text-lg mb-2">Ready to start your Zepto journey?</p>
              <p className="text-[#5E7F99] mb-4">Schedule a free Zepto onboarding strategy call with our experts. We'll assess your brand fit and create a launch timeline.</p>
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 bg-[#0B1F33] text-white font-700 text-sm px-6 py-2.5 rounded-lg hover:bg-[#113A63] transition-colors">
                  Book Free Strategy Call
                  <ArrowRight size={14} />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Who Can Sell */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-6">Who Can Sell on Zepto?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'Manufacturers & Brand Owners', desc: 'Direct manufacturers have the fastest approval path with GST and brand ownership proof.' },
              { title: 'Authorized Distributors', desc: 'Resellers can apply with brand authorization letters from manufacturers.' },
              { title: 'Importers & Int\'l Brands', desc: 'Import brands with GST registration and Indian market authorization.' },
              { title: 'D2C Brands & Private Labels', desc: 'Direct-to-consumer brands with GST and brand ownership documentation.' },
            ].map((item, i) => (
              <div key={i} className="bg-gradient-to-br from-[#F2F4F8] to-white rounded-xl p-6 border border-[#E6ECF2]">
                <p className="text-[#0B1F33] font-700 mb-2 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  {item.title}
                </p>
                <p className="text-[#5E7F99] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents Required */}
      <section className="bg-[#F2F4F8] py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-6">Documents Required for Zepto Onboarding</h2>
          <p className="text-[#5E7F99] text-lg mb-10 leading-relaxed">
            Documentation is the first barrier to onboarding. Incomplete documents are the primary reason for rejections. Prepare these 7 documents in advance:
          </p>
          <div className="space-y-3">
            {documents.map((doc, i) => (
              <div key={i} className={`rounded-xl p-4 border-l-4 transition-all ${doc.required ? 'border-red-400 bg-red-50' : 'border-blue-400 bg-blue-50'}`}>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-1">
                    {doc.required ? (
                      <AlertCircle className="w-5 h-5 text-red-600" />
                    ) : (
                      <CheckCircle className="w-5 h-5 text-blue-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-700 text-[#0B1F33] mb-1">
                      {doc.name} {doc.required && <span className="text-xs bg-red-200 text-red-800 px-2 py-0.5 rounded ml-2 font-600">Required</span>}
                    </p>
                    <p className="text-sm text-[#5E7F99]">{doc.reason}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section 2 */}
      <section className="bg-white px-6 py-12">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-emerald-50 to-blue-50 rounded-2xl p-8 border-l-4 border-emerald-500">
          <div className="flex items-start gap-4">
            <FileCheck className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <p className="text-[#0B1F33] font-800 text-lg mb-2">Unsure about document requirements?</p>
              <p className="text-[#5E7F99] mb-4">Our Zepto specialists audit your documentation and prepare a compliant submission. Get approved 2–3 weeks faster.</p>
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 bg-emerald-600 text-white font-700 text-sm px-6 py-2.5 rounded-lg hover:bg-emerald-700 transition-colors">
                  Get Document Audit
                  <ArrowRight size={14} />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Step Process */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-3">Step by Step Zepto Seller Onboarding Process</h2>
          <p className="text-[#5E7F99] text-lg mb-10 leading-relaxed">
            The complete Zepto onboarding journey takes 30–60 days. Here's what to expect at each phase:
          </p>

          <div className="space-y-4">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={i} className="relative">
                  {i !== steps.length - 1 && (
                    <div className="absolute left-8 top-20 w-0.5 h-12 bg-gradient-to-b from-blue-400 to-transparent"></div>
                  )}
                  <div className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-800 text-lg shadow-lg">
                        {step.number}
                      </div>
                    </div>
                    <div className="flex-1 bg-gradient-to-br from-[#F2F4F8] to-white rounded-2xl p-6 border border-[#E6ECF2] hover:shadow-md transition-all">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="text-[#0B1F33] font-800 text-lg">{step.title}</p>
                          <p className="text-sm text-amber-600 font-700 mt-1 flex items-center gap-1">
                            <Clock size={14} />
                            {step.duration}
                          </p>
                        </div>
                        <Icon className="w-6 h-6 text-blue-600 flex-shrink-0" />
                      </div>
                      <p className="text-[#5E7F99] leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 p-6 bg-blue-50 border border-blue-200 rounded-2xl">
            <p className="text-[#0B1F33] font-700 mb-2 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              Total Timeline
            </p>
            <p className="text-[#5E7F99]">Average: <span className="font-800 text-[#0B1F33]">30–60 days</span> from application to first sale. Timeline varies based on document completeness and category capacity.</p>
          </div>
        </div>
      </section>

      {/* Commission & Fees */}
      <section className="bg-[#F2F4F8] py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-6">Zepto Commission and Fees Explained</h2>
          <p className="text-[#5E7F99] text-lg mb-10 leading-relaxed">
            Zepto's fee structure is transparent and category-dependent. Here's exactly what you'll pay:
          </p>
          <div className="grid grid-cols-1 gap-4">
            {fees.map((fee, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-[#E6ECF2] hover:border-blue-300 hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-3">
                  <p className="text-[#0B1F33] font-800 text-lg">{fee.name}</p>
                  <p className="text-amber-600 font-700 text-sm bg-amber-100 px-3 py-1 rounded-full">{fee.range}</p>
                </div>
                <p className="text-[#5E7F99] leading-relaxed">{fee.details}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 p-6 bg-emerald-50 border border-emerald-200 rounded-2xl">
            <p className="text-[#0B1F33] font-700 mb-2 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-600" />
              Payout Cycle
            </p>
            <p className="text-[#5E7F99]">Zepto settles payouts every 7 days. Commission and fees are deducted automatically. Net amount reaches your bank within 5–7 days of payout date.</p>
          </div>
        </div>
      </section>

      {/* Common Challenges */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-6">Common Challenges in Zepto Onboarding</h2>
          <p className="text-[#5E7F99] text-lg mb-10 leading-relaxed">
            Most delays aren't due to Zepto—they're due to seller unpreparedness. Here's how to avoid them:
          </p>
          <div className="grid grid-cols-1 gap-4">
            {challenges.map((challenge, i) => (
              <div key={i} className="bg-gradient-to-br from-[#F2F4F8] to-white rounded-2xl p-6 border border-[#E6ECF2] hover:shadow-md transition-all">
                <div className="flex items-start gap-4 mb-4">
                  <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="text-[#0B1F33] font-800 text-lg">{challenge.title}</p>
                </div>
                <div className="ml-10 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                  <p className="text-sm text-blue-900"><span className="font-700">Solution:</span> {challenge.tip}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zepto Rider vs Seller */}
      <section className="bg-[#F2F4F8] py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 border border-[#E6ECF2]">
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-6">Zepto Rider Onboarding vs Zepto Seller Onboarding</h2>
            <p className="text-[#5E7F99] leading-relaxed mb-6">
              <span className="font-700 text-[#0B1F33]">Zepto Seller Onboarding</span> enables brands, manufacturers, and distributors to list products for sale. You inward inventory to Zepto dark stores and earn revenue from customer purchases. This guide covers seller onboarding.
            </p>
            <p className="text-[#5E7F99] leading-relaxed">
              <span className="font-700 text-[#0B1F33]">Zepto Rider Onboarding</span> is for delivery partners who fulfill customer orders using Zepto's 10-minute delivery fleet. Riders earn per-delivery commissions. This is separate from seller onboarding and focuses on logistics, not product sales.
            </p>
            <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-400 rounded">
              <p className="text-sm text-blue-900"><span className="font-700">Note:</span> This guide focuses on <span className="font-700">seller onboarding for brands</span>. If you're interested in delivering for Zepto, that\'s a different application process.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section 3 */}
      <section className="bg-white px-6 py-12">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-emerald-50 to-blue-50 rounded-2xl p-8 border-l-4 border-emerald-500">
          <div className="flex items-start gap-4">
            <Users className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <p className="text-[#0B1F33] font-800 text-lg mb-2">Avoid These Common Mistakes</p>
              <p className="text-[#5E7F99] mb-4">Our onboarding specialists know exactly how to navigate these challenges. They've helped 200+ brands get listed in 30–45 days.</p>
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 bg-emerald-600 text-white font-700 text-sm px-6 py-2.5 rounded-lg hover:bg-emerald-700 transition-colors">
                  Schedule Consultation
                  <ArrowRight size={14} />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* EcomGrow Services */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-6">How EcomGrow Helps Brands Get Onboarded on Zepto</h2>
          <p className="text-[#5E7F99] text-lg mb-10 leading-relaxed">
            We handle every phase of your Zepto onboarding. Our specialists have direct relationships with Zepto category managers and have guided 200+ brands to approval and profitable scaling.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {roiHuntServices.map((service, i) => {
              const Icon = service.icon;
              return (
                <div key={i} className="bg-gradient-to-br from-[#F2F4F8] to-white rounded-2xl p-6 border border-[#E6ECF2] hover:shadow-lg hover:border-blue-300 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 rounded-lg p-3 flex-shrink-0">
                      <Icon className="w-6 h-6 text-[#113A63]" />
                    </div>
                    <div>
                      <p className="text-[#0B1F33] font-800 mb-2">{service.title}</p>
                      <p className="text-[#5E7F99] text-sm leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Takeaways */}
      <section className="bg-gradient-to-br from-[#0B1F33] to-[#113A63] py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-800 text-white mb-10 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-amber-400" />
            Key Takeaways
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'Zepto onboarding takes 30–60 days. Start documentation prep and inventory planning 60 days before applying.',
              'Commission ranges 8–30% by category. Negotiate during category manager review based on your supply chain capacity.',
              'Quick commerce customers repeat 3–6x more than traditional ecommerce. ROI on customer acquisition is often superior to paid advertising.',
              'First inventory inward requires 300–1,500 units minimum. Plan capital allocation and inventory velocity accordingly.',
              'Barcode compliance is mandatory. All products must have valid EAN-13 barcodes. Test codes before SKU submission.',
              'Supply chain readiness is critical. You must maintain regular inventory replenishment to Zepto dark stores weekly or bi-weekly.',
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 pb-6">
                <CheckCircle className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-200 leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-10">FAQs About Zepto Onboarding</h2>
          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <details key={index} className="group border border-[#E6ECF2] rounded-2xl overflow-hidden hover:border-blue-300 transition-all">
                <summary className="flex items-center justify-between w-full p-6 cursor-pointer bg-gradient-to-r from-[#F2F4F8] to-white hover:bg-blue-50 transition-colors">
                  <p className="font-800 text-[#0B1F33] text-lg pr-4">{faq.question}</p>
                  <ChevronRight className="w-5 h-5 text-[#5E7F99] group-open:rotate-90 transition-transform flex-shrink-0" />
                </summary>
                <div className="px-6 py-4 bg-white border-t border-[#E6ECF2]">
                  <p className="text-[#5E7F99] leading-relaxed">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links */}
      <section className="bg-[#F2F4F8] py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-10">Related Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {internalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block bg-white rounded-2xl p-6 border border-[#E6ECF2] hover:border-blue-400 hover:shadow-lg transition-all group"
              >
                <p className="text-[#0B1F33] font-800 mb-2 flex items-center gap-2 group-hover:text-blue-600 transition-colors">
                  {link.title}
                  <ChevronRight className="w-4 h-4 text-[#5E7F99] group-hover:translate-x-1 transition-transform" />
                </p>
                <p className="text-[#5E7F99] leading-relaxed text-sm">{link.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-[#0B1F33] via-[#113A63] to-blue-900 py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-800 text-white mb-4">Launch Your Zepto Brand in 30–45 Days</h2>
          <p className="text-xl text-gray-200 mb-10 leading-relaxed">
            EcomGrow specialists manage your complete entry—documentation, category negotiations, catalog optimization, and launch strategy. Get listed fast and scale with confidence.
          </p>
          <ProfitAuditForm />
        </div>
      </section>
    </>
  );
}
