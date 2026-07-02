import { ArrowRight, TrendingUp } from 'lucide-react';
import { Link } from '../router';

export function GrowthStoriesPreview() {
  const caseStudies = [
    {
      brandName: 'Fashion D2C Brand',
      headline: 'Scaled revenue from ₹5L to ₹1Cr in 12 months',
      description: 'Meta ads optimization, creative testing, and conversion improvements across channels',
      metric: '20x Revenue',
      href: '/case-studies',
    },
    {
      brandName: 'Amazon Marketplace Seller',
      headline: 'Increased contribution margin from 18% to 28% YoY',
      description: 'FBA optimization, pricing strategy, and marketplace fee restructuring',
      metric: '+10% Margin',
      href: '/case-studies',
    },
    {
      brandName: 'Multi-Channel Beauty Brand',
      headline: 'Achieved ₹50Cr+ blended revenue with 32% margins',
      description: 'Integrated D2C, Amazon, and Flipkart strategy with unified economics',
      metric: '32% Margin',
      href: '/case-studies',
    },
  ];

  return (
    <section className="bg-[#F3F7FB] py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">

        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-white border border-[#D9E2EC] rounded-full px-4 py-1.5 mb-5 shadow-[0_1px_4px_rgba(10,35,66,0.04)]">
            <TrendingUp size={13} className="text-[#C7E64B]" />
            <span className="text-xs font-600 text-[#0A2342] tracking-wide uppercase">Proven Results</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-800 text-[#0A2342] mb-4 leading-tight">
            Real Growth Stories
          </h2>
          <p className="text-lg text-[#475569] font-400 max-w-xl mx-auto">
            Proof of outcomes across D2C and marketplace brands
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {caseStudies.map((caseStudy, index) => (
            <div
              key={index}
              className="group bg-white border border-[#D9E2EC] rounded-2xl p-6 sm:p-7 hover:border-[#0A2342] hover:shadow-[0_8px_32px_rgba(10,35,66,0.10)] transition-all duration-300 flex flex-col"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="inline-block px-3 py-1 bg-[#EAF2FB] text-[#0A2342] text-xs font-700 rounded-full">
                  Case Study
                </span>
                <span className="inline-flex items-center gap-1 bg-[#0A2342] text-[#C7E64B] text-xs font-700 px-2.5 py-1 rounded-full">
                  <TrendingUp size={10} />
                  {caseStudy.metric}
                </span>
              </div>

              <h3 className="text-xs font-600 text-[#94A3B8] mb-2 uppercase tracking-wide">
                {caseStudy.brandName}
              </h3>

              <h4 className="text-lg font-800 text-[#0A2342] mb-3 leading-snug group-hover:text-[#06172B] transition-colors flex-1">
                {caseStudy.headline}
              </h4>

              <p className="text-sm text-[#475569] mb-6 leading-relaxed font-400">
                {caseStudy.description}
              </p>

              <Link
                href={caseStudy.href}
                className="inline-flex items-center gap-1.5 text-sm font-700 text-[#0A2342] hover:text-[#06172B] group/link transition-colors mt-auto"
              >
                View Case Study
                <ArrowRight size={14} className="group-hover/link:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <Link href="/portfolio">
            <button className="inline-flex items-center gap-2 bg-[#0A2342] text-white font-700 text-sm px-7 py-3.5 rounded-xl hover:bg-[#06172B] transition-colors shadow-[0_4px_14px_rgba(10,35,66,0.20)]">
              View All Case Studies
              <ArrowRight size={15} />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
