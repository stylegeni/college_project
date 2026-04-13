
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Moon, Sun, Monitor, ChevronDown, Menu, X } from 'lucide-react';
import { Theme } from '../types';

interface NavbarProps {
  currentTheme: Theme;
  onThemeChange: (theme: Theme) => void;
  activeTheme: 'light' | 'dark';
}

const Navbar: React.FC<NavbarProps> = ({ currentTheme, onThemeChange, activeTheme }) => {
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const themes = [
    { id: Theme.LIGHT, icon: Sun, label: 'Light' },
    { id: Theme.DARK, icon: Moon, label: 'Dark' },
    { id: Theme.SYSTEM, icon: Monitor, label: 'System' },
  ];

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Features', href: '/#features' },
    { label: 'How It Works', href: '/#how-it-works' },
    { label: 'Products', href: '/products' },
    { label: 'About', href: '/about' },
  ];

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith('/#')) {
      const sectionId = href.replace('/#', '');
      if (location.pathname === '/') {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      }
    }
  };

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    if (href.startsWith('/#')) return false;
    return location.pathname === href;
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] h-20 flex items-center px-6 md:px-12 justify-between border-b transition-all duration-500 ${scrolled ? (activeTheme === 'dark' ? 'glass border-white/5' : 'bg-white/80 backdrop-blur-xl border-slate-200') : 'bg-transparent border-transparent'}`}>
      <Link to="/" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex flex-col">
        <span className={`font-black text-2xl tracking-tighter transition-colors ${activeTheme === 'dark' ? 'text-white' : 'text-slate-900'}`}>STYLE<span className="text-brand-500">GENIE</span></span>
        <span className={`text-[8px] font-bold tracking-[0.5em] uppercase -mt-1 ${activeTheme === 'dark' ? 'text-white/30' : 'text-slate-400'}`}>Digital Atelier</span>
      </Link>

      {/* Desktop Nav Links */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map(link => (
          link.href.startsWith('/#') ? (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors hover:text-brand-500 ${activeTheme === 'dark' ? 'text-white/50' : 'text-slate-500'}`}
            >
              {link.label}
            </button>
          ) : (
            <Link
              key={link.label}
              to={link.href}
              className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors hover:text-brand-500 ${isActive(link.href) ? 'text-brand-500' : (activeTheme === 'dark' ? 'text-white/50' : 'text-slate-500')}`}
            >
              {link.label}
            </Link>
          )
        ))}
      </div>
      
      <div className="flex items-center gap-4">
         <div className="relative">
            <button 
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTheme === 'dark' ? 'bg-white/5 hover:bg-white/10 text-white/70' : 'bg-slate-100 hover:bg-slate-200 text-slate-600'}`}
            >
              {currentTheme === Theme.LIGHT && <Sun className="w-3.5 h-3.5" />}
              {currentTheme === Theme.DARK && <Moon className="w-3.5 h-3.5" />}
              {currentTheme === Theme.SYSTEM && <Monitor className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{currentTheme}</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${showThemeMenu ? 'rotate-180' : ''}`} />
            </button>
            {showThemeMenu && (
              <div className={`absolute top-full right-0 mt-2 w-40 rounded-2xl border p-1 shadow-2xl animate-in fade-in zoom-in-95 duration-200 ${activeTheme === 'dark' ? 'bg-[#121212] border-white/10' : 'bg-white border-slate-200'}`}>
                {themes.map(({ id, icon: Icon, label }) => (
                  <button
                    key={id}
                    onClick={() => { onThemeChange(id); setShowThemeMenu(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${currentTheme === id ? 'bg-brand-500 text-white' : activeTheme === 'dark' ? 'hover:bg-white/5 text-white/60' : 'hover:bg-slate-100 text-slate-600'}`}
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </button>
                ))}
              </div>
            )}
         </div>

         {/* Mobile Menu Toggle */}
         <button onClick={() => setMobileOpen(!mobileOpen)} className={`md:hidden p-2 rounded-xl transition-all ${activeTheme === 'dark' ? 'hover:bg-white/10 text-white' : 'hover:bg-slate-100 text-slate-900'}`}>
           {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
         </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className={`absolute top-20 left-0 right-0 border-b p-6 flex flex-col gap-4 md:hidden animate-in slide-in-from-top-4 duration-300 ${activeTheme === 'dark' ? 'bg-onyx border-white/10' : 'bg-white border-slate-200'}`}>
          {navLinks.map(link => (
            link.href.startsWith('/#') ? (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className={`text-left text-sm font-black uppercase tracking-widest transition-colors hover:text-brand-500 ${activeTheme === 'dark' ? 'text-white/60' : 'text-slate-600'}`}
              >
                {link.label}
              </button>
            ) : (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-sm font-black uppercase tracking-widest transition-colors hover:text-brand-500 ${isActive(link.href) ? 'text-brand-500' : (activeTheme === 'dark' ? 'text-white/60' : 'text-slate-600')}`}
              >
                {link.label}
              </Link>
            )
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
