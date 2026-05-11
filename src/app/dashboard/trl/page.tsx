'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  ChevronRight, 
  AlertCircle, 
  FlaskConical,
  Wrench,
  Rocket,
  Loader2
} from 'lucide-react';
import { useRouter } from 'next/navigation';

const TRLStep = ({ level, current }: { level: number, current: number }) => {
  const isActive = level <= current;
  const isCurrent = level === current;

  return (
    <div className="flex flex-col items-center gap-2 flex-1">
      <div className={`h-1 w-full rounded-full transition-all duration-500 ${
        isActive ? 'bg-neon-cyan shadow-[0_0_8px_#00f3ff]' : 'bg-white/10'
      } ${isCurrent ? 'animate-pulse' : ''}`} />
      <span className={`text-[8px] md:text-[9px] font-mono font-bold ${isActive ? 'text-neon-cyan' : 'text-gray-700'}`}>T{level}</span>
    </div>
  );
};

export default function TRLTrackerPage() {
  const router = useRouter();
  const [trlData, setTrlData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Strategic Defense', 'Quantum Sensing', 'Defense AI', 'Unmanned Systems', 'Aerospace'];

  const openReport = (tech: any) => {
    router.push(`/dashboard/trl/${tech._id}`);
  };

  useEffect(() => {
    const fetchTrl = async () => {
      setIsLoading(true);
      try {
        const url = selectedCategory === 'All' 
          ? '/api/intel/scout?limit=40' 
          : `/api/intel/scout?category=${selectedCategory}&limit=40`;
        const res = await fetch(url);
        const data = await res.json();
        if (data.data) {
          setTrlData(data.data);
        }
      } catch (err) {
        console.error('Fetch Error:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTrl();
  }, [selectedCategory]);

  return (
    <div className="space-y-6 md:space-y-10 max-w-full overflow-x-hidden pb-10">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-6">
        <div>
          <div className="flex items-center gap-2 text-neon-blue mb-2">
            <TrendingUp size={16} />
            <span className="text-xs font-mono tracking-[0.3em] uppercase">Tech Maturity Index</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white uppercase">TRL PROGRESSION</h1>
          <p className="text-gray-500 mt-2 font-mono text-sm uppercase tracking-widest leading-relaxed">Monitoring Technology Readiness Levels // 1 to 9</p>
        </div>
        
        <div className="hidden lg:flex gap-4">
           <div className="flex items-center gap-6 px-6 py-3 bg-white/5 border border-white/10 rounded-xl">
              <div className="flex items-center gap-2">
                 <FlaskConical size={14} className="text-neon-cyan" />
                 <span className="text-[10px] font-mono text-gray-400 uppercase">Research</span>
              </div>
              <div className="flex items-center gap-2">
                 <Wrench size={14} className="text-neon-orange" />
                 <span className="text-[10px] font-mono text-gray-400 uppercase">Development</span>
              </div>
              <div className="flex items-center gap-2">
                 <Rocket size={14} className="text-neon-green" />
                 <span className="text-[10px] font-mono text-gray-400 uppercase">Deployment</span>
              </div>
           </div>
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
         {categories.map((cat) => (
            <button
               key={cat}
               onClick={() => setSelectedCategory(cat)}
               className={`px-6 py-2.5 rounded-full border text-[10px] font-bold transition-all whitespace-nowrap uppercase tracking-widest ${
                  selectedCategory === cat 
                  ? 'bg-neon-blue border-neon-blue text-military-900 shadow-[0_0_15px_rgba(0,102,255,0.3)]' 
                  : 'bg-white/5 border-white/10 text-gray-500 hover:border-white/20'
               }`}
            >
               {cat}
            </button>
         ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:gap-6">
        {isLoading ? (
           <div className="flex flex-col items-center justify-center h-60 gap-3 bg-white/[0.01] border border-white/5 rounded-3xl">
              <Loader2 className="animate-spin text-neon-blue" />
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Analyzing Maturity Cycles...</span>
           </div>
        ) : trlData.map((item, i) => (
          <motion.div 
            key={item._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-[#0a1422] border border-white/5 p-5 md:p-8 rounded-3xl backdrop-blur-xl group hover:border-white/10 transition-all cursor-pointer overflow-hidden"
            onClick={() => openReport(item)}
          >
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 md:gap-8">
              <div className="w-full xl:min-w-[300px]">
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 ${
                    item.trl > 6 ? 'text-neon-green' : item.trl > 3 ? 'text-neon-orange' : 'text-neon-cyan'
                  }`}>
                    {item.trl > 6 ? 'FIELD_READY' : item.trl > 3 ? 'DEVELOPMENT' : 'RESEARCH'}
                  </span>
                  <span className="text-[9px] md:text-[10px] font-mono text-gray-600 uppercase tracking-widest">{item.source}</span>
                </div>
                <h3 className="text-base md:text-lg lg:text-xl font-bold text-white group-hover:text-neon-cyan transition-colors line-clamp-2 md:line-clamp-1">{item.title}</h3>
              </div>

              <div className="flex-1 w-full max-w-3xl">
                 <div className="flex gap-1 md:gap-2 mb-4">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(l => (
                      <TRLStep key={l} level={l} current={item.trl} />
                    ))}
                 </div>
                 <div className="flex justify-between items-center text-[8px] md:text-[9px] font-mono text-gray-600 uppercase tracking-widest px-1">
                    <span>Research</span>
                    <span className="hidden sm:block">Validation</span>
                    <span>Deployment</span>
                 </div>
              </div>

              <div className="flex items-center gap-6 w-full xl:w-auto justify-between xl:justify-end border-t border-white/5 xl:border-none pt-4 xl:pt-0">
                <div className="text-left xl:text-right">
                  <div className="text-[9px] font-mono text-gray-600 uppercase mb-1">Maturity Score</div>
                  <div className="text-xl md:text-2xl font-bold text-white">{(item.trl / 9 * 100).toFixed(1)}%</div>
                </div>
                <ChevronRight size={20} className="text-gray-700 group-hover:text-white transition-colors" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Info Panel */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 mt-10">
         <div className="bg-neon-cyan/5 border border-neon-cyan/10 p-5 md:p-6 rounded-2xl flex gap-4">
            <FlaskConical className="text-neon-cyan shrink-0" size={20} />
            <div>
               <h4 className="text-[11px] font-bold text-white uppercase tracking-wider mb-1">Research (TRL 1-3)</h4>
               <p className="text-[10px] text-gray-400 leading-relaxed font-mono uppercase tracking-tighter">Basic principles observed, concept formulated, and experimental proof.</p>
            </div>
         </div>
         <div className="bg-neon-orange/5 border border-neon-orange/10 p-5 md:p-6 rounded-2xl flex gap-4">
            <Wrench className="text-neon-orange shrink-0" size={20} />
            <div>
               <h4 className="text-[11px] font-bold text-white uppercase tracking-wider mb-1">Development (TRL 4-6)</h4>
               <p className="text-[10px] text-gray-400 leading-relaxed font-mono uppercase tracking-tighter">Technology validation in relevant environments. Prototyping initiated.</p>
            </div>
         </div>
         <div className="bg-neon-green/5 border border-neon-green/10 p-5 md:p-6 rounded-2xl flex gap-4 sm:col-span-2 lg:col-span-1">
            <Rocket className="text-neon-green shrink-0" size={20} />
            <div>
               <h4 className="text-[11px] font-bold text-white uppercase tracking-wider mb-1">Deployment (TRL 7-9)</h4>
               <p className="text-[10px] text-gray-400 leading-relaxed font-mono uppercase tracking-tighter">System prototype demonstration in operational environment. Fully qualified.</p>
            </div>
         </div>
      </div>
    </div>
  );
}
