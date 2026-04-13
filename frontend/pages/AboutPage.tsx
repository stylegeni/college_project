
import React from 'react';
import { Camera, Sparkles, Shirt, Eye, Brain, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AboutPageProps {
  activeTheme: 'light' | 'dark';
}

const AboutPage: React.FC<AboutPageProps> = ({ activeTheme }) => {
  return (
    <div className={`min-h-screen pt-24 sm:pt-32 pb-20 transition-colors duration-500 ${activeTheme === 'dark' ? 'bg-onyx' : 'bg-[#F9F9FB]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">

        {/* Mission */}
        <section className="mb-16 sm:mb-24 md:mb-32 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 sm:mb-6 border ${activeTheme === 'dark' ? 'bg-brand-500/10 border-brand-500/20' : 'bg-brand-500/5 border-brand-500/20'}`}>
            <Sparkles className="w-3 h-3 text-brand-500" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-500">About StyleGenie</span>
          </div>
          <h1 className={`text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter mb-5 sm:mb-8 leading-[0.85] ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
            The Future of <br/><span className="text-brand-500 italic">Fitting Rooms.</span>
          </h1>
          <p className={`text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-3xl ${activeTheme === 'dark' ? 'text-white/40' : 'text-slate-500'}`}>
            StyleGenie is an AI-powered virtual try-on platform that lets you see how clothes, eyewear, and accessories look on you — before you buy. No more guessing in online shopping, no more return hassles.
          </p>
        </section>

        {/* How the project works */}
        <section className="mb-16 sm:mb-24 md:mb-32">
          <h2 className={`text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter mb-10 sm:mb-16 ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
            How It <span className="text-brand-500 italic">Works</span>
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16">
            {/* Left — Step-by-step */}
            <div className="flex flex-col gap-12">
              {[
                { step: '01', icon: Shirt, title: 'Browse & Select', desc: 'Pick any product from our collection — eyewear, shirts, hoodies, watches, or traditional wear. You can also upload your own product image to try on.' },
                { step: '02', icon: Camera, title: 'Take a Photo', desc: 'Your device camera opens with a smart alignment frame. Simply take a quick photo — it stays private on your device and is only used for the try-on.' },
                { step: '03', icon: Brain, title: 'AI Does the Magic', desc: 'Our AI analyzes your photo and the product image, then generates a photorealistic composite — preserving your exact pose, lighting, and proportions.' },
                { step: '04', icon: Eye, title: 'See Your Result', desc: 'You get an instant preview of how the product looks on you, along with a personalized style score and fit recommendation to help you decide.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="flex flex-col items-center">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors ${activeTheme === 'dark' ? 'bg-brand-500/10 group-hover:bg-brand-500/20' : 'bg-brand-500/5 group-hover:bg-brand-500/10'}`}>
                      <item.icon className="w-6 h-6 text-brand-500" />
                    </div>
                    {i < 3 && <div className={`w-px flex-1 mt-4 ${activeTheme === 'dark' ? 'bg-white/10' : 'bg-slate-200'}`}></div>}
                  </div>
                  <div className="pt-2">
                    <div className={`text-[10px] font-black uppercase tracking-[0.3em] mb-2 ${activeTheme === 'dark' ? 'text-white/20' : 'text-slate-300'}`}>Step {item.step}</div>
                    <h3 className={`text-2xl font-black tracking-tight mb-3 ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{item.title}</h3>
                    <p className={`text-sm leading-relaxed ${activeTheme === 'dark' ? 'text-white/40' : 'text-slate-500'}`}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right — Why Customers Love It */}
            <div className={`p-8 sm:p-12 rounded-[2rem] sm:rounded-[3rem] border h-fit lg:sticky lg:top-28 ${activeTheme === 'dark' ? 'bg-white/[0.02] border-white/5' : 'bg-white border-slate-200 shadow-xl'}`}>
              <h3 className={`text-2xl font-black tracking-tight mb-8 ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Why Customers Love It</h3>
              <div className="flex flex-col gap-6">
                {[
                  { label: 'No Guesswork', value: 'See exactly how a product looks on you before making a purchase decision.' },
                  { label: 'Save Time', value: 'Skip the fitting room — try on dozens of products in minutes from anywhere.' },
                  { label: 'Fewer Returns', value: 'Know what fits and looks great, reducing costly returns and exchanges.' },
                  { label: 'Any Category', value: 'Works with eyewear, shirts, hoodies, watches, blouses, kurtas, and more.' },
                  { label: 'Upload Your Own', value: 'Not finding what you want? Upload any product image and try it on instantly.' },
                  { label: 'Private & Secure', value: 'Your photos are never stored. Everything is processed in real-time.' },
                ].map((item, i) => (
                  <div key={i} className={`pb-6 border-b last:border-0 last:pb-0 ${activeTheme === 'dark' ? 'border-white/5' : 'border-slate-100'}`}>
                    <div className={`text-[9px] font-black uppercase tracking-[0.3em] mb-1 ${activeTheme === 'dark' ? 'text-brand-400' : 'text-brand-600'}`}>{item.label}</div>
                    <div className={`text-sm font-semibold ${activeTheme === 'dark' ? 'text-white/70' : 'text-slate-700'}`}>{item.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Link to="/products" className="w-full flex items-center justify-center gap-3 px-8 py-5 bg-brand-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-brand-600 transition-all shadow-xl shadow-brand-500/20 active:scale-95">
                  Try It Yourself <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Privacy */}
        <section className={`p-6 sm:p-10 md:p-16 rounded-[2rem] sm:rounded-[3rem] border ${activeTheme === 'dark' ? 'bg-white/[0.02] border-white/5' : 'bg-white border-slate-200 shadow-xl'}`}>
          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
            <div className={`w-12 sm:w-16 h-12 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0 ${activeTheme === 'dark' ? 'bg-green-500/10' : 'bg-green-500/5'}`}>
              <ShieldCheck className="w-6 sm:w-7 h-6 sm:h-7 text-green-500" />
            </div>
            <div>
              <h3 className={`text-xl sm:text-2xl font-black tracking-tight mb-2 sm:mb-3 ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Your Privacy Matters</h3>
              <p className={`text-sm leading-relaxed max-w-2xl ${activeTheme === 'dark' ? 'text-white/40' : 'text-slate-500'}`}>
                Your privacy is our priority. Camera images are processed in real-time solely to generate your virtual try-on. We do not store, log, or share your photos, and no personal data is ever saved to our systems.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
