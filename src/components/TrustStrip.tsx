import { Users, TrendingUp, Award } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export function TrustStrip() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({ brands: 0, revenue: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const start = Date.now();

    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);

      setCounts({
        brands: Math.floor(progress * 200),
        revenue: Math.floor(progress * 500),
      });

      if (progress === 1) clearInterval(timer);
    }, 50);

    return () => clearInterval(timer);
  }, [isVisible]);

  const metrics = [
    {
      icon: Users,
      iconColor: 'text-[#0A2342]',
      iconBg: 'bg-[#EAF2FB]',
      value: isVisible ? `${counts.brands}+` : '0+',
      label: 'Brands Scaled',
      accent: false,
    },
    {
      icon: TrendingUp,
      iconColor: 'text-[#C7E64B]',
      iconBg: 'bg-[#0A2342]',
      value: `₹${isVisible ? counts.revenue : 0}Cr+`,
      label: 'Revenue Generated',
      accent: true,
    },
    {
      icon: Award,
      iconColor: 'text-[#0A2342]',
      iconBg: 'bg-[#EAF2FB]',
      value: 'Since 2019',
      label: 'Trusted Growth Partner',
      accent: false,
    },
  ];

  return (
    <section ref={sectionRef} className="bg-white py-14 lg:py-18 border-y border-[#EAF2FB]">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">

        <div className="text-center mb-10">
          <p className="text-sm font-600 text-[#475569] uppercase tracking-widest">
            Trusted by Brands. Proven by Results.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 divide-y sm:divide-y-0 sm:divide-x divide-[#EAF2FB]">
          {metrics.map((m, i) => {
            const Icon = m.icon;
            return (
              <div
                key={i}
                className={`flex flex-col items-center text-center py-8 sm:px-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className={`w-11 h-11 ${m.iconBg} rounded-xl flex items-center justify-center mb-5`}>
                  <Icon size={20} className={m.iconColor} strokeWidth={1.8} />
                </div>
                <div className="text-4xl lg:text-5xl font-900 text-[#0A2342] leading-tight tracking-tight mb-1.5">
                  {m.value}
                </div>
                <div className="text-sm font-500 text-[#475569]">
                  {m.label}
                </div>
                {m.accent && (
                  <div className="mt-2.5 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C7E64B]"></span>
                    <span className="text-xs font-600 text-[#475569]">Profitable Revenue</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs font-400 text-[#94A3B8] mt-6">
          Some brands are under NDA and are not displayed publicly
        </p>
      </div>
    </section>
  );
}
