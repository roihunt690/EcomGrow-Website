import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link } from '../router';
import { ProfitAuditForm } from '../components/ProfitAuditForm';
import { ArrowRight, ChevronRight, CheckCircle, TrendingUp, Clock, FileCheck, Users, DollarSign, Zap, AlertCircle, BookOpen } from 'lucide-react';

export function BlinkitOnboardingPage() {
  const breadcrumbItems = [
    { label: 'Guides', href: '/guides' },
    { label: 'Blinkit Onboarding', href: '/guides/blinkit-onboarding-agency' },
  ];

  const internalLinks = [
    {
      href: '/calculators/blinkit-seller-fee-calculator',
      title: 'Calculate Your Blinkit Profit — Free Calculator',
      description: 'Calculate Blinkit commission, GST, TCS, storage, fulfillment, and exact net profit per order before listing.',
    },
    {
      href: '/marketplace-page',
      title: 'Quick Commerce Strategy',
      description: 'Complete guide to selling on quick commerce platforms and maximizing hyperlocal demand.',
    },
    {
      href: '/services/marketplace-strategy',
      title: 'Marketplace Strategy Service',
      description: 'Get expert guidance on your quick commerce expansion across all platforms.',
    },
    {
      href: '/services/profitability-audit',
      title: 'Quick Commerce Profitability Audit',
      description: 'Audit your Blinkit unit economics and identify margin optimization opportunities.',
    },
  ];

  const faqData = [
    {
      question: 'How do I start selling on Blinkit?',
      answer: 'You can apply through Blinkit\'s seller portal at seller.blinkit.com. You\'ll need GST registration, PAN card, FSSAI license (for food/beverage), valid bank account, and brand authorization if you\'re selling third-party brands. The application is reviewed by a category manager who assesses your fit for the platform and negotiates initial terms.',
    },
    {
      question: 'What documents are required for Blinkit onboarding?',
      answer: 'Required documents include: GST registration certificate, PAN card, FSSAI license (if applicable), cancelled cheque or bank statement, brand authorization or manufacturing certificate, trade license or business registration, and ownership/partnership proof. Additional documents may be required depending on your product category.',
    },
    {
      question: 'How long does Blinkit onboarding take?',
      answer: 'The complete onboarding process typically takes 45–90 days from application submission. The verification phase takes 2–3 weeks, category manager review takes 1–2 weeks, SKU approval takes 2–3 weeks, and warehouse onboarding takes 2–3 weeks. Timeline varies based on document completeness and category capacity.',
    },
    {
      question: 'What is Blinkit commission for sellers?',
      answer: 'Blinkit commission ranges from 5–25% depending on the product category. Electronics and premium categories typically attract 20–25% commission, while FMCG and commodities are at 5–12%. Commission is deducted from your settlement along with inwarding charges, storage fees, and any promotional spending.',
    },
    {
      question: 'What is APOB in Blinkit?',
      answer: 'APOB (Additional Place of Business) is a separate GST registration required under GST rules when you operate dark stores or warehouses beyond your primary registered address. If you sell through Blinkit\'s dark store network, you may need to register each dark store location as an APOB with a separate GST number.',
    },
    {
      question: 'Can D2C brands sell on Blinkit?',
      answer: 'Yes, D2C brands can sell on Blinkit if they meet eligibility criteria: GST registered, products fit quick commerce demand, ability to maintain consistent inventory, and agreement to competitive commission rates. D2C brands often see strong repeat purchase behavior on Blinkit due to the convenience factor and younger, digitally-native customer base.',
    },
    {
      question: 'Is GST required for Blinkit onboarding?',
      answer: 'Yes, GST registration is mandatory for selling on Blinkit. You cannot apply without an active GST certificate. Even if you\'re below the GST threshold for other channels, you must register to list on Blinkit. For brands selling through dark stores, APOB registration may also be required.',
    },
    {
      question: 'Can I sell across multiple cities on Blinkit?',
      answer: 'Yes, once onboarded, you can request expansion to additional cities. Blinkit operates in 50+ cities in India. The expansion process is faster than initial onboarding but still requires approval from Blinkit\'s category team for each new city to ensure supply chain viability.',
    },
  ];

  const steps = [
    {
      number: '1',
      title: 'Application & Screening',
      duration: '3–7 days',
      description: 'Submit basic business info and documents. Automated verification checks GST validity and document completeness.',
      icon: FileCheck,
    },
    {
      number: '2',
      title: 'Business Verification',
      duration: '7–14 days',
      description: 'Blinkit validates GST, PAN, bank details, and business address. Be responsive to phone verification calls.',
      icon: CheckCircle,
    },
    {
      number: '3',
      title: 'Category Manager Review',
      duration: '7–21 days',
      description: 'Category manager reviews your brand, pricing, and supply chain. They may negotiate commission rates.',
      icon: Users,
    },
    {
      number: '4',
      title: 'SKU Submission & NPI',
      duration: '7–14 days',
      description: 'Submit product catalog for evaluation. Blinkit reviews pricing, images, and category fit.',
      icon: BookOpen,
    },
    {
      number: '5',
      title: 'Warehouse Onboarding',
      duration: '7–21 days',
      description: 'Get assigned to dark stores and inward first inventory batch (500–2,000 units typically).',
      icon: Zap,
    },
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: 'High-Intent Customers',
      description: 'Users actively seeking products with 10-minute delivery expectations and zero friction.'
    },
    {
      icon: Clock,
      title: '2–5x Repeat Purchases',
      description: 'Quick commerce customers order 2–5x more frequently than traditional ecommerce.'
    },
    {
      icon: Zap,
      title: 'High Visibility',
      description: 'Algorithm-driven search prioritizes bestsellers. Get visibility without heavy paid ads.'
    },
    {
      icon: DollarSign,
      title: 'Instant Delivery',
      description: '10-minute delivery removes final purchase barriers for price-sensitive customers.'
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
      range: '5–25% by category',
      details: 'Electronics: 20–25%, Apparel: 15–20%, FMCG: 5–12%. Negotiable during category manager approval.'
    },
    {
      name: 'Inwarding Charges',
      range: 'Rs 500–2,000 per batch',
      details: 'One-time fee per inventory inward. Covers logistics, quality checks, and system entry.'
    },
    {
      name: 'Storage Charges',
      range: 'Rs 1–5 per unit/month',
      details: 'Applies if inventory doesn\'t sell within 45 days. Incentivizes fast inventory velocity.'
    },
    {
      name: 'Promotional Spend',
      range: 'Rs 5,000–50,000/month',
      details: 'Optional but recommended for new brands. Covers homepage and search placement ads.'
    },
  ];

  const challenges = [
    {
      title: 'Documentation Mismatch',
      tip: 'Audit all documents 30 days before applying. Ensure GST name matches PAN, bank account, and business registration.'
    },
    {
      title: 'Category Manager Negotiation',
      tip: 'Prepare pricing flexibility and supply chain documentation upfront. Be ready to negotiate commission.'
    },
    {
      title: 'APOB Registration Delays',
      tip: 'Submit APOB registration to GST authority before applying to Blinkit. Don\'t wait for Blinkit onboarding to start APOB.'
    },
    {
      title: 'Inventory Management',
      tip: 'Understand minimum inwarding quantities in your category. Plan inventory to avoid excess storage costs.'
    },
    {
      title: 'Compliance Requirements',
      tip: 'Implement quality control. Blinkit has stricter product standards than traditional ecommerce.'
    },
  ];

  const roiHuntServices = [
    {
      title: 'Onboarding Consulting',
      icon: FileCheck,
      description: 'Complete documentation audit and guided application. Accelerate approval in 45 days vs 90–120 typical.',
    },
    {
      title: 'Category Manager Coordination',
      icon: Users,
      description: 'Direct relationships with Blinkit category managers. Negotiate better commission rates and inventory terms.',
    },
    {
      title: 'Catalog Optimization',
      icon: BookOpen,
      description: 'Optimize titles, descriptions, images, and pricing for Blinkit algorithm. First-cycle NPI approval.',
    },
    {
      title: 'Growth Strategy',
      icon: TrendingUp,
      description: 'Category-specific tactics for inventory placement, pricing, and promotional sequencing.',
    },
    {
      title: 'Performance Marketing',
      icon: Zap,
      description: 'Post-launch advertising campaigns and spend optimization for sustainable scaling.',
    },
  ];

  return (
    <>
      <SEOHead
        title="Blinkit Onboarding Agency | Sell on Blinkit with EcomGrow Experts"
        description="Looking for Blinkit onboarding services? Learn the complete Blinkit seller onboarding process and how EcomGrow helps brands get listed and scale sales on Blinkit."
        canonical="https://ecomgrow.in/guides/blinkit-onboarding-agency"
        keywords="blinkit onboarding, blinkit onboarding agency, blinkit onboarding process, how to sell on blinkit, blinkit seller onboarding, blinkit onboarding consultant"
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0B1F33] via-[#113A63] to-[#0B1F33] py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <Breadcrumb items={breadcrumbItems} />
          <div className="mt-6 mb-6">
            <span className="inline-block bg-emerald-500/20 text-emerald-300 text-xs font-700 px-4 py-1.5 rounded-full uppercase tracking-wide border border-emerald-500/40">
              Quick Commerce Guide
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-800 text-white leading-tight mb-6">
            Get Your Brand Listed on Blinkit in 45 Days
          </h1>
          <p className="text-lg text-gray-200 leading-relaxed mb-6 max-w-2xl">
            Complete guide to Blinkit seller onboarding — from documentation to dark store integration. Learn why brands are choosing quick commerce and how to maximize repeat purchase velocity.
          </p>
          <div className="flex items-center gap-6 text-gray-300 text-sm">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-emerald-400" />
              <span>16 min read</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={16} className="text-emerald-400" />
              <span>Expert verified</span>
            </div>
          </div>
        </div>
      </section>

      {/* Why Blinkit Benefits */}
      <section className="bg-white py-16 px-6 border-b border-[#E6ECF2]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-3">Why Brands Are Choosing Blinkit</h2>
          <p className="text-[#5E7F99] text-lg mb-10 leading-relaxed">
            Blinkit has become India's fastest-growing quick commerce platform with unmatched repeat purchase behavior and high-intent customers ready to buy instantly.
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

      {/* What is Blinkit */}
      <section className="bg-[#F2F4F8] py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-6">Understanding Quick Commerce</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              { label: 'Dark Stores', value: 'Hyperlocal fulfillment centers within 2–3 km' },
              { label: 'Delivery Time', value: '10-minute delivery promise for urgent needs' },
              { label: 'Repeat Velocity', value: '2–5x higher than traditional ecommerce' },
            ].map((stat, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-[#E6ECF2]">
                <p className="text-[#5E7F99] text-sm font-600 uppercase mb-2">{stat.label}</p>
                <p className="text-[#0B1F33] font-700 text-lg">{stat.value}</p>
              </div>
            ))}
          </div>
          <p className="text-[#4B5563] leading-relaxed mb-4">
            Blinkit operates through a network of dark stores—micro-fulfillment centers located within customer neighborhoods. This hyperlocal model enables 10-minute delivery while maintaining high margins. Unlike traditional ecommerce, quick commerce is driven by urgency and convenience, creating repeat purchase patterns 2–5x higher than marketplace models.
          </p>
          <p className="text-[#4B5563] leading-relaxed">
            The platform generates unmatched repeat purchase velocity because customers use Blinkit for everyday essentials and impulse purchases. This creates an acquisition engine where first-time customer costs are quickly recovered through repeat orders.
          </p>
        </div>
      </section>

      {/* CTA Section 1 */}
      <section className="bg-white px-6 py-12">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-50 to-emerald-50 rounded-2xl p-8 border-l-4 border-blue-500">
          <div className="flex items-start gap-4">
            <Zap className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <p className="text-[#0B1F33] font-800 text-lg mb-2">Ready to start your Blinkit journey?</p>
              <p className="text-[#5E7F99] mb-4">Schedule a free Blinkit onboarding strategy call with our experts. We'll assess your brand fit and create a launch timeline.</p>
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

      {/* Eligibility */}
      <section className="bg-[#F2F4F8] py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-6">Who Can Sell on Blinkit?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'Manufacturers & Brand Owners', desc: 'Direct manufacturers have the fastest approval path with GST and brand ownership proof.' },
              { title: 'Authorized Distributors', desc: 'Resellers can apply with brand authorization letters from manufacturers.' },
              { title: 'Importers & Int\'l Brands', desc: 'Import brands with GST registration and Indian market authorization.' },
              { title: 'D2C Brands & Private Labels', desc: 'Direct-to-consumer brands with GST and brand ownership documentation.' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-[#E6ECF2]">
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
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-6">Documents Required for Blinkit Onboarding</h2>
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
      <section className="bg-[#F2F4F8] px-6 py-12">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl p-8 border border-[#E6ECF2]">
          <div className="flex items-start gap-4">
            <FileCheck className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <p className="text-[#0B1F33] font-800 text-lg mb-2">Unsure about document requirements?</p>
              <p className="text-[#5E7F99] mb-4">Our Blinkit specialists audit your documentation and prepare a compliant submission. Get approved 2–3 weeks faster.</p>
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
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-3">The 5-Step Onboarding Timeline</h2>
          <p className="text-[#5E7F99] text-lg mb-10 leading-relaxed">
            The complete Blinkit onboarding journey takes 45–90 days. Here's what to expect at each phase:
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
                          <p className="text-sm text-emerald-600 font-700 mt-1 flex items-center gap-1">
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
            <p className="text-[#5E7F99]">Average: <span className="font-800 text-[#0B1F33]">45–90 days</span> from application to first sale. Timeline varies based on document completeness and category capacity.</p>
          </div>
        </div>
      </section>

      {/* APOB Explained */}
      <section className="bg-[#F2F4F8] py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 border border-[#E6ECF2]">
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-6">What is APOB and Why It Matters?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {[
                { label: 'Full Form', value: 'Additional Place of Business' },
                { label: 'Required For', value: 'Operating dark stores beyond primary GST location' },
                { label: 'Timeline', value: '2–4 weeks to register with GST authority' },
              ].map((item, i) => (
                <div key={i} className="p-4 bg-gradient-to-br from-blue-50 to-emerald-50 rounded-xl border border-blue-200">
                  <p className="text-[#5E7F99] text-xs font-700 uppercase mb-1">{item.label}</p>
                  <p className="text-[#0B1F33] font-800">{item.value}</p>
                </div>
              ))}
            </div>
            <p className="text-[#4B5563] leading-relaxed mb-4">
              <span className="font-700 text-[#0B1F33]">APOB Registration is Critical:</span> When you inward inventory to a Blinkit dark store, that location becomes your place of business for GST purposes. Without APOB registration, your account is non-compliant and risks delisting.
            </p>
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
              <p className="text-sm text-yellow-800"><span className="font-700">Pro Tip:</span> Register all APOB locations with your GST authority BEFORE submitting SKUs to Blinkit. Don't wait for Blinkit approval to start the APOB process.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Fees Breakdown */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-6">Blinkit Commission & Fees Breakdown</h2>
          <p className="text-[#5E7F99] text-lg mb-10 leading-relaxed">
            Blinkit's fee structure is more transparent than traditional ecommerce. Here's exactly what you'll pay:
          </p>
          <div className="grid grid-cols-1 gap-4">
            {fees.map((fee, i) => (
              <div key={i} className="bg-gradient-to-r from-[#F2F4F8] to-white rounded-2xl p-6 border border-[#E6ECF2] hover:border-blue-300 hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-3">
                  <p className="text-[#0B1F33] font-800 text-lg">{fee.name}</p>
                  <p className="text-emerald-600 font-700 text-sm bg-emerald-100 px-3 py-1 rounded-full">{fee.range}</p>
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
            <p className="text-[#5E7F99]">Blinkit settles payouts every 7 days. Commission and fees are deducted automatically. Net amount reaches your bank within 7 days of payout date.</p>
          </div>
        </div>
      </section>

      {/* Common Challenges */}
      <section className="bg-[#F2F4F8] py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-6">5 Common Onboarding Challenges & Solutions</h2>
          <p className="text-[#5E7F99] text-lg mb-10 leading-relaxed">
            Most delays aren't due to Blinkit—they're due to seller unpreparedness. Here's how to avoid them:
          </p>
          <div className="grid grid-cols-1 gap-4">
            {challenges.map((challenge, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-[#E6ECF2] hover:shadow-md transition-all">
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

      {/* CTA Section 3 */}
      <section className="bg-white px-6 py-12">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-emerald-50 to-blue-50 rounded-2xl p-8 border-l-4 border-emerald-500">
          <div className="flex items-start gap-4">
            <Users className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <p className="text-[#0B1F33] font-800 text-lg mb-2">Avoid These 5 Mistakes</p>
              <p className="text-[#5E7F99] mb-4">Our onboarding specialists know exactly how to navigate these challenges. They've helped 200+ brands get listed in 45 days.</p>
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
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-6">How EcomGrow Accelerates Your Blinkit Launch</h2>
          <p className="text-[#5E7F99] text-lg mb-10 leading-relaxed">
            We handle every phase of your Blinkit onboarding. Our specialists have direct relationships with Blinkit category managers and have guided 200+ brands to approval.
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
            <TrendingUp className="w-8 h-8 text-emerald-400" />
            Key Takeaways
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'Blinkit onboarding takes 45–90 days. Start APOB registration and document prep 60 days before applying.',
              'Commission ranges 5–25% by category. Negotiate during category manager review based on your supply chain capacity.',
              'Quick commerce customers repeat 2–5x more than traditional ecommerce. ROI on customer acquisition is often superior to paid advertising.',
              'First inventory inward requires 500–2,000 units minimum. Plan capital allocation and inventory velocity accordingly.',
              'Documentation mismatches cause 40% of rejections. Audit all documents for consistency before applying.',
              'APOB registration is mandatory if you sell through Blinkit dark stores. Handle this with GST authority before SKU submission.',
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 pb-6">
                <CheckCircle className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-200 leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-800 text-[#0B1F33] mb-10">Frequently Asked Questions</h2>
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
          <h2 className="text-4xl font-800 text-white mb-4">Launch Your Blinkit Brand in 45 Days</h2>
          <p className="text-xl text-gray-200 mb-10 leading-relaxed">
            EcomGrow specialists manage your complete entry—documentation, category negotiations, catalog optimization, and launch strategy. Get listed fast and scale with confidence.
          </p>
          <ProfitAuditForm />
        </div>
      </section>
    </>
  );
}
