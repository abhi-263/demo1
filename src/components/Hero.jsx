import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function Hero({ fabricCount, productCount, scrollToCatalogue }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [loaded, setLoaded] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    setLoaded(true);
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);

    const handleMouseMove = (e) => {
      // Only track mouse position on non-touch devices to optimize performance
      if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;
      const { clientWidth, clientHeight } = document.documentElement;
      const x = (e.clientX / clientWidth - 0.5) * 24; // max 12px shift
      const y = (e.clientY / clientHeight - 0.5) * 24;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const titleText = "THE ART OF PREMIUM TEXTILES";

  return (
    <div className="relative overflow-hidden bg-[#fdfbf7] text-[#3e2723] min-h-[90svh] lg:min-h-[95vh] flex items-center pt-8 sm:pt-16">
      
      {/* 1. Animated Morphing Fabric Shapes (Folds simulation) - Lightweight CSS */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="floating-fabric-1 top-[10%] left-[-10%]" />
        <div className="floating-fabric-2 bottom-[15%] right-[-10%]" />
      </div>

      {/* 2. Soft Light reflection overlay */}
      <div className="absolute inset-0 bg-[#fdfbf7]/50 pointer-events-none z-0" />

      {/* 3. Parallax Background Image layer with Cinematic soft zoom */}
      <div 
        className="absolute right-0 bottom-0 top-0 w-full lg:w-[50%] z-0 overflow-hidden pointer-events-none"
        style={{
          transform: (!isTouchDevice && loaded) ? `translate(${mousePos.x * -0.6}px, ${mousePos.y * -0.6}px)` : 'none',
          transition: 'transform 0.4s ease-out'
        }}
      >
        <div 
          className={`w-full h-full bg-cover bg-center bg-no-repeat opacity-35 lg:opacity-75 transition-transform duration-10000 ease-out ${
            loaded ? 'scale-105' : 'scale-100'
          }`}
          style={{ 
            backgroundImage: `url('/hero_banner.png')`,
            mixBlendMode: 'multiply'
          }}
        />
        {/* Gradients to fade edges cleanly on mobile and desktop */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#fdfbf7] via-[#fdfbf7]/90 lg:via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#fdfbf7] via-transparent to-[#fdfbf7]/30" />
      </div>

      {/* Hero Core Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center text-center lg:text-left">
        
        {/* Left column: copywriting */}
        <div 
          className="lg:col-span-7 space-y-6 sm:space-y-8 flex flex-col items-center lg:items-start"
          style={{
            transform: (!isTouchDevice && loaded) ? `translate(${mousePos.x * 0.4}px, ${mousePos.y * 0.4}px)` : 'none',
            transition: 'transform 0.3s ease-out'
          }}
        >
          {/* Animated Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#e8ded1]/50 border border-[#c5a850]/20 text-[#8d6e63] text-[9px] sm:text-[10px] font-bold uppercase tracking-widest animate-gold-pulse shadow-sm">
            <Sparkles className="h-3 w-3 text-[#c5a850]" />
            Atelier Exhibition 2026
          </div>
          
          {/* Luxury Text Reveal Heading */}
          <h1 className="text-[2.5rem] sm:text-5xl lg:text-7.5xl font-bold tracking-tight font-serif text-[#3e2723] leading-[1.1] lg:leading-[1.05] uppercase">
            {titleText.split(" ").map((word, wordIdx) => (
              <span key={wordIdx} className="inline-block mr-2 sm:mr-3 overflow-hidden py-1">
                {word.split("").map((char, charIdx) => (
                  <span 
                    key={charIdx} 
                    className="char-reveal"
                    style={{ animationDelay: `${(wordIdx * 3 + charIdx) * 0.04 + 0.2}s` }}
                  >
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          
          <p 
            className="text-[#6d5c57] text-sm sm:text-lg max-w-md lg:max-w-lg leading-relaxed font-light font-sans reveal-on-scroll is-visible"
            style={{ transitionDelay: '1.2s' }}
          >
            A curated collection of luxurious fabrics for discerning creators. Crafted with natural fibers, organic weaves, and rich tailoring details.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-2">
            <button
              onClick={scrollToCatalogue}
              className="luxury-shimmer group flex items-center gap-2 bg-[#3e2723] hover:bg-[#543b35] text-[#fdfbf7] px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl text-[9px] sm:text-[10px] font-bold uppercase tracking-widest transition-all duration-300 shadow-md shadow-amber-900/10 hover:shadow-lg active:scale-98"
            >
              Explore Selections
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform text-[#c5a850]" />
            </button>
          </div>
        </div>

        {/* Right column: luxury stats card / swipeable stats ribbon */}
        <div className="lg:col-span-5 lg:justify-self-end w-full max-w-lg">
          <div 
            className="w-full bg-white/45 backdrop-blur-md rounded-3xl border border-[#e8ded1] p-6 sm:p-8 flex lg:grid lg:grid-cols-2 gap-6 overflow-x-auto lg:overflow-visible no-scrollbar shadow-md lg:shadow-lg relative"
            style={{
              transform: (!isTouchDevice && loaded) ? `translate(${mousePos.x * -0.3}px, ${mousePos.y * -0.3}px)` : 'none',
              transition: 'transform 0.5s ease-out'
            }}
          >
            <div className="absolute -top-6 -right-6 h-28 w-28 bg-[#c5a850]/5 rounded-full blur-3xl pointer-events-none" />
            
            {/* Stat item 1 */}
            <div className="space-y-1 min-w-[120px] lg:min-w-0 flex-shrink-0 text-left">
              <p className="text-[#8d6e63] text-[9px] uppercase tracking-widest font-bold font-sans">Fabric Weaves</p>
              <p className="text-2xl sm:text-3xl font-serif text-[#3e2723] font-bold">{fabricCount || 6}</p>
              <p className="text-[#8d6e63]/70 text-[8px] sm:text-[9px] font-light font-sans">Exquisite textures</p>
            </div>

            {/* Stat item 2 */}
            <div className="space-y-1 min-w-[120px] lg:min-w-0 flex-shrink-0 text-left border-l border-[#e8ded1] pl-6">
              <p className="text-[#8d6e63] text-[9px] uppercase tracking-widest font-bold font-sans">Atelier Styles</p>
              <p className="text-2xl sm:text-3xl font-serif text-[#3e2723] font-bold">{productCount || 4}</p>
              <p className="text-[#8d6e63]/70 text-[8px] sm:text-[9px] font-light font-sans">Tailored garments</p>
            </div>

            {/* Stat item 3 */}
            <div className="space-y-1 min-w-[120px] lg:min-w-0 flex-shrink-0 text-left border-l lg:border-l-0 lg:border-t border-[#e8ded1] pl-6 lg:pl-0 lg:pt-6">
              <p className="text-[#8d6e63] text-[9px] uppercase tracking-widest font-bold font-sans">Global Delivery</p>
              <p className="text-lg sm:text-xl font-serif text-[#3e2723] font-bold">40+ Countries</p>
              <p className="text-[#8d6e63]/70 text-[8px] sm:text-[9px] font-light font-sans">Corporate logistics</p>
            </div>

            {/* Stat item 4 */}
            <div className="space-y-1 min-w-[120px] lg:min-w-0 flex-shrink-0 text-left border-l border-[#e8ded1] pl-6 lg:pt-6">
              <p className="text-[#8d6e63] text-[9px] uppercase tracking-widest font-bold font-sans">Sustainability</p>
              <p className="text-lg sm:text-xl font-serif text-[#3e2723] font-bold">100% Organic</p>
              <p className="text-[#8d6e63]/70 text-[8px] sm:text-[9px] font-light font-sans">Certified origin</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
