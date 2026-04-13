
import React, { useState } from 'react';
import { Product } from '../types';
import { PRODUCTS } from '../constants';
import { StyleAnalysis } from '../services/geminiService';
import { RefreshCw, AlertCircle, ScanFace, Download, ShoppingBag, ChevronRight, Eye, EyeOff, CheckCircle2, Star, Lightbulb, ArrowLeft } from 'lucide-react';

interface ResultViewProps {
  originalImage: string;
  resultImage: string | null;
  analysis: StyleAnalysis | null;
  product: Product;
  loading: boolean;
  error: string | null;
  onRetake: () => void;
  onRetry: () => void;
  onTryAnother: (product: Product) => void;
  onGoBack: () => void;
  allProducts: Product[];
  activeTheme: 'light' | 'dark';
}

const ResultView: React.FC<ResultViewProps> = ({ 
  originalImage, 
  resultImage, 
  product, 
  loading, 
  error,
  analysis,
  onRetake,
  onRetry,
  onTryAnother,
  onGoBack,
  allProducts,
  activeTheme
}) => {
  const [showOriginal, setShowOriginal] = useState(false);

  const recommendedProducts = analysis?.recommendedIds 
    ? PRODUCTS.filter(p => analysis.recommendedIds.includes(p.id))
    : [];

  // All other products excluding the current one
  const moreProducts = allProducts.filter(p => p.id !== product.id);

  const handleDownload = () => {
    if (!resultImage) return;
    const link = document.createElement('a');
    link.href = resultImage;
    link.download = `stylegenie-tryon-${product.name.toLowerCase().replace(/\s+/g, '-')}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={`fixed inset-0 z-[90] overflow-y-auto pt-20 sm:pt-24 pb-20 px-4 sm:px-6 md:px-12 flex flex-col items-center animate-in fade-in duration-1000 transition-colors duration-500 ${activeTheme === 'dark' ? 'bg-onyx' : 'bg-[#F9F9FB]'}`}>
      <div className="max-w-6xl w-full">
        {/* Go Back Button */}
        <button
          onClick={onGoBack}
          className={`mb-8 flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all active:scale-95 border ${activeTheme === 'dark' ? 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50 shadow-sm'}`}
        >
          <ArrowLeft className="w-4 h-4" /> Go Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-start mb-16 sm:mb-20">
          
          {/* Visual Presentation */}
          <div className="flex flex-col gap-4 sm:gap-6 lg:sticky lg:top-28">
              <div className={`relative aspect-[4/5] rounded-[3rem] overflow-hidden border transition-colors shadow-2xl group ${activeTheme === 'dark' ? 'bg-surface border-white/10' : 'bg-white border-slate-200'}`}>
                  <img 
                      src={showOriginal ? originalImage : (resultImage || originalImage)} 
                      alt="Synthesis Result" 
                      className={`w-full h-full object-cover transition-all duration-500 ${loading ? 'scale-110 blur-3xl opacity-40' : 'scale-100 opacity-100'}`} 
                  />

                  {/* Gender Mismatch Overlay */}
                  {!loading && analysis?.genderMismatch && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-10 text-center z-30 bg-black/80 backdrop-blur-xl">
                          <div className="w-16 h-16 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center mb-6">
                              <AlertCircle className="w-8 h-8 text-amber-400" />
                          </div>
                          <h2 className="text-2xl font-black mb-3 tracking-tight text-white">Collection Mismatch</h2>
                          <p className="text-white/60 text-sm leading-relaxed max-w-sm mb-6">
                              {analysis.genderMismatchMessage || "This product is designed for a different category. Please select a product that matches your profile for the best try-on experience."}
                          </p>
                          <button onClick={onGoBack} className="px-8 py-3 rounded-2xl font-black transition-all uppercase tracking-widest text-[10px] bg-brand-500 text-white hover:bg-brand-600 active:scale-95">
                              Browse Matching Products
                          </button>
                      </div>
                  )}

                  {loading && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-black/40 backdrop-blur-sm">
                          <div className="w-24 h-24 relative mb-6">
                              <div className="absolute inset-0 border-2 border-brand-500/30 rounded-full animate-ping"></div>
                              <div className="absolute inset-0 border-t-2 border-brand-500 rounded-full animate-spin"></div>
                              <ScanFace className="absolute inset-0 w-8 h-8 m-auto text-brand-500 animate-pulse" />
                          </div>
                          <h4 className={`text-xl font-black tracking-widest italic mb-2 ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>ANALYZING FACE</h4>
                          <p className={`text-[10px] font-bold tracking-[0.4em] uppercase ${activeTheme === 'dark' ? 'text-white/30' : 'text-slate-400'}`}>Synthesizing Precision Optics</p>
                      </div>
                  )}
                  
                  {error && (
                      <div className={`absolute inset-0 flex flex-col items-center justify-center p-12 text-center z-30 backdrop-blur-3xl ${activeTheme === 'dark' ? 'bg-black/90' : 'bg-white/90'}`}>
                          <AlertCircle className="w-12 h-12 text-red-500 mb-6" />
                          <h2 className={`text-2xl font-black mb-2 tracking-tight ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>System Interrupt</h2>
                          <p className={`mb-8 text-sm leading-relaxed ${activeTheme === 'dark' ? 'text-white/40' : 'text-slate-500'}`}>{error}</p>
                          <button onClick={onRetry} className={`px-8 py-3 rounded-xl font-black transition-all uppercase tracking-widest text-[10px] ${activeTheme === 'dark' ? 'bg-white text-black hover:bg-brand-500 hover:text-white' : 'bg-slate-900 text-white hover:bg-brand-600'}`}>Retry Projection</button>
                      </div>
                  )}

                  {!loading && resultImage && (
                      <div className="absolute top-8 left-8 right-8 flex justify-between items-start pointer-events-none">
                          <div className="px-4 py-2 rounded-2xl flex items-center gap-2 bg-black/50 backdrop-blur-md border border-brand-500/30">
                              <div className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse"></div>
                              <span className="text-[9px] font-black uppercase tracking-widest text-brand-400">
                                  {showOriginal ? 'Base Photo' : 'AI Simulation'}
                              </span>
                          </div>
                          <div className="flex gap-2 pointer-events-auto">
                              <button 
                                  onClick={() => setShowOriginal(!showOriginal)}
                                  className="p-3 rounded-full bg-black/50 backdrop-blur-md border border-brand-500/30 hover:bg-brand-500/20 transition-all"
                                  title="Toggle Comparison"
                              >
                                  {showOriginal ? <Eye className="w-4 h-4 text-brand-400" /> : <EyeOff className="w-4 h-4 text-brand-400" />}
                              </button>
                          </div>
                      </div>
                  )}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <button onClick={onRetake} className={`flex-1 py-4 sm:py-5 rounded-[1.5rem] sm:rounded-[2rem] border font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-3 active:scale-95 ${activeTheme === 'dark' ? 'bg-white/5 border-white/10 text-white hover:bg-white/10' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm'}`}>
                      <RefreshCw className="w-4 h-4" /> New Session
                  </button>
                  <button onClick={handleDownload} disabled={!resultImage} className={`flex-1 py-4 sm:py-5 rounded-[1.5rem] sm:rounded-[2rem] font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-3 shadow-xl shadow-brand-500/20 active:scale-95 text-white ${!resultImage ? 'opacity-40 cursor-not-allowed' : ''} ${activeTheme === 'dark' ? 'bg-brand-600 hover:bg-brand-500' : 'bg-slate-900 hover:bg-brand-600'}`}>
                      <Download className="w-4 h-4" /> Capture Snapshot
                  </button>
              </div>
          </div>

          {/* Fit Analysis & Recommendation */}
          <div className="flex flex-col gap-6 sm:gap-8 pt-0 lg:pt-0">
              <div className="space-y-3 sm:space-y-4">
                  <div className={`inline-block px-3 py-1 rounded-lg border transition-colors ${activeTheme === 'dark' ? 'bg-brand-500/10 border-brand-500/20' : 'bg-brand-500/5 border-brand-500/20'}`}>
                      <span className="text-[10px] font-black text-brand-500 uppercase tracking-widest">Digital Optician Report</span>
                  </div>
                  <h1 className={`text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] transition-colors ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{product.name}</h1>
                  <div className="flex items-center gap-6">
                      <span className={`text-4xl font-black transition-colors ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>${product.price}</span>
                      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20">
                          <CheckCircle2 className="w-3 h-3 text-green-500" />
                          <span className="text-[8px] font-black uppercase tracking-widest text-green-500">In Stock</span>
                      </div>
                  </div>
              </div>

              {/* The "Stylist's Verdict" - Simplified as requested */}
              <div className={`p-10 rounded-[2.5rem] border transition-all flex flex-col gap-6 relative overflow-hidden group ${activeTheme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200 shadow-xl shadow-slate-200/50'}`}>
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                      <Lightbulb className="w-24 h-24 text-brand-500" />
                  </div>
                  
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-brand-500"></div>
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-500">Stylist's Verdict</span>
                    </div>
                    <h4 className={`text-3xl font-black uppercase tracking-tighter leading-none ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                      Recommended for Your <span className="text-brand-500 italic">{analysis?.faceShape || 'Profile'}</span>
                    </h4>
                  </div>

                  <div className={`p-8 rounded-2xl border transition-all relative z-10 ${activeTheme === 'dark' ? 'bg-brand-500/10 border-brand-500/20' : 'bg-brand-500/5 border-brand-500/20'}`}>
                      <p className={`text-base md:text-lg leading-relaxed font-semibold italic transition-colors ${activeTheme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
                         "{analysis?.decisionAdvice || "Our digital optician is reviewing your biometric alignment..."}"
                      </p>
                  </div>
              </div>

              <div className="flex flex-col gap-4">
                  <button className={`w-full py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 group shadow-2xl ${activeTheme === 'dark' ? 'bg-white text-black hover:bg-brand-500 hover:text-white' : 'bg-brand-600 text-white hover:bg-brand-700'}`}>
                     <ShoppingBag className="w-5 h-5" /> Proceed to Checkout <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
              </div>
              
              <div className="flex items-center gap-4 px-2">
                  <div className="flex -space-x-3">
                      {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-onyx bg-slate-800 overflow-hidden"><img src={`https://i.pravatar.cc/100?img=${i+10}`} /></div>)}
                  </div>
                  <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Verified Fit for <span className="text-brand-500">{analysis?.faceShape}</span> profiles</span>
              </div>
          </div>
        </div>

        {/* Alternatives Shelf - Stripped of percentages */}
        {!loading && recommendedProducts.length > 0 && (
            <div className="mt-20 pt-20 border-t border-white/5 animate-in fade-in slide-in-from-bottom-10 duration-1000">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Star className="w-4 h-4 text-brand-500 fill-brand-500" />
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-500">Curated Alternatives</span>
                        </div>
                        <h2 className={`text-4xl font-black tracking-tighter transition-colors ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Explore More <span className="text-brand-500 italic">Styles</span></h2>
                    </div>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
                    {recommendedProducts.map(recProduct => (
                        <div key={recProduct.id} className="group cursor-pointer" onClick={() => onTryAnother(recProduct)}>
                            <div className={`relative aspect-[3/4] rounded-[2.5rem] overflow-hidden border mb-4 transition-all ${activeTheme === 'dark' ? 'bg-white/5 border-white/10 group-hover:border-brand-500/50' : 'bg-white border-slate-200 group-hover:border-brand-500/50'}`}>
                                <img src={recProduct.imageUrl} alt={recProduct.name} className="w-full h-full object-cover grayscale opacity-60 transition-all group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                                    <button className="w-full py-4 bg-white text-black rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2">
                                        <ScanFace className="w-4 h-4" /> Quick Swap
                                    </button>
                                </div>
                                <div className="absolute top-4 right-4 px-3 py-1 bg-brand-500 rounded-full text-[8px] font-black text-white uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                                    Top Suggestion
                                </div>
                            </div>
                            <h3 className={`text-base font-black uppercase tracking-tight transition-colors group-hover:text-brand-500 ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{recProduct.name}</h3>
                            <div className="flex items-center justify-between mt-1">
                                <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">${recProduct.price}</p>
                                <span className="text-[9px] font-black text-brand-500 uppercase tracking-tighter">Verified Match</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}
        {/* More Products Section */}
        {!loading && moreProducts.length > 0 && (
            <div className={`mt-20 pt-20 border-t animate-in fade-in slide-in-from-bottom-10 duration-1000 ${activeTheme === 'dark' ? 'border-white/5' : 'border-slate-200'}`}>
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <ShoppingBag className="w-4 h-4 text-brand-500" />
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-500">Browse Collection</span>
                        </div>
                        <h2 className={`text-4xl font-black tracking-tighter transition-colors ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>More <span className="text-brand-500 italic">Products</span></h2>
                    </div>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6">
                    {moreProducts.map(p => (
                        <div key={p.id} className="group cursor-pointer" onClick={() => onTryAnother(p)}>
                            <div className={`relative aspect-[3/4] rounded-2xl overflow-hidden border mb-3 transition-all ${activeTheme === 'dark' ? 'bg-white/5 border-white/10 group-hover:border-brand-500/50' : 'bg-white border-slate-200 group-hover:border-brand-500/50 shadow-sm'}`}>
                                <img src={p.imageUrl} alt={p.name} className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${activeTheme === 'dark' ? 'opacity-70 group-hover:opacity-100' : ''}`} />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                                    <span className="text-[9px] font-black uppercase tracking-widest text-white text-center">Try This On</span>
                                </div>
                            </div>
                            <h3 className={`text-xs font-bold tracking-tight transition-colors group-hover:text-brand-500 truncate ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{p.name}</h3>
                            <p className={`text-[10px] font-bold ${activeTheme === 'dark' ? 'text-white/30' : 'text-slate-400'}`}>${p.price}</p>
                        </div>
                    ))}
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default ResultView;
