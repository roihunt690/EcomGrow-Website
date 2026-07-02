import { useState, useRef } from 'react';
import { ArrowRight, X, Upload, CheckCircle, ChevronDown, ChevronUp, Users, TrendingUp, Award, BookOpen, Target } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { FAQ } from '../components/FAQ';
import { Link } from '../router';

interface Role {
  id: string;
  title: string;
  experience: string;
  type: string;
  location: string;
  salaryRange: string;
  responsibilities: string[];
  requiredSkills: string[];
  preferredSkills: string[];
  whatWeExpect: string;
}

const ROLES: Role[] = [
  {
    id: 'seo-executive',
    title: 'SEO Executive — Ecommerce & Marketplace',
    experience: 'Minimum 2 years hands-on SEO experience',
    type: 'Full-time',
    location: 'Noida, Sector 63 (Hybrid)',
    salaryRange: '₹4–7 LPA',
    whatWeExpect: 'You understand search intent, not just keyword volume. You can audit a page, identify what\'s holding it back technically, and execute fixes without handholding. You have opinions on content structure and internal linking. You\'ve ranked something before — not just worked on it.',
    responsibilities: [
      'On-page SEO optimization for calculator and content pages',
      'Technical SEO audits — crawl issues, indexing, Core Web Vitals',
      'Keyword research focused on Indian ecommerce search intent',
      'Content structure optimization for ranking and time-on-page',
      'Schema markup implementation (FAQ, Breadcrumb, HowTo)',
      'Internal linking strategy across site architecture',
      'Ranking marketplace calculators and ecommerce guides',
      'Performance tracking via Google Search Console and GA4',
      'Marketplace SEO exposure (Amazon, Flipkart listing optimization)',
    ],
    requiredSkills: [
      'Technical SEO — crawl budget, indexing, Core Web Vitals',
      'Schema markup (JSON-LD)',
      'Canonical tags, hreflang, robots.txt',
      'Content optimization and SERP analysis',
      'Ecommerce SEO — category pages, product pages, calculators',
      'Strong understanding of Indian search intent patterns',
      'Google Search Console and GA4 proficiency',
    ],
    preferredSkills: [
      'Experience ranking Amazon-related keywords in India',
      'D2C or marketplace brand SEO experience',
      'Basic HTML/CSS understanding for on-page edits',
    ],
  },
  {
    id: 'amazon-manager',
    title: 'Amazon Marketplace Marketing Manager',
    experience: 'Minimum 2+ years Amazon Ads and Seller Central experience',
    type: 'Full-time',
    location: 'Noida, Sector 63 (Hybrid)',
    salaryRange: '₹5–9 LPA',
    whatWeExpect: 'You don\'t just run campaigns — you optimize for contribution margin. You understand the difference between ACOS and TACOS and know when each matters. You can read a fee breakdown, assess product profitability, and recommend a bid strategy rooted in actual unit economics. You\'ve helped brands grow on Amazon profitably, not just at scale.',
    responsibilities: [
      'Amazon PPC campaign management — SP, SB, SD, DSP',
      'Keyword research, bid optimization, and campaign structuring',
      'A+ Content and Brand Store strategy and execution',
      'Listing optimization — title, bullets, backend keywords, images brief',
      'Contribution margin tracking per ASIN and category',
      'TACOS optimization with profit-first scaling approach',
      'Competitive analysis and market share tracking',
      'Inventory forecasting aligned with advertising calendar',
    ],
    requiredSkills: [
      'Amazon Seller Central and Vendor Central experience',
      'Sponsored Products, Sponsored Brands, Sponsored Display',
      'Campaign structure: auto, manual, product targeting',
      'ACOS, TACOS, CVR benchmarks by category',
      'Amazon fee structure understanding (referral, FBA, closing)',
      'ROI and profitability-first campaign mindset',
    ],
    preferredSkills: [
      'Experience with Indian Amazon accounts (Amazon.in)',
      'Familiarity with Flipkart Ads or Meesho Ads',
      'D2C brand experience with private label products',
    ],
  },
  {
    id: 'meta-specialist',
    title: 'Meta Performance Marketing Specialist',
    experience: 'Minimum 2 years running Meta Ads for ecommerce brands',
    type: 'Full-time',
    location: 'Noida, Sector 63 (Hybrid)',
    salaryRange: '₹5–9 LPA',
    whatWeExpect: 'You live in Ads Manager, but you think in spreadsheets. You can build a creative testing system, read a blended CAC dashboard, and tie ad performance back to contribution margin — not just ROAS. You know what a profitable Meta funnel looks like at ₹5L/month and at ₹50L/month. You\'ve scaled before, not just spent.',
    responsibilities: [
      'Full-funnel Meta Ads campaign setup, management, and scaling',
      'Creative testing roadmap — static, video, UGC, carousels',
      'Audience strategy — cold, warm, and retargeting layers',
      'Blended CAC and MER tracking across D2C brands',
      'Pixel setup, event tracking, and conversion API integration',
      'Profit-based ROAS optimization — aligning ad spend to margins',
      'Weekly reporting with actionable insights, not vanity metrics',
      'Collaborate with creative team on briefs and iteration cycles',
    ],
    requiredSkills: [
      'Hands-on Meta Business Suite and Ads Manager',
      'Ecommerce scaling — Shopify, WooCommerce integration',
      'Pixel + Conversions API setup and troubleshooting',
      'Creative testing frameworks and statistical significance',
      'Blended CAC and contribution margin understanding',
      'Strong analytical mindset with Excel/Sheets proficiency',
    ],
    preferredSkills: [
      'Experience with Indian D2C brands (₹10L+ monthly spend)',
      'Google Ads or YouTube Ads as secondary channel',
      'Familiarity with attribution tools (Northbeam, Triple Whale, etc.)',
    ],
  },
];

