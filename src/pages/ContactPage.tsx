import { Mail, MessageSquare, ArrowRight, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { SEOHead } from '../components/SEOHead';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    website: '',
    revenue: '',
    channel: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <SEOHead
        title="Contact EcomGrow | Strategic Profitability Review"
        description="Schedule a strategic profitability review with EcomGrow. We analyze your marketplace fees, unit economics, and margin leaks for scaling ecommerce brands."
        canonical="https://ecomgrow.in/contact"
      />

      <section className="bg-[#0B1F33] text-white py-32" style={{ animation: 'fadeIn 0.6s ease-out' }}>
        <div className="max-w-5xl mx-auto px-6">
          <h1 className="text-5xl lg:text-7xl font-800 mb-6 leading-tight" style={{ letterSpacing: '-0.025em', lineHeight: '1.08' }}>
            Build Your Profitable<br />Growth Engine
          </h1>
          <p className="text-lg lg:text-xl text-[#B3C5D6] max-w-[650px] leading-relaxed font-400 mb-3">
            From acquisition to retention, we design the systems that turn traffic into predictable profit. Let's review your margins, channel performance, and scaling opportunities before you deploy more budget.
          </p>
          <p className="text-sm text-[#5E7F99] font-500 mb-10">
            For ambitious D2C brands focused on profitable scale.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#0B1F33] rounded-lg font-600 text-sm hover:bg-[#F0F4F8] transition-all duration-200 hover:-translate-y-0.5 shadow-sm w-fit"
            >
              Schedule Strategic Review
              <ArrowRight size={16} />
            </button>
            <a
              href="mailto:hello@ecomgrow.in"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#5E7F99] text-[#B3C5D6] rounded-lg font-600 text-sm hover:border-[#8CA9C0] hover:text-white transition-all duration-200 w-fit"
            >
              <Mail size={16} />
              Email Us Directly
            </a>
          </div>
        </div>
      </section>

      <section id="contact-form" className="bg-[#F7F9FC] py-28">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl lg:text-3xl font-600 text-[#0B1F33] text-center mb-12 leading-snug">
            This Might Be The Last Growth Partner You'll Ever Need
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-subtle p-10">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <CheckCircle size={48} className="text-[#059669] mb-4" />
                    <h2 className="text-2xl font-700 text-[#0B1F33] mb-2">Request Received</h2>
                    <p className="text-[#5E7F99] max-w-sm">Thank you — we'll review your details and respond within 24 hours with a pre-call profitability audit summary.</p>
                  </div>
                ) : (
                <>
                <h2 className="text-2xl font-600 text-[#0B1F33] mb-2">
                  Schedule Your Strategy Session
                </h2>
                <p className="text-[#4B5563] mb-8 font-400">
                  Tell us about your ecommerce business, revenue stage, and profitability goals. We'll conduct a pre-call unit economics audit and outline a concrete revenue architecture roadmap.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-600 text-[#0A0A0A] mb-3">
                        Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full px-4 py-3 border border-[#D9E2EC] rounded-lg text-[#0A0A0A] placeholder-[#8CA9C0] focus:outline-none focus:border-[#0B1F33] focus:ring-2 focus:ring-[#113A63]/20 transition-colors duration-200"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-600 text-[#0A0A0A] mb-3">
                        Email
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 border border-[#D9E2EC] rounded-lg text-[#0A0A0A] placeholder-[#8CA9C0] focus:outline-none focus:border-[#0B1F33] focus:ring-2 focus:ring-[#113A63]/20 transition-colors duration-200"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-600 text-[#0A0A0A] mb-3">
                      Website / Store
                    </label>
                    <input
                      type="text"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      placeholder="https://yourstore.com"
                      className="w-full px-4 py-3 border border-[#D9E2EC] rounded-lg text-[#0A0A0A] placeholder-[#8CA9C0] focus:outline-none focus:border-[#0B1F33] focus:ring-2 focus:ring-[#113A63]/20 transition-colors duration-200"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-600 text-[#0A0A0A] mb-3">
                        Monthly Revenue
                      </label>
                      <select
                        value={formData.revenue}
                        onChange={(e) => setFormData({ ...formData, revenue: e.target.value })}
                        className="w-full px-4 py-3 border border-[#D9E2EC] rounded-lg text-[#0A0A0A] focus:outline-none focus:border-[#0B1F33] focus:ring-2 focus:ring-[#113A63]/20 transition-colors duration-200 bg-white appearance-none"
                      >
                        <option value="">Select revenue range</option>
                        <option value="under-25L">Under ₹25L</option>
                        <option value="25L-50L">₹25L–₹50L</option>
                        <option value="50L-1Cr">₹50L–₹1Cr</option>
                        <option value="1Cr+">₹1Cr+</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-600 text-[#0A0A0A] mb-3">
                        Primary Channel
                      </label>
                      <select
                        value={formData.channel}
                        onChange={(e) => setFormData({ ...formData, channel: e.target.value })}
                        className="w-full px-4 py-3 border border-[#D9E2EC] rounded-lg text-[#0A0A0A] focus:outline-none focus:border-[#0B1F33] focus:ring-2 focus:ring-[#113A63]/20 transition-colors duration-200 bg-white appearance-none"
                      >
                        <option value="">Select channel</option>
                        <option value="Amazon">Amazon</option>
                        <option value="Flipkart">Flipkart</option>
                        <option value="D2C">D2C / Shopify</option>
                        <option value="Multi">Multi-channel</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-600 text-[#0A0A0A] mb-3">
                      Message
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share your profitability challenges or goals"
                      rows={5}
                      className="w-full px-4 py-3 border border-[#D9E2EC] rounded-lg text-[#0A0A0A] placeholder-[#8CA9C0] focus:outline-none focus:border-[#0B1F33] focus:ring-2 focus:ring-[#113A63]/20 transition-colors duration-200 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#0B1F33] text-white py-3 rounded-lg font-600 hover:bg-[#081529] active:bg-[#050D1A] transition-colors duration-200"
                  >
                    Schedule Strategy Session
                  </button>
                  <p className="text-xs text-center text-[#8CA9C0] font-500">
                    Confidential. No sales pitch. We respond within 24 hours.
                  </p>
                </form>
                </>
                )}
              </div>

              <div className="mt-12 bg-white rounded-lg border-l-4 border-[#0B1F33] p-8 shadow-subtle">
                <h3 className="text-lg font-600 text-[#0A0A0A] mb-6">
                  Your Strategy Session Includes
                </h3>
                <ul className="space-y-4 text-[#4B5563]">
                  <li className="flex gap-4">
                    <span className="text-[#0B1F33] font-700 text-lg flex-shrink-0">→</span>
                    <span className="font-400">Pre-call profitability audit of your unit economics and fee structures</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-[#0B1F33] font-700 text-lg flex-shrink-0">→</span>
                    <span className="font-400">60-minute strategic session focused on revenue architecture design</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-[#0B1F33] font-700 text-lg flex-shrink-0">→</span>
                    <span className="font-400">Contribution margin analysis and channel profitability mapping</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-[#0B1F33] font-700 text-lg flex-shrink-0">→</span>
                    <span className="font-400">Competitive benchmarking and blended CAC targets for your business</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-[#0B1F33] font-700 text-lg flex-shrink-0">→</span>
                    <span className="font-400">12-month scaling roadmap with clear profitability milestones</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-subtle p-8">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-[#F7F9FC] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="text-[#0B1F33]" size={20} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-600 text-[#0A0A0A] mb-1">
                      Email
                    </h4>
                    <p className="text-sm text-[#8CA9C0] mb-3 font-400">
                      Strategic inquiries
                    </p>
                    <a href="mailto:hello@ecomgrow.in" className="text-[#0B1F33] font-600 hover:text-[#113A63] text-sm flex items-center gap-2 transition-colors">
                      hello@ecomgrow.in
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-subtle p-8">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-[#F7F9FC] rounded-lg flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="text-[#0B1F33]" size={20} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-600 text-[#0A0A0A] mb-1">
                      WhatsApp
                    </h4>
                    <p className="text-sm text-[#8CA9C0] mb-3 font-400">
                      Quick discussion with team
                    </p>
                    <button
                      onClick={() => window.open('https://wa.me/919999358933', '_blank')}
                      className="text-[#0B1F33] font-600 hover:text-[#113A63] text-sm flex items-center gap-2 transition-colors"
                    >
                      Start conversation
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-[#0B1F33] rounded-lg p-8 text-white shadow-subtle">
                <h4 className="font-600 mb-3">
                  Ongoing Partnership
                </h4>
                <p className="text-sm text-white/80 mb-4 leading-relaxed font-400">
                  For serious brands requiring continuous revenue optimization and execution support.
                </p>
                <ul className="space-y-2 text-sm text-white/80 mb-6 font-400">
                  <li>• Monthly contribution margin reviews</li>
                  <li>• Blended CAC optimization across channels</li>
                  <li>• Channel expansion & profitability engineering</li>
                  <li>• Paid + marketplace integrated execution</li>
                </ul>
                <button
                  onClick={() => window.location.href = '/contact'}
                  className="w-full bg-white text-[#0B1F33] py-2 rounded-lg font-600 text-sm hover:bg-[#F7F9FC] transition-colors duration-200"
                >
                  Discuss Partnership
                </button>
              </div>

              <div className="bg-white rounded-lg shadow-subtle p-8">
                <h4 className="font-600 text-[#0A0A0A] mb-4">
                  Office
                </h4>
                <p className="text-sm text-[#4B5563] leading-relaxed font-400">
                  EcomGrow Pvt Ltd<br />
                  A-64, A Block, Second Floor<br />
                  Sector 63<br />
                  Noida, Uttar Pradesh 201309
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
