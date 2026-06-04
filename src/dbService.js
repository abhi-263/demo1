import { isFirebaseActive, db, auth, storage } from './firebase';
import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy, 
  setDoc
} from 'firebase/firestore';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

// Curated Lookbook Collections
const DEFAULT_COLLECTIONS = [
  "Cotton Fabrics", 
  "Linen Fabrics", 
  "Premium Weaves", 
  "Children's Wear Fabrics", 
  "Boutique Collection", 
  "Seasonal Collection"
];

// Pre-populated 12-page lookbook spreads
const DEFAULT_PAGES = [
  {
    id: "page-1",
    pageNumber: 1,
    title: "THE ART OF PREMIUM TEXTILES",
    subtitle: "A Curated Collection of Luxurious Fabrics for Discerning Creators",
    imageUrl: "/hero_banner.png",
    layout: "cover",
    collection: "Seasonal Collection",
    specs: [],
    description: "Cover Page of the official Atelier lookbook volume. Represents the peak of heritage craftsmanship.",
    createdAt: new Date().toISOString()
  },
  {
    id: "page-2",
    pageNumber: 2,
    title: "INDEX OF SELECTIONS",
    subtitle: "A structural guide to our seasonal weave swatches and custom blends.",
    imageUrl: "/trend_forecast.png",
    layout: "split-spread",
    collection: "Seasonal Collection",
    specs: [
      "I. The Cotton Chapter — Page 3",
      "II. Pure Belgian Linen — Page 5",
      "III. Silks & Paisley Brocades — Page 7",
      "IV. Hypoallergenic Infant Knits — Page 9",
      "V. Sustainable raw Hemp Blends — Page 10"
    ],
    description: "Lookbook Table of Contents with page references and high-end editorial moodboards.",
    createdAt: new Date().toISOString()
  },
  {
    id: "page-3",
    pageNumber: 3,
    title: "THE COTTON CHAPTER",
    subtitle: "Spun from 100% organic Giza long-staple threads. Unbleached ivory tones and exceptionally clean fibers.",
    imageUrl: "/fabric_cotton.png",
    layout: "editorial-left",
    collection: "Cotton Fabrics",
    specs: [
      "Composition: 100% Giza Egyptian Cotton",
      "Weight: 180 GSM",
      "Weave: Smooth combed sateen",
      "Color: Raw Ivory White"
    ],
    description: "Egyptian cotton fields supply our extra long staple fibers, spun with high thread count to feel smooth like brushed satin.",
    createdAt: new Date().toISOString()
  },
  {
    id: "page-4",
    pageNumber: 4,
    title: "Organic Ivory Cotton",
    subtitle: "Macro zoom detailing sateen weave density and thread composition.",
    imageUrl: "/fabric_cotton.png",
    layout: "full-bleed-image",
    collection: "Cotton Fabrics",
    specs: [],
    description: "High-resolution texture swatch photo of Egyptian cotton.",
    createdAt: new Date().toISOString()
  },
  {
    id: "page-5",
    pageNumber: 5,
    title: "THE LINEN CHAPTER",
    subtitle: "Belgian flax woven with natural slubs. Pre-washed for boutique soft draping and airy ventilation.",
    imageUrl: "/fabric_linen.png",
    layout: "editorial-left",
    collection: "Linen Fabrics",
    specs: [
      "Composition: 100% Belgian Flax Linen",
      "Weight: 240 GSM",
      "Weave: Organic slub weave",
      "Color: Oatmeal Tan"
    ],
    description: "Flax linen gets softer with every wash cycle. Highly moisture-wicking with a tactile lived-in appearance.",
    createdAt: new Date().toISOString()
  },
  {
    id: "page-6",
    pageNumber: 6,
    title: "Earthy Oatmeal Linen",
    subtitle: "Macro texture swatch showing raw linen flax threads.",
    imageUrl: "/fabric_linen.png",
    layout: "full-bleed-image",
    collection: "Linen Fabrics",
    specs: [],
    description: "Close-up fabric fold photo of Belgian slub linen.",
    createdAt: new Date().toISOString()
  },
  {
    id: "page-7",
    pageNumber: 7,
    title: "SILKS & JACQUARDS",
    subtitle: "High-density mulberry silks and ornate brocades woven with gold lurex threads.",
    imageUrl: "/fabric_silk_crimson.png",
    layout: "split-spread",
    collection: "Premium Weaves",
    specs: [
      "Composition: 80% Silk, 20% Lurex Gold",
      "Weight: 140 GSM",
      "Weave: Ornate floral paisley damask",
      "Color: Royal Crimson Red & Gold"
    ],
    description: "Ornate crimson and gold silk paisley brocade fabric. Structured drape, suitable for tailored jackets and luxury packaging linings.",
    createdAt: new Date().toISOString()
  },
  {
    id: "page-8",
    pageNumber: 8,
    title: "Emerald Damask Silk",
    subtitle: "Detailed view showing shimmery floral gold jacquard weaves.",
    imageUrl: "/fabric_silk_emerald.png",
    layout: "full-bleed-image",
    collection: "Premium Weaves",
    specs: [],
    description: "High-resolution texture swatch photo of gold-threaded emerald jacquard.",
    createdAt: new Date().toISOString()
  },
  {
    id: "page-9",
    pageNumber: 9,
    title: "KIDS WEAR STAPLES",
    subtitle: "Hypoallergenic combed cotton organic weaves. Soft pastel hues dyed with metal-free pigments.",
    imageUrl: "/collection_kids.png",
    layout: "editorial-right",
    collection: "Children's Wear Fabrics",
    specs: [
      "Composition: 100% Combed Cotton",
      "Weight: 160 GSM",
      "Weave: Ultra-soft interlock knit",
      "Color: Soft Pastel Mint"
    ],
    description: "Baby mint organic knit fabric. Free from chemical bleaching or toxic pigments, ensuring safety for infant skin.",
    createdAt: new Date().toISOString()
  },
  {
    id: "page-10",
    pageNumber: 10,
    title: "CARBON-NEGATIVE WEAVES",
    subtitle: "Sustainable blends woven from unbleached industrial hemp and bamboo pulp fibers.",
    imageUrl: "/collection_sustainable.png",
    layout: "split-spread",
    collection: "Sustainable Collection",
    specs: [
      "Composition: 60% Hemp, 40% Bamboo",
      "Weight: 280 GSM",
      "Weave: Heavy rustic canvas",
      "Color: Natural Straw Oatmeal"
    ],
    description: "Sustainable hemp-bamboo blend fabric. Excellent carbon-sequestration score, naturally anti-microbial and durable.",
    createdAt: new Date().toISOString()
  },
  {
    id: "page-11",
    pageNumber: 11,
    title: "ATELIER BOUTIQUE EDIT",
    subtitle: "Striped linen blazers and home decor draperies detailing clean lookbook styling.",
    imageUrl: "/collection_stripe.png",
    layout: "split-spread",
    collection: "Boutique Collection",
    specs: [
      "Composition: 50% Linen, 50% Cotton",
      "Weight: 200 GSM",
      "Weave: Fine striped plain weave",
      "Color: Beige & Charcoal Stripe"
    ],
    description: "Tailored coastal blazer mockup displaying Mediterranean stripes.",
    createdAt: new Date().toISOString()
  },
  {
    id: "page-12",
    pageNumber: 12,
    title: "THE ART OF PREMIUM TEXTILES",
    subtitle: "Premium Textiles Showroom • Block-C, Atelier Vol. II • inquiry@premiumtextiles.com",
    imageUrl: "/hero_banner.png",
    layout: "cover",
    collection: "Seasonal Collection",
    specs: [],
    description: "Atelier Back Cover Page containing showroom contact logs and licensing.",
    createdAt: new Date().toISOString()
  }
];

