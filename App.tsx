import React, { useEffect, useState } from 'react';
import { Settings, Menu, Sun, Moon, ChevronDown } from 'lucide-react';
import { BackgroundRobotics, TestimonialCarousel, Footer } from './Components.tsx';
import { HomePage } from './Home.tsx';
import { AboutPage } from './About.tsx';
import { ExpertisePage } from './Expertise.tsx';
import { ServicesPage } from './Services.tsx';
import { ContactPage } from './Contact.tsx';
import { ProductsPage, ProductsDeltaPage, ProductsAutonicsPage } from './Products.tsx';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('sga-theme') || 'dark');
  const [page, setPage] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [prefill, setPrefill] = useState<string | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(e => e.forEach(entry => entry.isIntersecting && entry.target.classList.add('active')), { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [page]);

  useEffect(() => { 
    document.body.className = `${theme}-mode`; 
    localStorage.setItem('sga-theme', theme); 
  }, [theme]);

  useEffect(() => { window.scrollTo(0, 0); }, [page]);

  const nav = [ 
    {id:'home',l:'Home'}, 
    {id:'about',l:'About'}, 
    {id:'expertise',l:'Expertise'}, 
    {id:'services',l:'Services'}, 
    {id:'products',l:'Products'},
    {id:'contact',l:'Contact'} 
  ];

  const handleRequestQuote = (productName: string) => {
    setPrefill(productName);
    setPage('contact');
  };

  return (
    <div className="min-h-screen bg-main text-main selection:bg-sky-500 selection:text-white overflow-x-hidden">
      <BackgroundRobotics theme={theme} />
      
      <nav className="fixed top-0 w-full z-50 glass border-b border-sky-500/10">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <button onClick={() => setPage('home')} className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-sky-500 rounded-lg flex items-center justify-center neon-glow"><Settings className="text-white w-6 h-6" /></div>
            <div className="flex flex-col text-left">
              <span className="text-xl font-black tracking-tighter text-main leading-tight">SGA INDUSTRIAL</span>
              <span className="text-[8px] font-bold uppercase tracking-[0.3em] text-sky-500 leading-none">Automations</span>
            </div>
          </button>
          
          <div className="hidden md:flex items-center space-x-8">
            {nav.map(n => (
              <div key={n.id} className="relative group">
                <button 
                  onClick={() => setPage(n.id)} 
                  className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-all relative flex items-center space-x-1 ${page.startsWith(n.id) ? 'text-sky-400' : 'text-main hover:text-sky-400'}`}
                >
                  <span>{n.l}</span>
                  {n.id === 'products' && <ChevronDown size={10} className="group-hover:rotate-180 transition-transform" />}
                  <span className={`absolute -bottom-1 left-0 h-px bg-sky-500 transition-all ${page.startsWith(n.id) ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </button>
                
                {n.id === 'products' && (
                  <div className="absolute top-full left-0 mt-2 w-48 glass border border-sky-500/10 rounded-xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 overflow-hidden">
                    <button onClick={() => setPage('products-delta')} className="w-full text-left px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-muted hover:text-sky-400 hover:bg-sky-500/5 transition-colors">DELTA Products</button>
                    <button onClick={() => setPage('products-autonics')} className="w-full text-left px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-muted hover:text-sky-400 hover:bg-sky-500/5 transition-colors">Autonics Products</button>
                  </div>
                )}
              </div>
            ))}
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-2 glass rounded-full hover:scale-110 transition-transform">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-main"><Menu size={24} /></button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden glass border-t border-sky-500/10 p-6 flex flex-col space-y-4 animate-reveal">
            {nav.map(n => (
              <div key={n.id} className="space-y-2">
                <button onClick={() => { setPage(n.id); setIsMobileMenuOpen(false); }} className={`text-[11px] font-bold uppercase tracking-[0.2em] ${page === n.id ? 'text-sky-400' : 'text-main'}`}>{n.l}</button>
                {n.id === 'products' && (
                  <div className="pl-4 flex flex-col space-y-2 border-l border-sky-500/10">
                    <button onClick={() => { setPage('products-delta'); setIsMobileMenuOpen(false); }} className="text-[9px] font-bold uppercase tracking-widest text-muted">DELTA Products</button>
                    <button onClick={() => { setPage('products-autonics'); setIsMobileMenuOpen(false); }} className="text-[9px] font-bold uppercase tracking-widest text-muted">Autonics Products</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </nav>

      <main className="relative z-10">
        {page === 'home' && <HomePage setPage={setPage} />}
        {page === 'about' && <AboutPage />}
        {page === 'expertise' && <ExpertisePage setPage={setPage} />}
        {page === 'services' && <ServicesPage setPage={setPage} />}
        {page === 'products' && <ProductsPage setPage={setPage} />}
        {page === 'products-delta' && <ProductsDeltaPage setPage={setPage} onRequestQuote={handleRequestQuote} />}
        {page === 'products-autonics' && <ProductsAutonicsPage setPage={setPage} onRequestQuote={handleRequestQuote} />}
        {page === 'contact' && <ContactPage prefill={prefill} clearPrefill={() => setPrefill(null)} />}
        <TestimonialCarousel />
      </main>
      <Footer />
    </div>
  );
}