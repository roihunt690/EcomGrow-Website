import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items: FAQItem[];
}

export function FAQ({ items }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={index} className="border border-[#E5E7EB] rounded-[12px] overflow-hidden">
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-[#F8FAFC] transition-colors"
          >
            <h3 className="text-lg font-semibold text-[#0B0B0C] pr-4">
              {item.question}
            </h3>
            {openIndex === index ? (
              <ChevronUp className="flex-shrink-0 text-[#0F172A]" size={20} />
            ) : (
              <ChevronDown className="flex-shrink-0 text-[#6B7280]" size={20} />
            )}
          </button>
          {openIndex === index && (
            <div className="px-6 pb-4 text-[#6B7280] leading-relaxed">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
