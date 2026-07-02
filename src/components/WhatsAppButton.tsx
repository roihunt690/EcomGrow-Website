import { MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';

export function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(true);
  const [position, setPosition] = useState({ bottom: 24, right: 24 });
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const footerHeight = getFooterHeight();
      const viewportHeight = window.innerHeight;
      const scrollTop = window.scrollY;
      const documentHeight = document.documentElement.scrollHeight;

      const elemBottom = scrollTop + viewportHeight + 100;
      const footerTop = documentHeight - footerHeight;

      if (elemBottom > footerTop) {
        const overlap = elemBottom - footerTop;
        setPosition({ bottom: 24 + overlap, right: 24 });
      } else {
        setPosition({ bottom: 24, right: 24 });
      }
    };

    const handleResize = () => {
      const footerHeight = getFooterHeight();
      if (window.innerHeight < 600) {
        setPosition({ bottom: 80, right: 16 });
      } else {
        setPosition({ bottom: 24, right: 24 });
      }
    };

    const getFooterHeight = () => {
      const footer = document.querySelector('footer');
      return footer ? footer.offsetHeight : 0;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    handleResize();
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const whatsappUrl = 'https://wa.me/919999358933?text=Hi%2C%20I%20need%20help%20with%20ecommerce%20growth.';

  return (
    <div
      className="fixed z-40 transition-all duration-300"
      style={{
        bottom: `${position.bottom}px`,
        right: `${position.right}px`,
      }}
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-200 active:scale-95"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        aria-label="Chat with us on WhatsApp"
      >
        <MessageCircle size={24} className="text-white" />

        {showTooltip && (
          <div className="absolute bottom-full right-0 mb-3 px-3 py-2 bg-[#1A2E3F] text-white text-sm font-600 rounded-lg whitespace-nowrap shadow-lg pointer-events-none">
            Chat on WhatsApp
            <div className="absolute top-full right-4 w-2 h-2 bg-[#1A2E3F] transform rotate-45" />
          </div>
        )}
      </a>
    </div>
  );
}