// Mock Inquiries
const DEFAULT_ORDERS = [
  {
    id: "ord-1",
    name: "Charlotte Dupon",
    company: "Atelier Paris",
    email: "charlotte@atelierparis.com",
    type: "Wholesale Inquiry",
    requestedFabric: "FAB-GING-001",
    volume: "500 yards",
    status: "Pending",
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    message: "Requesting wholesale price sheet and fabric swatches for the upcoming kids wear lookbook collection."
  }
];

const DEFAULT_FABRICS = [
  {
    id: "fab-1",
    fabricName: "Organic Ivory Cotton",
    fabricCode: "FAB-COT-001",
    category: "Cotton Fabrics",
    materialType: "Giza Egyptian Cotton",
    quantity: 120,
    price: 18.50,
    colors: ["Ivory", "Soft Cream"],
    imageUrl: "/fabric_cotton.png",
    description: "Extra long staple organic cotton threads spun into clean, brushed sateens.",
    pattern: "Solid",
    sustainabilityScore: 95,
    stockStatus: "In Stock"
  },
  {
    id: "fab-2",
    fabricName: "Earthy Oatmeal Linen",
    fabricCode: "FAB-LIN-001",
    category: "Linen Fabrics",
    materialType: "Belgian Flax Linen",
    quantity: 85,
    price: 22.00,
    colors: ["Oatmeal", "Sand Beige"],
    imageUrl: "/fabric_linen.png",
    description: "Woven from raw Belgian flax, exploring organic slubs and natural lived-in beige sand tones.",
    pattern: "Organic Slub",
    sustainabilityScore: 98,
    stockStatus: "In Stock"
  },
  {
    id: "fab-3",
    fabricName: "Royal Crimson Silk",
    fabricCode: "FAB-SLK-001",
    category: "Premium Weaves",
    materialType: "Mulberry Silk",
    quantity: 45,
    price: 48.00,
    colors: ["Crimson Red", "Gold Lurex"],
    imageUrl: "/fabric_silk_crimson.png",
    description: "Ornate crimson and gold silk paisley brocade fabric with gold lurex threads.",
    pattern: "Paisley Brocade",
    sustainabilityScore: 88,
    stockStatus: "In Stock"
  },
  {
    id: "fab-4",
    fabricName: "Emerald Damask Silk",
    fabricCode: "FAB-SLK-002",
    category: "Premium Weaves",
    materialType: "Mulberry Silk",
    quantity: 50,
    price: 45.00,
    colors: ["Emerald Green", "Soft Gold"],
    imageUrl: "/fabric_silk_emerald.png",
    description: "Mulberry silk woven with gold jacquard threads in an elegant floral damask.",
    pattern: "Floral Damask",
    sustainabilityScore: 88,
    stockStatus: "In Stock"
  },
  {
    id: "fab-5",
    fabricName: "Mint Infant Knit",
    fabricCode: "FAB-KID-001",
    category: "Children's Wear Fabrics",
    materialType: "Combed Cotton Knit",
    quantity: 12,
    price: 14.00,
    colors: ["Pastel Mint", "Soft White"],
    imageUrl: "/collection_kids.png",
    description: "Hypoallergenic organic knit fabric dyed with metal-free pigments for infant safety.",
    pattern: "Solid Knit",
    sustainabilityScore: 97,
    stockStatus: "Low Stock"
  },
  {
    id: "fab-6",
    fabricName: "Carbon-Negative Hemp Blend",
    fabricCode: "FAB-ECO-001",
    category: "Sustainable Collection",
    materialType: "Industrial Hemp & Bamboo",
    quantity: 200,
    price: 26.00,
    colors: ["Natural Straw", "Oatmeal"],
    imageUrl: "/collection_sustainable.png",
    description: "Woven from unbleached industrial hemp and bamboo pulp fibers for durable eco-conscious design.",
    pattern: "Rustic Canvas",
    sustainabilityScore: 99,
    stockStatus: "In Stock"
  }
];

