import { ArrowRight, TrendingUp, ShoppingBag, BarChart2, CheckCircle } from 'lucide-react';
import { Link } from '../router';

export function HeroSection() {
  return (
    <section
      className="relative pt-28 pb-20 lg:pt-40 lg:pb-28 overflow-hidden"
      style={{ background: '#EEF4FA' }}
    >
      {/* ─── Layered premium background ─── */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">

        {/* 1. Base directional wash: warm off-white (left) → cool tinted (right) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(112deg, #FAFBFC 0%, #F3F7FB 30%, #E6EFF8 58%, #D8E8F4 80%, #CCE0F0 100%)',
          }}
        />

        {/* 2. Left luminous zone — pulls the headline forward */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 72% 100% at 5% 42%, rgba(252,253,254,1) 0%, rgba(245,249,253,0.72) 38%, transparent 65%)',
          }}
        />

        {/* 3. Right cool depth zone — makes form column feel atmospheric */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 90% at 96% 48%, rgba(204,224,240,0.72) 0%, rgba(214,232,244,0.45) 42%, transparent 68%)',
          }}
        />

        {/* 4. Centre-top soft light leak — cinematic depth */}
        <div
          className="absolute"
          style={{
            top: '-120px',
            left: '38%',
            width: '480px',
            height: '420px',
            background:
              'radial-gradient(circle, rgba(234,242,251,0.60) 0%, transparent 70%)',
            filter: 'blur(72px)',
            transform: 'translateX(-50%)',
          }}
        />

        {/* 5. Top-right deep orb — sits behind form card */}
        <div
          className="absolute"
          style={{
            top: '-80px',
            right: '-60px',
            width: '520px',
            height: '520px',
            background:
              'radial-gradient(circle, rgba(196,218,238,0.80) 0%, rgba(214,232,244,0.48) 50%, transparent 72%)',
            filter: 'blur(56px)',
          }}
        />

        {/* 6. Bottom-left grounding orb */}
        <div
          className="absolute"
          style={{
            bottom: '-80px',
            left: '-60px',
            width: '400px',
            height: '400px',
            background:
              'radial-gradient(circle, rgba(220,234,246,0.55) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />

        {/* 7. Bottom fade — section floor */}
        <div
          className="absolute bottom-0 left-0 right-0"
          style={{
            height: '120px',
            background:
              'linear-gradient(to top, rgba(210,228,242,0.38) 0%, transparent 100%)',
          }}
        />

        {/* 8. Top edge hairline */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              'linear-gradient(to right, transparent 0%, rgba(170,196,218,0.80) 25%, rgba(170,196,218,0.80) 75%, transparent 100%)',
          }}
        />

        {/* 9. Bottom edge hairline */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{
            background:
              'linear-gradient(to right, transparent 0%, rgba(180,204,224,0.65) 30%, rgba(180,204,224,0.65) 70%, transparent 100%)',
          }}
        />
      </div>

      {/* ─── Content ─── */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ─── Left column ─── */}
          <div className="animate-fade-in">

            {/* Trust pill */}
            <div
              className="inline-flex items-center gap-2.5 rounded-full px-4 py-[9px] mb-9"
              style={{
                background: 'rgba(255,255,255,0.96)',
                border: '1px solid rgba(168,196,220,0.75)',
                boxShadow:
                  '0 1px 2px rgba(10,35,66,0.05), 0 3px 12px rgba(10,35,66,0.08)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <span className="relative flex h-[7px] w-[7px] shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C7E64B] opacity-50" />
                <span className="relative inline-flex h-[7px] w-[7px] rounded-full bg-[#C7E64B]" />
              </span>
              <span
                className="text-[11px] font-semibold text-[#0A2342] tracking-[0.04em]"
                style={{ fontFeatureSettings: '"tnum"' }}
              >
                Founded 2019&nbsp;&nbsp;·&nbsp;&nbsp;200+ Brands&nbsp;&nbsp;·&nbsp;&nbsp;₹500Cr+ Revenue
              </span>
            </div>

            {/* Headline */}
            <h1
              className="hero-title text-[#0A2342] mb-6 animate-fade-in"
              style={{
                fontSize: 'clamp(2.2rem, 4.2vw, 3.4rem)',
                lineHeight: '1.13',
                letterSpacing: '-0.025em',
              }}
            >
              Ecommerce Growth Agency{' '}
              <span className="relative inline">
                <span className="relative z-10">for Profitable D2C</span>
                <span
                  className="absolute left-0 right-0 -z-0"
                  style={{
                    bottom: '2px',
                    height: '7px',
                    background:
                      'linear-gradient(90deg, transparent 0%, rgba(199,230,75,0.28) 12%, rgba(199,230,75,0.40) 50%, rgba(199,230,75,0.28) 88%, transparent 100%)',
                    borderRadius: '4px',
                  }}
                />
              </span>
              {' '}&amp; Marketplace Brands
            </h1>

            {/* Sub-heading */}
            <p
              className="text-[#475569] mb-9 leading-relaxed max-w-[520px] animate-fade-in-delayed"
              style={{ fontSize: 'clamp(1rem, 1.6vw, 1.125rem)', fontWeight: 400 }}
            >
              Scale across Amazon, Flipkart, Meta, and Google while protecting
              contribution margins and building sustainable unit economics.
            </p>

            {/* CTA row */}
            <div className="flex flex-col sm:flex-row gap-3.5 mb-11 animate-fade-in-delayed-2">
              <Link href="/contact">
                <button
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-white font-bold text-sm px-8 py-[14px] rounded-xl transition-all duration-200 active:scale-[0.98]"
                  style={{
                    background: 'linear-gradient(155deg, #0C2848 0%, #06172B 100%)',
                    boxShadow:
                      '0 1px 2px rgba(10,35,66,0.12), 0 4px 14px rgba(10,35,66,0.26), 0 12px 28px rgba(10,35,66,0.16), inset 0 1px 0 rgba(255,255,255,0.08)',
                    letterSpacing: '0.01em',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.boxShadow =
                      '0 1px 2px rgba(10,35,66,0.14), 0 6px 18px rgba(10,35,66,0.30), 0 16px 36px rgba(10,35,66,0.20), inset 0 1px 0 rgba(255,255,255,0.08)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.boxShadow =
                      '0 1px 2px rgba(10,35,66,0.12), 0 4px 14px rgba(10,35,66,0.26), 0 12px 28px rgba(10,35,66,0.16), inset 0 1px 0 rgba(255,255,255,0.08)';
                  }}
                >
                  Book Strategy Call
                  <ArrowRight size={14} strokeWidth={2.5} />
                </button>
              </Link>

              <Link href="/portfolio">
                <button
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-[#0A2342] font-semibold text-sm px-7 py-[14px] rounded-xl transition-all duration-200"
                  style={{
                    background: 'rgba(255,255,255,0.82)',
                    border: '1px solid rgba(160,192,218,0.80)',
                    boxShadow:
                      '0 1px 2px rgba(10,35,66,0.05), 0 3px 10px rgba(10,35,66,0.07)',
                    backdropFilter: 'blur(8px)',
                    letterSpacing: '0.005em',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.97)';
                    e.currentTarget.style.boxShadow =
                      '0 2px 4px rgba(10,35,66,0.07), 0 6px 16px rgba(10,35,66,0.10)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.82)';
                    e.currentTarget.style.boxShadow =
                      '0 1px 2px rgba(10,35,66,0.05), 0 3px 10px rgba(10,35,66,0.07)';
                  }}
                >
                  View Case Studies
                  <ArrowRight size={14} strokeWidth={2} style={{ color: '#7A9AB5' }} />
                </button>
              </Link>
            </div>

            {/* Proof chips */}
            <div className="flex flex-col sm:flex-row gap-2.5 animate-fade-in-delayed-2">
              {[
                {
                  icon: ShoppingBag,
                  label: '200+ Brands Scaled',
                  iconBg: 'linear-gradient(140deg, #E4EFF8 0%, #D2E4F2 100%)',
                  iconColor: '#0A2342',
                  featured: false,
                },
                {
                  icon: TrendingUp,
                  label: '₹500Cr+ Revenue Built',
                  iconBg: 'linear-gradient(140deg, #0C2848 0%, #06172B 100%)',
                  iconColor: '#C7E64B',
                  featured: true,
                },
                {
                  icon: BarChart2,
                  label: 'Margin-First Discipline',
                  iconBg: 'linear-gradient(140deg, #E4EFF8 0%, #D2E4F2 100%)',
                  iconColor: '#0A2342',
                  featured: false,
                },
              ].map((chip, i) => {
                const Icon = chip.icon;
                return (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 rounded-xl px-3.5 py-[11px] cursor-default"
                    style={{
                      background: chip.featured
                        ? 'rgba(255,255,255,0.96)'
                        : 'rgba(255,255,255,0.82)',
                      border: chip.featured
                        ? '1px solid rgba(140,182,214,0.70)'
                        : '1px solid rgba(168,198,222,0.60)',
                      boxShadow: chip.featured
                        ? '0 2px 4px rgba(10,35,66,0.06), 0 6px 18px rgba(10,35,66,0.10), 0 1px 0 rgba(255,255,255,0.9) inset'
                        : '0 1px 3px rgba(10,35,66,0.05), 0 3px 10px rgba(10,35,66,0.06)',
                      backdropFilter: 'blur(8px)',
                      transition: 'transform 180ms ease, box-shadow 180ms ease, background 180ms ease',
                    }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.transform = 'translateY(-2px)';
                      el.style.background = 'rgba(255,255,255,0.99)';
                      el.style.boxShadow =
                        '0 4px 8px rgba(10,35,66,0.08), 0 10px 24px rgba(10,35,66,0.11)';
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.transform = 'translateY(0)';
                      el.style.background = chip.featured
                        ? 'rgba(255,255,255,0.96)'
                        : 'rgba(255,255,255,0.82)';
                      el.style.boxShadow = chip.featured
                        ? '0 2px 4px rgba(10,35,66,0.06), 0 6px 18px rgba(10,35,66,0.10), 0 1px 0 rgba(255,255,255,0.9) inset'
                        : '0 1px 3px rgba(10,35,66,0.05), 0 3px 10px rgba(10,35,66,0.06)';
                    }}
                  >
                    <span
                      className="w-7 h-7 rounded-[8px] flex items-center justify-center shrink-0"
                      style={{ background: chip.iconBg }}
                    >
                      <Icon size={13} style={{ color: chip.iconColor }} strokeWidth={2} />
                    </span>
                    <span
                      className="text-[#0A2342] text-[12px] leading-none"
                      style={{ fontWeight: chip.featured ? 700 : 600 }}
                    >
                      {chip.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ─── Right column — form card ─── */}
          <div className="lg:ml-6 animate-fade-in-delayed">
            <div
              className="relative rounded-[20px] p-7 sm:p-9 sticky top-24"
              style={{
                background: '#FFFFFF',
                border: '1px solid rgba(160,192,218,0.55)',
                boxShadow: [
                  '0 1px 2px rgba(10,35,66,0.04)',
                  '0 4px 10px rgba(10,35,66,0.06)',
                  '0 12px 32px rgba(10,35,66,0.09)',
                  '0 32px 64px rgba(10,35,66,0.07)',
                  '0 60px 100px rgba(10,35,66,0.05)',
                  'inset 0 1px 0 rgba(255,255,255,1)',
                ].join(', '),
              }}
            >

              {/* Top lime accent bar */}
              <div
                className="absolute top-0 left-[15%] right-[15%] h-[2px] rounded-b-full"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(199,230,75,0.50) 25%, rgba(199,230,75,0.70) 50%, rgba(199,230,75,0.50) 75%, transparent 100%)',
                }}
              />

              {/* Subtle inner top sheen */}
              <div
                className="absolute top-0 left-0 right-0 h-24 rounded-t-[20px] pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to bottom, rgba(230,240,250,0.14) 0%, transparent 100%)',
                }}
              />

              {/* Card header */}
              <div className="mb-7">
                <div className="flex items-center gap-[7px] mb-3">
                  <span
                    style={{
                      display: 'inline-block',
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: '#C7E64B',
                      boxShadow: '0 0 0 3px rgba(199,230,75,0.20)',
                    }}
                  />
                  <span
                    className="text-[#5A6A7A]"
                    style={{
                      fontSize: '10px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.13em',
                    }}
                  >
                    Free Audit
                  </span>
                </div>
                <h2
                  className="text-[#0A2342] mb-2 leading-tight"
                  style={{ fontSize: '1.2rem', fontWeight: 800, letterSpacing: '-0.015em' }}
                >
                  Get Your Free Growth Audit
                </h2>
                <p
                  className="text-[#5A6A7A] leading-relaxed"
                  style={{ fontSize: '13.5px' }}
                >
                  Our experts analyze your ecommerce opportunity and share actionable
                  insights within 24 hours.
                </p>
              </div>

              {/* Form fields */}
              <form className="space-y-[14px]">
                {[
                  { label: 'Name', type: 'text', placeholder: 'Your name' },
                  { label: 'Phone / WhatsApp', type: 'tel', placeholder: '+91 9876543210' },
                  { label: 'Website or Brand Name', type: 'text', placeholder: 'yourstore.com or Brand Name' },
                ].map((field) => (
                  <div key={field.label}>
                    <label
                      className="block text-[#2D3E50] mb-[6px]"
                      style={{ fontSize: '11.5px', fontWeight: 600, letterSpacing: '0.02em' }}
                    >
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      className="w-full rounded-xl text-[#0F172A] placeholder-[#94A3B8] transition-all duration-200 focus:outline-none"
                      style={{
                        padding: '11px 16px',
                        fontSize: '13.5px',
                        background: '#F7FAFD',
                        border: '1px solid #D4DFE9',
                        lineHeight: '1',
                      }}
                      onFocus={e => {
                        e.currentTarget.style.background = '#ffffff';
                        e.currentTarget.style.border = '1px solid #0A2342';
                        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(10,35,66,0.07)';
                      }}
                      onBlur={e => {
                        e.currentTarget.style.background = '#F7FAFD';
                        e.currentTarget.style.border = '1px solid #D4DFE9';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                ))}

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full text-white flex items-center justify-center gap-2 rounded-xl transition-all duration-200 active:scale-[0.99]"
                  style={{
                    marginTop: '4px',
                    padding: '13px 0',
                    fontSize: '13.5px',
                    fontWeight: 700,
                    letterSpacing: '0.01em',
                    background: 'linear-gradient(155deg, #0C2848 0%, #06172B 100%)',
                    boxShadow:
                      '0 1px 2px rgba(10,35,66,0.12), 0 4px 12px rgba(10,35,66,0.22), 0 10px 24px rgba(10,35,66,0.15), inset 0 1px 0 rgba(255,255,255,0.07)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.boxShadow =
                      '0 1px 2px rgba(10,35,66,0.14), 0 6px 16px rgba(10,35,66,0.28), 0 14px 32px rgba(10,35,66,0.18), inset 0 1px 0 rgba(255,255,255,0.07)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.boxShadow =
                      '0 1px 2px rgba(10,35,66,0.12), 0 4px 12px rgba(10,35,66,0.22), 0 10px 24px rgba(10,35,66,0.15), inset 0 1px 0 rgba(255,255,255,0.07)';
                  }}
                >
                  Get Free Audit
                  <ArrowRight size={14} strokeWidth={2.5} />
                </button>
              </form>

              {/* Trust list */}
              <div
                className="mt-5 pt-5 space-y-[10px]"
                style={{ borderTop: '1px solid rgba(212,223,233,0.80)' }}
              >
                {[
                  'No commitment required',
                  'Response within 24 hours',
                  'Free growth insights & roadmap',
                ].map((t, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <span
                      className="flex items-center justify-center shrink-0"
                      style={{
                        width: '17px',
                        height: '17px',
                        borderRadius: '50%',
                        background: 'linear-gradient(140deg, #EDF4FB 0%, #E0EDF7 100%)',
                        border: '1px solid rgba(168,198,222,0.70)',
                      }}
                    >
                      <CheckCircle
                        size={9}
                        strokeWidth={2.5}
                        style={{ color: '#3A8A50' }}
                      />
                    </span>
                    <span
                      className="text-[#4A5E70]"
                      style={{ fontSize: '12px', fontWeight: 500 }}
                    >
                      {t}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
