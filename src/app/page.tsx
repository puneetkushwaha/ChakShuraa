'use client';

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Database, Cpu, Activity, BarChart3, Building2, Radio, Zap, Shield } from 'lucide-react';
import HeroRadarGlobe from '@/components/3d/HeroRadarGlobe';
import Link from 'next/link';

export default function LandingPage() {
  const aboutRef = useRef<HTMLElement>(null);

  const features = [
    { icon: <Database className="w-6 h-6" />, title: "Patent Intelligence", desc: "Deep analysis of global defence patents to predict tech trajectories." },
    { icon: <Cpu className="w-6 h-6" />, title: "TRL Prediction", desc: "AI-driven assessment of Technology Readiness Levels." },
    { icon: <BarChart3 className="w-6 h-6" />, title: "Market Analytics", desc: "Real-time defence market trends and forecasting." },
    { icon: <Activity className="w-6 h-6" />, title: "Hype Cycle Analysis", desc: "Tracking technology maturity curves and adoption phases." },
    { icon: <Building2 className="w-6 h-6" />, title: "Company Intelligence", desc: "Profiling key players in the defence sector." },
    { icon: <Radio className="w-6 h-6" />, title: "Signal Detection", desc: "Early warning system for emerging strategic threats." }
  ];

  return (
    <div className="min-h-screen bg-military-900 text-white overflow-x-hidden font-sans">
      
      {/* HERO SECTION */}
      <section className="relative w-full h-[100vh] overflow-hidden bg-military-900">
        <div className="absolute inset-0 z-0">
          <HeroRadarGlobe />
        </div>

        {/* Animated overlay */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="bg-grid-pattern absolute inset-0 opacity-10 md:opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-military-900/40 via-transparent to-military-900" />
        </div>

        {/* HUD Elements - Hidden on very small mobile, repositioned on tablet */}
        <div className="absolute top-6 left-6 md:top-8 md:left-10 flex items-center gap-3 pointer-events-none z-20">
          <div className="w-2 h-2 bg-neon-orange rounded-full animate-pulse shadow-[0_0_8px_#ff4800]" />
          <div className="flex flex-col">
            <div className="text-[8px] md:text-[10px] font-mono text-gray-500 tracking-widest mb-0.5">SYSTEM STATUS</div>
            <div className="text-[10px] md:text-xs font-mono text-neon-orange tracking-widest uppercase">Live Surveillance Active</div>
          </div>
        </div>

        {/* Hero Content */}
        <div className="absolute inset-0 container mx-auto px-6 h-full flex items-center z-10 pointer-events-none">
          <div className="max-w-4xl w-full pointer-events-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col gap-6 md:gap-8 md:ml-12"
            >
              <div className="space-y-1 md:space-y-2">
                <div className="flex items-center gap-2 text-neon-cyan mb-4">
                  <Shield size={16} />
                  <span className="text-[10px] font-mono uppercase tracking-[0.4em]">Strategic Intel v4.0</span>
                </div>
                <h1 className="text-[11vw] md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter uppercase">
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500">
                    Global Tech
                  </span>
                  <span className="block text-neon-cyan drop-shadow-[0_0_20px_rgba(0,243,255,0.4)]">
                    Surveillance
                  </span>
                </h1>
              </div>

              <p className="text-gray-400 max-w-xl text-sm md:text-lg lg:text-xl leading-relaxed pl-4 md:pl-6 border-l-2 md:border-l-4 border-neon-cyan bg-gradient-to-r from-neon-cyan/10 to-transparent py-4 md:py-6 uppercase font-mono tracking-tight">
                AI-Powered Strategic Foresight & Real-Time Intelligence Radar for <span className="text-white font-bold">Global Defence Networks</span>.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 md:gap-6 mt-4 md:mt-6">
                <Link href="/signup" className="w-full sm:w-auto">
                  <button className="group w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 bg-neon-cyan hover:bg-neon-cyan/90 text-military-900 font-bold tracking-widest transition-all uppercase text-[11px] md:text-sm flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(0,243,255,0.3)] hover:shadow-[0_0_40px_rgba(0,243,255,0.6)] rounded-sm">
                    <Zap className="w-4 h-4 md:w-5 md:h-5 fill-current" />
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </Link>
                <Link href="/login" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 border border-white/20 hover:border-neon-cyan/50 text-white font-bold tracking-widest transition-all uppercase text-[11px] md:text-sm rounded-sm backdrop-blur-md hover:bg-white/5 flex items-center justify-center">
                    Command Login
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator - Hidden on very small screens to save space */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3 pointer-events-none opacity-50">
          <span className="text-[8px] text-gray-500 tracking-[0.4em] uppercase font-mono">Initiate Scan</span>
          <div className="w-[1px] h-12 md:h-16 bg-gradient-to-b from-neon-cyan to-transparent animate-pulse" />
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section ref={aboutRef} className="w-full bg-military-900 py-20 md:py-32 relative z-10 border-t border-white/5">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16 md:mb-24"
          >
            <div className="text-neon-cyan font-mono text-[10px] uppercase tracking-[0.5em] mb-4">Core Systems</div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tighter uppercase">Intelligence Capabilities</h2>
            <div className="w-24 md:w-32 h-1 bg-neon-cyan mx-auto rounded-full shadow-[0_0_15px_#00f3ff]"></div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group p-6 md:p-10 bg-white/[0.02] border border-white/5 hover:border-neon-cyan/40 rounded-2xl md:rounded-3xl backdrop-blur-xl transition-all duration-500 hover:bg-white/[0.04] hover:-translate-y-2 shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-neon-cyan/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-12 h-12 md:w-14 md:h-14 bg-neon-cyan/10 rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:bg-neon-cyan/20 transition-all duration-500 border border-neon-cyan/20 text-neon-cyan group-hover:scale-110 group-hover:rotate-3 relative z-10">
                  {feature.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-4 tracking-tight uppercase group-hover:text-neon-cyan transition-colors relative z-10">{feature.title}</h3>
                <p className="text-gray-500 text-sm md:text-base leading-relaxed group-hover:text-gray-300 transition-colors font-mono relative z-10">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-military-900 to-black relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 tracking-tighter uppercase leading-tight">
              Ready to Secure Your <span className="text-neon-cyan">Technological Edge</span>?
            </h2>
            <p className="text-gray-500 mb-12 text-sm md:text-lg font-mono uppercase tracking-widest leading-relaxed">
              Join the elite circle of strategic analysts and gain unparalleled access to the global defence tech landscape.
            </p>
            <Link href="/signup">
              <button className="px-12 py-5 bg-white text-military-900 font-bold uppercase tracking-[0.3em] text-xs md:text-sm hover:bg-neon-cyan hover:text-military-900 transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_50px_rgba(0,243,255,0.5)]">
                Initialize Secure Onboarding
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black border-t border-white/5 py-16 md:py-20 relative z-10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start gap-12 lg:gap-20">
            <div className="flex flex-col items-center lg:items-start gap-4">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 md:w-3 md:h-3 bg-neon-cyan rounded-full animate-pulse shadow-[0_0_10px_#00f3ff]"></div>
                <span className="font-bold text-2xl md:text-3xl tracking-[0.3em] text-white">CHAKSHURA</span>
              </div>
              <p className="text-[10px] md:text-xs font-mono text-gray-600 uppercase tracking-widest text-center lg:text-left max-w-xs leading-loose">
                Strategic Intelligence & Surveillance Network for Global Defence Technologies.
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 md:gap-20 w-full lg:w-auto text-center sm:text-left">
              <div className="space-y-4">
                <h4 className="text-[10px] font-mono text-white uppercase tracking-[0.4em] mb-6">Protocols</h4>
                <ul className="space-y-3 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                  <li className="hover:text-neon-cyan cursor-pointer transition-colors">Security Level 4</li>
                  <li className="hover:text-neon-cyan cursor-pointer transition-colors">Access Policy</li>
                  <li className="hover:text-neon-cyan cursor-pointer transition-colors">Intel Clearing</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-[10px] font-mono text-white uppercase tracking-[0.4em] mb-6">Systems</h4>
                <ul className="space-y-3 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                  <li className="hover:text-neon-cyan cursor-pointer transition-colors">Radar Status</li>
                  <li className="hover:text-neon-cyan cursor-pointer transition-colors">Neural Hub</li>
                  <li className="hover:text-neon-cyan cursor-pointer transition-colors">Sat-Comms</li>
                </ul>
              </div>
              <div className="space-y-4 col-span-2 sm:col-span-1">
                <h4 className="text-[10px] font-mono text-white uppercase tracking-[0.4em] mb-6">Connect</h4>
                <ul className="space-y-3 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                  <li className="hover:text-neon-cyan cursor-pointer transition-colors">Signal HQ</li>
                  <li className="hover:text-neon-cyan cursor-pointer transition-colors">Operational Support</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-gray-700 text-[9px] md:text-[10px] font-mono uppercase tracking-[0.3em] text-center md:text-left">
              © 2024 Chakshura Strategic Intelligence Radar. Restricted Access // Classified-VNT.
            </div>
            <div className="flex gap-6 text-[9px] font-mono text-gray-700 uppercase tracking-widest">
              <span className="hover:text-neon-cyan cursor-pointer transition-colors">Privacy</span>
              <span className="hover:text-neon-cyan cursor-pointer transition-colors">Compliance</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