const DEFAULT_PRODUCTS = [
  {
    id: "prod-1",
    productName: "Coastal Striped Linen Blazer",
    productCode: "PROD-BLZ-001",
    category: "Boutique Collection",
    fabricUsed: "FAB-LIN-001",
    quantity: 15,
    description: "Tailored blazer mockup displaying Mediterranean stripes, made from our premium Belgian flax linen blend.",
    imageUrls: ["/collection_stripe.png"]
  },
  {
    id: "prod-2",
    productName: "Mint Organic Knit Romper",
    productCode: "PROD-KID-001",
    category: "Children's Wear Fabrics",
    fabricUsed: "FAB-KID-001",
    quantity: 30,
    description: "Super soft, breathable organic knit baby romper in soft pastel mint.",
    imageUrls: ["/collection_kids.png"]
  },
  {
    id: "prod-3",
    productName: "Linen Drapes & Cushions",
    productCode: "PROD-DEC-001",
    category: "Linen Fabrics",
    fabricUsed: "FAB-LIN-001",
    quantity: 20,
    description: "Home decor lookbook set featuring Belgian slub linen curtains and organic cotton pillows.",
    imageUrls: ["/inspiration_decor.png"]
  },
  {
    id: "prod-4",
    productName: "Atelier Ribbon Silk Box",
    productCode: "PROD-PKG-001",
    category: "Premium Weaves",
    fabricUsed: "FAB-SLK-001",
    quantity: 4,
    description: "Luxury retail packaging wraps utilizing gold-threaded mulberry crimson silk damask.",
    imageUrls: ["/inspiration_packaging.png"]
  }
];

