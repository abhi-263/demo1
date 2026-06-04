import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Search, 
  SlidersHorizontal, 
  LayoutGrid, 
  List, 
  Maximize2,
  Bookmark,
  Sparkles,
  Leaf,
  Globe,
  Award,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Send,
  BookOpen,
  ArrowRight,
  Heart
} from 'lucide-react';

export default function Catalogue({ 
  fabrics, 
  products, 
  categories, 
  onViewDetails,
  onSubmitInquiry 
}) {
  const [sectionOrder, setSectionOrder] = useState([
    'collections', 
    'showcase', 
    'inspiration', 
    'materials', 
    'story', 
    'contact'
  ]);

  useEffect(() => {
    const savedOrder = localStorage.getItem('shrija_homepage_sections');
    if (savedOrder) {
      try {
        setSectionOrder(JSON.parse(savedOrder));
      } catch (e) {
        console.error("Failed to parse section order", e);
      }
    }

    const handleSectionsUpdate = () => {
      const updated = localStorage.getItem('shrija_homepage_sections');
      if (updated) {
        try {
          setSectionOrder(JSON.parse(updated));
        } catch (e) {}
      }
    };
    window.addEventListener('shrija_sections_updated', handleSectionsUpdate);
    return () => window.removeEventListener('shrija_sections_updated', handleSectionsUpdate);
  }, []);

  // Section 2: Signature Collections
  const SignatureCollectionsSection = () => {
    // 6 unique collections, alternating layouts, custom animations, custom image frames
    const collectionsData = [
      {
        id: "col-gingham",
        name: "The Gingham Edit",
        title: "SAND DUST GINGHAM",
        desc: "Classic checks reimagined for high-end boutique summer attire. Woven from lightweight flax threads to represent relaxed seaside sophistication.",
        img: "/collection_gingham.png",
        align: "left",
        revealClass: "reveal-glide-left",
        details: "100% Belgian Linen • 160 GSM • Eco-dyed"
      },
      {
        id: "col-stripe",
        name: "Tailored Stripes",
        title: "COASTAL BLENDS",
        desc: "Precision pinstripes structured for lightweight blazers and clean structural draperies. A timeless weave pattern expressing architectural discipline.",
        img: "/collection_stripe.png",
        align: "right",
        revealClass: "reveal-glide-right",
        details: "50% Linen, 50% Cotton • 200 GSM • Coastal Loom"
      },
      {
        id: "col-cotton",
        name: "Egyptian Cotton",
        title: "THE SILK CHAPTER",
        desc: "Extra-long staple fibers combed and spun into an incredibly dense, brushed sateen weave. Exceptionally smooth to the skin, with a rich pearl-like luster.",
        img: "/fabric_cotton.png",
        align: "left",
        revealClass: "reveal-scale-up",
        details: "100% Organic Giza Cotton • 180 GSM • Satin Weave"
      },
      {
        id: "col-linen",
        name: "Pure Belgian Linen",
        title: "THE ATELIER SLUB",
        desc: "Heavy-weight organic flax left unbleached to showcase natural oatmeal tones and tactile slub threads. Grows softer and more textured with every wash cycle.",
        img: "/fabric_linen.png",
        align: "right",
        revealClass: "reveal-on-scroll",
        details: "100% Belgian Flax • 240 GSM • Natural Straw Hues"
      },
      {
        id: "col-kids",
        name: "Mint Soft Staples",
        title: "INFANT LUXURY",
        desc: "Hypoallergenic double-knit interlock fabric designed for maximum breathability. Dyed with natural, metal-free pigments for sensitive newborn skins.",
        img: "/collection_kids.png",
        align: "left",
        revealClass: "reveal-glide-left",
        details: "100% Organic Combed Knit • 160 GSM • Baby Certified"
      },
      {
        id: "col-sustainable",
        name: "Sustainable Raw Hemp",
        title: "CARBON-NEGATIVE WEAVES",
        desc: "A rustic, heavy-duty canvas woven from bamboo pulp and unbleached industrial hemp fibers. Promotes soil health and boasts a carbon-negative scoring.",
        img: "/collection_sustainable.png",
        align: "right",
        revealClass: "reveal-scale-up",
        details: "60% Hemp, 40% Bamboo • 280 GSM • Soil Certified"
      }
    ];

    return (
      <section className="py-12 md:py-24 space-y-16 md:space-y-32 bg-[#fdfbf7] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-10 md:mb-20 reveal-on-scroll">
            <span className="text-[10px] font-bold text-[#c5a850] uppercase tracking-widest block mb-2">Signature Releases</span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#3e2723] uppercase tracking-wide">The Atelier Series</h2>
            <div className="h-[1px] w-16 bg-[#c5a850] mx-auto mt-4" />
          </div>

          {collectionsData.map((col, idx) => (
            <div 
              key={col.id}
              className={`flex flex-col lg:flex-row items-center gap-6 md:gap-12 lg:gap-20 ${
                col.align === 'right' ? 'lg:flex-row-reverse' : ''
              } ${col.revealClass}`}
            >
              {/* Unique Image Frame Per Section */}
              <div className="w-full lg:w-1/2 relative group">
                {idx === 0 && (
                  /* Layout 1: Offset Borders */
                  <div className="relative p-4 border border-[#e8ded1] rounded-2xl">
                    <div className="absolute inset-0 bg-[#e8ded1]/30 rounded-2xl -translate-x-3 -translate-y-3 -z-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500" />
                    <div className="aspect-[4/3] rounded-xl overflow-hidden bg-zinc-100 shadow-md">
                      <img src={col.img} alt={col.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                  </div>
                )}

                {idx === 1 && (
                  /* Layout 2: Overlapping Double Frame */
                  <div className="relative flex justify-center">
                    <div className="w-[85%] aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-[#e8ded1] z-10">
                      <img src={col.img} alt={col.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute right-0 bottom-[-20px] w-[35%] aspect-square rounded-2xl overflow-hidden border-2 border-white shadow-2xl z-20 hidden md:block">
                      <img src="/fabric_cotton_navy.png" alt="Detail weave close-up" className="w-full h-full object-cover" />
                    </div>
                  </div>
                )}

                {idx === 2 && (
                  /* Layout 3: Floating Card Overlay */
                  <div className="relative rounded-3xl overflow-hidden bg-cover bg-center shadow-xl border border-[#e8ded1] aspect-[16/10] max-w-xl mx-auto">
                    <img src={col.img} alt={col.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 bg-white/70 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[9px] uppercase tracking-widest font-bold border border-white/50 text-[#8d6e63]">
                      Lustrous Finish
                    </div>
                  </div>
                )}

                {idx === 3 && (
                  /* Layout 4: High-contrast Gold Line Splice */
                  <div className="relative">
                    <div className="absolute top-0 bottom-0 left-[-15px] w-[2px] bg-[#c5a850] hidden lg:block" />
                    <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg bg-[#faf8f5] p-3 border border-[#e8ded1]">
                      <img src={col.img} alt={col.name} className="w-full h-full object-cover rounded-2xl" />
                    </div>
                  </div>
                )}

                {idx === 4 && (
                  /* Layout 5: Soft Circular Styled Card */
                  <div className="relative max-w-md mx-auto aspect-square rounded-[40px] overflow-hidden shadow-lg border border-[#e8ded1] p-4 bg-white group-hover:rotate-1 transition-transform duration-500">
                    <img src={col.img} alt={col.name} className="w-full h-full object-cover rounded-[30px]" />
                  </div>
                )}

                {idx === 5 && (
                  /* Layout 6: Minimalist Wide Center Card */
                  <div className="relative group">
                    <div className="aspect-[16/10] rounded-2xl overflow-hidden shadow-lg border border-[#e8ded1]">
                      <img src={col.img} alt={col.name} className="w-full h-full object-cover brightness-[0.98] group-hover:brightness-100 transition-all duration-500" />
                    </div>
                    <div className="absolute bottom-4 right-4 bg-[#3e2723] text-white text-[9px] uppercase font-bold tracking-widest px-4 py-2 rounded-xl border border-white/10 flex items-center gap-1.5">
                      <Leaf className="h-3 w-3 text-[#c5a850]" />
                      Carbon Zero
                    </div>
                  </div>
                )}
              </div>

              {/* Unique Text Layouts */}
              <div className="w-full lg:w-1/2 text-left space-y-6">
                <span className="text-[10px] font-bold font-mono tracking-widest text-[#c5a850] uppercase block">
                  {col.title}
                </span>
                
                <h3 className="text-2xl md:text-3.5xl font-serif text-[#3e2723] tracking-wide">
                  {col.name}
                </h3>
                
                <p className="text-[#6d5c57] font-light text-sm leading-relaxed font-sans max-w-lg">
                  {col.desc}
                </p>

                <div className="pt-4 border-t border-[#e8ded1] max-w-xs text-xs font-mono text-[#8d6e63] font-bold">
                  {col.details}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  };

  // Section 3: Fabric Showcase (Horizontal scroll track with Magnifier zoom)
  const FabricShowcaseSection = () => {
    const scrollContainerRef = useRef(null);

    const handleMagnifierMouseMove = (e) => {
      const card = e.currentTarget;
      const img = card.querySelector('.magnifier-target');
      const lens = card.querySelector('.magnifier-lens');
      if (!img || !lens) return;

      const { left, top, width, height } = img.getBoundingClientRect();
      const x = e.clientX - left;
      const y = e.clientY - top;

      // Position magnifier (centered around cursor)
      lens.style.left = `${x - 70}px`;
      lens.style.top = `${y - 70}px`;

      // Zoom parameters
      const zoomFactor = 2.2;
      const bgX = (x / width) * 100;
      const bgY = (y / height) * 100;

      lens.style.backgroundImage = `url(${img.src})`;
      lens.style.backgroundSize = `${width * zoomFactor}px ${height * zoomFactor}px`;
      lens.style.backgroundPosition = `${bgX}% ${bgY}%`;
    };

    return (
      <section id="showcase-track" className="bg-[#faf8f5] border-t border-b border-[#e8ded1]/50 py-12 md:py-24 text-left">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-12 reveal-on-scroll">
            <div>
              <span className="text-[10px] font-bold text-[#c5a850] uppercase tracking-widest block mb-2">Visual Gallery</span>
              <h2 className="text-3xl md:text-4.5xl font-serif text-[#3e2723] uppercase tracking-wide">Interactive Fabric Showcase</h2>
              <p className="text-xs text-[#8d6e63] font-light mt-1 max-w-md font-sans">
                Browse fabric weave swatches. On desktop, hover over a fold swatch to activate the **Atelier Magnifier Lens**.
              </p>
            </div>
            
            <div className="hidden md:flex gap-3">
              <button 
                onClick={() => scrollContainerRef.current?.scrollBy({ left: -340, behavior: 'smooth' })}
                className="p-3 border border-[#e8ded1] rounded-xl hover:bg-white hover:border-[#c5a850] transition-colors"
                title="Scroll Left"
              >
                <ChevronLeft className="h-4 w-4 text-[#3e2723]" />
              </button>
              <button 
                onClick={() => scrollContainerRef.current?.scrollBy({ left: 340, behavior: 'smooth' })}
                className="p-3 border border-[#e8ded1] rounded-xl hover:bg-white hover:border-[#c5a850] transition-colors"
                title="Scroll Right"
              >
                <ChevronRight className="h-4 w-4 text-[#3e2723]" />
              </button>
            </div>
          </div>

          {/* Scrolling horizontal rack / Single column feed on mobile */}
          <div 
            ref={scrollContainerRef}
            className="grid grid-cols-1 md:flex md:gap-8 md:overflow-x-auto pb-4 md:pb-6 gap-6 md:gap-0 scroll-smooth"
          >
            {fabrics.map((fabric, idx) => (
              <div 
                key={fabric.id}
                onClick={() => onViewDetails(fabric, 'fabrics')}
                onMouseMove={handleMagnifierMouseMove}
                className="magnifier-container w-full md:w-80 md:flex-shrink-0 bg-white border border-[#e8ded1] rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-350 md:cursor-none group flex flex-col justify-between"
              >
                {/* Image and magnifier lens overlay */}
                <div className="zoom-container aspect-square bg-[#fcfbf7] flex items-center justify-center relative">
                  <img 
                    src={fabric.imageUrl} 
                    alt={fabric.fabricName} 
                    className="magnifier-target w-full h-full object-cover transition-opacity duration-300"
                    loading="lazy"
                  />
                  
                  {/* Magnifier Lens Element */}
                  <div className="magnifier-lens" />

                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-md text-[#3e2723] px-2.5 py-1 rounded text-[9px] font-bold border border-[#e8ded1] shadow-sm uppercase font-mono">
                      {fabric.fabricCode}
                    </span>
                  </div>

                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 backdrop-blur-md px-3.5 py-2 rounded-full shadow border border-[#e8ded1]">
                    <span className="text-[#3e2723] font-bold uppercase tracking-wider text-[8px] flex items-center gap-1">
                      <Maximize2 className="h-3 w-3 text-[#c5a850]" />
                      Double-Click Details
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-[9px] text-[#8d6e63] font-bold font-mono">
                    <span>COMPOSITION: {fabric.materialType}</span>
                    <span className="uppercase tracking-wider text-[#c5a850]">{fabric.pattern}</span>
                  </div>
                  
                  <h3 className="font-serif font-bold text-[#3e2723] text-xl group-hover:text-[#c5a850] transition-colors leading-tight">
                    {fabric.fabricName}
                  </h3>
                  
                  <p className="text-[#6d5c57] font-light text-xs line-clamp-2 leading-relaxed font-sans">
                    {fabric.description}
                  </p>

                  <div className="border-t border-[#e8ded1]/50 pt-3 flex items-center justify-between">
                    <span className="text-[10px] text-[#8d6e63] font-mono">Sustainability Score</span>
                    <span className="text-[10px] font-bold text-[#3e2723] font-mono">{fabric.sustainabilityScore || 90}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    );
  };

  // Section 4: Inspiration Gallery (Chic magazine grids)
  const InspirationGallerySection = () => {
    return (
      <section className="py-12 md:py-24 bg-[#fdfbf7] text-left">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-xl mx-auto mb-10 md:mb-16 reveal-on-scroll">
            <span className="text-[10px] font-bold text-[#c5a850] uppercase tracking-widest block mb-2">Editorial Drapes</span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#3e2723] uppercase tracking-wide">Inspiration Gallery</h2>
            <div className="h-[1px] w-16 bg-[#c5a850] mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-stretch">
            
            {/* Box 1 (5 columns) */}
            <div className="md:col-span-5 bg-white border border-[#e8ded1] rounded-3xl p-6 flex flex-col justify-between shadow-sm reveal-glide-left">
              <div className="space-y-4">
                <span className="text-[9px] font-mono tracking-widest text-[#c5a850] font-bold uppercase block">DESIGN COMPOSITION I</span>
                <h3 className="text-xl font-serif text-[#3e2723] font-bold leading-tight">Sustainable Home Drapery</h3>
                <p className="text-[#6d5c57] font-light text-xs leading-relaxed font-sans">
                  Behold how raw Belgian flax lines drape inside minimalist coastal spaces, providing a muted atmosphere and organic shadows.
                </p>
              </div>
              <div className="zoom-container aspect-16/10 rounded-2xl border border-[#e8ded1] mt-6 bg-[#faf8f5]">
                <img src="/inspiration_decor.png" alt="Linen home decor draping inspiration" className="zoom-image w-full h-full object-cover" />
              </div>
            </div>

            {/* Box 2 (7 columns) - Large Full block */}
            <div className="md:col-span-7 bg-[#faf8f5] border border-[#e8ded1] rounded-3xl p-6 flex flex-col md:flex-row gap-6 items-center shadow-sm reveal-glide-right">
              <div className="w-full md:w-1/2 aspect-square rounded-2xl overflow-hidden border border-[#e8ded1] bg-[#faf8f5]">
                <img src="/collection_kids.png" alt="Pastel combed kids wear fabric inspiration" className="w-full h-full object-cover" />
              </div>
              <div className="w-full md:w-1/2 text-left space-y-4">
                <span className="text-[9px] font-mono tracking-widest text-[#c5a850] font-bold uppercase block">DESIGN COMPOSITION II</span>
                <h3 className="text-xl font-serif text-[#3e2723] font-bold leading-tight">Boutique Kids Attire</h3>
                <p className="text-[#6d5c57] font-light text-xs leading-relaxed font-sans">
                  Designed for fragile infant envelopes. Combed organic knits ensure safety from toxins while keeping colors playful and soft.
                </p>
                <div className="h-[1px] w-12 bg-[#c5a850] pt-0.5" />
                <p className="text-[10px] text-[#8d6e63] font-mono italic">
                  "Quality starts from the yarn, ensuring children's skins breathe naturally."
                </p>
              </div>
            </div>

            {/* Box 3 (7 columns) */}
            <div className="md:col-span-7 bg-white border border-[#e8ded1] rounded-3xl p-6 flex flex-col md:flex-row-reverse gap-6 items-center shadow-sm reveal-glide-left">
              <div className="w-full md:w-1/2 aspect-[4/3] rounded-2xl overflow-hidden border border-[#e8ded1]">
                <img src="/inspiration_packaging.png" alt="Luxury retail box silk packaging inspiration" className="w-full h-full object-cover" />
              </div>
              <div className="w-full md:w-1/2 text-left space-y-4">
                <span className="text-[9px] font-mono tracking-widest text-[#c5a850] font-bold uppercase block">DESIGN COMPOSITION III</span>
                <h3 className="text-xl font-serif text-[#3e2723] font-bold leading-tight">Premium Retail Linings</h3>
                <p className="text-[#6d5c57] font-light text-xs leading-relaxed font-sans">
                  We supply Crimson Paisley mulberry silk rolls to top-tier fashion houses for custom box wrappers and inner suit bag linings.
                </p>
              </div>
            </div>

            {/* Box 4 (5 columns) */}
            <div className="md:col-span-5 bg-[#3e2723] text-[#fdfbf7] rounded-3xl p-8 flex flex-col justify-between shadow-lg reveal-glide-right relative overflow-hidden">
              <div className="absolute top-[-50px] right-[-50px] w-32 h-32 bg-[#c5a850]/10 rounded-full blur-2xl" />
              
              <div className="space-y-4 relative z-10">
                <span className="text-[9px] font-mono tracking-widest text-[#c5a850] font-bold uppercase block">BRAND VISION</span>
                <h3 className="text-2xl font-serif text-white leading-tight">Lookbook Inspiration</h3>
                <p className="text-zinc-300 font-light text-xs leading-relaxed font-sans">
                  "A creator's work is defined by the canvas they choose. We weave the canvas; you paint the legacy."
                </p>
              </div>

              <div className="pt-8 border-t border-white/10 flex items-center justify-between text-xs text-[#c5a850] font-mono font-bold mt-12">
                <span>ATELIER MILANO</span>
                <span>VOL. II</span>
              </div>
            </div>

          </div>

        </div>
      </section>
    );
  };

    // Section 5: Featured Materials (Floating layered panels)
  const FeaturedMaterialsSection = () => {
    return (
      <section className="py-12 md:py-24 bg-[#faf8f5] border-t border-b border-[#e8ded1]/50 text-left overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Descriptive text block */}
          <div className="lg:col-span-6 space-y-6 reveal-glide-left">
            <span className="text-[10px] font-bold text-[#c5a850] uppercase tracking-widest block mb-2">Technical Atelier</span>
            <h2 className="text-3xl md:text-4.5xl font-serif text-[#3e2723] uppercase tracking-wide leading-tight">Featured Raw Materials</h2>
            <p className="text-[#6d5c57] font-light text-sm leading-relaxed font-sans">
              Quality is a discipline. We select extra-long staple Egyptian Giza cottons and pure Belgian flaxes directly from registered farm cooperatives, preserving the integrity of raw fibers.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#e8ded1]">
              <div className="space-y-1">
                <h4 className="font-serif font-bold text-[#3e2723] text-sm">Giza Extra-Long Staple</h4>
                <p className="text-[#6d5c57] font-light text-xs font-sans leading-relaxed">Spun with clean, unbleached yarns to ensure tensile strength.</p>
              </div>
              <div className="space-y-1">
                <h4 className="font-serif font-bold text-[#3e2723] text-sm">Belgian Dew-Retting</h4>
                <p className="text-[#6d5c57] font-light text-xs font-sans leading-relaxed">Natural field retting separates bast fibers cleanly for organic slubs.</p>
              </div>
            </div>
          </div>

          {/* Floating layered panels mockup grid */}
          <div className="lg:col-span-6 relative h-[360px] md:h-[420px] flex items-center justify-center reveal-glide-right">
            
            {/* Card 1: Bottom Layer */}
            <div className="absolute w-44 sm:w-64 aspect-[3/4] bg-white border border-[#e8ded1] rounded-2xl shadow-md overflow-hidden -rotate-6 -translate-x-12 sm:-translate-x-20 -translate-y-4 sm:-translate-y-5 luxury-shimmer">
              <img src="/fabric_cotton.png" alt="Ivory Cotton weave folds" className="w-full h-32 sm:h-40 object-cover" />
              <div className="p-3 sm:p-4 space-y-1 text-left">
                <span className="text-[7px] sm:text-[8px] font-mono text-[#c5a850] font-bold uppercase">COMPOSITION I</span>
                <h4 className="font-serif font-bold text-[11px] sm:text-xs text-[#3e2723]">Raw Organic Cotton</h4>
                <p className="text-[9px] sm:text-[10px] text-[#6d5c57] font-light font-sans">100% Giza Cotton Weave</p>
              </div>
            </div>

            {/* Card 2: Middle Layer */}
            <div className="absolute w-44 sm:w-64 aspect-[3/4] bg-white border border-[#e8ded1] rounded-2xl shadow-xl overflow-hidden rotate-3 translate-x-9 sm:translate-x-16 translate-y-4 sm:translate-y-5 z-10 luxury-shimmer">
              <img src="/fabric_linen.png" alt="Oatmeal linen weave folds" className="w-full h-32 sm:h-40 object-cover" />
              <div className="p-3 sm:p-4 space-y-1 text-left">
                <span className="text-[7px] sm:text-[8px] font-mono text-[#c5a850] font-bold uppercase">COMPOSITION II</span>
                <h4 className="font-serif font-bold text-[11px] sm:text-xs text-[#3e2723]">dew-retted Flax</h4>
                <p className="text-[9px] sm:text-[10px] text-[#6d5c57] font-light font-sans">100% Organic Belgian Linen</p>
              </div>
            </div>

            {/* Card 3: Top Float Layer */}
            <div className="absolute w-40 sm:w-56 aspect-[3/4] bg-[#3e2723] text-[#fdfbf7] rounded-2xl shadow-2xl overflow-hidden -rotate-3 -translate-x-2 sm:-translate-x-2.5 translate-y-12 sm:translate-y-15 z-20 hover:scale-105 transition-transform duration-300">
              <div className="p-5 flex flex-col justify-between h-full">
                <div className="space-y-2">
                  <Award className="h-6 w-6 text-[#c5a850]" />
                  <h4 className="font-serif font-bold text-sm text-white">Atelier Standard Auditing</h4>
                </div>
                <p className="text-[10px] text-zinc-300 font-light leading-relaxed font-sans">
                  Every loom batch undergoes tensile and colorfast inspections under standard D65 illuminant conditions.
                </p>
                <span className="text-[8px] font-mono tracking-widest text-[#c5a850] uppercase">Guaranteed Quality</span>
              </div>
            </div>

          </div>

        </div>
      </section>
    );
  };

  // Section 6: Brand Story (Animated typography & editorial columns)
  const BrandStorySection = () => {
    return (
      <section className="py-16 md:py-32 bg-[#fdfbf7] text-left relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10 space-y-8 md:space-y-12">
          
          <div className="text-center reveal-on-scroll">
            <span className="text-[10px] font-bold text-[#c5a850] uppercase tracking-widest block mb-2">Our Heritage</span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#3e2723] tracking-wide uppercase">The Heritage of Looming</h2>
            <div className="h-[1px] w-24 bg-[#c5a850] mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-sm leading-relaxed text-[#6d5c57] font-light font-sans reveal-scale-up">
            <div className="space-y-4">
              <p>
                Founded on the values of tactile purity, **The Art of Premium Textiles** operates at the intersection of generational heritage and modern architectural fashion design. We believe that fabrics are not merely utilities, but raw canvases for storytelling.
              </p>
              <p>
                By sourcing flaxes from the Flanders region of Belgium and combed extra-long Egyptian cottons, we keep the carbon emission trail minimal while preserving natural luster and elasticity scores.
              </p>
            </div>
            <div className="space-y-6">
              <p>
                Our weavers preserve ancient dobby and jacquard techniques, splicing gold lurex threads and custom dyes under certified standards. We supply tailors, boutique labels, and architectural decorators who appreciate luxury, minimal aesthetics, and durability.
              </p>
              
              <div className="inline-flex items-center gap-3 text-xs text-[#3e2723] font-bold tracking-widest uppercase border-b border-[#c5a850] pb-1 cursor-pointer hover:text-[#c5a850] transition-colors">
                <span>Read Weave Archives</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>

          {/* Decorative loom details block */}
          <div className="pt-12 border-t border-[#e8ded1] grid grid-cols-3 gap-6 text-center reveal-on-scroll">
            <div>
              <p className="text-[10px] text-[#8d6e63] font-mono uppercase tracking-widest">Est.</p>
              <p className="text-2xl font-serif text-[#3e2723] font-bold mt-1">2026</p>
            </div>
            <div>
              <p className="text-[10px] text-[#8d6e63] font-mono uppercase tracking-widest">Loom Batches</p>
              <p className="text-2xl font-serif text-[#3e2723] font-bold mt-1">12 Spreads</p>
            </div>
            <div>
              <p className="text-[10px] text-[#8d6e63] font-mono uppercase tracking-widest">Ateliers Served</p>
              <p className="text-2xl font-serif text-[#3e2723] font-bold mt-1">500+</p>
            </div>
          </div>

        </div>
      </section>
    );
  };

  // Section 7: Contact & Inquiry Drawer (Premium styling)
  const ContactSection = () => {
    const [clientName, setClientName] = useState('');
    const [clientEmail, setClientEmail] = useState('');
    const [clientCompany, setClientCompany] = useState('');
    const [inquiryVolume, setInquiryVolume] = useState('');
    const [inquiryFabricCode, setInquiryFabricCode] = useState('');
    const [inquiryMessage, setInquiryMessage] = useState('');
    const [inquirySubmitted, setInquirySubmitted] = useState(false);

    const handleFormSubmit = (e) => {
      e.preventDefault();
      const orderData = {
        name: clientName,
        email: clientEmail,
        company: clientCompany,
        type: 'Atelier Brand Inquiry',
        requestedFabric: inquiryFabricCode || fabrics[0]?.fabricCode || 'General',
        volume: inquiryVolume || 'Sample requested',
        message: inquiryMessage
      };

      onSubmitInquiry(orderData);
      setInquirySubmitted(true);
      setTimeout(() => {
        setInquirySubmitted(false);
        setClientName('');
        setClientEmail('');
        setClientCompany('');
        setInquiryVolume('');
        setInquiryFabricCode('');
        setInquiryMessage('');
      }, 4000);
    };

    return (
      <section className="bg-[#faf8f5] border-t border-[#e8ded1]/50 py-12 md:py-24 text-left no-print">
        <div className="max-w-4xl mx-auto px-6 space-y-8 md:space-y-12">
          
          <div className="text-center reveal-on-scroll">
            <span className="text-[10px] font-bold text-[#c5a850] uppercase tracking-widest block mb-2">Atelier Inquiry</span>
            <h2 className="text-3xl md:text-4.5xl font-serif text-[#3e2723] uppercase tracking-wide">Submit Weave Brief</h2>
            <p className="text-xs text-[#8d6e63] font-light mt-1 max-w-sm mx-auto font-sans">
              Log sample fabric swatches requests, custom widths dyeing coordinates, or wholesale export briefs directly with our looms.
            </p>
          </div>

          <div className="bg-white border border-[#e8ded1] rounded-3xl p-4 sm:p-8 shadow-xl reveal-scale-up relative">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#c5a850] via-[#e8ded1] to-[#3e2723]" />
            
            {inquirySubmitted ? (
              <div className="py-16 text-center space-y-4 animate-slide-up-fade">
                <div className="p-4 bg-[#fdfbf7] w-fit mx-auto rounded-full border border-[#c5a850]/20 text-[#c5a850]">
                  <Sparkles className="h-10 w-10" />
                </div>
                <h4 className="text-2xl font-serif text-[#3e2723] font-bold">Brief Received</h4>
                <p className="text-[#6d5c57] text-xs font-light max-w-sm mx-auto font-sans">
                  Thank you. Your custom specifications have been registered with the Atelier Desk. An agent will review the request coordinates shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6 text-xs font-sans">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label className="block font-bold text-[#8d6e63] uppercase tracking-wider mb-2 font-mono text-[9px]">Full Name</label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. Charlotte Dupon"
                      className="w-full px-4 py-3 rounded-xl border border-[#e8ded1] focus:outline-none focus:ring-1 focus:ring-[#c5a850] focus:border-[#c5a850] bg-[#fdfbf7] text-xs"
                    />
                  </div>
                  
                  <div>
                    <label className="block font-bold text-[#8d6e63] uppercase tracking-wider mb-2 font-mono text-[9px]">Atelier Email</label>
                    <input
                      type="email"
                      required
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="e.g. charlotte@atelierparis.com"
                      className="w-full px-4 py-3 rounded-xl border border-[#e8ded1] focus:outline-none focus:ring-1 focus:ring-[#c5a850] focus:border-[#c5a850] bg-[#fdfbf7] text-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#8d6e63] uppercase tracking-wider mb-2 font-mono text-[9px]">Atelier / Company</label>
                    <input
                      type="text"
                      required
                      value={clientCompany}
                      onChange={(e) => setClientCompany(e.target.value)}
                      placeholder="e.g. Laurent Kids Paris"
                      className="w-full px-4 py-3 rounded-xl border border-[#e8ded1] focus:outline-none focus:ring-1 focus:ring-[#c5a850] focus:border-[#c5a850] bg-[#fdfbf7] text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-bold text-[#8d6e63] uppercase tracking-wider mb-2 font-mono text-[9px]">Select Weave SKU</label>
                    <select
                      value={inquiryFabricCode}
                      onChange={(e) => setInquiryFabricCode(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-[#e8ded1] focus:outline-none focus:ring-1 focus:ring-[#c5a850] focus:border-[#c5a850] bg-[#fdfbf7] text-xs cursor-pointer text-[#6d5c57]"
                    >
                      <option value="">Select Fabric Code</option>
                      {fabrics.map(f => (
                        <option key={f.fabricCode} value={f.fabricCode}>
                          {f.fabricCode} - {f.fabricName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-[#8d6e63] uppercase tracking-wider mb-2 font-mono text-[9px]">Required Yards</label>
                    <input
                      type="text"
                      required
                      value={inquiryVolume}
                      onChange={(e) => setInquiryVolume(e.target.value)}
                      placeholder="e.g. 500 yards"
                      className="w-full px-4 py-3 rounded-xl border border-[#e8ded1] focus:outline-none focus:ring-1 focus:ring-[#c5a850] focus:border-[#c5a850] bg-[#fdfbf7] text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-[#8d6e63] uppercase tracking-wider mb-2 font-mono text-[9px]">Weave Coordinates & Custom Specifications</label>
                  <textarea
                    rows="4"
                    required
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    placeholder="Specify warp/weft modifications, dye color coordinates, sample swatch requests, or logistical custom timeline..."
                    className="w-full px-4 py-3 rounded-xl border border-[#e8ded1] focus:outline-none focus:ring-1 focus:ring-[#c5a850] focus:border-[#c5a850] bg-[#fdfbf7] text-xs leading-relaxed"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="luxury-shimmer w-full bg-[#3e2723] hover:bg-[#543b35] text-white py-4 rounded-xl text-[10px] font-bold tracking-widest uppercase transition-all duration-300 shadow-md flex items-center justify-center gap-2"
                  >
                    <Send className="h-3.5 w-3.5 text-[#c5a850]" />
                    File Weave Brief
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </section>
    );
  };

  // Render sections in customized reordered sequence
  const renderSection = (sectionId) => {
    switch (sectionId) {
      case 'collections':
        return <SignatureCollectionsSection />;
      case 'showcase':
        return <FabricShowcaseSection />;
      case 'inspiration':
        return <InspirationGallerySection />;
      case 'materials':
        return <FeaturedMaterialsSection />;
      case 'story':
        return <BrandStorySection />;
      case 'contact':
        return <ContactSection />;
      default:
        return null;
    }
  };

  return (
    <div className="pb-1">
      {sectionOrder.map((sectionId) => (
        <React.Fragment key={sectionId}>
          {renderSection(sectionId)}
        </React.Fragment>
      ))}
    </div>
  );
}
