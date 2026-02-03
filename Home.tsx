
import React from 'react';
import { Zap, ArrowRight, Layers, History, Target, Activity, TrendingUp, ShieldAlert, Award, Rocket } from 'lucide-react';
import { AnimatedCounter, ParallaxCard } from './Components';

export const HomePage: React.FC<{ setPage: (p: string) => void }> = ({ setPage }) => (
  <div className="animate-reveal">
    <section className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 animate-grid opacity-20" />
      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-flex items-center space-x-2 bg-sky-500/10 border border-sky-500/30 px-4 py-1 rounded-full mb-8">
          <Zap className="w-4 h-4 text-sky-400" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-400">Pioneering Industry 5.0</span>
        </div>
        <h1 className="text-4xl md:text-7xl font-black mb-6 leading-tight text-main max-w-5xl mx-auto">
          Bridging Conventional Engineering <br /><span className="text-gradient">with the Future of Technology</span>
        </h1>
        <p className="max-w-3xl mx-auto text-muted text-lg md:text-xl mb-12">Leading Industry 4.0 & 5.0 Automation System Integration & Digital Solutions.</p>
        <div className="flex space-x-6 justify-center">
          <button onClick={() => setPage('services')} className="px-10 py-4 bg-sky-500 text-white font-bold rounded-lg neon-glow uppercase tracking-widest text-sm">Our Solutions</button>
          <button onClick={() => setPage('contact')} className="px-10 py-4 glass text-main font-bold rounded-lg uppercase tracking-widest text-sm">Book Site Audit</button>
        </div>
      </div>
    </section>
    
    <section className="py-20 bg-slate-900/10 border-y border-sky-500/5">
      <div className="container mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-12">
        <AnimatedCounter value="150+" label="Projects Delivered" icon={<Layers size={24} />} />
        <AnimatedCounter value="15" label="Years Experience" icon={<History size={24} />} />
        <AnimatedCounter value="12" label="Industry Sectors" icon={<Target size={24} />} />
        <AnimatedCounter value="24/7" label="Active Monitoring" icon={<Activity size={24} />} />
      </div>
    </section>

    <section className="py-24 container mx-auto px-6 reveal">
      <div className="text-center mb-16"><h2 className="text-4xl font-black text-main">Why Partner with <span className="text-sky-400">SGA?</span></h2></div>
      <div className="grid md:grid-cols-4 gap-8">
        {[
          { t: "Proven ROI", d: "Quantifiable gains.", i: <TrendingUp /> },
          { t: "24/7 Support", d: "Zero-downtime monitoring.", i: <ShieldAlert /> },
          { t: "Expertise", d: "Decades of experience.", i: <Award /> },
          { t: "Future-Proof", d: "Industry 5.0 ready.", i: <Rocket /> }
        ].map((r, i) => (
          <div key={i} className="glass p-10 rounded-3xl border border-sky-500/10 hover:border-sky-500/40 transition-all">
            <div className="text-sky-400 mb-6">{r.i}</div>
            <h3 className="text-xl font-bold text-main mb-4">{r.t}</h3>
            <p className="text-muted text-sm">{r.d}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="glass p-12 md:p-20 rounded-[4rem] border-sky-500/10 bg-gradient-to-br from-sky-500/5 to-transparent flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-5xl font-black text-main mb-8">The ROI of <span className="text-sky-400">Intelligence.</span></h2>
            <p className="text-muted text-lg mb-10">We measure impact by your bottom line—bridging hardware precision with financial performance.</p>
            <button onClick={() => setPage('contact')} className="px-10 py-5 bg-sky-500 text-white font-bold rounded-2xl flex items-center space-x-3 uppercase tracking-widest text-xs">
              <span>Request site audit</span><ArrowRight size={16} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-6 flex-1">
            {[{l:"Energy",v:"20%"},{l:"OEE",v:"35%"},{l:"ROI",v:"18mo"},{l:"Uptime",v:"99.9%"}].map((s,i)=>(
              <div key={i} className="glass p-8 rounded-3xl text-center border-sky-500/20">
                <div className="text-3xl font-black text-sky-400">{s.v}</div>
                <div className="text-[10px] uppercase font-bold text-muted mt-2">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </div>
);
