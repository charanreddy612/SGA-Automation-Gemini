
import React, { useEffect, useState } from 'react';
import { Settings, Menu, Sun, Moon } from 'lucide-react';
import { BackgroundRobotics, TestimonialCarousel, Footer } from './Components';
import { HomePage } from './Home';
import { AboutPage } from './About';
import { ExpertisePage } from './Expertise';
import { ServicesPage } from './Services';
import { ContactPage } from './Contact';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('sga-theme') || 'dark');
  const [page, setPage] = useState('home');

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

  const nav = [ {id:'home',l:'Home'}, {id:'about',l:'About'}, {id:'expertise',l:'Expertise'}, {id:'services',l:'Services'}, {id:'contact',l:'Contact'} ];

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
              <button key={n.id} onClick={() => setPage(n.id)} className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-all relative group ${page === n.id ? 'text-sky-400' : 'text-main hover:text-sky-400'}`}>
                {n.l}<span className={`absolute -bottom-1 left-0 h-px bg-sky-500 transition-all ${page === n.id ? 'w-full' : 'w-0 group-hover:w-full'}`} />
              </button>
            ))}
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-2 glass rounded-full hover:scale-110 transition-transform">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
          <button className="md:hidden text-main"><Menu size={24} /></button>
        </div>
      </nav>

      <main className="relative z-10">
        {page === 'home' && <HomePage setPage={setPage} />}
        {page === 'about' && <AboutPage />}
        {page === 'expertise' && <ExpertisePage setPage={setPage} />}
        {page === 'services' && <ServicesPage setPage={setPage} />}
        {page === 'contact' && <ContactPage />}
        <TestimonialCarousel />
      </main>
      <Footer />
    </div>
  );
}
