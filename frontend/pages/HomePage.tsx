
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

import { Sparkles, Camera, Shirt, Zap, ScanFace, Palette, ShieldCheck, ArrowRight, Eye, Brain, Layers, ShoppingBag } from 'lucide-react';

interface HomePageProps {
  activeTheme: 'light' | 'dark';
  onTryOn: (product: Product) => void;
  onUploadTryOn: (product: Product, imageBase64: string) => void;
  allProducts: Product[];
}

const HomePage: React.FC<HomePageProps> = ({ activeTheme, onTryOn, onUploadTryOn, allProducts }) => {
  const menProducts = allProducts.filter(p => p.gender === 'men').slice(0, 2);
  const womenProducts = allProducts.filter(p => p.gender === 'women').slice(0, 2);
  const featured = [...menProducts, ...womenProducts];

  // Hero featured product (the big one on the right)
  const [heroIdx, setHeroIdx] = useState(0);
  const heroProduct = allProducts[heroIdx] || allProducts[0];

  // Auto-rotate hero product every 4s
  useEffect(() => {
    if (allProducts.length <= 1) return;
    const timer = setInterval(() => {
      setHeroIdx(prev => (prev + 1) % allProducts.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [allProducts.length]);

  // Sliding carousel
  const scrollRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let animationId: number;

    const scroll = () => {
      if (!paused) {
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (el.scrollLeft >= maxScroll - 1) {
          el.scrollLeft = 0;
        } else {
          el.scrollLeft += 1;
        }
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animationId);
  }, [paused, allProducts.length]);

  return (
    <div className={`transition-colors duration-500 ${activeTheme === 'dark' ? 'bg-onyx' : 'bg-[#F9F9FB]'}`}>

      {/* ═══ STYLES ═══ */}
      <style>{`
        @keyframes heroProductIn{from{opacity:0;transform:translateX(80px) rotate(-8deg) scale(.85)}to{opacity:1;transform:translateX(0) rotate(-6deg) scale(1)}}
        @keyframes heroTextIn{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
        @keyframes heroFadeIn{from{opacity:0}to{opacity:1}}
        @keyframes watermarkScroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @keyframes cardSlideIn{from{opacity:0;transform:translateY(30px) scale(.95)}to{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes floatSlow{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-20px) rotate(-4deg)}}
        @keyframes glowPulse{0%,100%{box-shadow:0 0 30px rgba(14,165,233,0.3)}50%{box-shadow:0 0 60px rgba(14,165,233,0.5)}}
        @keyframes shimmerBg{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
        .hero-product-in{animation:heroProductIn .8s cubic-bezier(.16,1,.3,1) forwards}
        .hero-text-in{animation:heroTextIn .7s cubic-bezier(.16,1,.3,1) forwards}
        .hero-text-in-1{animation:heroTextIn .7s cubic-bezier(.16,1,.3,1) .1s forwards;opacity:0}
        .hero-text-in-2{animation:heroTextIn .7s cubic-bezier(.16,1,.3,1) .2s forwards;opacity:0}
        .hero-text-in-3{animation:heroTextIn .7s cubic-bezier(.16,1,.3,1) .35s forwards;opacity:0}
        .hero-text-in-4{animation:heroTextIn .7s cubic-bezier(.16,1,.3,1) .5s forwards;opacity:0}
        .hero-fade-in{animation:heroFadeIn .6s ease .3s forwards;opacity:0}
        .hero-float{animation:floatSlow 6s ease-in-out infinite}
        .hero-glow{animation:glowPulse 3s ease-in-out infinite}
        .hero-gradient{background-size:200% 200%;animation:shimmerBg 8s ease infinite}
        .watermark-scroll{animation:watermarkScroll 20s linear infinite}
        .slide-card{animation:cardSlideIn .5s cubic-bezier(.16,1,.3,1) forwards;opacity:0}
        .carousel-track{display:flex;gap:16px;overflow-x:auto;scrollbar-width:none;-ms-overflow-style:none}
        .carousel-track::-webkit-scrollbar{display:none}
      `}</style>

      {/* ═══════════════ HERO SECTION ═══════════════ */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a3a5c] via-[#2a6fa8] to-[#a78bfa] hero-gradient"></div>
        
        {/* Watermark brand text scrolling in background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center">
          <div className="watermark-scroll whitespace-nowrap flex-shrink-0">
            <span className="text-[8rem] sm:text-[12rem] md:text-[20rem] font-black text-white/[0.04] tracking-tighter select-none" style={{fontStyle:'italic'}}>
              StyleGenie&nbsp;&nbsp;&nbsp;StyleGenie&nbsp;&nbsp;&nbsp;StyleGenie&nbsp;&nbsp;&nbsp;StyleGenie&nbsp;&nbsp;&nbsp;
            </span>
          </div>
        </div>

        {/* Decorative circles */}
        <div className="hidden md:block absolute top-1/4 -right-32 w-[500px] h-[500px] rounded-full border border-white/[0.06]"></div>
        <div className="hidden md:block absolute top-1/4 -right-32 w-[400px] h-[400px] rounded-full border border-white/[0.04]"></div>
        <div className="absolute -bottom-40 -left-40 w-[300px] md:w-[600px] h-[300px] md:h-[600px] rounded-full bg-white/[0.03] blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-28 sm:pt-32 pb-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center min-h-[70vh]">
            
            {/* ──── LEFT: Text Content ──── */}
            <div className="z-10 text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] font-black text-white leading-[0.95] tracking-tight mb-4 sm:mb-6 hero-text-in" style={{fontStyle:'italic'}}>
                Try It On<br/>
                <span className="text-cyan-300">Before You</span><br/>
                <span className="bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">Buy</span>
              </h1>

              <p className="text-white/70 text-sm sm:text-base md:text-lg max-w-md mx-auto lg:mx-0 mb-6 sm:mb-8 leading-relaxed hero-text-in-1">
                Shop eyewear, shirts, hoodies, and watches. See every item on <em className="text-white font-medium not-italic">you</em> with our AI-powered virtual try-on — no fitting rooms needed.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-6 sm:mb-8 hero-text-in-2">
                <Link to="/products" className="group relative inline-flex items-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-white/10 backdrop-blur-md text-white rounded-full font-black text-sm uppercase tracking-wider border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all active:scale-95 overflow-hidden">
                  <div className="absolute inset-0 bg-white/10 translate-x-[-120%] group-hover:translate-x-[120%] transition-transform duration-600 skew-x-12"></div>
                  <ShoppingBag className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">Shop Now</span>
                  <ArrowRight className="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

              {/* Live product indicator */}
              <div className="flex items-center justify-center lg:justify-start gap-3 hero-text-in-3">
                <span className="relative flex h-3 w-3 flex-shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-400"></span>
                </span>
                <span className="text-white/60 text-xs font-bold uppercase tracking-widest truncate">Now showing: {heroProduct?.name}</span>
              </div>
            </div>

            {/* ──── RIGHT: Hero Product Image ──── */}
            <div className="relative flex items-center justify-center hero-fade-in mt-8 lg:mt-0">
              {/* Glow behind product */}
              <div className="absolute w-[250px] sm:w-[350px] md:w-[400px] h-[250px] sm:h-[350px] md:h-[400px] rounded-full bg-cyan-400/20 blur-[80px] md:blur-[100px]"></div>
              
              {/* Main product image */}
              <div key={heroIdx} className="relative hero-product-in">
                <img
                  src={heroProduct?.imageUrl}
                  alt={heroProduct?.name}
                  className="w-[240px] sm:w-[300px] md:w-[380px] lg:w-[440px] h-auto rounded-3xl shadow-2xl hero-float object-cover"
                  style={{transform:'rotate(-6deg)', maxHeight: '420px'}}
                />
                {/* Price badge */}
                <div className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 px-3 sm:px-5 py-2 sm:py-3 bg-white/15 backdrop-blur-xl rounded-xl sm:rounded-2xl border border-white/20 shadow-xl">
                  <p className="text-white text-lg sm:text-2xl font-black">${heroProduct?.price.toFixed(2)}</p>
                  <p className="text-cyan-300 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider">{heroProduct?.category}</p>
                </div>
                {/* AI badge */}
                <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 px-3 sm:px-4 py-2 sm:py-2.5 bg-white/15 backdrop-blur-xl rounded-lg sm:rounded-xl border border-white/20 shadow-xl flex items-center gap-2">
                  <Sparkles className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-cyan-300" />
                  <span className="text-white text-[9px] sm:text-[10px] font-black uppercase tracking-wider">AI Try-On</span>
                </div>
              </div>
            </div>
          </div>

          {/* ──── SLIDING PRODUCT CAROUSEL ──── */}
          <div className="mt-6 sm:mt-8 hero-text-in-4">
            <div
              ref={scrollRef}
              className="carousel-track py-3 sm:py-4"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onTouchStart={() => setPaused(true)}
              onTouchEnd={() => setPaused(false)}
            >
              {allProducts.map((product, i) => (
                <Link
                  key={product.id}
                  to="/products"
                  onMouseEnter={() => setHeroIdx(i)}
                  className={`group flex-shrink-0 flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3 sm:py-4 rounded-xl sm:rounded-2xl border backdrop-blur-md transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer ${
                    heroIdx === i
                      ? 'bg-white/20 border-cyan-400/50 shadow-lg shadow-cyan-400/10'
                      : 'bg-white/[0.08] border-white/10 hover:bg-white/15 hover:border-white/25'
                  }`}
                  style={{minWidth: '210px'}}
                >
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-12 sm:w-16 h-12 sm:h-16 rounded-xl object-cover shadow-md border border-white/10 flex-shrink-0"
                  />
                  <div className="text-left flex-1 min-w-0">
                    <p className="text-white text-xs sm:text-sm font-bold truncate max-w-[110px] sm:max-w-[140px]">{product.name}</p>
                    <p className="text-cyan-300 text-sm sm:text-base font-black mt-0.5">${product.price.toFixed(2)}</p>
                  </div>
                  <div className={`w-7 sm:w-8 h-7 sm:h-8 rounded-full flex items-center justify-center transition-colors flex-shrink-0 ${
                    heroIdx === i ? 'bg-cyan-400 text-white' : 'bg-white/10 text-white/60 group-hover:bg-white/20'
                  }`}>
                    <ArrowRight className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ FEATURES ═══════════════════ */}
      <section id="features" className="py-16 sm:py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="text-center mb-12 sm:mb-16 md:mb-20">
            <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 sm:mb-6 border ${activeTheme === 'dark' ? 'bg-brand-500/10 border-brand-500/20' : 'bg-brand-500/5 border-brand-500/20'}`}>
              <Zap className="w-3 h-3 text-brand-500" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-500">Why StyleGenie</span>
            </div>
            <h2 className={`text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter mb-4 sm:mb-6 ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
              Features That <span className="text-brand-500 italic">Wow</span>
            </h2>
            <p className={`text-base sm:text-lg max-w-2xl mx-auto ${activeTheme === 'dark' ? 'text-white/40' : 'text-slate-500'}`}>Our AI engine delivers precise virtual fitting for every product category.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {[
              { icon: Eye, title: 'Real-Time Preview', desc: 'See how clothes and accessories look on you instantly with AI-generated imagery.' },
              { icon: Brain, title: 'AI Style Analysis', desc: 'Get personalized style verdicts and fit scores for every item you try.' },
              { icon: Layers, title: 'Multi-Category', desc: 'From eyewear to shirts to watches — try on any product category supported.' },
              { icon: ScanFace, title: 'Face & Body Mapping', desc: 'Advanced biometric analysis ensures perfect placement and proportion.' },
              { icon: Palette, title: 'Color Matching', desc: 'AI evaluates how fabric colors and materials complement your skin tone.' },
              { icon: ShieldCheck, title: 'Privacy-First', desc: 'Your photos are processed in real-time and never stored on our servers.' },
            ].map((feature, i) => (
              <div key={i} className={`group p-6 sm:p-8 md:p-10 rounded-[2rem] sm:rounded-[2.5rem] border transition-all hover:scale-[1.02] ${activeTheme === 'dark' ? 'bg-white/[0.02] border-white/5 hover:border-brand-500/30' : 'bg-white border-slate-200 hover:border-brand-500/30 shadow-sm hover:shadow-lg'}`}>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors ${activeTheme === 'dark' ? 'bg-brand-500/10 group-hover:bg-brand-500/20' : 'bg-brand-500/5 group-hover:bg-brand-500/10'}`}>
                  <feature.icon className="w-6 h-6 text-brand-500" />
                </div>
                <h3 className={`text-xl font-black mb-3 tracking-tight ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{feature.title}</h3>
                <p className={`text-sm leading-relaxed ${activeTheme === 'dark' ? 'text-white/40' : 'text-slate-500'}`}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ HOW IT WORKS ═══════════════════ */}
      <section id="how-it-works" className={`py-16 sm:py-24 md:py-32 relative overflow-hidden ${activeTheme === 'dark' ? 'bg-surface' : 'bg-white'}`}>
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full blur-[200px] ${activeTheme === 'dark' ? 'bg-brand-500/5' : 'bg-brand-500/[0.03]'}`}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="text-center mb-12 sm:mb-16 md:mb-20">
            <div className={`inline-flex items-center gap-2 px-5 py-2 rounded-full mb-4 sm:mb-6 border ${activeTheme === 'dark' ? 'bg-brand-500/10 border-brand-500/20' : 'bg-brand-500/5 border-brand-500/20'}`}>
              <Sparkles className="w-3.5 h-3.5 text-brand-500" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-500">Simple Process</span>
            </div>
            <h2 className={`text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter mb-4 sm:mb-6 ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
              3 Easy <span className="text-brand-500 italic">Steps</span>
            </h2>
            <p className={`text-base sm:text-lg max-w-xl mx-auto ${activeTheme === 'dark' ? 'text-white/40' : 'text-slate-500'}`}>
              From browsing to trying on — it takes just seconds with our AI.
            </p>
          </div>

          {/* Steps with connectors */}
          <div className="relative">
            {/* Connector line (desktop only) */}
            <div className="hidden md:block absolute top-[100px] left-[20%] right-[20%] h-[2px] z-0">
              <div className={`w-full h-full ${activeTheme === 'dark' ? 'bg-gradient-to-r from-brand-500/30 via-cyan-500/30 to-brand-500/30' : 'bg-gradient-to-r from-brand-500/20 via-cyan-400/20 to-brand-500/20'}`} style={{backgroundSize:'12px 2px', backgroundImage: activeTheme === 'dark' ? 'repeating-linear-gradient(90deg, rgba(14,165,233,0.4) 0px, rgba(14,165,233,0.4) 6px, transparent 6px, transparent 12px)' : 'repeating-linear-gradient(90deg, rgba(14,165,233,0.3) 0px, rgba(14,165,233,0.3) 6px, transparent 6px, transparent 12px)'}}></div>
              {/* Arrow heads */}
              <div className="absolute top-1/2 left-[48%] -translate-y-1/2 -translate-x-1/2">
                <div className={`w-3 h-3 rotate-45 border-t-2 border-r-2 ${activeTheme === 'dark' ? 'border-brand-400/50' : 'border-brand-500/40'}`}></div>
              </div>
              <div className="absolute top-1/2 right-[2%] -translate-y-1/2">
                <div className={`w-3 h-3 rotate-45 border-t-2 border-r-2 ${activeTheme === 'dark' ? 'border-brand-400/50' : 'border-brand-500/40'}`}></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              {[
                { step: '01', icon: Shirt, title: 'Select a Product', desc: 'Browse our curated collection and pick any eyewear, shirt, hoodie, or watch you love.', color: 'from-brand-500 to-cyan-500' },
                { step: '02', icon: Camera, title: 'Snap Your Photo', desc: 'Use your camera for a quick portrait. Our intelligent scan frames help you align perfectly.', color: 'from-cyan-500 to-violet-500' },
                { step: '03', icon: Sparkles, title: 'See the Magic', desc: 'Our AI generates an ultra-realistic image of you wearing the product in mere seconds.', color: 'from-violet-500 to-pink-500' },
              ].map((item, i) => (
                <div key={i} className="relative group">
                  {/* Mobile connector arrow */}
                  {i < 2 && (
                    <div className="md:hidden flex justify-center py-4">
                      <div className={`w-[2px] h-12 ${activeTheme === 'dark' ? 'bg-gradient-to-b from-brand-500/30 to-brand-500/10' : 'bg-gradient-to-b from-brand-500/20 to-brand-500/5'}`} style={{backgroundSize:'2px 8px', backgroundImage: activeTheme === 'dark' ? 'repeating-linear-gradient(180deg, rgba(14,165,233,0.4) 0px, rgba(14,165,233,0.4) 4px, transparent 4px, transparent 8px)' : 'repeating-linear-gradient(180deg, rgba(14,165,233,0.3) 0px, rgba(14,165,233,0.3) 4px, transparent 4px, transparent 8px)'}}></div>
                    </div>
                  )}
                  
                  {/* Card */}
                  <div className={`relative p-6 sm:p-8 md:p-10 rounded-[1.5rem] sm:rounded-[2rem] border transition-all duration-500 hover:translate-y-[-8px] ${activeTheme === 'dark' ? 'bg-white/[0.03] border-white/[0.08] hover:border-brand-500/40 hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-brand-500/10' : 'bg-white border-slate-200 hover:border-brand-400 hover:shadow-2xl hover:shadow-brand-500/15'}`}>
                    
                    {/* Step number — bold and visible */}
                    <div className={`absolute -top-5 -right-2 md:-top-6 md:-right-3 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center font-black text-lg md:text-xl transition-all duration-500 shadow-lg ${activeTheme === 'dark' ? 'bg-gradient-to-br ' + item.color + ' text-white group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-brand-500/30' : 'bg-gradient-to-br ' + item.color + ' text-white group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-brand-500/30'}`}>
                      {item.step}
                    </div>

                    {/* Icon container */}
                    <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-7 transition-all duration-500 group-hover:scale-110 ${activeTheme === 'dark' ? 'bg-gradient-to-br from-brand-500/10 to-cyan-500/10 group-hover:from-brand-500/20 group-hover:to-cyan-500/20' : 'bg-gradient-to-br from-brand-50 to-cyan-50 group-hover:from-brand-100 group-hover:to-cyan-100'}`}>
                      <item.icon className={`w-9 h-9 transition-all duration-500 group-hover:scale-110 bg-gradient-to-r ${item.color} bg-clip-text`} style={{color: 'rgb(14, 165, 233)'}} />
                    </div>

                    {/* Title */}
                    <h3 className={`text-xl md:text-2xl font-black mb-3 tracking-tight transition-colors ${activeTheme === 'dark' ? 'text-white group-hover:text-brand-400' : 'text-slate-900 group-hover:text-brand-600'}`}>
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className={`text-sm leading-relaxed ${activeTheme === 'dark' ? 'text-white/50' : 'text-slate-500'}`}>
                      {item.desc}
                    </p>

                    {/* Bottom accent line */}
                    <div className={`absolute bottom-0 left-8 right-8 h-[3px] rounded-full bg-gradient-to-r ${item.color} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ FEATURED PRODUCTS ═══════════════════ */}
      <section className="py-16 sm:py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className={`text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter mb-4 sm:mb-6 ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
              Featured <span className="text-brand-500 italic">Collection</span>
            </h2>
            <p className={`text-base sm:text-lg max-w-xl mx-auto mb-8 sm:mb-10 ${activeTheme === 'dark' ? 'text-white/40' : 'text-slate-500'}`}>A curated selection from our men's and women's catalogs.</p>
            <Link to="/products" className="inline-flex items-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-brand-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-brand-600 transition-all shadow-xl shadow-brand-500/20 active:scale-95">
              More Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {featured.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onTryOn={onTryOn}
                onUploadTryOn={onUploadTryOn}
                activeTheme={activeTheme}
              />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
