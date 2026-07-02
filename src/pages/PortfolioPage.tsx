import { SEOHead } from '../components/SEOHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { TrendingUp, Package, Users, Award } from 'lucide-react';

export function PortfolioPage() {
  return (
    <>
      <SEOHead
        title="Portfolio | EcomGrow Success Stories"
        description="Explore our portfolio of successful ecommerce consulting projects. See how we have helped D2C brands optimize profitability, improve unit economics, and scale sustainably."
        canonical="https://ecomgrow.in/portfolio"
      />
      <div>
        <section className="bg-[#F8FAFC] py-16 border-b border-[#E5E7EB]">
          <div className="max-w-4xl mx-auto px-6">
            <Breadcrumb
              items={[
                { label: 'Portfolio', href: '/portfolio' }
              ]}
            />
            <h1 className="text-5xl font-bold text-[#0B0B0C] mb-6">
              Revenue Architecture Case Studies
            </h1>
            <p className="text-xl text-[#6B7280] leading-relaxed">
              Real results from serious brands. See how we architect profitable revenue systems, optimize contribution margins, and build defensible multi-channel growth.
            </p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              <div className="bg-[#F8FAFC] p-6 rounded-lg">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="text-[#DC2626]" size={24} />
                </div>
                <div className="text-3xl font-bold text-[#0B0B0C] mb-2">200+</div>
                <div className="text-sm text-[#6B7280]">Revenue Architecture Designs</div>
              </div>

              <div className="bg-[#F8FAFC] p-6 rounded-lg">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-4">
                  <Package className="text-[#DC2626]" size={24} />
                </div>
                <div className="text-3xl font-bold text-[#0B0B0C] mb-2">₹500Cr+</div>
                <div className="text-sm text-[#6B7280]">Profitable Revenue Scaled</div>
              </div>

              <div className="bg-[#F8FAFC] p-6 rounded-lg">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-4">
                  <Users className="text-[#DC2626]" size={24} />
                </div>
                <div className="text-3xl font-bold text-[#0B0B0C] mb-2">35%+</div>
                <div className="text-sm text-[#6B7280]">Contribution Margin Lift</div>
              </div>

              <div className="bg-[#F8FAFC] p-6 rounded-lg">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-4">
                  <Award className="text-[#DC2626]" size={24} />
                </div>
                <div className="text-3xl font-bold text-[#0B0B0C] mb-2">98%</div>
                <div className="text-sm text-[#6B7280]">Client Retention</div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="border border-[#E5E7EB] rounded-lg p-8 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-[#F8FAFC] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Package className="text-[#DC2626]" size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-[#0B0B0C] mb-3">
                      Premium Home Decor—Marketplace Profitability Architecture
                    </h3>
                    <p className="text-[#6B7280] mb-4 leading-relaxed">
                      A ₹12Cr+ home decor brand was bleeding margins on Amazon & Flipkart. Revenue was strong but contribution margin was negative. We conducted a unit economics deep-dive, mapped fee structures, and redesigned their pricing & product portfolio architecture.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                      <div className="bg-[#F8FAFC] p-4 rounded-lg">
                        <div className="text-sm text-[#6B7280] mb-1">Contribution Margin</div>
                        <div className="text-2xl font-bold text-[#0B0B0C]">+32%</div>
                      </div>
                      <div className="bg-[#F8FAFC] p-4 rounded-lg">
                        <div className="text-sm text-[#6B7280] mb-1">Blended CAC Reduction</div>
                        <div className="text-2xl font-bold text-[#0B0B0C]">-18%</div>
                      </div>
                      <div className="bg-[#F8FAFC] p-4 rounded-lg">
                        <div className="text-sm text-[#6B7280] mb-1">Breakeven Timeline</div>
                        <div className="text-2xl font-bold text-[#0B0B0C]">4 Weeks</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-[#E5E7EB] rounded-lg p-8 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-[#F8FAFC] rounded-lg flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="text-[#DC2626]" size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-[#0B0B0C] mb-3">
                      Fashion Accessories—Multi-Channel Revenue System
                    </h3>
                    <p className="text-[#6B7280] mb-4 leading-relaxed">
                      A ₹3Cr fashion brand was burning cash without understanding their true unit economics. We architected a comprehensive revenue model, optimized product portfolio, and designed an integrated paid + marketplace growth system. They went from unprofitable to 45% margins.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                      <div className="bg-[#F8FAFC] p-4 rounded-lg">
                        <div className="text-sm text-[#6B7280] mb-1">Unit Economics Clarity</div>
                        <div className="text-2xl font-bold text-[#0B0B0C]">Built</div>
                      </div>
                      <div className="bg-[#F8FAFC] p-4 rounded-lg">
                        <div className="text-sm text-[#6B7280] mb-1">Contribution Margin</div>
                        <div className="text-2xl font-bold text-[#0B0B0C]">+45%</div>
                      </div>
                      <div className="bg-[#F8FAFC] p-4 rounded-lg">
                        <div className="text-sm text-[#6B7280] mb-1">Time to Cash Flow Positive</div>
                        <div className="text-2xl font-bold text-[#0B0B0C]">6 Weeks</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-[#E5E7EB] rounded-lg p-8 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-[#F8FAFC] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="text-[#DC2626]" size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-[#0B0B0C] mb-3">
                      Health & Wellness—Profitability Turnaround
                    </h3>
                    <p className="text-[#6B7280] mb-4 leading-relaxed">
                      A ₹8Cr health brand was losing ₹25L/month due to inverted unit economics across Amazon & Flipkart. We conducted a comprehensive cost structure analysis, redesigned their fee-aware pricing, and built a blended CAC roadmap. Achieved positive contribution margin in 6 weeks.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                      <div className="bg-[#F8FAFC] p-4 rounded-lg">
                        <div className="text-sm text-[#6B7280] mb-1">Monthly Burn Reduction</div>
                        <div className="text-2xl font-bold text-[#0B0B0C]">-80%</div>
                      </div>
                      <div className="bg-[#F8FAFC] p-4 rounded-lg">
                        <div className="text-sm text-[#6B7280] mb-1">Contribution Margin</div>
                        <div className="text-2xl font-bold text-[#0B0B0C]">+38%</div>
                      </div>
                      <div className="bg-[#F8FAFC] p-4 rounded-lg">
                        <div className="text-sm text-[#6B7280] mb-1">Path to Profitability</div>
                        <div className="text-2xl font-bold text-[#0B0B0C]">6 Weeks</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-[#E5E7EB] rounded-lg p-8 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-[#F8FAFC] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="text-[#DC2626]" size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-[#0B0B0C] mb-3">
                      Electronics Accessories—Multi-Channel Expansion
                    </h3>
                    <p className="text-[#6B7280] mb-4 leading-relaxed">
                      A ₹15Cr Amazon-dependent brand wanted to diversify but lacked visibility into channel economics. We built a channel profitability scorecard, designed an expansion roadmap, and optimized their multi-channel revenue architecture. Revenue grew 2.5x with maintained margins.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                      <div className="bg-[#F8FAFC] p-4 rounded-lg">
                        <div className="text-sm text-[#6B7280] mb-1">Revenue Scaling</div>
                        <div className="text-2xl font-bold text-[#0B0B0C]">2.5x</div>
                      </div>
                      <div className="bg-[#F8FAFC] p-4 rounded-lg">
                        <div className="text-sm text-[#6B7280] mb-1">Channel Diversification</div>
                        <div className="text-2xl font-bold text-[#0B0B0C]">5 Active</div>
                      </div>
                      <div className="bg-[#F8FAFC] p-4 rounded-lg">
                        <div className="text-sm text-[#6B7280] mb-1">Blended Margin</div>
                        <div className="text-2xl font-bold text-[#0B0B0C]">+34%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 text-center bg-[#F8FAFC] py-12 px-6 rounded-lg">
              <h2 className="text-3xl font-bold text-[#0B0B0C] mb-4">
                Ready to Architect Your Revenue System?
              </h2>
              <p className="text-lg text-[#6B7280] mb-8 max-w-2xl mx-auto">
                Serious founders who understand unit economics and profitability build defensible, sustainable growth with our revenue architecture approach.
              </p>
              <a href="/contact" className="inline-block px-8 py-4 bg-[#DC2626] text-white rounded-lg font-semibold hover:bg-[#B91C1C] transition-colors">
                Schedule Strategy Session
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
