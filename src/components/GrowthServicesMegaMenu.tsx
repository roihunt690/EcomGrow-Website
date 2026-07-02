import { ChevronDown } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Link } from '../router';

const marketplaceLinks = [
  { label: 'Amazon Ecommerce Growth', href: '/amazon-ecommerce-growth' },
  { label: 'Flipkart Ecommerce Growth', href: '/flipkart-ecommerce-growth' },
  { label: 'Myntra Ecommerce Growth', href: '/myntra-ecommerce-growth' },
  { label: 'Nykaa Ecommerce Growth', href: '/nykaa-ecommerce-growth' },
  { label: 'AJIO Ecommerce Growth', href: '/ajio-ecommerce-growth' },
  { label: 'Meesho Ecommerce Growth', href: '/meesho-ecommerce-growth' },
  { label: 'JioMart Ecommerce Growth', href: '/jiomart-ecommerce-growth' },
  { label: 'GeM Ecommerce Growth', href: '/gem-ecommerce-growth' },
];

const quickCommerceLinks = [
  { label: 'Blinkit Ecommerce Launch', href: '/blinkit-ecommerce-launch' },
  { label: 'Zepto Ecommerce Launch', href: '/zepto-ecommerce-launch' },
  { label: 'Swiggy Instamart Ecommerce Setup', href: '/swiggy-instamart-ecommerce-setup' },
  { label: 'BigBasket Ecommerce Setup', href: '/bigbasket-ecommerce-setup' },
  { label: 'Quick Commerce Ecommerce Management', href: '/quick-commerce-ecommerce-management' },
  { label: 'Quick Commerce Ecommerce Ads', href: '/quick-commerce-ecommerce-ads' },
];

const d2cAcquisitionLinks = [
  { label: 'Meta Ads for Ecommerce', href: '/meta-ads-for-ecommerce' },
  { label: 'Google Ads for Ecommerce', href: '/google-ads-for-ecommerce' },
];

const d2cConversionLinks = [
  { label: 'Ecommerce CRO', href: '/ecommerce-cro' },
  { label: 'Shopify Ecommerce Growth Strategy', href: '/shopify-ecommerce-growth-strategy' },
  { label: 'Ecommerce Creative and UGC Systems', href: '/ecommerce-creative-ugc' },
];

const d2cRetentionLinks = [
  { label: 'Ecommerce Email Automation', href: '/ecommerce-email-automation' },
  { label: 'Ecommerce WhatsApp Automation', href: '/ecommerce-whatsapp-automation' },
  { label: 'Ecommerce Retention Systems', href: '/ecommerce-retention-systems' },
];

function ServiceLink({ href, label, onClick }: { href: string; label: string; onClick?: () => void }) {
  return (
    <li>
      <a
        href={href}
        title={label}
        onClick={onClick}
        className="group flex items-center gap-2 py-1 text-[13px] text-[#3D5A73] hover:text-[#0B6FFF] transition-colors duration-150"
        style={{ transform: 'translateX(0)', transition: 'transform 150ms ease, color 150ms ease' }}
        onMouseEnter={e => (e.currentTarget.style.transform = 'translateX(2px)')}
        onMouseLeave={e => (e.currentTarget.style.transform = 'translateX(0)')}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1] group-hover:bg-[#0B6FFF] transition-colors duration-150 flex-shrink-0" />
        {label}
      </a>
    </li>
  );
}

function SubsectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="text-[10px] font-700 uppercase tracking-widest text-[#8CA9C0] mt-4 mb-1.5 first:mt-0">
      {children}
    </h4>
  );
}

interface MegaMenuPanelProps {
  onClose: () => void;
}

