import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export function StickyFloatingCTA() {
  const [isVisible, setIsVisible] = useState(true);
  const [hasWhatsApp, setHasWhatsApp] = useState(false);

  useEffect(() => {
    const checkWhatsAppButton = () => {
      const whatsappBtn = document.querySelector('[data-whatsapp-button]');
      setHasWhatsApp(!!whatsappBtn);
    };

    checkWhatsAppButton();
    window.addEventListener('load', checkWhatsAppButton);
    return () => window.removeEventListener('load', checkWhatsAppButton);
  }, []);

  const handleScroll = () => {
    const formElement = document.querySelector('[data-lead-form]');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <button
      onClick={handleScroll}
      className={`fixed bottom-6 right-6 z-30 bg-[#0B1F33] text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-full font-700 text-sm sm:text-base flex items-center gap-2 hover:bg-[#113A63] transition-all duration-300 transform hover:scale-105 shadow-lg ${
        hasWhatsApp ? 'md:bottom-24' : 'md:bottom-8'
      }`}
      title="Book Free Growth Audit"
      aria-label="Book Free Growth Audit"
    >
      <span className="hidden sm:inline">Book Free Audit</span>
      <span className="sm:hidden">Free Audit</span>
      <ArrowRight size={16} />
    </button>
  );
}
