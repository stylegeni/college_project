
import React, { useState, useRef } from 'react';
import ProductCard from '../components/ProductCard';
import { Product, ProductCategory } from '../types';
import { Plus, X, Upload, Image } from 'lucide-react';

interface ProductsPageProps {
  activeTheme: 'light' | 'dark';
  onTryOn: (product: Product) => void;
  onUploadTryOn: (product: Product, imageBase64: string) => void;
  allProducts: Product[];
  onAddProduct: (product: Product) => void;
}

const ProductsPage: React.FC<ProductsPageProps> = ({ activeTheme, onTryOn, onUploadTryOn, allProducts, onAddProduct }) => {
  const [showModal, setShowModal] = useState(false);
  const [uploadGender, setUploadGender] = useState<'men' | 'women'>('men');
  const [uploadName, setUploadName] = useState('');
  const [uploadCategory, setUploadCategory] = useState<string>('Shirt');
  const [uploadImage, setUploadImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const menProducts = allProducts.filter(p => p.gender === 'men');
  const womenProducts = allProducts.filter(p => p.gender === 'women');

  const categories = ['Shirt', 'Eyewear', 'Hoodie', 'T-Shirt', 'Watch', 'Women Top'];

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setUploadImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleAddProduct = () => {
    if (!uploadImage || !uploadName.trim()) return;

    const newProduct: Product = {
      id: `custom-${Date.now()}`,
      name: uploadName.trim(),
      category: uploadCategory as ProductCategory,
      price: 0,
      imageUrl: uploadImage,
      description: 'Custom uploaded product',
      gender: uploadGender,
    };

    onAddProduct(newProduct);
    setShowModal(false);
    setUploadImage(null);
    setUploadName('');
    setUploadCategory('Shirt');
    setUploadGender('men');
  };

  const isDark = activeTheme === 'dark';

  return (
    <div className={`min-h-screen pt-24 sm:pt-32 pb-20 transition-colors duration-500 ${isDark ? 'bg-onyx' : 'bg-[#F9F9FB]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Page Header */}
        <header className="mb-12 sm:mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8 animate-in fade-in slide-in-from-bottom-6 duration-1000">
          <div>
            <h1 className={`text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter mb-3 sm:mb-4 leading-[0.85] ${isDark ? 'text-white' : 'text-slate-900'}`}>
              All <span className="text-brand-500 italic">Products</span>
            </h1>
            <p className={`text-base sm:text-lg md:text-xl font-light max-w-2xl ${isDark ? 'text-white/40' : 'text-slate-500'}`}>
              Select any product to try it on with your camera. AI-powered styling in seconds.
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-brand-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-brand-600 transition-all shadow-xl shadow-brand-500/20 active:scale-95 flex-shrink-0"
          >
            <Plus className="w-4 h-4" /> Upload Product
          </button>
        </header>

        {/* Men's Collection */}
        <section className="mb-16 sm:mb-24 md:mb-32">
          <div className="flex items-center gap-4 mb-8 sm:mb-12">
            <div className="h-px flex-1 bg-brand-500/20"></div>
            <h2 className={`text-[10px] font-black uppercase tracking-[0.5em] ${isDark ? 'text-brand-500' : 'text-brand-600'}`}>Men's Collection</h2>
            <div className="h-px flex-1 bg-brand-500/20"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-x-4 sm:gap-x-8 md:gap-x-12 gap-y-10 sm:gap-y-14 md:gap-y-20">
            {menProducts.map(product => (
              <ProductCard key={product.id} product={product} onTryOn={onTryOn} onUploadTryOn={onUploadTryOn} activeTheme={activeTheme} />
            ))}
          </div>
        </section>

        {/* Women's Collection */}
        <section>
          <div className="flex items-center gap-4 mb-8 sm:mb-12">
            <div className="h-px flex-1 bg-brand-500/20"></div>
            <h2 className={`text-[10px] font-black uppercase tracking-[0.5em] ${isDark ? 'text-brand-500' : 'text-brand-600'}`}>Women's Collection</h2>
            <div className="h-px flex-1 bg-brand-500/20"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-x-4 sm:gap-x-8 md:gap-x-12 gap-y-10 sm:gap-y-14 md:gap-y-20">
            {womenProducts.map(product => (
              <ProductCard key={product.id} product={product} onTryOn={onTryOn} onUploadTryOn={onUploadTryOn} activeTheme={activeTheme} />
            ))}
          </div>
        </section>
      </div>

      {/* ═══════════════════ UPLOAD MODAL ═══════════════════ */}
      {showModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowModal(false)}></div>

          {/* Modal */}
          <div className={`relative w-full max-w-md rounded-[2rem] border p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-300 ${isDark ? 'bg-surface border-white/10' : 'bg-white border-slate-200'}`}>
            {/* Close */}
            <button onClick={() => setShowModal(false)} className={`absolute top-6 right-6 p-2 rounded-xl transition-colors ${isDark ? 'hover:bg-white/10 text-white/50' : 'hover:bg-slate-100 text-slate-400'}`}>
              <X className="w-5 h-5" />
            </button>

            <h3 className={`text-2xl font-black tracking-tight mb-8 ${isDark ? 'text-white' : 'text-slate-900'}`}>Upload Product</h3>

            {/* Product Name */}
            <div className="mb-6">
              <label className={`text-[10px] font-black uppercase tracking-[0.3em] block mb-2 ${isDark ? 'text-white/40' : 'text-slate-500'}`}>Product Name</label>
              <input
                type="text"
                value={uploadName}
                onChange={e => setUploadName(e.target.value)}
                placeholder="e.g. Blue Denim Jacket"
                className={`w-full px-5 py-3.5 rounded-xl border text-sm font-semibold outline-none transition-all focus:border-brand-500 ${isDark ? 'bg-white/5 border-white/10 text-white placeholder:text-white/20' : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-300'}`}
              />
            </div>

            {/* Gender Toggle */}
            <div className="mb-6">
              <label className={`text-[10px] font-black uppercase tracking-[0.3em] block mb-2 ${isDark ? 'text-white/40' : 'text-slate-500'}`}>Category</label>
              <div className="flex gap-3">
                {(['men', 'women'] as const).map(g => (
                  <button
                    key={g}
                    onClick={() => setUploadGender(g)}
                    className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] border transition-all ${uploadGender === g ? 'bg-brand-500 text-white border-brand-500' : isDark ? 'bg-white/5 border-white/10 text-white/50 hover:bg-white/10' : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'}`}
                  >
                    {g === 'men' ? "Men's Wear" : "Women's Wear"}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Select */}
            <div className="mb-6">
              <label className={`text-[10px] font-black uppercase tracking-[0.3em] block mb-2 ${isDark ? 'text-white/40' : 'text-slate-500'}`}>Type</label>
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setUploadCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all ${uploadCategory === cat ? 'bg-brand-500 text-white border-brand-500' : isDark ? 'bg-white/5 border-white/10 text-white/40 hover:bg-white/10' : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Image Upload */}
            <div className="mb-8">
              <label className={`text-[10px] font-black uppercase tracking-[0.3em] block mb-2 ${isDark ? 'text-white/40' : 'text-slate-500'}`}>Product Image</label>
              <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileSelect} className="hidden" />
              
              {uploadImage ? (
                <div className="relative">
                  <img src={uploadImage} alt="Preview" className="w-full h-48 object-contain rounded-2xl border border-brand-500/30 bg-black/10" />
                  <button onClick={() => setUploadImage(null)} className="absolute top-2 right-2 p-1.5 bg-red-500/90 text-white rounded-lg hover:bg-red-600 transition-colors">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className={`w-full h-48 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-3 transition-all hover:border-brand-500/50 ${isDark ? 'border-white/10 hover:bg-white/5' : 'border-slate-200 hover:bg-slate-50'}`}
                >
                  <Upload className={`w-8 h-8 ${isDark ? 'text-white/20' : 'text-slate-300'}`} />
                  <span className={`text-[10px] font-black uppercase tracking-widest ${isDark ? 'text-white/30' : 'text-slate-400'}`}>Click to upload image</span>
                </button>
              )}
            </div>

            {/* Add Button */}
            <button
              onClick={handleAddProduct}
              disabled={!uploadImage || !uploadName.trim()}
              className={`w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all active:scale-95 flex items-center justify-center gap-3 ${uploadImage && uploadName.trim() ? 'bg-brand-500 text-white hover:bg-brand-600 shadow-xl shadow-brand-500/20' : isDark ? 'bg-white/5 text-white/20 cursor-not-allowed' : 'bg-slate-100 text-slate-300 cursor-not-allowed'}`}
            >
              <Image className="w-4 h-4" /> Add Product
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
