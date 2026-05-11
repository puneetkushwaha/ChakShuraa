'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  X, 
  FileText, 
  ShieldCheck, 
  Zap, 
  Info, 
  Activity, 
  ArrowLeft,
  CheckCircle2,
  FlaskConical,
  Wrench,
  Rocket,
  Loader2
} from 'lucide-react';
import Link from 'next/link';

export default function TRLDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [tech, setTech] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTech = async () => {
      try {
        const res = await fetch(`/api/intel/scout/${id}`);
        const data = await res.json();
        if (data && !data.error) {
          setTech(data);
        }
      } catch (err) {
        console.error('Fetch Error:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTech();
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] gap-4">
        <Loader2 className="animate-spin text-neon-cyan" size={48} />
        <span className="text-sm font-mono text-gray-500 uppercase tracking-widest">Accessing Classified Intelligence...</span>
      </div>
    );
  }

  if (!tech) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] gap-6">
        <div className="text-neon-orange text-6xl font-bold">404</div>
        <div className="text-gray-500 font-mono uppercase">Signal Lost // Technology Not Found</div>
        <Link href="/dashboard/trl" className="px-8 py-3 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-white hover:bg-white/10 transition-all">
          Return to Index
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20">
      {/* Navigation Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-8">
        <Link 
          href="/dashboard/trl" 
          className="flex items-center gap-3 text-gray-500 hover:text-white transition-all group"
        >
          <div className="p-2 bg-white/5 border border-white/10 rounded-lg group-hover:bg-neon-cyan/10 group-hover:border-neon-cyan/20 group-hover:text-neon-cyan transition-all">
            <ArrowLeft size={20} />
          </div>
          <span className="text-xs font-bold uppercase tracking-widest">Back to Progression Radar</span>
        </Link>
        <div className="text-[10px] font-mono text-gray-600 uppercase tracking-[0.3em]">
          Classified Level 4 Clearance Required
        </div>
      </div>

      {/* Main Report Content */}
      <div className="bg-[#0a1422] border border-white/10 rounded-[40px] shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-8 md:p-16 border-b border-white/5 bg-gradient-to-b from-white/[0.02] to-transparent">
          <div className="flex items-center gap-3 mb-6">
            <span className="px-3 py-1 bg-neon-cyan/10 border border-neon-cyan/20 rounded-full text-[10px] font-mono font-bold text-neon-cyan uppercase tracking-widest">Technical Intelligence Report</span>
            <span className="text-[10px] font-mono text-gray-500 tracking-[0.2em]">REF_ID: {tech._id.toUpperCase()}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight max-w-4xl">
            {tech.title}
          </h1>
        </div>

        {/* Content Body */}
        <div className="p-8 md:p-16 space-y-16">
          
          {/* Executive Summary & Stats */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-16">
             <div className="lg:col-span-2 space-y-8">
                <div className="flex items-center gap-3 text-neon-cyan">
                  <FileText size={24} />
                  <h3 className="text-lg font-bold uppercase tracking-[0.2em]">Executive Summary</h3>
                </div>
                <p className="text-xl text-gray-300 leading-relaxed font-light italic border-l-4 border-neon-cyan/30 pl-8">
                  {tech.summary || "No summary available for this technology signal."}
                </p>
                <div className="pt-8">
                   <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-4">Strategic Impact Analysis</h4>
                   <p className="text-gray-400 leading-relaxed">
                     The convergence of {tech.title} represents a critical pivot in {tech.category || 'Strategic Defense'} paradigms. 
                     Analysis indicates that the current trajectory will disrupt existing counter-measures within the next 24-36 months.
                   </p>
                </div>
             </div>

             <div className="space-y-6">
                <div className="bg-white/[0.02] border border-white/5 p-8 rounded-3xl space-y-8">
                   <div>
                     <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-3">Current Maturity</div>
                     <div className="text-6xl font-bold text-neon-cyan tracking-tighter">TRL {tech.trl}</div>
                   </div>
                   <div className="h-[1px] bg-white/5 w-full" />
                   <div className="space-y-4">
                      <div>
                        <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-2">Assigned Origin</div>
                        <div className="text-sm font-bold text-white uppercase">{tech.source || "Global Repositories"}</div>
                      </div>
                      <div>
                        <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-2">System Health</div>
                        <div className="text-sm font-bold text-neon-green uppercase">OPTIMAL</div>
                      </div>
                   </div>
                   <button 
                     onClick={() => window.open(tech.link, '_blank')}
                     className="w-full py-5 bg-neon-cyan text-military-900 font-bold rounded-2xl text-xs uppercase tracking-widest hover:bg-neon-cyan/90 transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(0,243,255,0.2)]"
                   >
                      <Zap size={16} />
                      View Original Source
                   </button>
                </div>
             </div>
          </section>

          {/* Technical Justification */}
          <section className="space-y-10">
             <div className="flex items-center gap-3 text-neon-orange">
                <ShieldCheck size={24} />
                <h3 className="text-lg font-bold uppercase tracking-[0.2em]">Maturity Justification</h3>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="p-10 bg-white/[0.01] border border-white/5 rounded-[32px] space-y-6">
                   <h4 className="text-xl text-white font-bold flex items-center gap-3">
                      <CheckCircle2 className="text-neon-green" size={20} />
                      Milestones Achieved
                   </h4>
                   <ul className="space-y-4">
                      {[
                        "Mathematical models validated via simulation.",
                        "Component level performance verified in controlled environments.",
                        "Integration feasibility report approved by technical committee.",
                        "Initial hardware benchmarking shows 15% efficiency gain over baseline."
                      ].map((item, idx) => (
                        <li key={idx} className="text-sm text-gray-400 font-mono flex items-start gap-4">
                           <span className="text-neon-cyan mt-1">//</span> {item}
                        </li>
                      ))}
                   </ul>
                </div>
                <div className="p-10 bg-white/[0.01] border border-white/5 rounded-[32px] space-y-6">
                   <h4 className="text-xl text-white font-bold flex items-center gap-3">
                      <Info className="text-neon-orange" size={20} />
                      Pending Validations
                   </h4>
                   <ul className="space-y-4">
                      {[
                        "System integration in operational environment (TRL 7).",
                        "Full-scale field testing under mission-specific conditions.",
                        "Cross-platform compatibility testing with Legacy Systems.",
                        "Cyber-hardening and encryption layer stress tests."
                      ].map((item, idx) => (
                        <li key={idx} className="text-sm text-gray-400 font-mono flex items-start gap-4">
                           <span className="text-neon-orange mt-1">//</span> {item}
                        </li>
                      ))}
                   </ul>
                </div>
             </div>
          </section>

          {/* Strategic Roadmap */}
          <section className="bg-neon-blue/5 border border-neon-blue/10 p-12 rounded-[40px] space-y-12">
             <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Evolutionary Roadmap</h3>
                  <p className="text-sm text-gray-500 font-mono uppercase tracking-widest">Projected deployment trajectory</p>
                </div>
                <div className="text-[10px] font-mono text-neon-blue uppercase border border-neon-blue/30 px-3 py-1 rounded">Update: Q2 2024</div>
             </div>
             <div className="flex flex-col md:flex-row gap-12 items-start relative">
                {/* Connector Line */}
                <div className="hidden md:block absolute top-4 left-0 w-full h-[1px] bg-white/5 z-0" />
                
                {[
                  { stage: 'Prototyping', time: 'Current', color: 'bg-neon-cyan', icon: <FlaskConical size={16} /> },
                  { stage: 'Environmental Test', time: '12-18 Months', color: 'bg-white/10', icon: <Wrench size={16} /> },
                  { stage: 'Operational Ready', time: '24-36 Months', color: 'bg-white/10', icon: <Rocket size={16} /> },
                ].map((step, idx) => (
                  <div key={idx} className="flex-1 space-y-6 relative z-10">
                     <div className={`w-8 h-8 rounded-lg ${step.color} flex items-center justify-center text-military-900 shadow-[0_0_15px_currentColor]`}>
                        {step.icon}
                     </div>
                     <div>
                        <div className="text-sm font-bold text-white mb-1 uppercase tracking-wider">{step.stage}</div>
                        <div className="text-xs font-mono text-gray-500 uppercase">{step.time}</div>
                     </div>
                     <p className="text-[10px] text-gray-600 leading-relaxed font-mono">
                       Critical path involves {step.stage.toLowerCase()} benchmarks and system-wide synchronization protocols.
                     </p>
                  </div>
                ))}
             </div>
          </section>
        </div>

        {/* Footer */}
        <div className="p-10 bg-military-900 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
           <div className="flex items-center gap-4 text-gray-500">
              <Activity size={20} className="text-neon-green" />
              <div className="flex flex-col">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em]">Signal health: OPTIMAL // ANALYZED BY CHAKRA AI</span>
                <span className="text-[9px] text-gray-700 font-mono">TS_STAMP: {new Date().toISOString()}</span>
              </div>
           </div>
           <div className="flex gap-8">
              <div className="text-[10px] font-mono text-gray-600 uppercase tracking-widest">
                 Authorized Personnel Only
              </div>
              <div className="text-[10px] font-mono text-gray-600 uppercase tracking-widest border-l border-white/10 pl-8">
                 Security Clearance: ALPHA-4
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
