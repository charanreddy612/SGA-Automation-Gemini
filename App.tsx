import React, { useEffect, useState } from 'react';
import { Menu, Sun, Moon, ChevronDown } from 'lucide-react';
import { BackgroundRobotics, TestimonialCarousel, Footer, SGALogo } from './Components.tsx';
import { HomePage } from './Home.tsx';
import { AboutPage } from './About.tsx';
import { ExpertisePage } from './Expertise.tsx';
import { ServicesPage } from './Services.tsx';
import { ContactPage } from './Contact.tsx';
import { ProductsPage, ProductsDeltaPage, ProductsAutonicsPage, ProductsSwastikPage } from './Products.tsx';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('sga-theme') || 'dark');
  const [page, setPage] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [prefill, setPrefill] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <div className="min-h-screen bg-main text-main selection:bg-[#1B9B34] selection:text-white overflow-x-hidden">
      <BackgroundRobotics theme={theme} />
      
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'py-2 glass border-b border-[#1B9B34]/20 shadow-lg' : 'py-4 bg-transparent border-b border-transparent'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <button onClick={() => setPage('home')} className="flex items-center transition-transform hover:scale-[1.02] active:scale-95">
            <SGALogo className={isScrolled ? 'h-7 md:h-8' : 'h-8 md:h-10'} scrolled={isScrolled} />
          </button>
          
          <div className="hidden lg:flex items-center space-x-8">
            {nav.map(n => (
              <div key={n.id} className="relative group">
                <button 
                  onClick={() => setPage(n.id)} 
                  className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-all relative flex items-center space-x-1 ${page.startsWith(n.id) ? 'text-[#1B9B34]' : 'text-main hover:text-[#1B9B34]'}`}
                >
                  <span>{n.l}</span>
                  {n.id === 'products' && <ChevronDown size={10} className="group-hover:rotate-180 transition-transform" />}
                  <span className={`absolute -bottom-1 left-0 h-px bg-[#1B9B34] transition-all ${page.startsWith(n.id) ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </button>
                
                {n.id === 'products' && (
                  <div className="absolute top-full left-0 mt-2 w-56 glass border border-[#1B9B34]/10 rounded-xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 overflow-hidden">
                    <button onClick={() => setPage('products-delta')} className="w-full text-left px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-muted hover:text-[#1B9B34] hover:bg-[#1B9B34]/5 transition-colors">DELTA Products</button>
                    <button onClick={() => setPage('products-autonics')} className="w-full text-left px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-muted hover:text-[#1B9B34] hover:bg-[#1B9B34]/5 transition-colors">Autonics Products</button>
                    <button onClick={() => setPage('products-swastik')} className="w-full text-left px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-muted hover:text-[#1B9B34] hover:bg-[#1B9B34]/5 transition-colors">Swastik Automation</button>
                  </div>
                )}
              </div>
            ))}
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-2 glass rounded-full hover:scale-110 transition-transform ml-4">
              {theme === 'dark' ? <Sun size={18} className="text-[#1B9B34]" /> : <Moon size={18} className="text-[#1B9B34]" />}
            </button>
          </div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden text-main hover:text-[#1B9B34] transition-colors"><Menu size={24} /></button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden glass border-t border-[#1B9B34]/10 p-6 flex flex-col space-y-4 animate-reveal">
            {nav.map(n => (
              <div key={n.id} className="space-y-2">
                <button onClick={() => { setPage(n.id); setIsMobileMenuOpen(false); }} className={`text-[11px] font-bold uppercase tracking-[0.2em] ${page === n.id ? 'text-[#1B9B34]' : 'text-main'}`}>{n.l}</button>
                {n.id === 'products' && (
                  <div className="pl-4 flex flex-col space-y-2 border-l border-[#1B9B34]/10">
                    <button onClick={() => { setPage('products-delta'); setIsMobileMenuOpen(false); }} className="text-[9px] font-bold uppercase tracking-widest text-muted">DELTA Products</button>
                    <button onClick={() => { setPage('products-autonics'); setIsMobileMenuOpen(false); }} className="text-[9px] font-bold uppercase tracking-widest text-muted">Autonics Products</button>
                    <button onClick={() => { setPage('products-swastik'); setIsMobileMenuOpen(false); }} className="text-[9px] font-bold uppercase tracking-widest text-muted">Swastik Automation</button>
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 border-t border-[#1B9B34]/10 flex justify-center">
              <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-2 glass rounded-full">
                {theme === 'dark' ? <Sun size={18} className="text-[#1B9B34]" /> : <Moon size={18} className="text-[#1B9B34]" />}
              </button>
            </div>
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
        {page === 'products-swastik' && <ProductsSwastikPage setPage={setPage} onRequestQuote={handleRequestQuote} />}
        {page === 'contact' && <ContactPage prefill={prefill} clearPrefill={() => setPrefill(null)} />}
        <TestimonialCarousel />
      </main>
      <Footer />
    </div>
  );
}
