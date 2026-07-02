import { Menu, X, ChevronDown, ExternalLink } from 'lucide-react';
import { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from '../router';
import { Button } from './Button';
import { GrowthServicesMegaMenu, GrowthServicesMobileAccordion } from './GrowthServicesMegaMenu';

const extraPages = [
  {
    group: 'Pillar & Framework Pages',
    links: [
      { label: 'Profitable D2C Growth India', href: '/guides/profitable-d2c-growth-india' },
      { label: 'Revenue Control Framework', href: '/revenue-control-framework' },
      { label: 'How to Get Myntra Barcode', href: '/how-to-get-myntra-barcode' },
    ],
  },
  {
    group: 'Industry Pages',
    links: [
      { label: 'D2C Fashion Marketing', href: '/industries/d2c-fashion-marketing' },
      { label: 'D2C Beauty Marketing', href: '/industries/d2c-beauty-marketing' },
      { label: 'D2C Food & Beverage Marketing', href: '/industries/d2c-food-beverage-marketing' },
      { label: 'D2C Electronics Marketing', href: '/industries/d2c-electronics-marketing' },
      { label: 'D2C Home Decor Marketing', href: '/industries/d2c-home-decor-marketing' },
    ],
  },
  {
    group: 'Marketplace Comparisons',
    links: [
      { label: 'Amazon vs Flipkart', href: '/marketplace-comparison/amazon-vs-flipkart' },
      { label: 'FBA vs Self-Fulfilled', href: '/marketplace-comparison/fba-vs-self-fulfilled' },
      { label: 'Marketplace vs Website', href: '/marketplace-comparison/marketplace-vs-website' },
    ],
  },
  {
    group: 'Blog Articles',
    links: [
      { label: 'How to Calculate Amazon Profit Margin', href: '/blog/how-to-calculate-amazon-profit-margin-india' },
      { label: 'Amazon FBA Fees India Guide', href: '/blog/amazon-fba-fees-india-complete-guide' },
      { label: 'D2C Brand Profitability India', href: '/blog/d2c-brand-profitability-india-guide' },
      { label: 'Flipkart Seller Fee Guide 2026', href: '/blog/flipkart-seller-fee-guide-2026' },
      { label: 'Amazon PPC Strategy India 2026', href: '/blog/amazon-ppc-strategy-india-2026' },
    ],
  },
];

const moreDropdownLinks = [
  { label: 'Contact', href: '/contact' },
  { label: 'D2C Fashion Marketing', href: '/industries/d2c-fashion-marketing' },
  { label: 'D2C Beauty Marketing', href: '/industries/d2c-beauty-marketing' },
  { label: 'D2C Food & Beverage', href: '/industries/d2c-food-beverage-marketing' },
  { label: 'D2C Electronics', href: '/industries/d2c-electronics-marketing' },
  { label: 'D2C Home Decor', href: '/industries/d2c-home-decor-marketing' },
];

function IndustryPagesDropdown({ onClose, isScrolled }: { onClose?: () => void; isScrolled: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="industry-pages-dropdown"
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-1 font-medium text-sm transition-colors whitespace-nowrap ${isScrolled ? 'text-white hover:text-white/80' : 'text-[#0A0A0A] hover:text-[#0B1F33]'}`}
      >
        <span>Industry Pages</span>
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 flex-shrink-0 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          id="industry-pages-dropdown"
          role="region"
          aria-label="Industry pages menu"
          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[680px] bg-white border border-[#E6ECF2] rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] z-50 overflow-hidden dropdown-enter"
        >
          <div className="px-4 py-3 bg-[#F0F6FF] border-b border-[#E6ECF2] flex items-center gap-2">
            <ExternalLink size={13} className="text-[#0B6FFF]" />
            <span className="text-xs font-semibold text-[#0B6FFF] uppercase tracking-wider">
              SEO Pages — Link these to your navigation as you build out the site
            </span>
          </div>
          <div className="grid grid-cols-2 gap-0 p-4">
            {extraPages.map((section) => (
              <div key={section.group} className="p-3">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#8CA9C0] mb-2.5">
                  {section.group}
                </p>
                <ul className="space-y-1.5">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-xs text-[#3D5A73] hover:text-[#0B6FFF] transition-colors flex items-center gap-1.5 group/link"
                        onClick={() => { setOpen(false); onClose?.(); }}
                      >
                        <span className="w-1 h-1 rounded-full bg-[#0B6FFF]/40 group-hover/link:bg-[#0B6FFF] transition-colors flex-shrink-0" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MoreDropdown({ isScrolled }: { isScrolled: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="more-dropdown-menu"
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-1 font-medium text-sm transition-colors whitespace-nowrap ${isScrolled ? 'text-white hover:text-white/80' : 'text-[#0A0A0A] hover:text-[#0B1F33]'}`}
      >
        <span>More</span>
        <ChevronDown
          size={13}
          className={`transition-transform duration-200 flex-shrink-0 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          id="more-dropdown-menu"
          role="region"
          aria-label="More navigation links"
          className="absolute top-full right-0 mt-2 w-52 bg-white border border-[#E6ECF2] rounded-xl shadow-[0_10px_32px_rgba(0,0,0,0.12)] z-50 overflow-hidden dropdown-enter"
        >
          <ul className="py-1.5">
            {moreDropdownLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block px-4 py-2 text-sm text-[#3D5A73] hover:text-[#0B6FFF] hover:bg-[#F0F6FF] transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileIndustryOpen, setMobileIndustryOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
    setMobileIndustryOpen(false);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 30);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#071a2f] border-b border-[#071a2f] shadow-lg'
          : 'bg-white/98 border-b border-[#E6ECF2] backdrop-blur-sm'
      }`}
      style={{
        boxShadow: isScrolled ? '0 6px 20px rgba(0,0,0,0.15)' : 'none'
      }}
    >
      <nav
        aria-label="Main navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6"
        style={{ paddingTop: '14px', paddingBottom: '14px' }}
      >
        {/* 3-zone header row */}
        <div className="flex items-center gap-4" style={{ minHeight: '44px' }}>

          {/* LEFT ZONE: Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex flex-col" aria-label="EcomGrow – Commerce Intelligence home">
              <span className={`text-lg font-extrabold leading-tight transition-colors duration-300 ${isScrolled ? 'text-white' : 'text-[#0B1F33]'}`}>EcomGrow</span>
              <span className={`text-[9px] tracking-widest uppercase font-semibold transition-colors duration-300 ${isScrolled ? 'text-[#B0C4D4]' : 'text-[#8CA9C0]'}`}>Commerce Intelligence</span>
            </Link>
          </div>

          {/* CENTER ZONE: Desktop full nav (1280+) */}
          <div
            className="hidden xl:flex flex-1 min-w-0 items-center justify-center"
            style={{ gap: '6px' }}
          >
            <Link
              href="/why-roi-hunt"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-medium text-[13px] transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                isScrolled
                  ? 'bg-white/10 border-white/30 text-white hover:bg-white/20 hover:border-white/40'
                  : 'bg-[#0B6FFF]/8 border-[#0B6FFF]/25 text-[#0B6FFF] hover:bg-[#0B6FFF]/15 hover:border-[#0B6FFF]/40'
              }`}
            >
              <span className="relative flex h-2 w-2 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0B6FFF] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0B6FFF]" />
              </span>
              Why EcomGrow
            </Link>
            <Link href="/calculators" className={`px-2.5 py-1.5 font-medium text-[13px] transition-colors whitespace-nowrap flex-shrink-0 rounded-lg ${isScrolled ? 'text-white hover:text-white/80 hover:bg-white/5' : 'text-[#0A0A0A] hover:text-[#0B1F33] hover:bg-[#F5F7FA]'}`}>
              Calculators
            </Link>
            <div className="flex-shrink-0">
              <GrowthServicesMegaMenu isScrolled={isScrolled} />
            </div>
            <Link href="/guides" className={`px-2.5 py-1.5 font-medium text-[13px] transition-colors whitespace-nowrap flex-shrink-0 rounded-lg ${isScrolled ? 'text-white hover:text-white/80 hover:bg-white/5' : 'text-[#0A0A0A] hover:text-[#0B1F33] hover:bg-[#F5F7FA]'}`}>
              Guides
            </Link>
            <Link href="/clients" className={`px-2.5 py-1.5 font-medium text-[13px] transition-colors whitespace-nowrap flex-shrink-0 rounded-lg ${isScrolled ? 'text-white hover:text-white/80 hover:bg-white/5' : 'text-[#0A0A0A] hover:text-[#0B1F33] hover:bg-[#F5F7FA]'}`}>
              Clients
            </Link>
            <Link href="/contact" className={`px-2.5 py-1.5 font-medium text-[13px] transition-colors whitespace-nowrap flex-shrink-0 rounded-lg ${isScrolled ? 'text-white hover:text-white/80 hover:bg-white/5' : 'text-[#0A0A0A] hover:text-[#0B1F33] hover:bg-[#F5F7FA]'}`}>
              Contact
            </Link>
            <div className="flex-shrink-0">
              <IndustryPagesDropdown isScrolled={isScrolled} />
            </div>
          </div>

          {/* CENTER ZONE: Compact nav (1024–1279) */}
          <div
            className="hidden lg:flex xl:hidden flex-1 min-w-0 items-center justify-center"
            style={{ gap: '4px' }}
          >
            <Link
              href="/why-roi-hunt"
              className={`inline-flex items-center gap-1.5 px-2 py-1.5 rounded-lg border font-medium text-[12px] transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                isScrolled
                  ? 'bg-white/10 border-white/30 text-white hover:bg-white/20 hover:border-white/40'
                  : 'bg-[#0B6FFF]/8 border-[#0B6FFF]/25 text-[#0B6FFF] hover:bg-[#0B6FFF]/15 hover:border-[#0B6FFF]/40'
              }`}
            >
              <span className="relative flex h-2 w-2 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0B6FFF] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0B6FFF]" />
              </span>
              Why EcomGrow
            </Link>
            <Link href="/calculators" className={`px-2 py-1.5 font-medium text-[12px] transition-colors whitespace-nowrap flex-shrink-0 rounded-lg ${isScrolled ? 'text-white hover:text-white/80 hover:bg-white/5' : 'text-[#0A0A0A] hover:text-[#0B1F33] hover:bg-[#F5F7FA]'}`}>
              Calculators
            </Link>
            <div className="flex-shrink-0">
              <GrowthServicesMegaMenu compact isScrolled={isScrolled} />
            </div>
            <Link href="/guides" className={`px-2 py-1.5 font-medium text-[12px] transition-colors whitespace-nowrap flex-shrink-0 rounded-lg ${isScrolled ? 'text-white hover:text-white/80 hover:bg-white/5' : 'text-[#0A0A0A] hover:text-[#0B1F33] hover:bg-[#F5F7FA]'}`}>
              Guides
            </Link>
            <Link href="/clients" className={`px-2 py-1.5 font-medium text-[12px] transition-colors whitespace-nowrap flex-shrink-0 rounded-lg ${isScrolled ? 'text-white hover:text-white/80 hover:bg-white/5' : 'text-[#0A0A0A] hover:text-[#0B1F33] hover:bg-[#F5F7FA]'}`}>
              Clients
            </Link>
            <div className="flex-shrink-0">
              <MoreDropdown isScrolled={isScrolled} />
            </div>
          </div>

          {/* RIGHT ZONE: CTA + hamburger */}
          <div className="flex-shrink-0 flex items-center gap-2 ml-auto">
            <div className="hidden lg:block">
              <Button
                onClick={() => window.location.href = '/contact'}
                style={{ whiteSpace: 'nowrap', flexShrink: 0 }}
              >
                Book Strategy Call
              </Button>
            </div>

            <button
              className={`lg:hidden flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${isScrolled ? 'text-white hover:bg-white/10' : 'text-[#0A0A0A] hover:bg-[#F5F7FA]'}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu"
            className={`lg:hidden mt-3 pb-4 flex flex-col gap-2 animate-fade-in transition-colors duration-300 ${
              isScrolled ? 'border-t border-white/10' : 'border-t border-[#E6ECF2]'
            } pt-3`}
          >
            <Link
              href="/why-roi-hunt"
              className="inline-flex items-center gap-2 px-3 py-2.5 rounded-lg bg-[#0B6FFF]/8 border border-[#0B6FFF]/25 text-[#0B6FFF] hover:bg-[#0B6FFF]/15 hover:border-[#0B6FFF]/40 font-medium text-sm transition-all duration-200"
              onClick={closeMobileMenu}
            >
              <span className="relative flex h-2 w-2 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0B6FFF] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0B6FFF]" />
              </span>
              Why EcomGrow
            </Link>
            <Link
              href="/calculators"
              className={`px-3 py-2.5 font-medium text-sm rounded-lg transition-colors ${isScrolled ? 'text-white hover:text-white/80 hover:bg-white/5' : 'text-[#0A0A0A] hover:text-[#0B1F33] hover:bg-[#F5F7FA]'}`}
              onClick={closeMobileMenu}
            >
              Calculators
            </Link>
            <div className="px-3 py-1">
              <GrowthServicesMobileAccordion onClose={closeMobileMenu} isScrolled={isScrolled} />
            </div>
            <Link
              href="/guides"
              className={`px-3 py-2.5 font-medium text-sm rounded-lg transition-colors ${isScrolled ? 'text-white hover:text-white/80 hover:bg-white/5' : 'text-[#0A0A0A] hover:text-[#0B1F33] hover:bg-[#F5F7FA]'}`}
              onClick={closeMobileMenu}
            >
              Guides
            </Link>
            <Link
              href="/clients"
              className={`px-3 py-2.5 font-medium text-sm rounded-lg transition-colors ${isScrolled ? 'text-white hover:text-white/80 hover:bg-white/5' : 'text-[#0A0A0A] hover:text-[#0B1F33] hover:bg-[#F5F7FA]'}`}
              onClick={closeMobileMenu}
            >
              Clients
            </Link>
            <Link
              href="/contact"
              className={`px-3 py-2.5 font-medium text-sm rounded-lg transition-colors ${isScrolled ? 'text-white hover:text-white/80 hover:bg-white/5' : 'text-[#0A0A0A] hover:text-[#0B1F33] hover:bg-[#F5F7FA]'}`}
              onClick={closeMobileMenu}
            >
              Contact
            </Link>

            <div className="px-3 py-1">
              <button
                onClick={() => setMobileIndustryOpen(!mobileIndustryOpen)}
                className={`flex items-center gap-1.5 font-medium text-sm py-1.5 transition-colors ${isScrolled ? 'text-white hover:text-white/80' : 'text-[#0A0A0A] hover:text-[#0B1F33]'}`}
                aria-expanded={mobileIndustryOpen}
              >
                Industry Pages
                <ChevronDown size={14} className={`transition-transform duration-200 flex-shrink-0 ${mobileIndustryOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileIndustryOpen && (
                <div className={`mt-2 pl-3 border-l-2 space-y-4 animate-fade-in transition-colors ${isScrolled ? 'border-l-white/20' : 'border-l-[#0B6FFF]/20'}`}>
                  {extraPages.map((section) => (
                    <div key={section.group}>
                      <p className={`text-[10px] font-bold uppercase tracking-widest mb-2 transition-colors ${isScrolled ? 'text-white/60' : 'text-[#8CA9C0]'}`}>
                        {section.group}
                      </p>
                      <ul className="space-y-2">
                        {section.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              className={`text-xs transition-colors ${isScrolled ? 'text-white/70 hover:text-white' : 'text-[#3D5A73] hover:text-[#0B6FFF]'}`}
                              onClick={closeMobileMenu}
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="px-3 pt-2">
              <Button onClick={() => { window.location.href = '/contact'; closeMobileMenu(); }}>
                Book Strategy Call
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