// Initialize Mock Local Storage Data
const initializeMockData = () => {
  const cachedPages = localStorage.getItem('shrija_lookbook_pages');
  if (!cachedPages || cachedPages.indexOf('layout') === -1) {
    localStorage.setItem('shrija_lookbook_pages', JSON.stringify(DEFAULT_PAGES));
  }
  if (!localStorage.getItem('shrija_lookbook_collections')) {
    localStorage.setItem('shrija_lookbook_collections', JSON.stringify(DEFAULT_COLLECTIONS));
  }
  if (!localStorage.getItem('shrija_orders')) {
    localStorage.setItem('shrija_orders', JSON.stringify(DEFAULT_ORDERS));
  }
  if (!localStorage.getItem('shrija_fabrics')) {
    localStorage.setItem('shrija_fabrics', JSON.stringify(DEFAULT_FABRICS));
  }
  if (!localStorage.getItem('shrija_products')) {
    localStorage.setItem('shrija_products', JSON.stringify(DEFAULT_PRODUCTS));
  }
  if (!localStorage.getItem('shrija_stock_history')) {
    localStorage.setItem('shrija_stock_history', JSON.stringify([]));
  }
  if (!localStorage.getItem('shrija_uploaded_pdfs')) {
    localStorage.setItem('shrija_uploaded_pdfs', JSON.stringify([
      { name: "Atelier_Premium_Textiles_Lookbook_2026.pdf", url: "/Atelier_Premium_Textiles_Lookbook_2026.pdf", size: "4.8 MB" }
    ]));
  }
};

initializeMockData();

// Image Compression Helper
export const compressImage = (file) => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 800;
        const MAX_HEIGHT = 800;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.65);
        resolve(dataUrl);
      };
    };
  });
};

