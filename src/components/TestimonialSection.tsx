import { Quote } from 'lucide-react';

interface Testimonial {
  quote: string;
  name: string;
  title: string;
  company: string;
  highlight?: string;
}

const testimonials: Testimonial[] = [
  {
    quote: 'EcomGrow helped us scale our ecommerce sales with a structured performance marketing strategy. We now measure success by contribution margin, not just revenue. Margins improved by 38%.',
    name: 'Anju Modi',
    title: 'Founder',
    company: 'Anju Modi Fashion',
    highlight: '38% margin improvement',
  },
  {
    quote: 'Their Revenue Control Framework transformed how we think about growth. We shifted from chasing ROAS to optimizing blended CAC. The results speak for themselves.',
    name: 'Amit',
    title: 'Founder',
    company: 'Neuherbs',
    highlight: 'Blended CAC optimized',
  },
  {
    quote: 'As a leading Conversion Rate Optimization Agency in India, we required assistance in crafting a top-notch funnel, thus we reached out to EcomGrow. Their delivery went above and beyond their commitment.',
    name: 'Aalekh Khhana',
    title: 'Maharishi',
    company: 'of Ayurveda',
    highlight: 'Above & beyond delivery',
  },
  {
    quote: 'The marketplace strategy and fee analysis EcomGrow provided unlocked massive revenue potential. This is execution-focused consulting, not just advice and dashboards.',
    name: 'Drishti',
    title: 'Ecommerce Manager',
    company: 'Gulmohar Lane',
    highlight: 'Execution-focused',
  },
];

export function TestimonialSection() {
  return (
    <section className="bg-[#FAFBFC] py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">

        <div className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 bg-white border border-[#D9E2EC] rounded-full px-4 py-1.5 mb-5 shadow-[0_1px_4px_rgba(10,35,66,0.04)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C7E64B]"></span>
            <span className="text-xs font-600 text-[#0A2342] tracking-wide uppercase">Client Outcomes</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-[3.2rem] font-800 text-[#0A2342] mb-4 leading-tight tracking-tight">
            Trusted by High Growth Ecommerce Brands
          </h2>
          <p className="text-base sm:text-lg text-[#475569] font-400 max-w-2xl mx-auto leading-relaxed">
            Founders and marketing leaders trust EcomGrow to scale revenue while protecting margins.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-white border border-[#D9E2EC] rounded-2xl p-7 hover:shadow-[0_16px_40px_rgba(10,35,66,0.10)] hover:-translate-y-1 transition-all duration-300 cursor-default flex flex-col"
            >
              <Quote
                size={28}
                className="text-[#EAF2FB] mb-5 flex-shrink-0 group-hover:text-[#C7E64B] transition-colors duration-300"
              />

              <p className="text-[#475569] font-400 text-sm leading-relaxed mb-6 flex-1">
                {testimonial.quote}
              </p>

              {testimonial.highlight && (
                <div className="mb-5">
                  <span className="inline-flex items-center gap-1.5 bg-[#0A2342] text-[#C7E64B] text-xs font-700 px-2.5 py-1 rounded-full">
                    <span className="w-1 h-1 rounded-full bg-[#C7E64B]"></span>
                    {testimonial.highlight}
                  </span>
                </div>
              )}

              <div className="pt-5 border-t border-[#EAF2FB]">
                <p className="font-700 text-[#0A2342] text-sm mb-0.5">
                  {testimonial.name}
                </p>
                <p className="text-xs text-[#475569] font-500">
                  {testimonial.title}, {testimonial.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
