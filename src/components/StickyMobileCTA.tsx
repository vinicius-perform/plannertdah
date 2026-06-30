import { useState, useEffect } from "react";

export default function StickyMobileCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      
      if (totalHeight > 0) {
        const scrollPercent = scrollY / totalHeight;
        setIsVisible(scrollPercent > 0.3);
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Initial check
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-orange-100 p-4 shadow-2xl z-50 flex items-center justify-between gap-4 md:hidden animate-fade-in-up">
      <div className="flex flex-col">
        <span className="text-[10px] uppercase tracking-wider font-extrabold text-gray-400">
          Acceso inmediato
        </span>
        <div className="flex items-center gap-1.5">
          <span className="text-lg font-black text-brand-slate">US$ 9,90</span>
        </div>
      </div>
      <a
        href="#pricing-section"
        className="flex-1 bg-primary text-white font-extrabold text-sm py-3 px-4 rounded-xl shadow-lg shadow-orange-500/20 active:scale-95 transition-all text-center"
      >
        Elegir mi plan →
      </a>
    </div>
  );
}
