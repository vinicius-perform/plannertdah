import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="space-y-4 w-full max-w-3xl mx-auto">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className="bg-white border-2 border-orange-100 rounded-2xl overflow-hidden transition-all duration-300 hover:border-primary/25 shadow-sm"
          >
            <button
              onClick={() => toggle(index)}
              className="w-full text-left p-5 flex justify-between items-center gap-4 focus:outline-none cursor-pointer select-none"
            >
              <span className="font-bold text-brand-slate text-sm md:text-base pr-4">
                {item.question}
              </span>
              <span
                className={`w-8 h-8 rounded-full bg-orange-50 text-primary flex items-center justify-center font-bold text-lg transition-transform duration-300 shrink-0 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>

            <div
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? "grid-rows-[1fr] border-t border-orange-50" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="p-5 text-sm md:text-base text-gray-600 leading-relaxed bg-brand-creme/30">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