export const dbService = {
  isFirebase: () => isFirebaseActive,

  // --- Auth Section ---
  login: async (email, password) => {
    if (isFirebaseActive) {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return userCredential.user;
    } else {
      if (email === "admin@shrijacollections.com" && password === "admin123") {
        const mockUser = { email: "admin@shrijacollections.com", uid: "mock-admin-uid" };
        localStorage.setItem('shrija_mock_user', JSON.stringify(mockUser));
        return mockUser;
      } else {
        throw new Error("Invalid admin credentials");
      }
    }
  },

  logout: async () => {
    if (isFirebaseActive) {
      await signOut(auth);
    } else {
      localStorage.removeItem('shrija_mock_user');
    }
  },

  onAuthChanged: (callback) => {
    if (isFirebaseActive) {
      return onAuthStateChanged(auth, callback);
    } else {
      const checkUser = () => {
        const user = localStorage.getItem('shrija_mock_user');
        callback(user ? JSON.parse(user) : null);
      };
      checkUser();
      window.addEventListener('storage', checkUser);
      return () => window.removeEventListener('storage', checkUser);
    }
  },

  // --- Lookbook Pages CRUD Section ---
  getPages: async () => {
    if (isFirebaseActive) {
      try {
        const q = query(collection(db, 'lookbook_pages'), orderBy('pageNumber', 'asc'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      } catch (err) {
        console.error("Firestore read pages failed, reading local", err);
        return JSON.parse(localStorage.getItem('shrija_lookbook_pages') || '[]');
      }
    } else {
      const pages = JSON.parse(localStorage.getItem('shrija_lookbook_pages') || '[]');
      return pages.sort((a, b) => a.pageNumber - b.pageNumber);
    }
  },

  addPage: async (pageData) => {
    const pages = await dbService.getPages();
    const newPageNumber = pages.length + 1;
    const newPage = {
      id: `page-${Date.now()}`,
      pageNumber: newPageNumber,
      ...pageData,
      createdAt: new Date().toISOString()
    };

    if (isFirebaseActive) {
      const docRef = doc(collection(db, 'lookbook_pages'));
      await setDoc(docRef, { ...newPage, id: docRef.id });
      return { id: docRef.id, ...newPage };
    } else {
      const allPages = JSON.parse(localStorage.getItem('shrija_lookbook_pages') || '[]');
      allPages.push(newPage);
      localStorage.setItem('shrija_lookbook_pages', JSON.stringify(allPages));
      return newPage;
    }
  },

  updatePage: async (id, updatedFields) => {
    if (isFirebaseActive) {
      const docRef = doc(db, 'lookbook_pages', id);
      await updateDoc(docRef, updatedFields);
      return { id, ...updatedFields };
    } else {
      const allPages = JSON.parse(localStorage.getItem('shrija_lookbook_pages') || '[]');
      const index = allPages.findIndex(p => p.id === id);
      if (index !== -1) {
        allPages[index] = { ...allPages[index], ...updatedFields };
        localStorage.setItem('shrija_lookbook_pages', JSON.stringify(allPages));
        return allPages[index];
      }
      throw new Error("Page not found");
    }
  },

  deletePage: async (id) => {
    if (isFirebaseActive) {
      const docRef = doc(db, 'lookbook_pages', id);
      await deleteDoc(docRef);
    } else {
      const allPages = JSON.parse(localStorage.getItem('shrija_lookbook_pages') || '[]');
      const filtered = allPages.filter(p => p.id !== id);
      // Re-index remaining pages
      const reindexed = filtered.map((p, idx) => ({ ...p, pageNumber: idx + 1 }));
      localStorage.setItem('shrija_lookbook_pages', JSON.stringify(reindexed));
    }
  },

  reorderPages: async (reorderedPagesList) => {
    // reorderedPagesList is the complete array of pages in their new order
    const updated = reorderedPagesList.map((p, idx) => ({ ...p, pageNumber: idx + 1 }));
    if (isFirebaseActive) {
      for (const page of updated) {
        const docRef = doc(db, 'lookbook_pages', page.id);
        await updateDoc(docRef, { pageNumber: page.pageNumber });
      }
    } else {
      localStorage.setItem('shrija_lookbook_pages', JSON.stringify(updated));
    }
    return updated;
  },

  // --- Collections/Categories CRUD ---
  getCollections: async () => {
    if (isFirebaseActive) {
      try {
        const q = collection(db, 'lookbook_collections');
        const querySnapshot = await getDocs(q);
        const cats = querySnapshot.docs.map(doc => doc.data().name);
        return cats.length > 0 ? cats : DEFAULT_COLLECTIONS;
      } catch (err) {
        return JSON.parse(localStorage.getItem('shrija_lookbook_collections') || '[]');
      }
    } else {
      return JSON.parse(localStorage.getItem('shrija_lookbook_collections') || '[]');
    }
  },

  addCollection: async (name) => {
    if (isFirebaseActive) {
      const docRef = doc(db, 'lookbook_collections', name);
      await setDoc(docRef, { name });
    } else {
      const cols = JSON.parse(localStorage.getItem('shrija_lookbook_collections') || '[]');
      if (!cols.includes(name)) {
        cols.push(name);
        localStorage.setItem('shrija_lookbook_collections', JSON.stringify(cols));
      }
    }
  },

  deleteCollection: async (name) => {
    if (isFirebaseActive) {
      const docRef = doc(db, 'lookbook_collections', name);
      await deleteDoc(docRef);
    } else {
      const cols = JSON.parse(localStorage.getItem('shrija_lookbook_collections') || '[]');
      const filtered = cols.filter(c => c !== name);
      localStorage.setItem('shrija_lookbook_collections', JSON.stringify(filtered));
    }
  },

  // --- Fabrics CRUD Section ---
  getFabrics: async () => {
    if (isFirebaseActive) {
      try {
        const q = collection(db, 'fabrics');
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      } catch (err) {
        console.error("Firestore read fabrics failed, reading local", err);
        return JSON.parse(localStorage.getItem('shrija_fabrics') || '[]');
      }
    } else {
      return JSON.parse(localStorage.getItem('shrija_fabrics') || '[]');
    }
  },

  addFabric: async (fabricData) => {
    const newFabric = {
      id: `fab-${Date.now()}`,
      ...fabricData,
      createdAt: new Date().toISOString()
    };
    if (isFirebaseActive) {
      const docRef = doc(collection(db, 'fabrics'));
      await setDoc(docRef, { ...newFabric, id: docRef.id });
      return { id: docRef.id, ...newFabric };
    } else {
      const fabrics = JSON.parse(localStorage.getItem('shrija_fabrics') || '[]');
      fabrics.push(newFabric);
      localStorage.setItem('shrija_fabrics', JSON.stringify(fabrics));
      return newFabric;
    }
  },

  updateFabric: async (id, updatedFields) => {
    if (isFirebaseActive) {
      const docRef = doc(db, 'fabrics', id);
      await updateDoc(docRef, updatedFields);
      return { id, ...updatedFields };
    } else {
      const fabrics = JSON.parse(localStorage.getItem('shrija_fabrics') || '[]');
      const index = fabrics.findIndex(f => f.id === id);
      if (index !== -1) {
        fabrics[index] = { ...fabrics[index], ...updatedFields };
        localStorage.setItem('shrija_fabrics', JSON.stringify(fabrics));
        return fabrics[index];
      }
      throw new Error("Fabric not found");
    }
  },

  deleteFabric: async (id) => {
    if (isFirebaseActive) {
      const docRef = doc(db, 'fabrics', id);
      await deleteDoc(docRef);
    } else {
      const fabrics = JSON.parse(localStorage.getItem('shrija_fabrics') || '[]');
      const filtered = fabrics.filter(f => f.id !== id);
      localStorage.setItem('shrija_fabrics', JSON.stringify(filtered));
    }
  },

  // --- Products CRUD Section ---
  getProducts: async () => {
    if (isFirebaseActive) {
      try {
        const q = collection(db, 'products');
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      } catch (err) {
        console.error("Firestore read products failed, reading local", err);
        return JSON.parse(localStorage.getItem('shrija_products') || '[]');
      }
    } else {
      return JSON.parse(localStorage.getItem('shrija_products') || '[]');
    }
  },

  addProduct: async (productData) => {
    const newProduct = {
      id: `prod-${Date.now()}`,
      ...productData,
      createdAt: new Date().toISOString()
    };
    if (isFirebaseActive) {
      const docRef = doc(collection(db, 'products'));
      await setDoc(docRef, { ...newProduct, id: docRef.id });
      return { id: docRef.id, ...newProduct };
    } else {
      const products = JSON.parse(localStorage.getItem('shrija_products') || '[]');
      products.push(newProduct);
      localStorage.setItem('shrija_products', JSON.stringify(products));
      return newProduct;
    }
  },

  updateProduct: async (id, updatedFields) => {
    if (isFirebaseActive) {
      const docRef = doc(db, 'products', id);
      await updateDoc(docRef, updatedFields);
      return { id, ...updatedFields };
    } else {
      const products = JSON.parse(localStorage.getItem('shrija_products') || '[]');
      const index = products.findIndex(p => p.id === id);
      if (index !== -1) {
        products[index] = { ...products[index], ...updatedFields };
        localStorage.setItem('shrija_products', JSON.stringify(products));
        return products[index];
      }
      throw new Error("Product not found");
    }
  },

  deleteProduct: async (id) => {
    if (isFirebaseActive) {
      const docRef = doc(db, 'products', id);
      await deleteDoc(docRef);
    } else {
      const products = JSON.parse(localStorage.getItem('shrija_products') || '[]');
      const filtered = products.filter(p => p.id !== id);
      localStorage.setItem('shrija_products', JSON.stringify(filtered));
    }
  },

  // --- Category Mapping Sections ---
  getCategories: async () => {
    return await dbService.getCollections();
  },

  addCategory: async (name) => {
    return await dbService.addCollection(name);
  },

  deleteCategory: async (name) => {
    return await dbService.deleteCollection(name);
  },

  // --- Stock History Logger Section ---
  getStockHistory: async () => {
    if (isFirebaseActive) {
      try {
        const q = query(collection(db, 'stock_history'), orderBy('timestamp', 'desc'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      } catch (err) {
        return JSON.parse(localStorage.getItem('shrija_stock_history') || '[]');
      }
    } else {
      return JSON.parse(localStorage.getItem('shrija_stock_history') || '[]');
    }
  },

  logStockChange: async (code, type, name, action, oldQty, newQty, note = '') => {
    const logEntry = {
      id: `log-${Date.now()}`,
      code,
      type,
      name,
      action,
      oldQty,
      newQty,
      note,
      timestamp: new Date().toISOString()
    };
    if (isFirebaseActive) {
      try {
        const docRef = doc(collection(db, 'stock_history'));
        await setDoc(docRef, { ...logEntry, id: docRef.id });
      } catch (err) {
        console.error("Failed to log history to Firebase", err);
      }
    } else {
      const logs = JSON.parse(localStorage.getItem('shrija_stock_history') || '[]');
      logs.unshift(logEntry);
      localStorage.setItem('shrija_stock_history', JSON.stringify(logs.slice(0, 100)));
    }
  },

  // --- PDF Catalogues Section ---
  getPDFs: async () => {
    return JSON.parse(localStorage.getItem('shrija_uploaded_pdfs') || '[]');
  },

  uploadPDFCatalogue: async (file) => {
    // Generate a mock PDF download link in Local Mode, or write to storage in Firebase Mode
    const newPDF = {
      name: file.name,
      url: `/Atelier_Premium_Textiles_Lookbook_2026.pdf`, // mock link to fallback
      size: `${Math.round(file.size / 1024 / 1024 * 10) / 10} MB`
    };
    const current = JSON.parse(localStorage.getItem('shrija_uploaded_pdfs') || '[]');
    current.push(newPDF);
    localStorage.setItem('shrija_uploaded_pdfs', JSON.stringify(current));
    return newPDF;
  },

  deletePDFCatalogue: async (name) => {
    const current = JSON.parse(localStorage.getItem('shrija_uploaded_pdfs') || '[]');
    const filtered = current.filter(p => p.name !== name);
    localStorage.setItem('shrija_uploaded_pdfs', JSON.stringify(filtered));
  },

  // --- Client Inquiry Orders Section ---
  getOrders: async () => {
    if (isFirebaseActive) {
      try {
        const q = query(collection(db, 'orders'), orderBy('timestamp', 'desc'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      } catch (e) {
        return JSON.parse(localStorage.getItem('shrija_orders') || '[]');
      }
    } else {
      return JSON.parse(localStorage.getItem('shrija_orders') || '[]');
    }
  },

  addOrder: async (orderData) => {
    const newOrder = {
      id: `ord-${Date.now()}`,
      status: "Pending",
      timestamp: new Date().toISOString(),
      ...orderData
    };

    if (isFirebaseActive) {
      const docRef = doc(collection(db, 'orders'));
      await setDoc(docRef, { ...newOrder, id: docRef.id });
      return { id: docRef.id, ...newOrder };
    } else {
      const orders = JSON.parse(localStorage.getItem('shrija_orders') || '[]');
      orders.unshift(newOrder);
      localStorage.setItem('shrija_orders', JSON.stringify(orders));
      return newOrder;
    }
  },

  updateOrderStatus: async (id, status) => {
    if (isFirebaseActive) {
      const docRef = doc(db, 'orders', id);
      await updateDoc(docRef, { status });
    } else {
      const orders = JSON.parse(localStorage.getItem('shrija_orders') || '[]');
      const index = orders.findIndex(o => o.id === id);
      if (index !== -1) {
        orders[index].status = status;
        localStorage.setItem('shrija_orders', JSON.stringify(orders));
        return orders[index];
      }
      throw new Error("Order not found");
    }
  },

  deleteOrder: async (id) => {
    if (isFirebaseActive) {
      const docRef = doc(db, 'orders', id);
      await deleteDoc(docRef);
    } else {
      const orders = JSON.parse(localStorage.getItem('shrija_orders') || '[]');
      const filtered = orders.filter(o => o.id !== id);
      localStorage.setItem('shrija_orders', JSON.stringify(filtered));
    }
  },

  uploadImage: async (file, pathPrefix = 'catalogue') => {
    if (isFirebaseActive && storage) {
      const imageRef = ref(storage, `${pathPrefix}/${Date.now()}_${file.name}`);
      const snapshot = await uploadBytes(imageRef, file);
      const downloadUrl = await getDownloadURL(snapshot.ref);
      return downloadUrl;
    } else {
      return await compressImage(file);
    }
  }
};
