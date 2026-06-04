import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit, 
  Layers, 
  Inbox, 
  Settings, 
  ArrowUp, 
  ArrowDown, 
  FileImage, 
  Upload, 
  Check, 
  AlertTriangle,
  FolderOpen
} from 'lucide-react';
import ImageUpload from './ImageUpload';
import { dbService } from '../dbService';

export default function AdminPanel({ 
  fabrics, 
  products, 
  categories, 
  adminUser, 
  onLogin, 
  refreshData 
}) {
  const [activeTab, setActiveTab] = useState('sections'); // 'sections', 'fabrics', 'products', 'categories', 'orders'
  
  // Login State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Layout Organiser State
  const [sectionOrder, setSectionOrder] = useState([
    'collections', 
    'showcase', 
    'inspiration', 
    'materials', 
    'story', 
    'contact'
  ]);

  // Swatches & Product Creation Forms States
  const [editingItem, setEditingItem] = useState(null);
  const [showFormModal, setShowFormModal] = useState(false);
  const [formType, setFormType] = useState('fabric'); // 'fabric' or 'product'

  // Fabric Form Fields
  const [fabricName, setFabricName] = useState('');
  const [fabricCode, setFabricCode] = useState('');
  const [fabricCategory, setFabricCategory] = useState('');
  const [fabricMaterial, setFabricMaterial] = useState('');
  const [fabricQuantity, setFabricQuantity] = useState(100);
  const [fabricPrice, setFabricPrice] = useState(15.00);
  const [fabricColors, setFabricColors] = useState('');
  const [fabricImageUrl, setFabricImageUrl] = useState('');
  const [fabricDescription, setFabricDescription] = useState('');
  const [fabricPattern, setFabricPattern] = useState('Solid');
  const [fabricSustScore, setFabricSustScore] = useState(95);

  // Product Form Fields
  const [productName, setProductName] = useState('');
  const [productCode, setProductCode] = useState('');
  const [productCategory, setProductCategory] = useState('');
  const [productFabricUsed, setProductFabricUsed] = useState('');
  const [productQuantity, setProductQuantity] = useState(20);
  const [productDescription, setProductDescription] = useState('');
  const [productImageUrls, setProductImageUrls] = useState([]);

  // Category Configuration Fields
  const [newCatName, setNewCatName] = useState('');

  // Briefs list
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  // Load section order and inquiries
  useEffect(() => {
    if (adminUser) {
      loadSectionOrder();
      loadBriefs();
    }
  }, [adminUser]);

  const loadSectionOrder = () => {
    const saved = localStorage.getItem('shrija_homepage_sections');
    if (saved) {
      try {
        setSectionOrder(JSON.parse(saved));
      } catch (e) {}
    }
  };

  const loadBriefs = async () => {
    setOrdersLoading(true);
    try {
      const ords = await dbService.getOrders();
      setOrders(ords);
    } catch (e) {
      console.error(e);
    } finally {
      setOrdersLoading(false);
    }
  };

  // Section Reordering Handlers
  const moveSection = (index, direction) => {
    const updated = [...sectionOrder];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (targetIndex >= 0 && targetIndex < updated.length) {
      const temp = updated[index];
      updated[index] = updated[targetIndex];
      updated[targetIndex] = temp;
      
      setSectionOrder(updated);
      localStorage.setItem('shrija_homepage_sections', JSON.stringify(updated));
      window.dispatchEvent(new Event('shrija_sections_updated'));
    }
  };

  const getSectionLabel = (id) => {
    const labels = {
      collections: "Section 2: Signature Collections (Alternating grid rows)",
      showcase: "Section 3: Fabric Showcase (Magnifier zoom track)",
      inspiration: "Section 4: Inspiration Gallery (Editorial layout)",
      materials: "Section 5: Featured Materials (Floating swatch stack)",
      story: "Section 6: Brand Story (Heritage typographic note)",
      contact: "Section 7: Contact & Inquiry Drawer (Atelier file specs)"
    };
    return labels[id] || id;
  };

  // Login handler
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);
    try {
      await onLogin(email, password);
    } catch (err) {
      setLoginError(err.message || "Failed to authenticate.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Add/Edit Fabric Swatch
  const handleSaveFabric = async (e) => {
    e.preventDefault();
    const fabricData = {
      fabricName,
      fabricCode,
      category: fabricCategory || categories[0] || 'Uncategorized',
      materialType: fabricMaterial,
      quantity: Number(fabricQuantity),
      price: Number(fabricPrice),
      colors: fabricColors.split(',').map(c => c.trim()).filter(Boolean),
      imageUrl: fabricImageUrl || '/fabric_cotton.png',
      description: fabricDescription,
      pattern: fabricPattern,
      sustainabilityScore: Number(fabricSustScore),
      stockStatus: 'In Stock'
    };

    try {
      if (editingItem) {
        await dbService.updateFabric(editingItem.id, fabricData);
      } else {
        await dbService.addFabric(fabricData);
      }
      setShowFormModal(false);
      resetFabricForm();
      refreshData();
    } catch (err) {
      alert("Error saving fabric: " + err.message);
    }
  };

  // Add/Edit Design Product
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const productData = {
      productName,
      productCode,
      category: productCategory || categories[0] || 'Uncategorized',
      fabricUsed: productFabricUsed || (fabrics[0] ? fabrics[0].fabricCode : ''),
      quantity: Number(productQuantity),
      description: productDescription,
      imageUrls: productImageUrls.length > 0 ? productImageUrls : ['/fabric_silk.png']
    };

    try {
      if (editingItem) {
        await dbService.updateProduct(editingItem.id, productData);
      } else {
        await dbService.addProduct(productData);
      }
      setShowFormModal(false);
      resetProductForm();
      refreshData();
    } catch (err) {
      alert("Error saving product: " + err.message);
    }
  };

  // Delete Handlers
  const handleDeleteFabric = async (id, code, name) => {
    if (window.confirm(`Are you sure you want to remove fabric "${name}" (${code}) from lookbook?`)) {
      await dbService.deleteFabric(id);
      refreshData();
    }
  };

  const handleDeleteProduct = async (id, code, name) => {
    if (window.confirm(`Are you sure you want to remove product mockup "${name}" (${code})?`)) {
      await dbService.deleteProduct(id);
      refreshData();
    }
  };

  // Collections Categories Manager
  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    await dbService.addCategory(newCatName.trim());
    setNewCatName('');
    refreshData();
  };

  const handleDeleteCategory = async (catName) => {
    if (window.confirm(`Remove collection category "${catName}"? Associated swatches will remain.`)) {
      await dbService.deleteCategory(catName);
      refreshData();
    }
  };

  const handleInquiryStatusChange = async (id, newStatus) => {
    await dbService.updateOrderStatus(id, newStatus);
    loadBriefs();
  };

  const handleInquiryDelete = async (id) => {
    if (window.confirm("Delete this inquiry from records?")) {
      await dbService.deleteOrder(id);
      loadBriefs();
    }
  };

  // Opens form helpers
  const openNewFabric = () => {
    resetFabricForm();
    setEditingItem(null);
    setFormType('fabric');
    setShowFormModal(true);
  };

  const openEditFabric = (fabric) => {
    setEditingItem(fabric);
    setFabricName(fabric.fabricName || '');
    setFabricCode(fabric.fabricCode || '');
    setFabricCategory(fabric.category || '');
    setFabricMaterial(fabric.materialType || '');
    setFabricQuantity(fabric.quantity || 100);
    setFabricPrice(fabric.price || 15.00);
    setFabricColors(fabric.colors ? fabric.colors.join(', ') : '');
    setFabricImageUrl(fabric.imageUrl || '');
    setFabricDescription(fabric.description || '');
    setFabricPattern(fabric.pattern || 'Solid');
    setFabricSustScore(fabric.sustainabilityScore || 95);
    setFormType('fabric');
    setShowFormModal(true);
  };

  const openNewProduct = () => {
    resetProductForm();
    setEditingItem(null);
    setFormType('product');
    setShowFormModal(true);
  };

  const openEditProduct = (product) => {
    setEditingItem(product);
    setProductName(product.productName || '');
    setProductCode(product.productCode || '');
    setProductCategory(product.category || '');
    setProductFabricUsed(product.fabricUsed || '');
    setProductQuantity(product.quantity || 20);
    setProductDescription(product.description || '');
    setProductImageUrls(product.imageUrls || []);
    setFormType('product');
    setShowFormModal(true);
  };

  const resetFabricForm = () => {
    setFabricName('');
    setFabricCode('');
    setFabricCategory(categories[0] || '');
    setFabricMaterial('');
    setFabricColors('');
    setFabricImageUrl('');
    setFabricDescription('');
    setFabricPattern('Solid');
    setFabricSustScore(95);
  };

  const resetProductForm = () => {
    setProductName('');
    setProductCode('');
    setProductCategory(categories[0] || '');
    setProductFabricUsed(fabrics[0] ? fabrics[0].fabricCode : '');
    setProductDescription('');
    setProductImageUrls([]);
  };

  // LOGIN INTERFACE
  if (!adminUser) {
    return (
      <div className="max-w-md mx-auto my-20 px-6 font-sans">
        <div className="bg-white rounded-3xl border border-[#e8ded1] shadow-2xl p-8 space-y-6 text-left relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#c5a850]" />
          
          <div className="space-y-2">
            <h2 className="text-2xl font-bold font-serif text-[#3e2723]">Atelier Desk Login</h2>
            <p className="text-xs text-zinc-500 font-light leading-relaxed">
              Login to edit text descriptions, upload luxury textile images, and reorder homepage panels.
            </p>
          </div>

          {loginError && (
            <div className="bg-red-50 text-red-700 p-3.5 rounded-xl text-xs font-semibold border border-red-100 flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 flex-shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Atelier Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@shrijacollections.com"
                className="w-full px-3 py-3 rounded-xl border border-[#e8ded1] focus:outline-none focus:ring-1 focus:ring-[#c5a850] bg-zinc-50/50"
              />
            </div>
            
            <div>
              <label className="block font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-3 rounded-xl border border-[#e8ded1] focus:outline-none focus:ring-1 focus:ring-[#c5a850] bg-zinc-50/50"
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-[#3e2723] hover:bg-[#543b35] text-white py-3.5 rounded-xl font-bold uppercase tracking-widest transition-colors shadow-md disabled:opacity-50"
            >
              {isLoggingIn ? 'Verifying Atelier Credentials...' : 'Sign In'}
            </button>
          </form>

          <div className="bg-[#faf8f5] border border-[#e8ded1] rounded-xl p-4 text-xs text-[#8d6e63] space-y-1.5">
            <div className="font-semibold flex items-center gap-1.5 text-[#3e2723]">
              <Settings className="h-3.5 w-3.5 text-[#c5a850]" />
              Lookbook Access Coordinates:
            </div>
            <div>
              <span className="font-semibold">Email:</span> <code className="bg-white px-1.5 py-0.5 rounded border border-[#e8ded1]">admin@shrijacollections.com</code>
            </div>
            <div>
              <span className="font-semibold">Password:</span> <code className="bg-white px-1.5 py-0.5 rounded border border-[#e8ded1]">admin123</code>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 text-left font-sans">
      
      {/* SIDEBAR */}
      <div className="lg:col-span-3 space-y-4">
        <div className="bg-white border border-[#e8ded1] rounded-2xl p-4 shadow-sm space-y-1">
          <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest px-3 mb-2">Lookbook Manager</p>
          
          <button
            onClick={() => setActiveTab('sections')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'sections'
                ? 'bg-[#3e2723] text-white shadow'
                : 'text-[#6d5c57] hover:bg-[#faf8f5] hover:text-[#3e2723]'
            }`}
          >
            <Settings className="h-4 w-4" />
            Homepage Organizer
          </button>
          
          <button
            onClick={() => setActiveTab('fabrics')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'fabrics'
                ? 'bg-[#3e2723] text-white shadow'
                : 'text-[#6d5c57] hover:bg-[#faf8f5] hover:text-[#3e2723]'
            }`}
          >
            <Plus className="h-4 w-4" />
            Fabrics / Swatches
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'products'
                ? 'bg-[#3e2723] text-white shadow'
                : 'text-[#6d5c57] hover:bg-[#faf8f5] hover:text-[#3e2723]'
            }`}
          >
            <FolderOpen className="h-4 w-4" />
            Product Mockups
          </button>

          <button
            onClick={() => setActiveTab('categories')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'categories'
                ? 'bg-[#3e2723] text-white shadow'
                : 'text-[#6d5c57] hover:bg-[#faf8f5] hover:text-[#3e2723]'
            }`}
          >
            <Layers className="h-4 w-4" />
            Weave Collections
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all relative ${
              activeTab === 'orders'
                ? 'bg-[#3e2723] text-white shadow'
                : 'text-[#6d5c57] hover:bg-[#faf8f5] hover:text-[#3e2723]'
            }`}
          >
            <Inbox className="h-4 w-4" />
            Client Briefs
            {orders.filter(o => o.status === 'Pending').length > 0 && (
              <span className="absolute right-3 bg-[#c5a850] text-[#3e2723] font-bold text-[9px] h-4.5 w-4.5 flex items-center justify-center rounded-full">
                {orders.filter(o => o.status === 'Pending').length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* CORE PANEL */}
      <div className="lg:col-span-9 bg-white border border-[#e8ded1] p-8 rounded-3xl shadow-sm">
        
        {/* TAB: HOMEPAGE ORGANIZER */}
        {activeTab === 'sections' && (
          <div className="space-y-6">
            <div className="border-b border-[#e8ded1] pb-4">
              <h2 className="text-2.5xl font-serif text-[#3e2723] font-bold">Homepage Section Organizer</h2>
              <p className="text-xs text-[#8d6e63] font-light mt-1">
                Drag-and-drop or push homepage content bands up and down to change lookbook narrative flow.
              </p>
            </div>

            <div className="space-y-3">
              {sectionOrder.map((secId, idx) => (
                <div 
                  key={secId}
                  className="flex items-center justify-between border border-[#e8ded1] bg-[#faf8f5]/65 p-4 rounded-xl shadow-xs hover:border-[#c5a850] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="h-6 w-6 rounded bg-[#e8ded1]/50 text-xs text-[#8d6e63] font-bold flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="text-xs font-bold text-[#3e2723] tracking-wide">{getSectionLabel(secId)}</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => moveSection(idx, 'up')}
                      disabled={idx === 0}
                      className="p-2 border border-[#e8ded1] hover:bg-white rounded-lg transition-all disabled:opacity-30 disabled:hover:bg-transparent"
                    >
                      <ArrowUp className="h-3.5 w-3.5 text-[#3e2723]" />
                    </button>
                    <button
                      onClick={() => moveSection(idx, 'down')}
                      disabled={idx === sectionOrder.length - 1}
                      className="p-2 border border-[#e8ded1] hover:bg-white rounded-lg transition-all disabled:opacity-30 disabled:hover:bg-transparent"
                    >
                      <ArrowDown className="h-3.5 w-3.5 text-[#3e2723]" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#faf8f5] rounded-2xl p-4 border border-[#e8ded1] text-xs text-[#8d6e63] leading-relaxed flex items-start gap-2.5">
              <Check className="h-4.5 w-4.5 text-[#c5a850] flex-shrink-0" />
              <span>Ordering changes are written immediately to the local browser context and broadcasted to the home page client layout renderer.</span>
            </div>
          </div>
        )}

        {/* TAB: MANAGE FABRIC SWATCHES */}
        {activeTab === 'fabrics' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-[#e8ded1] pb-4">
              <div>
                <h2 className="text-2.5xl font-serif text-[#3e2723] font-bold">Fabrics / Swatches</h2>
                <p className="text-xs text-[#8d6e63] font-light mt-1">Upload fabric folds, edit thread counts, or rewrite descriptions.</p>
              </div>
              <button 
                onClick={openNewFabric}
                className="bg-[#3e2723] text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider shadow hover:bg-[#543b35] transition-colors"
              >
                Create Swatch
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="bg-[#faf8f5] text-[#8d6e63] border-b border-[#e8ded1] font-bold uppercase tracking-widest text-[9px]">
                    <th className="p-4">Swatch</th>
                    <th className="p-4">SKU / Weave</th>
                    <th className="p-4">Composition</th>
                    <th className="p-4">Specs</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-[#3e2723]">
                  {fabrics.map(fabric => (
                    <tr key={fabric.id} className="hover:bg-[#faf8f5]/55">
                      <td className="p-4 flex items-center gap-3">
                        <img 
                          src={fabric.imageUrl} 
                          alt={fabric.fabricName} 
                          className="h-10 w-12 rounded object-cover border border-[#e8ded1] bg-zinc-50"
                        />
                        <span className="font-serif font-bold text-sm text-[#3e2723]">{fabric.fabricName}</span>
                      </td>
                      <td className="p-4 font-mono font-bold text-zinc-500">{fabric.fabricCode}</td>
                      <td className="p-4">{fabric.materialType}</td>
                      <td className="p-4 text-[#c5a850] font-bold">{fabric.pattern} ({fabric.sustainabilityScore}%)</td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => openEditFabric(fabric)}
                            className="p-1.5 border border-[#e8ded1] hover:bg-white text-zinc-700 rounded-lg"
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteFabric(fabric.id, fabric.fabricCode, fabric.fabricName)}
                            className="p-1.5 border border-red-200 hover:bg-red-50 text-red-600 rounded-lg"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB: MANAGE PRODUCTS */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-[#e8ded1] pb-4">
              <div>
                <h2 className="text-2.5xl font-serif text-[#3e2723] font-bold">Product Mockups</h2>
                <p className="text-xs text-[#8d6e63] font-light mt-1">Manage mockup design pages appearing in the Inspiration Gallery.</p>
              </div>
              <button 
                onClick={openNewProduct}
                className="bg-[#3e2723] text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider shadow hover:bg-[#543b35] transition-colors"
              >
                Create Product
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="bg-[#faf8f5] text-[#8d6e63] border-b border-[#e8ded1] font-bold uppercase tracking-widest text-[9px]">
                    <th className="p-4">Mockup Image</th>
                    <th className="p-4">SKU / Code</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Fabric Base</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-[#3e2723]">
                  {products.map(product => (
                    <tr key={product.id} className="hover:bg-[#faf8f5]/55">
                      <td className="p-4 flex items-center gap-3">
                        <img 
                          src={product.imageUrls ? product.imageUrls[0] : '/fabric_silk.png'} 
                          alt={product.productName} 
                          className="h-10 w-12 rounded object-cover border border-[#e8ded1] bg-zinc-50"
                        />
                        <span className="font-serif font-bold text-sm text-[#3e2723]">{product.productName}</span>
                      </td>
                      <td className="p-4 font-mono font-bold text-zinc-500">{product.productCode}</td>
                      <td className="p-4">{product.category}</td>
                      <td className="p-4 font-mono">{product.fabricUsed}</td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => openEditProduct(product)}
                            className="p-1.5 border border-[#e8ded1] hover:bg-white text-zinc-700 rounded-lg"
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id, product.productCode, product.productName)}
                            className="p-1.5 border border-red-200 hover:bg-red-50 text-red-600 rounded-lg"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB: MANAGE CATEGORIES / COLLECTIONS */}
        {activeTab === 'categories' && (
          <div className="space-y-6">
            <div className="border-b border-[#e8ded1] pb-4">
              <h2 className="text-2.5xl font-serif text-[#3e2723] font-bold">Weave Collections</h2>
              <p className="text-xs text-[#8d6e63] font-light mt-1">Configure categories and collections used across the website showcases.</p>
            </div>

            <form onSubmit={handleAddCategory} className="flex gap-4">
              <input
                type="text"
                required
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="e.g. Autumn Cashmere"
                className="w-64 px-4 py-2.5 rounded-xl border border-[#e8ded1] focus:outline-none focus:ring-1 focus:ring-[#c5a850] bg-[#faf8f5]/50 text-xs"
              />
              <button
                type="submit"
                className="bg-[#3e2723] hover:bg-[#543b35] text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow"
              >
                Add Collection
              </button>
            </form>

            <div className="space-y-2 mt-4 max-w-md">
              {categories.map(cat => (
                <div key={cat} className="flex justify-between items-center border border-[#e8ded1] p-3.5 rounded-xl bg-[#faf8f5]/40 hover:bg-white transition-colors text-xs font-bold">
                  <span>{cat}</span>
                  <button
                    onClick={() => handleDeleteCategory(cat)}
                    className="p-1 text-red-600 hover:bg-red-50 rounded"
                    title="Delete Category"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: VIEW BRIEF INQUIRIES */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="border-b border-[#e8ded1] pb-4">
              <h2 className="text-2.5xl font-serif text-[#3e2723] font-bold">Client Briefs Queue</h2>
              <p className="text-xs text-[#8d6e63] font-light mt-1">Read custom weave requests and corporate inquiries logged directly by clients.</p>
            </div>

            {ordersLoading ? (
              <p className="text-xs font-mono animate-pulse">Loading Briefs...</p>
            ) : orders.length === 0 ? (
              <div className="text-center py-16 bg-[#faf8f5]/40 rounded-2xl border border-dashed border-[#e8ded1] p-8">
                <Inbox className="h-8 w-8 text-[#e8ded1] mx-auto mb-3" />
                <h4 className="font-serif font-bold text-[#3e2723] text-sm">Brief Drawer Empty</h4>
                <p className="text-[#8d6e63]/70 text-[10px] font-light">Incoming client inquiries will appear here.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map(order => (
                  <div key={order.id} className="border border-[#e8ded1] rounded-2xl p-6 text-xs space-y-4 shadow-xs bg-[#faf8f5]/20 hover:bg-white transition-colors text-left">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e8ded1] pb-3">
                      <div>
                        <span className="font-bold text-[#3e2723] text-sm">{order.name}</span>
                        <span className="text-[#8d6e63]/70 ml-2 font-mono">({order.company})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={order.status}
                          onChange={(e) => handleInquiryStatusChange(order.id, e.target.value)}
                          className="border border-[#e8ded1] bg-white rounded-lg px-2 py-1 text-[10px] font-bold cursor-pointer"
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Review">In Review</option>
                          <option value="Processed">Processed</option>
                        </select>
                        <button
                          onClick={() => handleInquiryDelete(order.id)}
                          className="p-1 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 leading-relaxed font-sans text-zinc-600">
                      <div>
                        <span className="block font-mono text-[9px] uppercase text-[#8d6e63] font-bold">Email</span>
                        <span className="font-semibold text-[#3e2723]">{order.email}</span>
                      </div>
                      <div>
                        <span className="block font-mono text-[9px] uppercase text-[#8d6e63] font-bold">Inquiry Type</span>
                        <span className="font-semibold text-[#3e2723]">{order.type}</span>
                      </div>
                      <div>
                        <span className="block font-mono text-[9px] uppercase text-[#8d6e63] font-bold">Weave SKU</span>
                        <span className="font-mono text-[#3e2723]">{order.requestedFabric}</span>
                      </div>
                      <div>
                        <span className="block font-mono text-[9px] uppercase text-[#8d6e63] font-bold">Required Volume</span>
                        <span className="font-semibold text-[#3e2723]">{order.volume}</span>
                      </div>
                    </div>

                    <div className="bg-[#faf8f5] p-3.5 rounded-xl border border-[#e8ded1] text-xs leading-relaxed text-[#3e2723] font-light font-serif italic">
                      "{order.message}"
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>

      {/* SWATCHES & PRODUCTS CREATION MODAL */}
      {showFormModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative bg-white rounded-3xl max-w-xl w-full p-8 shadow-2xl border border-[#e8ded1] text-left space-y-6">
            
            {/* Header */}
            <div>
              <h3 className="text-2xl font-bold font-serif text-[#3e2723]">
                {editingItem ? 'Edit Spec' : 'Create Lookbook Item'}
              </h3>
              <p className="text-xs text-[#8d6e63] font-light mt-1">
                Enter weave details or design mockup parameters below.
              </p>
            </div>

            {/* Form selectors */}
            {!editingItem && (
              <div className="flex border-b border-[#e8ded1] pb-3 gap-6 text-xs font-bold uppercase tracking-wider font-sans">
                <button
                  onClick={() => setFormType('fabric')}
                  className={`pb-1 transition-colors relative ${
                    formType === 'fabric' ? 'text-[#c5a850] border-b-2 border-[#c5a850]' : 'text-zinc-400 hover:text-zinc-700'
                  }`}
                >
                  Textile Swatch
                </button>
                <button
                  onClick={() => setFormType('product')}
                  className={`pb-1 transition-colors relative ${
                    formType === 'product' ? 'text-[#c5a850] border-b-2 border-[#c5a850]' : 'text-zinc-400 hover:text-zinc-700'
                  }`}
                >
                  Product Mockup
                </button>
              </div>
            )}

            {/* FORM: FABRIC SWATCH */}
            {formType === 'fabric' ? (
              <form onSubmit={handleSaveFabric} className="space-y-4 text-xs font-sans">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-zinc-500 uppercase tracking-wider mb-1.5 font-mono text-[9px]">Fabric Name</label>
                    <input
                      type="text"
                      required
                      value={fabricName}
                      onChange={(e) => setFabricName(e.target.value)}
                      placeholder="e.g. Heather Cashmere"
                      className="w-full px-3 py-2.5 rounded-xl border border-[#e8ded1] focus:outline-none bg-[#faf8f5]/50"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-zinc-500 uppercase tracking-wider mb-1.5 font-mono text-[9px]">Fabric SKU / Code</label>
                    <input
                      type="text"
                      required
                      value={fabricCode}
                      onChange={(e) => setFabricCode(e.target.value)}
                      placeholder="e.g. FAB-CASH-002"
                      className="w-full px-3 py-2.5 rounded-xl border border-[#e8ded1] focus:outline-none bg-[#faf8f5]/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-zinc-500 uppercase tracking-wider mb-1.5 font-mono text-[9px]">Category Collection</label>
                    <select
                      value={fabricCategory}
                      onChange={(e) => setFabricCategory(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#e8ded1] focus:outline-none bg-[#faf8f5]/50 cursor-pointer"
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-zinc-500 uppercase tracking-wider mb-1.5 font-mono text-[9px]">Composition Material</label>
                    <input
                      type="text"
                      required
                      value={fabricMaterial}
                      onChange={(e) => setFabricMaterial(e.target.value)}
                      placeholder="e.g. 100% Cashmere Wool"
                      className="w-full px-3 py-2.5 rounded-xl border border-[#e8ded1] focus:outline-none bg-[#faf8f5]/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold text-zinc-500 uppercase tracking-wider mb-1.5 font-mono text-[9px]">Weave Style</label>
                    <input
                      type="text"
                      required
                      value={fabricPattern}
                      onChange={(e) => setFabricPattern(e.target.value)}
                      placeholder="e.g. Twill weave"
                      className="w-full px-3 py-2.5 rounded-xl border border-[#e8ded1] focus:outline-none bg-[#faf8f5]/50"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-zinc-500 uppercase tracking-wider mb-1.5 font-mono text-[9px]">Sustainability Rating (%)</label>
                    <input
                      type="number"
                      required
                      min="0"
                      max="100"
                      value={fabricSustScore}
                      onChange={(e) => setFabricSustScore(Number(e.target.value))}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#e8ded1] focus:outline-none bg-[#faf8f5]/50"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-zinc-500 uppercase tracking-wider mb-1.5 font-mono text-[9px]">Price (yard)</label>
                    <input
                      type="number"
                      required
                      min="0"
                      step="0.01"
                      value={fabricPrice}
                      onChange={(e) => setFabricPrice(Number(e.target.value))}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#e8ded1] focus:outline-none bg-[#faf8f5]/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-zinc-500 uppercase tracking-wider mb-1.5 font-mono text-[9px]">Texture Image Swatch</label>
                  <ImageUpload 
                    onImagesUploaded={(urls) => setFabricImageUrl(urls[0] || '')}
                    existingImages={fabricImageUrl ? [fabricImageUrl] : []}
                    multiple={false}
                  />
                </div>

                <div>
                  <label className="block font-bold text-zinc-500 uppercase tracking-wider mb-1.5 font-mono text-[9px]">Color Variants (Comma separated)</label>
                  <input
                    type="text"
                    value={fabricColors}
                    onChange={(e) => setFabricColors(e.target.value)}
                    placeholder="e.g. Oatmeal, Heather, Sandy"
                    className="w-full px-3 py-2.5 rounded-xl border border-[#e8ded1] focus:outline-none bg-[#faf8f5]/50"
                  />
                </div>

                <div>
                  <label className="block font-bold text-zinc-500 uppercase tracking-wider mb-1.5 font-mono text-[9px]">Description & Editorial Context</label>
                  <textarea
                    rows="3"
                    value={fabricDescription}
                    onChange={(e) => setFabricDescription(e.target.value)}
                    placeholder="Describe material origin, feel, and applications..."
                    className="w-full px-3 py-2.5 rounded-xl border border-[#e8ded1] focus:outline-none bg-[#faf8f5]/50 text-xs leading-relaxed"
                  />
                </div>

                <div className="pt-4 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowFormModal(false)}
                    className="bg-zinc-150 text-zinc-700 px-5 py-2.5 rounded-xl font-bold uppercase tracking-wider hover:bg-zinc-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-[#3e2723] text-white px-5 py-2.5 rounded-xl font-bold uppercase tracking-wider hover:bg-[#543b35] transition-colors shadow"
                  >
                    Save Swatch
                  </button>
                </div>
              </form>
            ) : (
              /* FORM: PRODUCT MOCKUP */
              <form onSubmit={handleSaveProduct} className="space-y-4 text-xs font-sans">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-zinc-500 uppercase tracking-wider mb-1.5 font-mono text-[9px]">Mockup Name</label>
                    <input
                      type="text"
                      required
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      placeholder="e.g. Striped coastal blazer"
                      className="w-full px-3 py-2.5 rounded-xl border border-[#e8ded1] focus:outline-none bg-[#faf8f5]/50"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-zinc-500 uppercase tracking-wider mb-1.5 font-mono text-[9px]">Mockup SKU / Code</label>
                    <input
                      type="text"
                      required
                      value={productCode}
                      onChange={(e) => setProductCode(e.target.value)}
                      placeholder="e.g. PROD-BLZ-002"
                      className="w-full px-3 py-2.5 rounded-xl border border-[#e8ded1] focus:outline-none bg-[#faf8f5]/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-zinc-500 uppercase tracking-wider mb-1.5 font-mono text-[9px]">Category Collection</label>
                    <select
                      value={productCategory}
                      onChange={(e) => setProductCategory(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#e8ded1] focus:outline-none bg-[#faf8f5]/50 cursor-pointer"
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-zinc-500 uppercase tracking-wider mb-1.5 font-mono text-[9px]">Fabric Base SKU</label>
                    <select
                      value={productFabricUsed}
                      onChange={(e) => setProductFabricUsed(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#e8ded1] focus:outline-none bg-[#faf8f5]/50 cursor-pointer text-zinc-600"
                    >
                      {fabrics.map(fabric => (
                        <option key={fabric.fabricCode} value={fabric.fabricCode}>
                          {fabric.fabricCode} ({fabric.fabricName})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-zinc-500 uppercase tracking-wider mb-1.5 font-mono text-[9px]">Mockup Product Image</label>
                  <ImageUpload 
                    onImagesUploaded={(urls) => setProductImageUrls(urls)}
                    existingImages={productImageUrls}
                    multiple={true}
                  />
                </div>

                <div>
                  <label className="block font-bold text-zinc-500 uppercase tracking-wider mb-1.5 font-mono text-[9px]">Description & Style Context</label>
                  <textarea
                    rows="3"
                    value={productDescription}
                    onChange={(e) => setProductDescription(e.target.value)}
                    placeholder="Describe design features, styling suggestions, or custom packaging specifications..."
                    className="w-full px-3 py-2.5 rounded-xl border border-[#e8ded1] focus:outline-none bg-[#faf8f5]/50 text-xs leading-relaxed"
                  />
                </div>

                <div className="pt-4 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowFormModal(false)}
                    className="bg-[#faf8f5] text-[#8d6e63] px-5 py-2.5 rounded-xl font-bold uppercase tracking-wider hover:bg-zinc-100 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-[#3e2723] text-white px-5 py-2.5 rounded-xl font-bold uppercase tracking-wider hover:bg-[#543b35] transition-colors shadow"
                  >
                    Save Product
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
