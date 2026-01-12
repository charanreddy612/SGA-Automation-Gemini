
import React from 'react';
import { 
  Factory, 
  Network, 
  Monitor, 
  TrendingUp, 
  ArrowRight, 
  Cpu, 
  ShieldCheck, 
  Activity, 
  Zap, 
  Workflow, 
  Database, 
  Layout, 
  LineChart,
  HardDrive,
  Radio,
  Microchip,
  GanttChartSquare,
  Binary
} from 'lucide-react';
import { ParallaxCard } from './Components';

export const ServicesPage: React.FC<{ setPage: (p: string) => void }> = ({ setPage }) => {
  const categories = [
    {
      id: "ot",
      title: "Automation (OT)",
      icon: <Factory size={40} />,
      summary: "Operational Technology is the mechanical heartbeat of Industry 5.0. We specialize in rugged, fail-safe control logic that bridges high-voltage power with nanosecond-precision execution.",
      subServices: [
        { 
          name: "PLC & DCS Systems", 
          desc: "Expert integration of multi-vendor architectures (Siemens, Rockwell, Schneider, Honeywell) for distributed control and high-speed synchronized motion.", 
          keywords: "TIA Portal, Studio 5000, IEC 61131-3, Ladder Logic, Structured Text" 
        },
        { 
          name: "Safety Instrumented Systems (SIS)", 
          desc: "Implementation of SIL-2 and SIL-3 rated safety layers. We design for emergency shutdown (ESD), fire & gas, and functional safety compliance.", 
          keywords: "IEC 61508, ISO 13849, Functional Safety Audits, PLe Rating" 
        },
        { 
          name: "Precision Motion Control", 
          desc: "Multi-axis servo orchestration and robotics integration for assembly lines, pick-and-place systems, and high-throughput material handling.", 
          keywords: "Servo Systems, 6-Axis Robotics, Gantry Logic, Kinetic Sync" 
        },
        { 
          name: "Intelligent Control Panels", 
          desc: "Bespoke LV/MV panel engineering featuring thermal profiling, EPLAN documentation, and hardware-enforced industrial cybersecurity.", 
          keywords: "UL 508A, IEC 61439, Thermal Simulation, MCC/PCC Integration" 
        }
      ],
      schematic: (
        <svg viewBox="0 0 400 220" className="w-full h-full text-sky-400">
          <rect x="140" y="20" width="120" height="60" rx="4" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeWidth="2" />
          <text x="200" y="55" fontSize="12" textAnchor="middle" fill="currentColor" fontWeight="bold">MASTER PLC</text>
          <path d="M200 80 V120" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="animate-pulse" />
          <g className="animate-[flowLine_4s_linear_infinite]">
            <path d="M120 140 H280" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
          </g>
          <rect x="40" y="140" width="80" height="40" rx="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1" />
          <rect x="280" y="140" width="80" height="40" rx="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1" />
          <circle cx="120" cy="140" r="4" fill="currentColor" />
          <circle cx="280" cy="140" r="4" fill="currentColor" />
          <text x="80" y="165" fontSize="8" textAnchor="middle" fill="currentColor">IO NODE 1</text>
          <text x="320" y="165" fontSize="8" textAnchor="middle" fill="currentColor">IO NODE 2</text>
        </svg>
      )
    },
    {
      id: "it",
      title: "Digitalization (IT)",
      icon: <Network size={40} />,
      summary: "We architect the neural network of the modern enterprise. Our digitalization stack focuses on Unified Namespace (UNS) architecture to ensure data flows seamlessly from sensor to cloud.",
      subServices: [
        { 
          name: "Unified Namespace (UNS)", 
          desc: "Creating a single source of truth using MQTT brokers. We transform rigid hierarchy into an event-driven infrastructure where data is discoverable.", 
          keywords: "MQTT Sparkplug B, HiveMQ, EMQX, Data Modeling, Node-RED" 
        },
        { 
          name: "IIoT & Edge Connectivity", 
          desc: "Deploying edge-computing nodes to process telemetry locally, reducing latency and cloud costs while ensuring 100% data sovereignty.", 
          keywords: "Linux Edge Gateways, Docker Containers, OPC-UA, Modbus TCP" 
        },
        { 
          name: "Legacy-to-Cloud Bridging", 
          desc: "Retrofitting 20-year-old machinery with smart sensors and serial-to-ethernet gateways to bring 'dark assets' into the digital fold.", 
          keywords: "RS-485 Retrofitting, Protocol Conversion, AWS IoT Core, Azure IoT Hub" 
        },
        { 
          name: "Industrial Cybersecurity", 
          desc: "Air-gapping critical assets and implementing Zero Trust architectures for OT/IT convergence zones. Secure remote access for OEMs.", 
          keywords: "IEC 62443 Standards, Network Micro-Segmentation, VPN Tunnels" 
        }
      ],
      schematic: (
        <svg viewBox="0 0 400 220" className="w-full h-full text-sky-400">
          <circle cx="200" cy="110" r="50" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="10 5" className="animate-[spin_30s_linear_infinite]" />
          <text x="200" y="115" fontSize="14" textAnchor="middle" fill="currentColor" fontWeight="black">UNS</text>
          <g className="opacity-40">
             <path d="M100 110 L150 110" stroke="currentColor" strokeWidth="2" className="animate-pulse" />
             <path d="M250 110 L300 110" stroke="currentColor" strokeWidth="2" className="animate-pulse" />
             <path d="M200 60 V10" stroke="currentColor" strokeWidth="2" className="animate-pulse" />
          </g>
          <circle cx="100" cy="110" r="4" fill="currentColor" />
          <circle cx="300" cy="110" r="4" fill="currentColor" />
          <circle cx="200" cy="10" r="4" fill="currentColor" />
        </svg>
      )
    },
    {
      id: "viz",
      title: "Visualization",
      icon: <Monitor size={40} />,
      summary: "If you can't see it, you can't manage it. We design high-performance HMIs and Enterprise Dashboards that contextualize raw data into actionable business intelligence.",
      subServices: [
        { 
          name: "High-Performance HMI", 
          desc: "Designing ISA-101 compliant interfaces that prioritize operator situational awareness, minimizing cognitive load during critical alarms.", 
          keywords: "Ignition Perspective, Aveva, WinCC, Web-Based Visualization" 
        },
        { 
          name: "Real-time Digital Twins", 
          desc: "Virtual replicas of physical assets. We use real-time telemetry to simulate 'what-if' scenarios without interrupting actual production flows.", 
          keywords: "3D Rendering, Physics Simulation, Asset Modeling, VR/AR Support" 
        },
        { 
          name: "Enterprise OEE Analytics", 
          desc: "Cloud-native telemetry providing a unified view of Overall Equipment Effectiveness across global plant locations. Breakdown and downtime tracking.", 
          keywords: "React Dashboards, Grafana, PowerBI, SQL Server integration" 
        }
      ],
      schematic: (
        <svg viewBox="0 0 400 220" className="w-full h-full text-sky-400">
          <rect x="80" y="40" width="240" height="140" rx="8" fill="none" stroke="currentColor" strokeWidth="2" />
          <rect x="100" y="60" width="60" height="30" fill="currentColor" fillOpacity="0.1" />
          <rect x="170" y="60" width="60" height="30" fill="currentColor" fillOpacity="0.1" />
          <rect x="240" y="60" width="60" height="30" fill="currentColor" fillOpacity="0.1" />
          <path d="M100 150 Q170 100 240 150 T300 120" fill="none" stroke="currentColor" strokeWidth="2" className="animate-pulse" />
        </svg>
      )
    },
    {
      id: "opt",
      title: "Optimization",
      icon: <TrendingUp size={40} />,
      summary: "Transition from reactive to proactive operations. We use advanced analytics to maximize throughput, reduce energy waste, and extend asset lifespan.",
      subServices: [
        { 
          name: "Predictive Maintenance (PdM)", 
          desc: "Vibration and thermal anomaly detection using machine learning. Identify bearing wear or motor failure weeks before they cause unplanned downtime.", 
          keywords: "FFT Analysis, Vibration Telemetry, Health Scorecard, Asset Longevity" 
        },
        { 
          name: "Energy Management (EMS)", 
          desc: "Automated load-shedding and power quality monitoring. Aligning production schedules with energy tariffs to slash carbon footprints.", 
          keywords: "ISO 50001 Compliance, Peak Shaving, Power Factor Optimization" 
        },
        { 
          name: "Advanced Process Control (APC)", 
          desc: "PID loop tuning and multivariable control to stabilize complex chemical or thermal processes, maximizing material yield.", 
          keywords: "Ziegler-Nichols, Auto-Tuning, Fuzzy Logic, MPC Control" 
        }
      ],
      schematic: (
        <svg viewBox="0 0 400 220" className="w-full h-full text-sky-400">
           <path d="M50 180 L120 160 L190 170 L260 110 L330 60" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
           <circle cx="330" cy="60" r="8" fill="currentColor" className="animate-ping" />
           <path d="M50 180 H350 M50 180 V20" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" />
           <text x="350" y="55" fontSize="10" fill="currentColor" fontWeight="bold">OPTIMIZED PEAK</text>
        </svg>
      )
    }
  ];

  return (
    <div className="pt-32 pb-20 animate-reveal container mx-auto px-6">
      {/* Page Hero */}
      <div className="max-w-4xl mb-32 reveal">
        <div className="inline-flex items-center space-x-2 text-sky-400 mb-6 bg-sky-500/10 px-4 py-1 rounded-full border border-sky-500/20">
          <Zap size={14} className="animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em]">Our Technical Capabilities</span>
        </div>
        <h1 className="text-5xl md:text-8xl font-black text-main mb-8 leading-tight tracking-tighter">
          Industrial <span className="text-sky-400">Ecosystems.</span>
        </h1>
        <p className="text-xl text-muted leading-relaxed max-w-2xl">
          SGA provides a cohesive engineering architecture that spans hardware logic, secure networking, and cloud-tier intelligence. We build systems that don't just work—they think.
        </p>
      </div>

      {/* Services Grid */}
      <div className="space-y-64">
        {categories.map((cat, i) => (
          <section key={cat.id} className="grid lg:grid-cols-12 gap-16 items-start reveal">
            {/* Left: Summary and Animated Schematic */}
            <div className={`lg:col-span-5 lg:sticky lg:top-40 ${i % 2 !== 0 ? 'lg:order-last' : ''}`}>
              <div className="glass p-10 md:p-14 rounded-[3.5rem] border-sky-500/10 bg-slate-950/40 relative overflow-hidden group">
                <div className="mb-10 p-5 bg-sky-500/10 rounded-2xl inline-flex text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-all duration-500 shadow-lg">
                  {cat.icon}
                </div>
                
                <h2 className="text-4xl font-black text-main mb-6">{cat.title}</h2>
                <p className="text-muted text-sm leading-relaxed mb-10">{cat.summary}</p>
                
                {/* Custom Schematic Box */}
                <div className="aspect-video glass rounded-[2rem] bg-slate-900/40 border-sky-500/5 flex items-center justify-center p-8 relative overflow-hidden">
                   <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-sky-500/5 pointer-events-none" />
                   {cat.schematic}
                </div>
              </div>
            </div>

            {/* Right: Sub-service Breakdown */}
            <div className="lg:col-span-7 space-y-8">
              <div className="grid gap-6">
                {cat.subServices.map((sub, idx) => (
                  <ParallaxCard key={idx} className="glass p-10 rounded-[2.5rem] border-sky-500/10 bg-gradient-to-br from-sky-500/5 to-transparent hover:border-sky-400/40 group transition-all duration-500">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-2xl font-bold text-main group-hover:text-sky-400 transition-colors">{sub.name}</h3>
                      <div className="w-8 h-8 rounded-full bg-sky-500/5 border border-sky-500/10 flex items-center justify-center text-sky-500 opacity-0 group-hover:opacity-100 transition-opacity">
                         <ChevronRight size={16} />
                      </div>
                    </div>
                    <p className="text-muted text-sm leading-relaxed mb-8">{sub.desc}</p>
                    
                    {/* Keyword Tags */}
                    <div className="flex flex-wrap gap-2">
                      {sub.keywords.split(', ').map((kw, kIdx) => (
                        <span key={kIdx} className="px-3 py-1 bg-slate-950/60 rounded-lg text-[9px] font-black text-sky-500/80 border border-sky-500/10 uppercase tracking-[0.15em] hover:bg-sky-500/10 hover:border-sky-500/30 transition-colors cursor-default">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </ParallaxCard>
                ))}
              </div>

              {/* Consultation CTA for each section */}
              <div className="mt-12 p-1 glass bg-sky-500/5 rounded-[2rem] border-sky-500/10 overflow-hidden group">
                <button 
                  onClick={() => setPage('contact')} 
                  className="w-full py-8 bg-transparent hover:bg-sky-500 text-main hover:text-white font-black rounded-[1.9rem] transition-all flex items-center justify-center space-x-6 uppercase tracking-[0.4em] text-xs"
                >
                  <span>Request audit for {cat.title}</span>
                  <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Closing Value Proposition */}
      <section className="mt-48 py-32 border-t border-sky-500/10 text-center reveal">
         <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-black text-main mb-8">Integrated <span className="text-sky-400">Architecture.</span></h2>
            <p className="text-muted text-lg mb-12">
              Our services are designed to interlock. Automation provides the motion, Digitalization the intelligence, Visualization the oversight, and Optimization the profit.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
               {[
                 { i: <Binary size={20}/>, l: "Protocol Neutral", d: "Integration across all major OEMs." },
                 { i: <GanttChartSquare size={20}/>, l: "Scalable Logic", d: "Built for future expansion." },
                 { i: <Microchip size={20}/>, l: "Edge Native", d: "Distributed computing as standard." }
               ].map((item, idx) => (
                 <div key={idx} className="glass p-8 rounded-3xl border-sky-500/5 text-left">
                    <div className="text-sky-400 mb-4">{item.i}</div>
                    <div className="text-xs font-black text-main uppercase tracking-widest mb-2">{item.l}</div>
                    <div className="text-[10px] text-muted leading-relaxed">{item.d}</div>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};

const ChevronRight = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 18 6-6-6-6" />
  </svg>
);
