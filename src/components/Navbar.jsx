import React, { useState } from 'react';
import { Shirt, Lock, LogOut, Layers, Menu, X } from 'lucide-react';

export default function Navbar({ 
  currentTab, 
  setCurrentTab, 
  adminUser, 
  onLogout, 
  onOpenLogin,
  isFirebaseActive 
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleTabSelect = (tab) => {
    setCurrentTab(tab);
    setIsMobileMenuOpen(false);
  };

  const handleMobileLogout = () => {
    onLogout();
    setIsMobileMenuOpen(false);
  };

  const handleMobileLogin = () => {
    onOpenLogin();
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-luxury-cream/90 backdrop-blur-md border-b border-[#e8ded1]/60 px-4 sm:px-6 py-4 no-print">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand Logo and Title */}
          <div 
            onClick={() => handleTabSelect('catalogue')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="p-2 bg-[#f5efe6] rounded-xl group-hover:bg-[#e8ded1] transition-colors border border-[#e8ded1]/65">
              <Shirt className="h-5 w-5 text-[#3e2723]" />
            </div>
            <div className="text-left">
              <h1 className="text-sm sm:text-base md:text-lg font-bold tracking-widest text-[#3e2723] m-0 font-serif leading-none uppercase">
                THE ART OF PREMIUM TEXTILES
              </h1>
              <p className="text-[7px] sm:text-[8px] tracking-[0.2em] text-[#c5a850] uppercase font-sans mt-1.5 font-bold">
                Curated Lookbook & Atelier Inventory
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            
            <nav className="flex items-center gap-1 bg-[#f5efe6]/40 p-1 rounded-full border border-[#e8ded1]/50">
              <button
                onClick={() => handleTabSelect('catalogue')}
                className={`px-5 py-2 text-[10px] font-bold uppercase tracking-widest rounded-full transition-all duration-300 ${
                  currentTab === 'catalogue'
                    ? 'bg-[#3e2723] text-[#fdfbf7] shadow-md'
                    : 'text-[#6d5c57] hover:text-[#3e2723] hover:bg-[#faf8f5]/55'
                }`}
              >
                Atelier
              </button>

              {adminUser && (
                <button
                  onClick={() => handleTabSelect('admin')}
                  className={`flex items-center gap-1.5 px-5 py-2 text-[10px] font-bold uppercase tracking-widest rounded-full transition-all duration-300 ${
                    currentTab === 'admin'
                      ? 'bg-[#3e2723] text-[#fdfbf7] shadow-md'
                      : 'text-[#6d5c57] hover:text-[#3e2723] hover:bg-[#faf8f5]/55'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  Admin Panel
                </button>
              )}
            </nav>

            {/* Connection Status Badge */}
            <div className="flex items-center gap-2">
              <span className={`inline-flex items-center rounded-full px-3 py-1 text-[8px] font-bold tracking-widest uppercase border ${
                isFirebaseActive 
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                  : 'bg-[#faf8f5] text-[#8d6e63] border-[#e8ded1]'
              }`}>
                <span className={`mr-1.5 h-1.5 w-1.5 rounded-full ${isFirebaseActive ? 'bg-emerald-500' : 'bg-[#c5a850]'}`} />
                {isFirebaseActive ? 'Live Cloud' : 'Offline Demo'}
              </span>
            </div>

            {/* Auth Button */}
            <div>
              {adminUser ? (
                <div className="flex items-center gap-3">
                  <span className="hidden lg:inline text-[10px] text-[#8d6e63] font-mono">
                    {adminUser.email}
                  </span>
                  <button
                    onClick={onLogout}
                    className="flex items-center gap-1 bg-[#f5efe6] hover:bg-[#e8ded1] text-[#3e2723] px-4 py-2 rounded-xl text-[9px] font-bold tracking-widest uppercase transition-colors"
                  >
                    <LogOut className="h-3.5 w-3.5 text-[#c5a850]" />
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={onOpenLogin}
                  className="luxury-shimmer flex items-center gap-1.5 bg-[#3e2723] hover:bg-[#543b35] text-white px-5 py-2.5 rounded-xl text-[9px] font-bold tracking-widest uppercase transition-all shadow-sm"
                >
                  <Lock className="h-3.5 w-3.5 text-[#c5a850]" />
                  Admin Login
                </button>
              )}
            </div>

          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="md:hidden flex items-center gap-3">
            {/* Connection Badge on Mobile header */}
            <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[7px] font-bold tracking-wider uppercase border ${
              isFirebaseActive 
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                : 'bg-[#faf8f5] text-[#8d6e63] border-[#e8ded1]'
            }`}>
              <span className={`mr-1 h-1 w-1 rounded-full ${isFirebaseActive ? 'bg-emerald-500' : 'bg-[#c5a850]'}`} />
              {isFirebaseActive ? 'Live' : 'Demo'}
            </span>
            
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 bg-[#f5efe6] hover:bg-[#e8ded1] text-[#3e2723] rounded-xl transition-colors border border-[#e8ded1]/50 active:scale-95"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden bg-[#fdfbf7] flex flex-col justify-between p-8 overflow-y-auto animate-slide-up-fade no-print">
          
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-[#e8ded1]/60 pb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#f5efe6] rounded-xl">
                <Shirt className="h-5 w-5 text-[#3e2723]" />
              </div>
              <div className="text-left">
                <h3 className="text-base font-bold tracking-widest text-[#3e2723] font-serif uppercase leading-none">
                  THE ART OF TEXTILES
                </h3>
                <p className="text-[7px] tracking-[0.2em] text-[#c5a850] uppercase font-sans mt-1">
                  Atelier Digital Catalogue
                </p>
              </div>
            </div>
            
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2.5 bg-[#f5efe6] text-[#3e2723] rounded-xl border border-[#e8ded1]/50 active:scale-95"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Drawer Navigation Links */}
          <div className="flex-grow flex flex-col justify-center space-y-8 py-12 text-center">
            
            <button
              onClick={() => handleTabSelect('catalogue')}
              className={`w-full py-4 text-sm font-bold uppercase tracking-widest rounded-2xl transition-all border ${
                currentTab === 'catalogue'
                  ? 'bg-[#3e2723] text-[#fdfbf7] border-[#3e2723] shadow-md'
                  : 'bg-white text-[#6d5c57] border-[#e8ded1] hover:text-[#3e2723]'
              }`}
            >
              Explore Atelier Catalogue
            </button>

            {adminUser && (
              <button
                onClick={() => handleTabSelect('admin')}
                className={`w-full py-4 text-sm font-bold uppercase tracking-widest rounded-2xl transition-all border flex items-center justify-center gap-2 ${
                  currentTab === 'admin'
                    ? 'bg-[#3e2723] text-[#fdfbf7] border-[#3e2723] shadow-md'
                    : 'bg-white text-[#6d5c57] border-[#e8ded1] hover:text-[#3e2723]'
                }`}
              >
                <Layers className="h-4 w-4" />
                Admin Layout Builder
              </button>
            )}

            {adminUser ? (
              <div className="space-y-4 pt-6">
                <p className="text-[10px] text-[#8d6e63] font-mono break-all">
                  Logged as: {adminUser.email}
                </p>
                <button
                  onClick={handleMobileLogout}
                  className="w-full py-4 text-sm font-bold uppercase tracking-widest rounded-2xl bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 flex items-center justify-center gap-2"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={handleMobileLogin}
                className="w-full py-4 text-sm font-bold uppercase tracking-widest rounded-2xl bg-[#3e2723] text-white border border-[#3e2723] hover:bg-[#543b35] flex items-center justify-center gap-2 shadow-sm"
              >
                <Lock className="h-4 w-4 text-[#c5a850]" />
                Admin Panel Login
              </button>
            )}

          </div>

          {/* Drawer Footer Details */}
          <div className="border-t border-[#e8ded1]/60 pt-6 text-center space-y-2">
            <span className="inline-flex items-center rounded-full px-3 py-1 text-[8px] font-bold tracking-widest uppercase border bg-[#faf8f5] text-[#8d6e63] border-[#e8ded1]">
              <span className={`mr-1.5 h-1.5 w-1.5 rounded-full ${isFirebaseActive ? 'bg-emerald-500' : 'bg-[#c5a850]'}`} />
              {isFirebaseActive ? 'Live Cloud Sync' : 'Offline Mock Demo Mode'}
            </span>
            <p className="text-[9px] text-[#8d6e63] uppercase tracking-wider font-light">
              © 2026 The Art of Premium Textiles
            </p>
          </div>

        </div>
      )}
    </>
  );
}