const PERKS = [
  { icon: <TrendingUp size={18} />, title: 'Direct brand exposure', desc: 'Work with real D2C brands on real revenue decisions — not mock campaigns.' },
  { icon: <Target size={18} />, title: 'Performance-first culture', desc: 'We measure output and outcomes, not hours in office or tasks completed.' },
  { icon: <Users size={18} />, title: 'Clear ownership', desc: 'Each person owns their domain. No ambiguous responsibilities.' },
  { icon: <BookOpen size={18} />, title: 'Multi-channel learning', desc: 'Exposure across Meta, Google, Amazon, CRO, and retention — rare in one agency.' },
  { icon: <Award size={18} />, title: 'Merit-based growth', desc: 'Promotions, pay revisions, and responsibilities expand based on skill. Not tenure.' },
];

interface ApplicationState {
  fullName: string;
  email: string;
  phone: string;
  linkedin: string;
  portfolio: string;
  yearsExp: string;
  currentCtc: string;
  expectedCtc: string;
  whyHire: string;
  resumeFile: File | null;
}

function ApplicationModal({ role, onClose }: { role: Role; onClose: () => void }) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [fileError, setFileError] = useState('');
  const [form, setForm] = useState<ApplicationState>({
    fullName: '', email: '', phone: '', linkedin: '', portfolio: '',
    yearsExp: '', currentCtc: '', expectedCtc: '', whyHire: '', resumeFile: null,
  });

  const update = (key: keyof ApplicationState, value: string) =>
    setForm(prev => ({ ...prev, [key]: value }));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileError('');
    if (!file) return;
    const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowed.includes(file.type)) {
      setFileError('Please upload a PDF or DOC/DOCX file only.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFileError('File size must be under 5MB.');
      return;
    }
    setForm(prev => ({ ...prev, resumeFile: file }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      setSubmitted(true);
    }, 1200);
  };

  const inputClass = 'w-full px-4 py-3 border border-[#D9E2EC] rounded-lg text-[#0A0A0A] placeholder-[#8CA9C0] focus:outline-none focus:border-[#0B1F33] focus:ring-2 focus:ring-[#113A63]/20 transition-colors duration-200 text-sm bg-white';

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl w-full max-w-2xl my-8 shadow-xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-start justify-between p-7 border-b border-[#E5E7EB]">
          <div>
            <div className="text-xs font-600 text-[#5E7F99] uppercase tracking-wide mb-1">Application</div>
            <h2 className="text-xl font-700 text-[#0B1F33] leading-snug">{role.title}</h2>
            <div className="flex items-center gap-3 mt-1.5">
              <span className="text-xs text-[#6B7280]">{role.type}</span>
              <span className="w-1 h-1 rounded-full bg-[#D9E2EC]" />
              <span className="text-xs text-[#6B7280]">{role.location}</span>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-[#F7F9FC] flex items-center justify-center hover:bg-[#E5E7EB] transition-colors">
            <X size={16} className="text-[#6B7280]" />
          </button>
        </div>

        {submitted ? (
          <div className="p-12 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-[#ECFDF5] flex items-center justify-center mb-5">
              <CheckCircle size={30} className="text-[#166534]" />
            </div>
            <h3 className="text-xl font-700 text-[#0B1F33] mb-2">Application Received</h3>
            <p className="text-[#4B5563] text-sm leading-relaxed max-w-sm">
              Thank you. Our team will review your application and reach out within 5–7 business days if your profile is a strong match.
            </p>
            <button onClick={onClose} className="mt-7 px-6 py-2.5 bg-[#0B1F33] text-white rounded-lg font-600 text-sm hover:bg-[#081529] transition-colors">
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-7 space-y-5 max-h-[70vh] overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-600 text-[#0A0A0A] mb-2">Full Name <span className="text-[#B91C1C]">*</span></label>
                <input required value={form.fullName} onChange={e => update('fullName', e.target.value)} placeholder="Your full name" className={inputClass} />
              </div>
              <div>
                <label className="block text-sm font-600 text-[#0A0A0A] mb-2">Email <span className="text-[#B91C1C]">*</span></label>
                <input required type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="you@email.com" className={inputClass} />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-600 text-[#0A0A0A] mb-2">Phone <span className="text-[#B91C1C]">*</span></label>
                <input required type="tel" value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="+91 XXXXX XXXXX" className={inputClass} />
              </div>
              <div>
                <label className="block text-sm font-600 text-[#0A0A0A] mb-2">LinkedIn Profile <span className="text-[#B91C1C]">*</span></label>
                <input required value={form.linkedin} onChange={e => update('linkedin', e.target.value)} placeholder="linkedin.com/in/yourprofile" className={inputClass} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-600 text-[#0A0A0A] mb-2">Portfolio / Work Samples <span className="text-xs font-400 text-[#9CA3AF]">(optional)</span></label>
              <input value={form.portfolio} onChange={e => update('portfolio', e.target.value)} placeholder="Link to case study, portfolio, or work samples" className={inputClass} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-600 text-[#0A0A0A] mb-2">Years of Experience <span className="text-[#B91C1C]">*</span></label>
                <select required value={form.yearsExp} onChange={e => update('yearsExp', e.target.value)} className={inputClass}>
                  <option value="">Select</option>
                  <option value="2">2 years</option>
                  <option value="3">3 years</option>
                  <option value="4">4 years</option>
                  <option value="5+">5+ years</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-600 text-[#0A0A0A] mb-2">Current CTC (LPA) <span className="text-[#B91C1C]">*</span></label>
                <input required value={form.currentCtc} onChange={e => update('currentCtc', e.target.value)} placeholder="e.g. 4.5 LPA" className={inputClass} />
              </div>
              <div>
                <label className="block text-sm font-600 text-[#0A0A0A] mb-2">Expected CTC (LPA) <span className="text-[#B91C1C]">*</span></label>
                <input required value={form.expectedCtc} onChange={e => update('expectedCtc', e.target.value)} placeholder="e.g. 6 LPA" className={inputClass} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-600 text-[#0A0A0A] mb-2">
                Upload Resume <span className="text-[#B91C1C]">*</span>
                <span className="text-xs font-400 text-[#9CA3AF] ml-1">PDF or DOC, max 5MB</span>
              </label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-lg px-5 py-5 cursor-pointer transition-all ${form.resumeFile ? 'border-[#166534] bg-[#ECFDF5]' : 'border-[#D9E2EC] hover:border-[#0B1F33] bg-[#F7F9FC]'}`}
              >
                <input ref={fileInputRef} type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleFileChange} />
                <div className="flex items-center gap-3">
                  {form.resumeFile ? (
                    <CheckCircle size={20} className="text-[#166534] flex-shrink-0" />
                  ) : (
                    <Upload size={20} className="text-[#8CA9C0] flex-shrink-0" />
                  )}
                  <div>
                    <p className={`text-sm font-500 ${form.resumeFile ? 'text-[#166534]' : 'text-[#0B1F33]'}`}>
                      {form.resumeFile ? form.resumeFile.name : 'Click to upload your resume'}
                    </p>
                    <p className="text-xs text-[#9CA3AF] mt-0.5">
                      {form.resumeFile ? `${(form.resumeFile.size / 1024).toFixed(0)} KB` : 'PDF, DOC, or DOCX format'}
                    </p>
                  </div>
                </div>
              </div>
              {fileError && <p className="text-xs text-[#B91C1C] mt-1.5">{fileError}</p>}
            </div>

            <div>
              <label className="block text-sm font-600 text-[#0A0A0A] mb-2">
                Why should we hire you? <span className="text-[#B91C1C]">*</span>
                <span className="text-xs font-400 text-[#9CA3AF] ml-1">3–5 sentences max</span>
              </label>
              <textarea
                required
                value={form.whyHire}
                onChange={e => update('whyHire', e.target.value)}
                placeholder="Describe your most relevant experience and what you'll bring to this role."
                rows={4}
                className={`${inputClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={uploading || !form.resumeFile}
              className="w-full bg-[#0B1F33] text-white py-3.5 rounded-lg font-600 text-sm hover:bg-[#081529] transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {uploading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Submitting Application...
                </>
              ) : 'Submit Application'}
            </button>
            <p className="text-xs text-center text-[#9CA3AF]">All applications are kept strictly confidential.</p>
          </form>
        )}
      </div>
    </div>
  );
}

function RoleCard({ role }: { role: Role }) {
  const [expanded, setExpanded] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);

  return (
    <>
      {applyOpen && <ApplicationModal role={role} onClose={() => setApplyOpen(false)} />}
      <div className="bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden hover:shadow-md transition-shadow duration-200">
        <div className="p-8">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
            <div>
              <h3 className="text-xl font-700 text-[#0B1F33] mb-2">{role.title}</h3>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center px-3 py-1 bg-[#EFF6FF] text-[#1D4ED8] text-xs font-600 rounded-full">
                  {role.type}
                </span>
                <span className="inline-flex items-center px-3 py-1 bg-[#F3F4F6] text-[#374151] text-xs font-500 rounded-full">
                  {role.location}
                </span>
                <span className="inline-flex items-center px-3 py-1 bg-[#ECFDF5] text-[#065F46] text-xs font-600 rounded-full">
                  {role.salaryRange}
                </span>
              </div>
            </div>
            <button
              onClick={() => setApplyOpen(true)}
              className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-2.5 bg-[#0B1F33] text-white rounded-lg font-600 text-sm hover:bg-[#081529] transition-all duration-200 hover:-translate-y-0.5"
            >
              Apply Now
              <ArrowRight size={15} />
            </button>
          </div>

          <p className="text-xs font-600 text-[#9CA3AF] uppercase tracking-wide mb-1">Experience</p>
          <p className="text-sm text-[#4B5563] mb-4">{role.experience}</p>

          <p className="text-sm text-[#4B5563] leading-relaxed border-l-2 border-[#0B1F33] pl-4 italic">
            {role.whatWeExpect}
          </p>
        </div>

        <div className="border-t border-[#E5E7EB]">
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full flex items-center justify-between px-8 py-4 text-sm font-600 text-[#0B1F33] hover:bg-[#F7F9FC] transition-colors"
          >
            <span>View Full Job Description</span>
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {expanded && (
            <div className="px-8 pb-8 space-y-6 border-t border-[#F0F4F8]">
              <div className="pt-6">
                <h4 className="text-sm font-700 text-[#0B1F33] mb-3 uppercase tracking-wide">Responsibilities</h4>
                <ul className="space-y-2">
                  {role.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[#4B5563]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0B1F33] flex-shrink-0 mt-1.5" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-700 text-[#0B1F33] mb-3 uppercase tracking-wide">Required Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {role.requiredSkills.map((s, i) => (
                    <span key={i} className="px-3 py-1 bg-[#F0F4F8] text-[#0B1F33] text-xs font-500 rounded-full">{s}</span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-700 text-[#0B1F33] mb-3 uppercase tracking-wide">Preferred (Nice to Have)</h4>
                <div className="flex flex-wrap gap-2">
                  {role.preferredSkills.map((s, i) => (
                    <span key={i} className="px-3 py-1 bg-[#FEF3C7] text-[#92400E] text-xs font-500 rounded-full">{s}</span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setApplyOpen(true)}
                className="inline-flex items-center gap-2 px-7 py-3 bg-[#0B1F33] text-white rounded-lg font-600 text-sm hover:bg-[#081529] transition-colors"
              >
                Apply for This Role
                <ArrowRight size={15} />
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

const faqItems = [
  {
    question: 'Who can apply to EcomGrow?',
    answer: 'We\'re looking for performance marketers, SEO specialists, and Amazon/marketplace operators with a minimum of 2 years of hands-on experience. We care more about what you\'ve delivered than where you\'ve worked. If you can show outcomes — rankings achieved, ROAS improved, accounts scaled — you\'re the type of candidate we want to speak with.',
  },
  {
    question: 'Is remote work allowed?',
    answer: 'Current roles are hybrid from our Noida, Sector 63 office. We expect 3-4 days in office per week during the first 3 months for onboarding and culture integration. After that, flexible arrangements are possible based on role and performance. We don\'t believe in enforcing presence over output, but we do value team collaboration and in-person client work.',
  },
  {
    question: 'What does the growth structure look like?',
    answer: 'Growth at EcomGrow is merit-based and fast. We don\'t have rigid review cycles or tenure requirements. If you perform, you advance. Within 12 months, strong performers typically move from execution to team lead responsibilities, with compensation revisions tied to outcomes. We\'re building a serious performance marketing organization and need people who want to grow with it.',
  },
  {
    question: 'What experience level is required?',
    answer: 'All current openings require a minimum of 2 years of relevant, hands-on experience. We don\'t hire fresh graduates for these roles — we need people who have managed real accounts, real budgets, and real campaigns. Internship and training program positions will be listed separately when available.',
  },
];

export function CareerPage() {
  return (
    <>
      <SEOHead
        title="Digital Marketing Jobs in Noida | EcomGrow Careers"
        description="Hiring SEO Executive, Amazon Marketing Manager and Meta Ads Expert with 2+ years experience. Apply at EcomGrow, Noida. Work on real D2C brands and profitable growth systems."
        canonical="https://ecomgrow.in/careers"
        keywords="digital marketing jobs noida, seo executive jobs noida, amazon ads manager jobs india, meta ads specialist jobs noida, ecommerce marketing jobs"
      />

      <section className="bg-[#0B1F33] text-white py-28" style={{ animation: 'fadeIn 0.6s ease-out' }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#5E7F99] rounded-full text-xs font-600 text-[#8CA9C0] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
            Now Hiring — 3 Open Roles
          </div>
          <h1 className="text-5xl lg:text-6xl font-800 mb-5 leading-tight" style={{ letterSpacing: '-0.025em' }}>
            Build the Future of<br />Profitable D2C Growth
          </h1>
          <p className="text-lg text-[#B3C5D6] max-w-2xl leading-relaxed font-400 mb-3">
            Join EcomGrow and work on real ecommerce brands, real revenue challenges, and real performance outcomes. We build growth systems, not vanity dashboards.
          </p>
          <p className="text-sm text-[#5E7F99] font-500 mb-10">
            We hire operators. Not task executors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => document.getElementById('open-roles')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#0B1F33] rounded-lg font-600 text-sm hover:bg-[#F0F4F8] transition-all duration-200 hover:-translate-y-0.5 shadow-sm w-fit"
            >
              View Open Roles
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() => document.getElementById('open-roles')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#5E7F99] text-[#B3C5D6] rounded-lg font-600 text-sm hover:border-[#8CA9C0] hover:text-white transition-all duration-200 w-fit"
            >
              Apply Now
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F8FAFC] border-b border-[#E5E7EB]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-xl mb-10">
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-3">Why Work With EcomGrow?</h2>
            <p className="text-[#6B7280] leading-relaxed">
              We're a small, focused team working on interesting problems across D2C brands. Here's what makes us different.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {PERKS.map((perk, i) => (
              <div key={i} className="bg-white rounded-xl border border-[#E5E7EB] p-6 hover:shadow-md transition-shadow duration-200">
                <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] flex items-center justify-center text-[#1D4ED8] mb-4">
                  {perk.icon}
                </div>
                <h3 className="text-sm font-700 text-[#0B1F33] mb-2">{perk.title}</h3>
                <p className="text-xs text-[#6B7280] leading-relaxed">{perk.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="open-roles" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-10">
            <h2 className="text-3xl font-800 text-[#0B1F33] mb-3">Open Roles</h2>
            <p className="text-[#6B7280] leading-relaxed max-w-xl">
              All roles are full-time, hybrid from Noida. We work with serious D2C brands and expect serious contributors. Read each description carefully before applying.
            </p>
          </div>
          <div className="space-y-6">
            {ROLES.map(role => (
              <RoleCard key={role.id} role={role} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-800 text-[#0B1F33] mb-8">Frequently Asked Questions</h2>
          <FAQ items={faqItems} />
        </div>
      </section>

      <section className="py-16 bg-[#0B1F33]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-800 text-white mb-4">Don't see the right role?</h2>
          <p className="text-[#8CA9C0] leading-relaxed mb-8 max-w-lg mx-auto text-sm">
            If you have strong performance marketing or ecommerce expertise and want to work with an ambitious team, send your profile directly. We're always open to conversations with the right people.
          </p>
          <a
            href="mailto:hello@ecomgrow.in"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#0B1F33] rounded-lg font-600 text-sm hover:bg-[#F0F4F8] transition-all duration-200"
          >
            Send Your Profile
            <ArrowRight size={15} />
          </a>
          <p className="text-xs text-[#5E7F99] mt-4">hello@ecomgrow.in</p>
        </div>
      </section>

      <section className="py-10 bg-[#F8FAFC] border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-sm text-[#6B7280] mb-3">Explore our work and tools:</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/calculators" className="text-sm text-[#0B1F33] font-600 hover:text-[#113A63] hover:underline">Marketplace Calculators</Link>
            <span className="text-[#D9E2EC]">·</span>
            <Link href="/about" className="text-sm text-[#0B1F33] font-600 hover:text-[#113A63] hover:underline">About EcomGrow</Link>
            <span className="text-[#D9E2EC]">·</span>
            <Link href="/contact" className="text-sm text-[#0B1F33] font-600 hover:text-[#113A63] hover:underline">Contact</Link>
            <span className="text-[#D9E2EC]">·</span>
            <Link href="/services/profitability-audit" className="text-sm text-[#0B1F33] font-600 hover:text-[#113A63] hover:underline">Profitability Audit</Link>
          </div>
        </div>
      </section>
    </>
  );
}
