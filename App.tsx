
import React, { useEffect, useState, useRef } from 'react';
import { 
  Settings, 
  Cpu, 
  Factory, 
  Layers, 
  Users, 
  Activity, 
  BookOpen, 
  Send, 
  CheckCircle,
  Menu,
  X,
  ChevronRight,
  Zap,
  Box,
  Monitor,
  Network,
  HandMetal
} from 'lucide-react';

// --- Background Robotics Component ---

const BackgroundRobotics: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 40;

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.5 + 0.1;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas!.width) this.x = 0;
        else if (this.x < 0) this.x = canvas!.width;
        if (this.y > canvas!.height) this.y = 0;
        else if (this.y < 0) this.y = canvas!.height;
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = `rgba(14, 165, 233, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const drawLines = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.strokeStyle = `rgba(14, 165, 233, ${0.1 * (1 - distance / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw a subtle grid
      ctx.strokeStyle = 'rgba(14, 165, 233, 0.03)';
      ctx.lineWidth = 1;
      const gridSize = 50;
      for (let x = 0; x <= canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y <= canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      drawLines();
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', init);
    init();
    animate();

    return () => {
      window.removeEventListener('resize', init);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-40"
    />
  );
};

// --- Types ---

interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface EvolutionStage {
  version: string;
  title: string;
  period: string;
  description: string;
  impact: string;
  icon: React.ReactNode;
}

// --- Components ---

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-sky-500 rounded-lg flex items-center justify-center neon-glow">
            <Settings className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tighter text-white">SGA <span className="text-sky-500">INDUSTRIAL</span></span>
        </div>
        
        <div className="hidden md:flex space-x-8 text-sm font-medium">
          {['About', 'Evolution', 'Services', 'Training', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-sky-400 transition-colors uppercase tracking-widest">{item}</a>
          ))}
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden glass absolute top-full left-0 w-full py-6 flex flex-col items-center space-y-4">
          {['About', 'Evolution', 'Services', 'Training', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-lg hover:text-sky-400" onClick={() => setIsMobileMenuOpen(false)}>{item}</a>
          ))}
        </div>
      )}
    </nav>
  );
};

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 animate-grid opacity-20 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/10 blur-[120px] rounded-full"></div>
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-flex items-center space-x-2 bg-sky-500/10 border border-sky-500/30 px-4 py-1 rounded-full mb-8">
          <Zap className="w-4 h-4 text-sky-400" />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-sky-400">Pioneering Industry 5.0</span>
        </div>
        
        <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tight leading-tight">
          Next-Gen <br />
          <span className="text-gradient">Automations</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-10 leading-relaxed">
          Bridging the gap between Operational Technology and Information Technology with cutting-edge IIoT, SCADA, and Smart Manufacturing.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
          <button className="px-10 py-4 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-lg transition-all transform hover:scale-105 neon-glow">
            Discover Solutions
          </button>
          <button className="px-10 py-4 glass text-white font-bold rounded-lg hover:bg-white/10 transition-all">
            Contact Expert
          </button>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-sky-500 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="glass p-10 md:p-16 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/5 blur-3xl group-hover:bg-sky-500/10 transition-colors"></div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Redefining <span className="text-sky-400">Industrial Intelligence</span></h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                SGA Industrial Automations is a global leader in OT-IT integration. We don't just automate processes; we build intelligent ecosystems that learn, adapt, and evolve. Our expertise spans across SCADA, MES, IIoT, and advanced robotics.
              </p>
              <div className="space-y-4">
                {[
                  "Human-Centric Design Principles",
                  "Cyber-Physical System Integration",
                  "AI-Driven Predictive Maintenance"
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <CheckCircle className="text-sky-400 w-5 h-5" />
                    <span className="text-gray-300 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-sky-500/20 to-indigo-500/20 rounded-2xl border border-white/10 flex items-center justify-center relative z-10">
                <Cpu className="w-32 h-32 text-sky-400/50" />
                <div className="absolute inset-0 bg-[url('https://picsum.photos/800/800')] opacity-20 rounded-2xl grayscale mix-blend-overlay"></div>
              </div>
              <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl neon-glow">
                <span className="block text-4xl font-bold text-sky-400">15+</span>
                <span className="text-xs uppercase tracking-widest text-gray-400">Years of Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const EvolutionSection: React.FC = () => {
  const stages: EvolutionStage[] = [
    { 
      version: "1.0", 
      title: "Mechanization", 
      period: "Late 18th Century", 
      description: "Steam power and weaving looms changed the fabric of society.",
      impact: "Steam and water power shifted production from manual labor to machine-assisted mechanical processes.",
      icon: <Box className="w-8 h-8" />
    },
    { 
      version: "2.0", 
      title: "Mass Production", 
      period: "Early 20th Century", 
      description: "Assembly lines powered by electricity enabled industrial scaling.",
      impact: "Electrical energy powered the first assembly lines, making mass production viable for global consumer markets.",
      icon: <Zap className="w-8 h-8" />
    },
    { 
      version: "3.0", 
      title: "Automation", 
      period: "1970s", 
      description: "PLC systems and computers automated repeatable tasks.",
      impact: "The introduction of micro-electronics and IT enabled automated manufacturing logic and industrial robotics.",
      icon: <Monitor className="w-8 h-8" />
    },
    { 
      version: "4.0", 
      title: "Connectivity", 
      period: "Present Day", 
      description: "IIoT and Big Data connected the shop floor to the cloud.",
      impact: "Cyber-physical systems created intelligent, globally connected networks for real-time factory floor optimization.",
      icon: <Network className="w-8 h-8" />
    },
    { 
      version: "5.0", 
      title: "Collaboration", 
      period: "The Future", 
      description: "Human-centric AI and sustainable, personalized systems.",
      impact: "Integrating human creativity with sustainable AI to drive societal benefit and personalized industrial value.",
      icon: <HandMetal className="w-8 h-8" />
    },
  ];

  return (
    <section id="evolution" className="py-24 bg-slate-950/50 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 reveal">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Industrial <span className="text-sky-400">Evolution</span></h2>
          <p className="text-gray-500">Tracking the trajectory of human engineering through the ages.</p>
        </div>

        <div className="relative">
          {/* Animated Flowing Line (Desktop Only) */}
          <div className="hidden lg:block evolution-line reveal" style={{ transitionDelay: '600ms' }}></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {stages.map((stage, idx) => (
              <div 
                key={idx} 
                className="relative z-10 group reveal" 
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <div className="glass p-8 rounded-2xl h-full border-t-4 border-t-sky-500/20 hover:border-t-sky-500 transition-all transform hover:-translate-y-2 duration-300">
                  {/* Icon Container with centered pulse for the line connection and Expanded Tooltip */}
                  <div className="relative w-16 h-16 mb-6 tooltip">
                    <div className="tooltip-text">
                      <span className="tooltip-title">{stage.title}</span>
                      <span className="tooltip-desc">{stage.impact}</span>
                    </div>
                    <div className="absolute inset-0 bg-sky-500/20 rounded-full animate-pulse blur-md group-hover:bg-sky-500/40"></div>
                    <div className="relative w-full h-full bg-slate-900 rounded-full flex items-center justify-center text-sky-400 border border-sky-500/30 group-hover:scale-110 group-hover:border-sky-500 group-hover:shadow-[0_0_20px_rgba(14,165,233,0.6)] transition-all">
                      <div className="group-hover:drop-shadow-[0_0_8px_rgba(14,165,233,0.8)] transition-all">
                        {stage.icon}
                      </div>
                    </div>
                  </div>
                  <span className="mono text-xs font-bold text-sky-500 uppercase mb-2 block tracking-widest">Industry {stage.version}</span>
                  <h3 className="text-xl font-bold mb-2">{stage.title}</h3>
                  <p className="text-xs text-gray-500 mb-4">{stage.period}</p>
                  <p className="text-sm text-gray-400 leading-relaxed">{stage.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ClientStrip: React.FC = () => {
  return (
    <div className="py-12 border-y border-white/5 bg-slate-950/20">
      <div className="container mx-auto px-6 overflow-hidden">
        <div className="flex flex-wrap justify-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all">
          {['SIEMENS', 'ABB', 'ROCKWELL', 'SCHNEIDER', 'MITSUBISHI', 'FANUC'].map((brand) => (
            <span key={brand} className="text-2xl font-black tracking-tighter hover:text-sky-400 transition-colors cursor-default">{brand}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

const CounterSection: React.FC = () => {
  const stats = [
    { label: 'Projects Completed', value: '500+' },
    { label: 'Happy Clients', value: '120+' },
    { label: 'Systems Deployed', value: '2.5k' },
    { label: 'Uptime Guarantee', value: '99.9%' }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="text-4xl md:text-6xl font-black text-sky-500 mb-2 group-hover:scale-110 transition-transform duration-500">{stat.value}</div>
              <div className="text-xs uppercase tracking-widest text-gray-500 font-bold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServicesSection: React.FC = () => {
  const services: Service[] = [
    { 
      title: 'Smart SCADA Systems', 
      description: 'Advanced real-time monitoring and control with predictive insights.',
      icon: <Layers className="w-10 h-10" />
    },
    { 
      title: 'IIoT Solutions', 
      description: 'Seamlessly connecting edge devices to enterprise cloud intelligence.',
      icon: <Activity className="w-10 h-10" />
    },
    { 
      title: 'OT-IT Integration', 
      description: 'Bridging data silos for unified operational visibility across the board.',
      icon: <Network className="w-10 h-10" />
    },
    { 
      title: 'Robotic Automation', 
      description: 'High-precision industrial robotics for complex manufacturing workflows.',
      icon: <Factory className="w-10 h-10" />
    },
    { 
      title: 'Energy Management', 
      description: 'AI-driven systems to optimize power consumption and sustainability.',
      icon: <Zap className="w-10 h-10" />
    },
    { 
      title: 'Cyber Security for OT', 
      description: 'Protecting critical infrastructure from sophisticated digital threats.',
      icon: <CheckCircle className="w-10 h-10" />
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-900/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our <span className="text-sky-400">Solutions</span></h2>
            <p className="text-gray-400 text-lg">Comprehensive technology stack for the modern industrial age.</p>
          </div>
          <button className="flex items-center space-x-2 text-sky-400 font-bold hover:text-sky-300 transition-colors">
            <span>View All Services</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div key={i} className="glass p-10 rounded-2xl hover:bg-sky-500/5 border-b-4 border-transparent hover:border-sky-500 transition-all group">
              <div className="text-sky-400 mb-6 group-hover:scale-110 transition-transform">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-6">{service.description}</p>
              <div className="w-10 h-1 bg-white/10 group-hover:w-full group-hover:bg-sky-500 transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TrainingSection: React.FC = () => {
  return (
    <section id="training" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-sky-500/5 blur-[100px] pointer-events-none"></div>
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="https://picsum.photos/400/500?random=1" className="rounded-2xl grayscale hover:grayscale-0 transition-all duration-700" alt="Training" />
                <div className="glass p-4 rounded-xl text-center">
                  <span className="text-sky-400 font-bold">200+</span>
                  <p className="text-[10px] uppercase text-gray-500">Certified Engineers</p>
                </div>
              </div>
              <div className="space-y-4 pt-12">
                <div className="glass p-4 rounded-xl text-center">
                  <BookOpen className="w-6 h-6 mx-auto text-sky-400 mb-1" />
                  <p className="text-[10px] uppercase text-gray-500">Hands-on Labs</p>
                </div>
                <img src="https://picsum.photos/400/500?random=2" className="rounded-2xl grayscale hover:grayscale-0 transition-all duration-700" alt="Lab" />
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Expert <span className="text-sky-400">Skill Development</span></h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              We empower the next generation of industrial experts through our specialized training modules. From PLC programming to Advanced SCADA architecture, our curriculum is designed for real-world impact.
            </p>
            <ul className="space-y-4 mb-10">
              {['Siemens TIA Portal Mastery', 'SCADA Design & Implementation', 'IIoT Edge Computing Protcols', 'Industrial Cyber-Security Essentials'].map((item, i) => (
                <li key={i} className="flex items-center space-x-3 text-gray-300">
                  <div className="w-2 h-2 rounded-full bg-sky-500"></div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button className="px-8 py-3 bg-sky-500 hover:bg-sky-400 font-bold rounded-lg transition-all transform hover:scale-105">
              Explore Training Catalog
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials: React.FC = () => {
  const list = [
    { 
      name: "Marcus Thorne", 
      role: "CTO, Global Logistics", 
      text: "SGA transformed our aging factory into a data-driven powerhouse. The ROI was visible within months." 
    },
    { 
      name: "Elena Rodriguez", 
      role: "Director of Ops, PetroChem", 
      text: "Their understanding of OT-IT integration is unparalleled. A true partner in our digital journey." 
    }
  ];

  return (
    <section className="py-24 bg-slate-950/40">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">Voice of <span className="text-sky-400">Trust</span></h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {list.map((item, i) => (
            <div key={i} className="glass p-12 rounded-3xl relative">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Users className="w-20 h-20" />
              </div>
              <p className="text-xl italic text-gray-300 mb-8 leading-relaxed">"{item.text}"</p>
              <div>
                <h4 className="font-bold text-sky-400">{item.name}</h4>
                <p className="text-xs uppercase tracking-widest text-gray-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-slate-900/20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto glass rounded-3xl overflow-hidden grid md:grid-cols-2">
          <div className="p-12 bg-sky-600 flex flex-col justify-center">
            <h2 className="text-4xl font-bold mb-6 text-white">Let's Build the <span className="opacity-70">Future</span></h2>
            <p className="text-sky-100 mb-10">Schedule a free consultation with our solutions architects.</p>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                  <Send className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs uppercase font-bold text-sky-200">Email Us</p>
                  <p className="font-medium text-white">hello@sga-automation.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                  <Activity className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs uppercase font-bold text-sky-200">Global HQ</p>
                  <p className="font-medium text-white">Silicon Valley, Tech Plaza</p>
                </div>
              </div>
            </div>
          </div>
          <div className="p-12">
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 outline-none focus:border-sky-500 transition-colors" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email</label>
                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 outline-none focus:border-sky-500 transition-colors" placeholder="john@company.com" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Message</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 outline-none focus:border-sky-500 transition-colors" placeholder="How can we help?"></textarea>
              </div>
              <button className="w-full py-4 bg-sky-500 hover:bg-sky-400 font-bold rounded-lg transition-all neon-glow">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center space-x-2">
          <Settings className="text-sky-500 w-6 h-6" />
          <span className="text-xl font-bold tracking-tighter text-white">SGA <span className="text-sky-500 uppercase">Industrial</span></span>
        </div>
        <p className="text-gray-500 text-sm">© 2024 SGA Industrial Automations. All rights reserved.</p>
        <div className="flex space-x-6 text-gray-400 text-sm">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  useEffect(() => {
    // Simple intersection observer for reveal animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen selection:bg-sky-500 selection:text-white bg-slate-950 overflow-hidden">
      <BackgroundRobotics />
      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        
        <div className="reveal">
          <ClientStrip />
        </div>
        
        <div className="reveal">
          <AboutSection />
        </div>
        
        <div className="reveal">
          <CounterSection />
        </div>
        
        <div className="reveal">
          <EvolutionSection />
        </div>
        
        <div className="reveal">
          <ServicesSection />
        </div>
        
        <div className="reveal">
          <TrainingSection />
        </div>
        
        <div className="reveal">
          <Testimonials />
        </div>
        
        <div className="reveal">
          <ContactSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}
