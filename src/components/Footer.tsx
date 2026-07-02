import { Link } from '../router';
import { Mail, Phone, Linkedin, Twitter, Facebook, Instagram, ChevronRight, ArrowUpRight, Shield, Award, TrendingUp, ExternalLink, Calculator } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0B1F33] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0D2A47]/60 via-[#0B1F33] to-[#071524] pointer-events-none"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#060F1A]/40 via-transparent to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 xl:gap-8">
          <div className="lg:col-span-3">
            <div className="flex flex-col mb-6">
              <span className="text-2xl font-800 tracking-tight text-white">EcomGrow</span>
              <span className="text-[11px] text-[#7EB8E8] tracking-widest uppercase font-600 mt-1">
                Commerce Intelligence Agency
              </span>
            </div>
            <p className="text-[#8BA3B8] text-sm leading-[1.75] mb-6 max-w-sm font-400">
              Your Partner in Profit-First Ecommerce Growth. Where Data Drives Profit.
            </p>
            <div className="text-xs text-[#566F85] leading-[1.8] mb-8 max-w-sm font-400">
              <p className="font-600 text-[#A8BFD0] mb-1">EcomGrow Pvt Ltd</p>
              <p>A-64, A Block, Second Floor</p>
              <p>Sector 63, Noida</p>
              <p>Uttar Pradesh 201309</p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/10 flex items-center justify-center">
                  <TrendingUp size={18} className="text-blue-400" />
                </div>
                <div>
                  <div className="text-xs text-[#566F85]">ROI Optimization</div>
                  <div className="text-sm font-semibold text-[#D4E4F0]">Data-Driven Results</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/10 flex items-center justify-center">
                  <Award size={18} className="text-emerald-400" />
                </div>
                <div>
                  <div className="text-xs text-[#566F85]">Trusted By</div>
                  <div className="text-sm font-semibold text-[#D4E4F0]">300+ eCommerce Brands</div>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <a
                href="tel:+919999358933"
                className="flex items-center gap-3 text-[#A8BFD0] hover:text-white transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 group-hover:bg-blue-500/20 group-hover:border-blue-500/20 flex items-center justify-center transition-all">
                  <Phone size={16} className="text-blue-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-[#566F85]">Call Us</span>
                  <span className="text-sm font-medium">+91 99993 58933</span>
                </div>
              </a>
              <a
                href="mailto:hello@ecomgrow.in"
                className="flex items-center gap-3 text-[#A8BFD0] hover:text-white transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 group-hover:bg-blue-500/20 group-hover:border-blue-500/20 flex items-center justify-center transition-all">
                  <Mail size={16} className="text-blue-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-[#566F85]">Email Us</span>
                  <span className="text-sm font-medium">hello@ecomgrow.in</span>
                </div>
              </a>
            </div>

            <div className="flex flex-col items-start gap-3">
              <span className="inline-block bg-[#113A63]/60 text-[#7EB8E8] text-[10px] font-600 tracking-[0.18em] uppercase px-3 py-1.5 rounded-full border border-[#1A4D7A]/50">
                Currently Accepting Followers
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://in.linkedin.com/company/roi-hunt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/5 hover:bg-blue-500/20 hover:border-blue-500/20 flex items-center justify-center transition-all duration-200 group"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} className="text-[#6B8FA8] group-hover:text-blue-400 transition-colors" />
                </a>
                <a
                  href="https://twitter.com/roihunt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/5 hover:bg-blue-400/20 hover:border-blue-400/20 flex items-center justify-center transition-all duration-200 group"
                  aria-label="Twitter"
                >
                  <Twitter size={18} className="text-[#6B8FA8] group-hover:text-blue-400 transition-colors" />
                </a>
                <a
                  href="https://facebook.com/roihunt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/5 hover:bg-blue-600/20 hover:border-blue-600/20 flex items-center justify-center transition-all duration-200 group"
                  aria-label="Facebook"
                >
                  <Facebook size={18} className="text-[#6B8FA8] group-hover:text-blue-500 transition-colors" />
                </a>
                <a
                  href="https://instagram.com/roihunt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/5 hover:bg-pink-500/20 hover:border-pink-500/20 flex items-center justify-center transition-all duration-200 group"
                  aria-label="Instagram"
                >
                  <Instagram size={18} className="text-[#6B8FA8] group-hover:text-pink-400 transition-colors" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-700 mb-5 text-[11px] uppercase tracking-[0.15em] text-[#7EB8E8]">Services</h3>
            <ul className="space-y-3.5">
              <li>
                <Link href="/services/profitability-audit" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-blue-500/60 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  Profitability Audits
                </Link>
              </li>
              <li>
                <Link href="/services/roi-optimization" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-blue-500/60 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  ROI Optimization
                </Link>
              </li>
              <li>
                <Link href="/services/marketplace-strategy" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-blue-500/60 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  Marketplace Strategy
                </Link>
              </li>
              <li>
                <Link href="/services/fee-analysis" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-blue-500/60 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  Fee Analysis
                </Link>
              </li>
              <li>
                <Link href="/services/consulting" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-blue-500/60 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  Strategic Consulting
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-700 mb-5 text-[11px] uppercase tracking-[0.15em] text-[#7EB8E8]">Comparison Tools</h3>
            <ul className="space-y-3.5 mb-5">
              <li>
                <Link href="/marketplace-comparison-tools" className="text-[#D4E4F0] hover:text-white text-sm transition-colors flex items-center gap-2 group font-600">
                  <ChevronRight size={13} className="text-emerald-400 group-hover:text-emerald-300 group-hover:translate-x-0.5 transition-all" />
                  Marketplace Comparison Tools
                </Link>
              </li>
              <li>
                <Link href="/marketplace-comparison-tools/amazon-vs-flipkart-profit-calculator" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-emerald-500/60 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                  Amazon vs Flipkart
                </Link>
              </li>
              <li>
                <Link href="/marketplace-comparison-tools/amazon-vs-meesho-profit-calculator" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-emerald-500/60 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                  Amazon vs Meesho
                </Link>
              </li>
              <li>
                <Link href="/marketplace-comparison-tools/fba-vs-easy-ship-profit-calculator" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-emerald-500/60 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                  FBA vs Easy Ship
                </Link>
              </li>
              <li>
                <Link href="/marketplace-comparison-tools/marketplace-vs-d2c-profit-calculator" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-emerald-500/60 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                  Marketplace vs D2C
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-700 mb-5 text-[11px] uppercase tracking-[0.15em] text-[#7EB8E8]">Free Tools</h3>
            <ul className="space-y-3.5 mb-5">
              <li>
                <Link href="/calculators/amazon-india-profit-calculator" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-emerald-500/60 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                  Amazon India Calculator
                </Link>
              </li>
              <li>
                <Link href="/calculators/flipkart-seller-fee-calculator" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-emerald-500/60 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                  Flipkart Fee Calculator
                </Link>
              </li>
              <li>
                <Link href="/calculators/meesho-profit-calculator" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-emerald-500/60 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                  Meesho Calculator
                </Link>
              </li>
              <li>
                <Link href="/calculators/amazon-global-calculator" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-emerald-500/60 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                  Amazon Global Calculator
                </Link>
              </li>
            </ul>
            <Link href="/calculators" className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 text-sm font-600 transition-colors">
              <Calculator size={13} />
              View All 19 Calculators
              <ArrowUpRight size={12} />
            </Link>
          </div>

          <div className="lg:col-span-1">
            <h3 className="font-700 mb-5 text-[11px] uppercase tracking-[0.15em] text-[#7EB8E8]">Quick Commerce</h3>
            <ul className="space-y-3.5 mb-6">
              <li>
                <Link href="/quick-commerce" className="text-[#D4E4F0] hover:text-white text-sm transition-colors flex items-center gap-2 group font-600">
                  <ChevronRight size={13} className="text-emerald-400 group-hover:text-emerald-300 group-hover:translate-x-0.5 transition-all" />
                  Quick Commerce Hub
                </Link>
              </li>
              <li>
                <Link href="/quick-commerce/blinkit" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-emerald-500/60 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                  Blinkit
                </Link>
              </li>
              <li>
                <Link href="/quick-commerce/zepto" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-emerald-500/60 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                  Zepto
                </Link>
              </li>
              <li>
                <Link href="/quick-commerce/swiggy-instamart" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-emerald-500/60 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                  Swiggy Instamart
                </Link>
              </li>
              <li>
                <Link href="/quick-commerce/flipkart-minutes" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-emerald-500/60 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                  Flipkart Minutes
                </Link>
              </li>
              <li>
                <Link href="/quick-commerce/amazon-now" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-emerald-500/60 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                  Amazon Now
                </Link>
              </li>
              <li>
                <Link href="/quick-commerce/jiomart" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-emerald-500/60 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                  JioMart
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h3 className="font-700 mb-5 text-[11px] uppercase tracking-[0.15em] text-[#7EB8E8]">Resources</h3>
            <ul className="space-y-3.5">
              <li>
                <Link href="/why-roi-hunt" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-blue-500/60 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  Why EcomGrow
                </Link>
              </li>
              <li>
                <Link href="/guides" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-blue-500/60 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  Guides & Tutorials
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-blue-500/60 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-blue-500/60 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/marketplace" className="text-[#D4E4F0] hover:text-white text-sm transition-colors flex items-center gap-2 group font-600">
                  <ChevronRight size={13} className="text-emerald-400 group-hover:text-emerald-300 group-hover:translate-x-0.5 transition-all" />
                  Marketplace Insights
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-blue-500/60 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-700 mb-5 text-[11px] uppercase tracking-[0.15em] text-[#7EB8E8]">Company</h3>
            <ul className="space-y-3.5 mb-6">
              <li>
                <Link href="/about" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-blue-500/60 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-blue-500/60 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-blue-500/60 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-blue-500/60 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/khushika" className="text-[#C8A96E] hover:text-[#D4C090] text-sm transition-colors flex items-center gap-2 group font-600">
                  <ExternalLink size={13} className="text-[#C8A96E]/60 group-hover:text-[#C8A96E] transition-all" />
                  Khushika Skincare
                </Link>
              </li>
            </ul>

            <h4 className="text-[10px] font-700 uppercase tracking-[0.18em] text-[#4A6478] mb-3.5">Legal</h4>
            <ul className="space-y-3.5 mb-6">
              <li>
                <Link href="/privacy" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-blue-500/60 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-blue-500/60 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cancellation-refund-policy" className="text-[#7A98AE] hover:text-[#D4E4F0] text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={13} className="text-blue-500/60 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                  Cancellation &amp; Refund Policy
                </Link>
              </li>
            </ul>

          </div>
        </div>

        <div className="border-t border-[#1A3348]/50 mb-10"></div>

        <div className="bg-gradient-to-r from-[#0F3156]/40 via-[#113A63]/20 to-[#0F3156]/40 rounded-xl p-8 mb-4 border border-[#1A4D7A]/25">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-700 mb-2 text-white">Book a Strategic Profitability Review</h3>
              <p className="text-[#8BA3B8] text-sm font-400 leading-relaxed">
                Discover margin leaks and optimization opportunities in your marketplace operations. Call now or schedule a session.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="tel:+919999358933"
                className="inline-flex items-center justify-center gap-2 bg-[#113A63] text-white px-6 py-3 rounded-lg font-600 text-sm hover:bg-[#0E2A4C] border border-[#1A4D7A]/40 hover:border-[#1A4D7A]/70 transition-all duration-200"
              >
                <Phone size={16} />
                Call Now
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#0B1F33] px-6 py-3 rounded-lg font-600 text-sm hover:bg-[#F0F6FC] transition-all duration-200"
              >
                Schedule Session
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        <div className="py-12 flex items-center justify-center">
          <p
            className="text-2xl sm:text-3xl lg:text-[2.6rem] font-bold text-center leading-[1.3] max-w-4xl"
            style={{
              background: 'linear-gradient(135deg, #2dd4bf 0%, #34d399 45%, #10b981 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 20px rgba(52, 211, 153, 0.28)) drop-shadow(0 0 40px rgba(45, 212, 191, 0.12))',
              letterSpacing: '0.03em',
            }}
          >
            Built for Brands That Care About Profit Not Just Traffic
          </p>
        </div>

        <div className="border-t border-[#1A3348]/50 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-6 text-xs text-[#5C7A8F] flex-wrap justify-center lg:justify-start">
              <div className="flex items-center gap-2">
                <Shield size={13} className="text-blue-400/80" />
                <span className="hover:text-[#8BA3B8] transition-colors cursor-default">Secure & Confidential</span>
              </div>
              <span className="hidden lg:inline text-[#2A3F52]">•</span>
              <span className="hover:text-[#8BA3B8] transition-colors cursor-default">
                Powered by EcomGrow
              </span>
              <span className="hidden lg:inline text-[#2A3F52]">•</span>
              <span className="hover:text-[#8BA3B8] transition-colors cursor-default">Trusted by 300+ Brands</span>
            </div>
            <div className="text-center lg:text-right">
              <p className="text-[#4A6478] text-xs">
                © {new Date().getFullYear()} EcomGrow Pvt Ltd. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
