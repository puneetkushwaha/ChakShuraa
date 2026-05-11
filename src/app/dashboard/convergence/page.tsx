'use client';

import React, { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Layers,
  Zap,
  Activity,
  Bolt,
  ChevronRight,
  TrendingUp,
  Target,
  Loader2
} from "lucide-react";
import { useToast } from "@/components/ui/Toast";
import {
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function generateEmbedding(text: string) {
  const words = text.toLowerCase().split(' ');
  const emb = [0, 0, 0, 0, 0];
  words.forEach((w, i) => {
    emb[i % 5] += w.length / 10;
  });
  return emb;
}

function cosineSim(a: number[], b: number[]) {
  const dot = a.reduce((s, ai, i) => s + ai * b[i], 0);
  const magA = Math.sqrt(a.reduce((s, ai) => s + ai * ai, 0));
  const magB = Math.sqrt(b.reduce((s, bi) => s + bi * bi, 0));
  if (magA === 0 || magB === 0) return 0;
  return dot / (magA * magB);
}

function keywordOverlap(k1: string[] = [], k2: string[] = []) {
  const s1 = new Set(k1.map((k) => k.toLowerCase()));
  const s2 = new Set(k2.map((k) => k.toLowerCase()));
  const inter = [...s1].filter((x) => s2.has(x)).length;
  const union = new Set([...s1, ...s2]).size || 1;
  return inter / union;
}

function detectConvergences(catalog: any[], threshold = 0.45) {
  const pairs: any[] = [];
  for (let i = 0; i < catalog.length; i++) {
    for (let j = i + 1; j < catalog.length; j++) {
      const A = catalog[i];
      const B = catalog[j];
      const embSim = cosineSim(A.embedding, B.embedding);
      const kOverlap = keywordOverlap(A.keywords, B.keywords);
      const score = embSim * 0.6 + kOverlap * 0.4;
      if (score >= threshold) {
        pairs.push({ left: A, right: B, score: score.toFixed(3) });
      }
    }
  }
  return pairs.sort((a, b) => b.score - a.score);
}

export default function TechConverPage() {
  const { showToast } = useToast();
  const [threshold, setThreshold] = useState(0.35);
  const [intelData, setIntelData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchIntel = async () => {
      try {
        const res = await fetch('/api/intel/scout');
        const data = await res.json();
        if (data.data) {
          const processed = data.data.map((item: any) => ({
            ...item,
            embedding: generateEmbedding(item.title + item.summary),
            keywords: item.title.toLowerCase().split(' ').slice(0, 5)
          }));
          setIntelData(processed);
        }
      } catch (err) {
        console.error('Fetch Error:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchIntel();
  }, []);

  const convergences = useMemo(() => detectConvergences(intelData, threshold), [intelData, threshold]);

  return (
    <div className="space-y-6 md:space-y-10 max-w-full overflow-x-hidden pb-10">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-6">
        <div>
          <div className="flex items-center gap-2 text-neon-orange mb-2">
            <Zap size={16} />
            <span className="text-xs font-mono tracking-[0.3em] uppercase">Convergence Radar</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white uppercase">Convergence</h1>
          <p className="text-gray-500 mt-2 font-mono text-sm uppercase tracking-widest leading-relaxed">Identifying Emerging Synergies // Cross-Domain Detection</p>
        </div>
        
        <div className="bg-[#0a1422] border border-white/5 p-5 md:p-6 rounded-3xl flex items-center gap-6 w-full md:w-auto">
          <div className="flex flex-col gap-2 flex-1">
             <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Sensitivity Threshold</span>
             <input 
               type="range" 
               min="0" max="1" step="0.01" 
               value={threshold} 
               onChange={(e) => setThreshold(parseFloat(e.target.value))}
               className="w-full md:w-48 accent-neon-cyan"
             />
          </div>
          <div className="text-2xl font-bold font-mono text-neon-cyan shrink-0">{threshold.toFixed(2)}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Left Column: Detected Pairs */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between px-4">
             <h3 className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em]">Detected Synergies</h3>
             <span className="text-[10px] font-mono text-neon-cyan bg-neon-cyan/10 px-2 py-1 rounded">{convergences.length} SIGNALS</span>
          </div>
          
          <div className="space-y-4">
            {isLoading ? (
               <div className="flex flex-col items-center justify-center h-40 gap-3 bg-white/[0.01] border border-white/5 rounded-3xl">
                  <Loader2 className="animate-spin text-neon-orange" />
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Calculating Multi-Domain Overlap...</span>
               </div>
            ) : convergences.map((pair, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#0a1422] border border-white/5 p-5 md:p-6 rounded-3xl backdrop-blur-xl group hover:border-neon-cyan/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between cursor-pointer gap-6"
                onClick={() => window.open(pair.left.link, '_blank')}
              >
                <div className="flex items-center gap-4 sm:gap-8 flex-1">
                  <div className="flex flex-col max-w-full sm:max-w-[200px] flex-1">
                    <span className="text-[9px] font-mono text-gray-600 uppercase mb-1">Source Tech A</span>
                    <span className="text-xs font-bold text-white line-clamp-1">{pair.left.title}</span>
                  </div>
                  <div className="w-8 sm:w-12 h-[1px] bg-white/10 relative shrink-0">
                    <div className="absolute inset-0 bg-neon-cyan blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="flex flex-col max-w-full sm:max-w-[200px] flex-1">
                    <span className="text-[9px] font-mono text-gray-600 uppercase mb-1">Source Tech B</span>
                    <span className="text-xs font-bold text-white line-clamp-1">{pair.right.title}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 sm:gap-8 text-right border-t border-white/5 sm:border-none pt-4 sm:pt-0">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-mono text-gray-600 uppercase mb-1">Synergy Score</span>
                    <span className="text-xl md:text-2xl font-bold text-neon-cyan tracking-tighter">{pair.score}</span>
                  </div>
                  <ChevronRight size={18} className="text-gray-700 group-hover:text-white transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column: AI Insights */}
        <div className="space-y-6 md:space-y-8">
          <div className="bg-[#0a1422] border border-white/5 p-6 md:p-8 rounded-3xl backdrop-blur-xl">
             <div className="flex items-center gap-3 mb-6">
                <Bolt className="text-neon-orange" size={20} />
                <h3 className="font-bold text-white tracking-tight uppercase">Intelligence Brief</h3>
             </div>
             <p className="text-xs md:text-sm text-gray-400 leading-relaxed font-mono uppercase tracking-tighter">
                [SYSTEM_LOG] Detected high-probability convergence between <span className="text-neon-cyan">Quantum Radar</span> and <span className="text-neon-cyan">AI Systems</span>. 
                Predicted evolution: <span className="text-white">Quantum-Augmented Target Recognition</span>. 
                <br /><br />
                Estimated time to TRL 6: 18-24 months. 
                Recommended Action: Monitor country-level patent filings.
             </p>
             <button 
                onClick={() => {
                   showToast('Preparing convergence report...', 'info');
                }}
                className="w-full py-4 mt-8 bg-neon-orange/10 border border-neon-orange/20 text-neon-orange rounded-xl text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-neon-orange/20 transition-all"
              >
                Generate Report
             </button>
          </div>

          <div className="bg-[#0a1422] border border-white/5 p-6 md:p-8 rounded-3xl backdrop-blur-xl">
             <h3 className="text-xs font-bold text-white mb-6 uppercase tracking-[0.2em]">Cross-Domain Impact</h3>
             <div className="space-y-4">
                {[
                  { label: 'Electronic Warfare', impact: 'CRITICAL', color: 'text-neon-orange' },
                  { label: 'Subsurface Sensing', impact: 'HIGH', color: 'text-neon-blue' },
                  { label: 'Tactical Autonomy', impact: 'STABLE', color: 'text-neon-cyan' },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center py-3 border-b border-white/5 last:border-0">
                    <span className="text-[10px] text-gray-400 font-mono uppercase">{item.label}</span>
                    <span className={`text-[10px] font-bold font-mono ${item.color}`}>{item.impact}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
