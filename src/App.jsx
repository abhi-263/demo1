import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Catalogue from './components/Catalogue';
import DetailModal from './components/DetailModal';
import AdminPanel from './components/AdminPanel';
import { dbService } from './dbService';
import { isFirebaseActive } from './firebase';
import { Lock, X, AlertTriangle, Sparkles, Shirt } from 'lucide-react';

function App() {
  const [currentTab, setCurrentTab] = useState('catalogue'); // 'catalogue', 'lookbook', 'admin'
  const [fabrics, setFabrics] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  
  // Modal states
  const [activeDetailItem, setActiveDetailItem] = useState(null);
  const [activeDetailType, setActiveDetailType] = useState('fabrics'); // 'fabrics' or 'products'
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [adminUser, setAdminUser] = useState(null);

  // Quick Login form in modal
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Load datasets on mount
  useEffect(() => {
    loadAllData();

    // Listen to Auth state changes
    const unsubscribe = dbService.onAuthChanged((user) => {
      setAdminUser(user);
    });

    return () => {
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, []);

  // Intersection Observer for Scroll Reveals
  useEffect(() => {
    const timer = setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
            }
          });
        },
        { threshold: 0.05, rootMargin: '0px 0px -50px 0px' }
      );

      const elements = document.querySelectorAll(
        '.reveal-on-scroll, .reveal-glide-left, .reveal-glide-right, .reveal-scale-up'
      );
      elements.forEach((el) => observer.observe(el));

      return () => {
        elements.forEach((el) => observer.unobserve(el));
      };
    }, 300);

    return () => clearTimeout(timer);
  }, [currentTab, fabrics, products]);

  const loadAllData = async () => {
    try {
      const f = await dbService.getFabrics();
      const p = await dbService.getProducts();
      const c = await dbService.getCategories();
      setFabrics(f);
      setProducts(p);
      setCategories(c);
    } catch (err) {
      console.error("Failed to load catalog data", err);
    }
  };

  // Auth Operations
  const handleLogin = async (email, password) => {
    const user = await dbService.login(email, password);
    setAdminUser(user);
    setShowLoginModal(false);
    setCurrentTab('admin');
    return user;
  };

  const handleLogout = async () => {
    await dbService.logout();
    setAdminUser(null);
    setCurrentTab('catalogue');
  };

  const handleModalLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);
    try {
      await handleLogin(loginEmail, loginPassword);
      setLoginEmail('');
      setLoginPassword('');
    } catch (err) {
      setLoginError(err.message || "Invalid credentials.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Inquiry Order submission
  const handleInquirySubmit = async (orderData) => {
    try {
      await dbService.addOrder(orderData);
    } catch (err) {
      console.error("Failed to submit inquiry", err);
    }
  };

  // Cross link fabric SKU from products modal
  const handleSelectFabricCode = (fabricCode) => {
    const matchedFabric = fabrics.find(f => f.fabricCode === fabricCode);
    if (matchedFabric) {
      setActiveDetailItem(matchedFabric);
      setActiveDetailType('fabrics');
    } else {
      alert(`Fabric SKU "${fabricCode}" not found in catalogue.`);
    }
  };

  const handleViewDetails = (item, type) => {
    setActiveDetailItem(item);
    setActiveDetailType(type);
  };

  const scrollToCatalogue = () => {
    setCurrentTab('catalogue');
    setTimeout(() => {
      document.getElementById('inventory-catalog')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-luxury-cream text-[#3e2723] flex flex-col justify-between relative overflow-hidden">
      
      {/* Luxury Soft Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Dynamic Header */}
      <Navbar 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab}
        adminUser={adminUser}
        onLogout={handleLogout}
        onOpenLogin={() => setShowLoginModal(true)}
        isFirebaseActive={isFirebaseActive}
      />

      {/* Main Container */}
      <main className="flex-grow">
        {currentTab === 'catalogue' ? (
          <>
            {/* Visual Hero Banner */}
            <Hero 
              fabricCount={fabrics.length} 
              productCount={products.length} 
              scrollToCatalogue={scrollToCatalogue}
              openCatalogueSlider={() => {
                document.getElementById('inventory-catalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
            />
            
            {/* Catalogue Display Board */}
            <Catalogue 
              fabrics={fabrics}
              products={products}
              categories={categories}
              onViewDetails={handleViewDetails}
              onSubmitInquiry={handleInquirySubmit}
            />
          </>
        ) : (
          /* Administration Section */
          <AdminPanel 
            fabrics={fabrics}
            products={products}
            categories={categories}
            adminUser={adminUser}
            onLogin={handleLogin}
            refreshData={loadAllData}
          />
        )}
      </main>

      {/* Premium Footer */}
      <footer className="bg-zinc-950 text-white border-t border-zinc-800 py-12 px-6 no-print">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Shirt className="h-5 w-5 text-brand-400" />
              <h3 className="text-sm font-bold tracking-widest font-sans text-white uppercase">
                THE ART OF PREMIUM TEXTILES
              </h3>
            </div>
            <p className="text-zinc-400 text-xs font-light leading-relaxed max-w-sm">
              Providing organic certified cottons, Belgian linen weaves, high-density silks, and custom manufacturing briefs for fashion labels globally. Quality is woven into our heritage.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs uppercase font-bold text-zinc-300 tracking-widest font-sans">Business Scope</h4>
            <ul className="text-zinc-400 text-xs font-light space-y-2">
              <li>Linen & Gingham Collections</li>
              <li>Organic staples (Egyptian Cotton)</li>
              <li>Tailored Garment Mockups</li>
              <li>Wholesale bulk exports & inquiries</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs uppercase font-bold text-zinc-300 tracking-widest font-sans">Atelier Office</h4>
            <p className="text-zinc-400 text-xs font-light leading-relaxed">
              Premium Textiles Headquarters<br />
              Atelier block-C, Showroom 40A<br />
              Email: inquiry@premiumtextiles.com
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-zinc-900 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between text-zinc-500 text-[10px] uppercase tracking-wider gap-4">
          <p>© 2026 The Art of Premium Textiles. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of service</a>
          </div>
        </div>
      </footer>

      {/* SPECIFICATIONS DETAILS MODAL */}
      {activeDetailItem && (
        <DetailModal 
          item={activeDetailItem}
          type={activeDetailType}
          onClose={() => setActiveDetailItem(null)}
          onSelectFabric={handleSelectFabricCode}
          fabrics={fabrics}
        />
      )}

      {/* ADMIN SIGN IN DIALOG */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border border-zinc-200 text-left space-y-6">
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 p-2 bg-zinc-150 hover:bg-zinc-200 rounded-full text-zinc-500 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold font-serif text-zinc-950">Atelier Admin Login</h2>
              <p className="text-xs text-zinc-500 font-light">
                Sign in to manage catalog items and view inquiries.
              </p>
            </div>

            {loginError && (
              <div className="bg-red-50 text-red-700 p-3 rounded-lg text-xs font-semibold border border-red-150 flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 flex-shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleModalLoginSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Email Address</label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="admin@shrijacollections.com"
                  className="w-full px-3 py-2.5 rounded-xl border border-zinc-200 focus:outline-none bg-zinc-50/50"
                />
              </div>
              
              <div>
                <label className="block font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Password</label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2.5 rounded-xl border border-zinc-200 focus:outline-none bg-zinc-50/50"
                />
              </div>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full bg-zinc-950 hover:bg-zinc-800 text-white py-3 rounded-xl font-bold uppercase tracking-widest transition-colors shadow-md disabled:opacity-50"
              >
                {isLoggingIn ? 'Logging in...' : 'Sign In'}
              </button>
            </form>

            <div className="bg-brand-50 border border-brand-100 rounded-xl p-4 text-xs text-brand-800 space-y-1.5">
              <div className="font-semibold flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-brand-600" />
                Lookbook Access Coordinates:
              </div>
              <div>
                <span className="font-semibold">Email:</span> <code className="bg-white px-1.5 py-0.5 rounded border">admin@shrijacollections.com</code>
              </div>
              <div>
                <span className="font-semibold">Password:</span> <code className="bg-white px-1.5 py-0.5 rounded border">admin123</code>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
