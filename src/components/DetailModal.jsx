import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Tag, 
  Layers, 
  Printer, 
  Download, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function DetailModal({ item, type, onClose, onSelectFabric, fabrics }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [zoomStyle, setZoomStyle] = useState({ transformOrigin: 'center', transform: 'scale(1)' });
  const [isExporting, setIsExporting] = useState(false);
  
  // Custom states for design variant select & animation
  const [customSelectedImage, setCustomSelectedImage] = useState(null);
  const [selectedDesignName, setSelectedDesignName] = useState(null);
  const [isSwapping, setIsSwapping] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const pdfRef = useRef(null);

  // Reset variant selections when item changes
  useEffect(() => {
    setCustomSelectedImage(null);
    setSelectedDesignName(null);
    setActiveImageIndex(0);
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, [item]);

  if (!item) return null;

  // Code / SKU variables
  const code = type === 'fabrics' ? item.fabricCode : item.productCode;
  const title = type === 'fabrics' ? item.fabricName : item.productName;
  const description = item.description;
  const category = item.category;

  // Fetch designs
  const designs = type === 'fabrics' 
    ? item.designs 
    : (fabrics?.find(f => f.fabricCode === item.fabricUsed)?.designs || []);

  // Images list
  const imageUrls = type === 'fabrics' 
    ? [item.imageUrl] 
    : (item.imageUrls && item.imageUrls.length > 0 ? item.imageUrls : ['/fabric_silk.png']);

  const activeImage = customSelectedImage || imageUrls[activeImageIndex] || '/fabric_silk.png';

  // Mouse move zoom magnifying effect
  const handleMouseMove = (e) => {
    if (isTouchDevice) return; // Disable hover zoom on touch screens to ensure smooth scrolling
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(2.2)'
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({
      transformOrigin: 'center',
      transform: 'scale(1)'
    });
  };

  // Switch preview with smooth transition
  const handleDesignSelect = (design) => {
    if (isSwapping) return;
    setIsSwapping(true);
    
    // Fade out and scale down image slightly (takes 180ms)
    setTimeout(() => {
      setCustomSelectedImage(design.image);
      setSelectedDesignName(design.name);
      setIsSwapping(false);
    }, 180);
  };

  const handleThumbnailClick = (index) => {
    setCustomSelectedImage(null);
    setSelectedDesignName(null);
    setActiveImageIndex(index);
  };

  // Export spec sheet as PDF
  const handleDownloadPDF = async () => {
    if (isExporting) return;
    setIsExporting(true);

    try {
      const element = pdfRef.current;
      // Temporarily hide buttons for clean capture
      const exportButtons = element.querySelectorAll('.modal-action-btn');
      exportButtons.forEach(btn => btn.style.display = 'none');

      const canvas = await html2canvas(element, {
        scale: 2, // high quality
        useCORS: true,
        backgroundColor: '#faf9f6'
      });

      exportButtons.forEach(btn => btn.style.display = '');

      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      
      const width = imgWidth * ratio;
      const height = imgHeight * ratio;
      const x = (pdfWidth - width) / 2;
      const y = (pdfHeight - height) / 2;

      pdf.addImage(imgData, 'JPEG', x, y, width, height);
      pdf.save(`Shrija_Collections_${code}.pdf`);
    } catch (error) {
      console.error("PDF generation failed:", error);
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
      {/* Modal Card wrapper */}
      <div 
        ref={pdfRef}
        className="relative bg-luxury-cream text-zinc-900 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-zinc-200/50 animate-slide-up-fade mobile-bottom-sheet"
      >
        
        {/* Header Ribbon / Controls (no-print) */}
        <div className="absolute top-4 right-4 z-10 flex items-center gap-2 no-print">
          <button
            onClick={handlePrint}
            className="modal-action-btn p-2.5 bg-white/95 rounded-full border border-zinc-200 text-zinc-600 hover:text-zinc-950 transition-colors shadow-sm active:scale-95"
            title="Print Spec Sheet"
          >
            <Printer className="h-4 w-4" />
          </button>
          
          <button
            onClick={handleDownloadPDF}
            disabled={isExporting}
            className="modal-action-btn p-2.5 bg-white/95 rounded-full border border-zinc-200 text-zinc-600 hover:text-zinc-950 transition-colors shadow-sm disabled:opacity-50 active:scale-95"
            title="Download PDF Sheet"
          >
            <Download className="h-4 w-4" />
          </button>

          <button
            onClick={onClose}
            className="p-3 sm:p-2.5 bg-zinc-900/90 rounded-full text-white hover:bg-zinc-900 transition-colors shadow-sm active:scale-95 flex items-center justify-center"
            title="Close"
          >
            <X className="h-5 w-5 sm:h-4 sm:w-4" />
          </button>
        </div>

        {/* Brand Header Banner for Print only */}
        <div className="hidden print:block border-b-2 border-brand-500 pb-4 mb-6 text-left">
          <h2 className="text-2xl font-bold font-serif tracking-widest text-zinc-900">
            SHRIJA COLLECTIONS
          </h2>
          <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-sans">
            Luxury Fabric & Textile Catalogue Specification Sheet
          </p>
        </div>

        {/* Modal Core Layout */}
        <div className="p-4 sm:p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          
          {/* Left Column: Image Viewer */}
          <div className="md:col-span-5 space-y-4">
            
            {/* Zoomable Image Container */}
            <div 
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="zoom-container overflow-hidden aspect-square bg-zinc-150 rounded-2xl border border-zinc-200 flex items-center justify-center md:cursor-zoom-in relative"
            >
              <img
                src={activeImage}
                alt={title}
                style={zoomStyle}
                className={`w-full h-full object-cover transition-all duration-200 ease-in-out ${
                  isSwapping ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
                }`}
              />
              
              {/* Premium overlay indicators (no-print) */}
              <div className="absolute bottom-4 right-4 bg-zinc-950/70 text-white/90 text-[9px] sm:text-[10px] px-2.5 py-1 rounded-full font-medium tracking-wide pointer-events-none no-print flex items-center gap-1.5 backdrop-blur-sm">
                <Sparkles className="h-3 w-3 text-brand-300" />
                {isTouchDevice ? 'Tap swatches below to view patterns' : 'Hover to magnify weave'}
              </div>
            </div>

            {/* Thumbnail Gallery (for products with multiple images) */}
            {imageUrls.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1 no-print">
                {imageUrls.map((url, index) => (
                  <button
                    key={index}
                    onClick={() => handleThumbnailClick(index)}
                    className={`h-16 w-20 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-colors ${
                      !customSelectedImage && activeImageIndex === index 
                        ? 'border-brand-500' 
                        : 'border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    <img 
                      src={url} 
                      alt={`${title} thumbnail ${index}`} 
                      className="w-full h-full object-cover" 
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Spec Specifications */}
          <div className="md:col-span-7 flex flex-col justify-between text-left space-y-6">
            <div className="space-y-4">
              
              {/* Category & Code badges */}
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 bg-zinc-100 text-zinc-700 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                  <Tag className="h-3 w-3 text-zinc-500" />
                  {category}
                </span>
                <span className="font-mono text-xs text-zinc-400 font-semibold bg-zinc-50 px-2.5 py-1 rounded border border-zinc-100">
                  {code}
                </span>
              </div>

              {/* Title (Appends selected pattern if selected) */}
              <h2 className="text-3xl font-bold font-serif text-zinc-900 leading-tight">
                {selectedDesignName ? (
                  <>
                    {title}
                    <span className="block text-lg md:text-xl text-brand-600 font-medium italic mt-1 font-sans">
                      Pattern: {selectedDesignName}
                    </span>
                  </>
                ) : title}
              </h2>

              {/* Stock Status Box */}
              <div className="pt-1.5 pb-2">
                <div className="inline-flex items-center gap-2">
                  <span className="text-sm text-zinc-500 font-light mr-1">Status:</span>
                  {item.quantity === 0 ? (
                    <span className="text-sm font-bold text-red-600 bg-red-50 border border-red-150 px-3 py-1 rounded-full">
                      OUT OF STOCK
                    </span>
                  ) : item.quantity < (type === 'fabrics' ? 15 : 10) ? (
                    <span className="text-sm font-bold text-amber-600 bg-amber-50 border border-amber-150 px-3 py-1 rounded-full animate-pulse">
                      LOW STOCK ({item.quantity} available)
                    </span>
                  ) : (
                    <span className="text-sm font-bold text-emerald-600 bg-emerald-50 border border-emerald-150 px-3 py-1 rounded-full">
                      IN STOCK ({item.quantity} available)
                    </span>
                  )}
                </div>
              </div>

              {/* Details table / grid */}
              <div className="border-t border-b border-zinc-200 py-4 grid grid-cols-2 gap-y-4 gap-x-6 text-sm">
                {type === 'fabrics' ? (
                  <>
                    <div>
                      <span className="block text-zinc-400 text-xs uppercase font-semibold font-sans tracking-wide">Material composition</span>
                      <span className="font-semibold text-zinc-800 text-base">{item.materialType}</span>
                    </div>
                    <div>
                      <span className="block text-zinc-400 text-xs uppercase font-semibold font-sans tracking-wide">Weave Pattern</span>
                      <span className="font-semibold text-zinc-800 text-base">{item.pattern || 'Solid'}</span>
                    </div>
                    <div>
                      <span className="block text-zinc-400 text-xs uppercase font-semibold font-sans tracking-wide">Sustainability Metrics</span>
                      <span className="font-semibold text-brand-700 text-base flex items-center gap-1">
                        <Sparkles className="h-3.5 w-3.5 text-brand-600" />
                        {item.sustainabilityScore || 90}% Organic flax
                      </span>
                    </div>
                    {item.price && (
                      <div>
                        <span className="block text-zinc-400 text-xs uppercase font-semibold font-sans tracking-wide">Wholesale price</span>
                        <span className="font-bold text-brand-700 font-mono text-base">${Number(item.price).toFixed(2)}/yd</span>
                      </div>
                    )}
                    <div className="col-span-2">
                      <span className="block text-zinc-400 text-xs uppercase font-semibold font-sans tracking-wide mb-1.5">Color options</span>
                      <div className="flex flex-wrap gap-1.5">
                        {item.colors && item.colors.map((color, idx) => (
                          <span key={idx} className="bg-zinc-100 text-zinc-700 text-xs font-semibold px-2.5 py-1 rounded border border-zinc-150 font-sans uppercase">
                            {color}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <span className="block text-zinc-400 text-xs uppercase font-semibold font-sans tracking-wide">Base fabric</span>
                      <button 
                        onClick={() => {
                          onSelectFabric(item.fabricUsed);
                        }}
                        className="inline-flex items-center gap-1.5 text-brand-700 hover:text-brand-800 font-semibold hover:underline bg-zinc-50 border border-zinc-150 rounded px-2.5 py-1 mt-1 transition-colors"
                      >
                        <Layers className="h-3.5 w-3.5" />
                        {item.fabricUsed}
                        <ArrowRight className="h-3 w-3 no-print" />
                      </button>
                    </div>
                    <div>
                      <span className="block text-zinc-400 text-xs uppercase font-semibold font-sans tracking-wide">Ready stock</span>
                      <span className="font-semibold text-zinc-800 text-base">{item.quantity} units</span>
                    </div>
                  </>
                )}
              </div>

              {/* Description */}
              <div className="space-y-2">
                <span className="block text-zinc-400 text-xs uppercase font-semibold font-sans tracking-wide">Description</span>
                <p className="text-zinc-600 font-light leading-relaxed text-sm">
                  {description}
                </p>
              </div>

            </div>

            {/* Actions Panel (no-print) */}
            <div className="pt-6 border-t border-zinc-100 flex flex-col sm:flex-row items-center gap-3 no-print">
              <button
                onClick={handleDownloadPDF}
                disabled={isExporting}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-zinc-950 hover:bg-zinc-800 text-white px-6 py-3 rounded-full text-xs font-bold tracking-wider transition-colors disabled:opacity-50"
              >
                <Download className="h-4 w-4" />
                {isExporting ? 'Generating PDF...' : 'Download Spec Sheet'}
              </button>
              
              <button
                onClick={handlePrint}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 px-6 py-3 rounded-full text-xs font-bold tracking-wider transition-colors border border-zinc-200"
              >
                <Printer className="h-4 w-4" />
                Print Brochure
              </button>
            </div>

          </div>

        </div>

        {/* AVAILABLE DESIGNS & COLORS IN-MODAL CATALOGUE */}
        {designs && designs.length > 0 && (
          <div className="p-4 sm:p-6 md:p-8 border-t border-zinc-200 bg-zinc-50/50 rounded-b-3xl no-print text-left">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 bg-brand-50 rounded-lg text-brand-600">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold font-serif text-zinc-950">
                  Available Weave Patterns & Color Variations
                </h4>
                <p className="text-[11px] text-zinc-500 font-light">
                  Select a variant pattern to inspect weave details and color schemes on the main preview.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {designs.map((design, idx) => {
                const isActive = (customSelectedImage === design.image) || 
                                 (!customSelectedImage && design.image === imageUrls[0] && type === 'fabrics');
                return (
                  <div
                    key={idx}
                    onClick={() => handleDesignSelect(design)}
                    className={`group/card bg-white rounded-xl p-3 sm:p-2.5 min-h-[50px] border transition-all duration-300 cursor-pointer flex items-center gap-3 select-none active:scale-98 ${
                      isActive 
                        ? 'border-brand-500 ring-2 ring-brand-500/10 bg-brand-50/20 shadow-sm' 
                        : 'border-zinc-200 hover:border-zinc-350 hover:shadow bg-zinc-50/20'
                    }`}
                  >
                    <div className="h-10 w-10 rounded-lg overflow-hidden bg-zinc-150 border border-zinc-150 flex-shrink-0">
                      <img 
                        src={design.image} 
                        alt={design.name} 
                        className="h-full w-full object-cover group-hover/card:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="block text-xs font-bold text-zinc-800 font-serif truncate group-hover/card:text-brand-600 transition-colors">
                        {design.name}
                      </span>
                      <span className="inline-block text-[9px] text-zinc-500 font-semibold font-sans uppercase mt-0.5">
                        {design.color}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