function MegaMenuPanel({ onClose }: MegaMenuPanelProps) {
  return (
    <div
      id="growth-services-menu"
      role="region"
      aria-label="Growth Services menu"
      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[860px] bg-white border border-[#E6ECF2] rounded-xl shadow-[0_16px_48px_rgba(11,31,51,0.14)] z-50 overflow-hidden mega-menu-enter"
      onMouseLeave={onClose}
    >
      <div className="grid grid-cols-3 divide-x divide-[#F0F4F8] p-7 pb-0">
        <div className="pr-6">
          <h3 className="text-[11px] font-700 uppercase tracking-widest text-[#0B6FFF] mb-1">
            Marketplace Ecommerce Growth
          </h3>
          <p className="text-[12px] text-[#8CA9C0] mb-4 leading-snug">
            Scale your brand across leading Ecommerce marketplaces.
          </p>
          <ul className="space-y-0.5">
            {marketplaceLinks.map(link => (
              <ServiceLink key={link.href} href={link.href} label={link.label} onClick={onClose} />
            ))}
          </ul>
        </div>

        <div className="px-6">
          <h3 className="text-[11px] font-700 uppercase tracking-widest text-[#0B6FFF] mb-1">
            Quick Commerce Ecommerce Growth
          </h3>
          <p className="text-[12px] text-[#8CA9C0] mb-4 leading-snug">
            Win the 10-minute delivery ecosystem with margin-first strategy.
          </p>
          <ul className="space-y-0.5">
            {quickCommerceLinks.map(link => (
              <ServiceLink key={link.href} href={link.href} label={link.label} onClick={onClose} />
            ))}
          </ul>
        </div>

        <div className="pl-6">
          <h3 className="text-[11px] font-700 uppercase tracking-widest text-[#0B6FFF] mb-1">
            D2C Ecommerce Growth
          </h3>
          <p className="text-[12px] text-[#8CA9C0] mb-4 leading-snug">
            Build predictable Ecommerce revenue with full-funnel systems.
          </p>

          <SubsectionHeading>Acquisition</SubsectionHeading>
          <ul className="space-y-0.5">
            {d2cAcquisitionLinks.map(link => (
              <ServiceLink key={link.href} href={link.href} label={link.label} onClick={onClose} />
            ))}
          </ul>

          <SubsectionHeading>Conversion</SubsectionHeading>
          <ul className="space-y-0.5">
            {d2cConversionLinks.map(link => (
              <ServiceLink key={link.href} href={link.href} label={link.label} onClick={onClose} />
            ))}
          </ul>

          <SubsectionHeading>Retention</SubsectionHeading>
          <ul className="space-y-0.5">
            {d2cRetentionLinks.map(link => (
              <ServiceLink key={link.href} href={link.href} label={link.label} onClick={onClose} />
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-7 my-4 pt-4 border-t border-[#F0F4F8] flex items-center justify-between">
        <span className="text-[13px] text-[#8CA9C0]">
          Not sure which Ecommerce service you need?
        </span>
        <a
          href="/contact"
          onClick={onClose}
          className="inline-flex items-center px-4 py-1.5 rounded-lg border border-[#0B6FFF]/30 text-[#0B6FFF] text-[12px] font-600 hover:bg-[#0B6FFF]/8 hover:border-[#0B6FFF]/50 transition-all duration-150"
        >
          Book a Strategy Call
        </a>
      </div>
    </div>
  );
}

export function GrowthServicesMegaMenu({ compact = false, isScrolled = false }: { compact?: boolean; isScrolled?: boolean }) {
  const [open, setOpen] = useState(false);
  const [attentionDone, setAttentionDone] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setAttentionDone(true), 6000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  function handleMouseEnter() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  }

  function handleMouseLeave() {
    closeTimer.current = setTimeout(() => setOpen(false), 80);
  }

  function handlePanelMouseEnter() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }

  return (
    <div
      className="relative flex-shrink-0"
      ref={ref}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="growth-services-menu"
        onClick={() => setOpen(prev => !prev)}
        className={`relative flex items-center gap-1 rounded-lg font-semibold whitespace-nowrap transition-all duration-300 ${compact ? 'px-2 py-1.5 text-[12px]' : 'px-2.5 py-1.5 text-[13px]'} ${
          isScrolled
            ? open
              ? 'text-white bg-white/10'
              : 'text-white hover:text-white/80 hover:bg-white/5'
            : open
            ? 'text-[#0B6FFF] bg-[#0B6FFF]/8'
            : 'text-[#0B1F33] hover:text-[#0B6FFF] hover:bg-[#0B6FFF]/5'
        } ${!attentionDone ? 'services-attention' : ''}`}
      >
        Growth Services
        <span className="inline-flex items-center px-1.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] text-[10px] font-semibold leading-none flex-shrink-0">
          Popular
        </span>
        <ChevronDown
          size={13}
          className={`transition-transform duration-200 flex-shrink-0 ${open ? 'rotate-180' : ''}`}
        />
        <span
          role="tooltip"
          className={`pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1.5 bg-[#0B1F33] text-white text-[11px] rounded-lg whitespace-nowrap z-50 transition-all duration-150 ${
            open ? 'opacity-0 invisible' : 'opacity-0 invisible group-hover:opacity-100 group-hover:visible'
          }`}
        >
          Explore all Ecommerce Growth Services
        </span>
      </button>

      {open && (
        <div onMouseEnter={handlePanelMouseEnter}>
          <MegaMenuPanel onClose={() => setOpen(false)} />
        </div>
      )}
    </div>
  );
}

export function GrowthServicesMobileAccordion({ onClose, isScrolled = false }: { onClose: () => void; isScrolled?: boolean }) {
  const [open, setOpen] = useState(false);

  const allSections = [
    {
      heading: 'Marketplace Ecommerce Growth',
      links: marketplaceLinks,
    },
    {
      heading: 'Quick Commerce Ecommerce Growth',
      links: quickCommerceLinks,
    },
    {
      heading: 'Acquisition',
      links: d2cAcquisitionLinks,
    },
    {
      heading: 'Conversion',
      links: d2cConversionLinks,
    },
    {
      heading: 'Retention',
      links: d2cRetentionLinks,
    },
  ];

  return (
    <div>
      <button
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen(prev => !prev)}
        className={`flex items-center justify-between w-full font-600 text-sm py-1 transition-colors ${isScrolled ? 'text-white hover:text-white/80' : 'text-[#0B1F33] hover:text-[#0B6FFF]'}`}
      >
        <span className="flex items-center gap-2">
          Growth Services
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-600 leading-none ${isScrolled ? 'bg-white/10 text-white/80' : 'bg-[#EFF6FF] text-[#1D4ED8]'}`}>
            Popular
          </span>
        </span>
        <ChevronDown size={14} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className={`mt-2 pl-3 border-l-2 space-y-4 animate-fade-in transition-colors ${isScrolled ? 'border-l-white/20' : 'border-l-[#0B6FFF]/20'}`}>
          {allSections.map(section => (
            <div key={section.heading}>
              <p className={`text-[10px] font-700 uppercase tracking-widest mb-2 transition-colors ${isScrolled ? 'text-white/60' : 'text-[#8CA9C0]'}`}>
                {section.heading}
              </p>
              <ul className="space-y-2">
                {section.links.map(link => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      title={link.label}
                      className={`text-xs transition-colors ${isScrolled ? 'text-white/70 hover:text-white' : 'text-[#3D5A73] hover:text-[#0B6FFF]'}`}
                      onClick={onClose}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
