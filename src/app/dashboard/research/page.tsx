'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Globe2, 
  Users2, 
  Map as MapIcon, 
  Loader2,
  TrendingUp,
  Search
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  ZAxis
} from 'recharts';

import { useToast } from '@/components/ui/Toast';

const hotspotData = [
  { x: 10, y: 30, z: 200, name: 'Beijing AI Cluster' },
  { x: 40, y: 80, z: 150, name: 'Silicon Valley Quantum' },
  { x: 70, y: 20, z: 180, name: 'Bengaluru Defense Tech' },
  { x: 20, y: 60, z: 120, name: 'Moscow Hypersonics' },
  { x: 90, y: 50, z: 140, name: 'Tokyo Robotics' },
  { x: 50, y: 40, z: 250, name: 'London Cyber Security' },
];

const pubTrends = [
  { month: 'Jan', ai: 400, quantum: 240, defense: 200 },
  { month: 'Feb', ai: 300, quantum: 139, defense: 221 },
  { month: 'Mar', ai: 200, quantum: 980, defense: 229 },
  { month: 'Apr', ai: 278, quantum: 390, defense: 200 },
  { month: 'May', ai: 189, quantum: 480, defense: 218 },
  { month: 'Jun', ai: 239, quantum: 380, defense: 250 },
];

export default function ResearchIntelPage() {
  const { showToast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeHotspot, setActiveHotspot] = useState<any>(null);

  const categories = ['All', 'Strategic Defense', 'Quantum Sensing', 'Defense AI', 'Unmanned Systems', 'Aerospace'];

  const getRegionalData = () => {
    const base = [
       { region: "Indo-Pacific", focus: "Hypersonic Propulsion", pubs: 14.2, growth: 18, risk: "HIGH", color: "neon-orange" },
       { region: "North America", focus: "Quantum Computing", pubs: 22.5, growth: 12, risk: "MEDIUM", color: "neon-cyan" },
       { region: "European Union", focus: "Cyber Defense", pubs: 18.9, growth: 8, risk: "STABLE", color: "neon-blue" },
       { region: "East Asia", focus: "Semiconductor AI", pubs: 28.4, growth: 24, risk: "CRITICAL", color: "neon-green" },
    ];
    
    const multiplier = selectedCategory === 'All' ? 1 : Math.random() * 0.4 + 0.8;
    
    return base.map(item => ({
       ...item,
       pubs: (item.pubs * multiplier).toFixed(1) + 'k',
       growth: '+' + (item.growth * multiplier).toFixed(0) + '%',
       focus: selectedCategory === 'All' ? item.focus : `${selectedCategory} Core`
    }));
  };

  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 800);
  }, [selectedCategory]);

  const handleAction = (title: string) => {
    showToast(`Processing ${title}...`, 'info');
    setTimeout(() => {
       showToast(`${title} analysis has been completed.`, 'success');
    }, 1500);
  };

  return (
    <div className="space-y-6 md:space-y-10 max-w-full overflow-x-hidden pb-10">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-6">
        <div>
          <div className="flex items-center gap-2 text-neon-blue mb-2">
            <BookOpen size={16} />
            <span className="text-xs font-mono tracking-[0.3em] uppercase">Research Analytics</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white uppercase">Research Intelligence</h1>
          <p className="text-gray-500 mt-2 font-mono text-sm uppercase tracking-widest leading-relaxed">Global Scientific Frontiers & Publication Trends // ArXiv Synch Active</p>
        </div>
        <button 
           onClick={() => handleAction('Global Repository Sync')}
           className="w-full md:w-auto px-6 py-4 bg-neon-blue/10 border border-neon-blue/20 rounded-xl text-[10px] font-bold text-neon-blue uppercase tracking-widest hover:bg-neon-blue/20 transition-all flex items-center justify-center gap-2"
        >
           <TrendingUp size={14} />
           <span>Sync Repositories</span>
        </button>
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Regional Intelligence Hub */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 space-y-6"
        >
          {isLoading ? (
             <div className="h-[400px] md:h-[500px] bg-[#0a1422] border border-white/5 rounded-3xl flex flex-col items-center justify-center gap-4">
                <Loader2 className="animate-spin text-neon-blue" size={32} />
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Scanning Regional Repositories...</span>
             </div>
          ) : (
             <>
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                   <div>
                      <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">Regional Research Hub</h3>
                      <p className="text-xs md:text-sm text-gray-500 mt-1 font-mono uppercase tracking-widest">Leading Scientific Zones // {selectedCategory}</p>
                   </div>
                   <div className="flex">
                      <div className="px-3 py-1 bg-neon-blue/10 border border-neon-blue/20 rounded-full text-[9px] font-mono text-neon-blue font-bold uppercase whitespace-nowrap">Data Feeds Online</div>
                   </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   {getRegionalData().map((region, i) => (
                      <div 
                        key={i} 
                        onClick={() => handleAction(`Deep Scan: ${region.region}`)}
                        className="p-5 md:p-6 bg-[#0a1422] border border-white/5 rounded-3xl hover:border-white/10 transition-all group relative overflow-hidden cursor-pointer"
                      >
                         <div className="flex justify-between items-start mb-4 relative z-10 gap-2">
                            <div>
                               <h4 className="text-base md:text-lg font-bold text-white group-hover:text-neon-cyan transition-colors">{region.region}</h4>
                               <p className="text-[9px] md:text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-1">Focus: <span className="text-white">{region.focus}</span></p>
                            </div>
                            <span className={`text-[8px] font-bold px-2 py-1 rounded bg-${region.color}/10 text-${region.color} border border-${region.color}/20 whitespace-nowrap`}>
                               {region.risk} RISK
                            </span>
                         </div>
                         
                         <div className="grid grid-cols-2 gap-4 mt-6 relative z-10">
                            <div>
                               <div className="text-[9px] font-mono text-gray-500 uppercase">Publications</div>
                               <div className="text-lg md:text-xl font-bold text-white">{region.pubs}</div>
                            </div>
                            <div>
                               <div className="text-[9px] font-mono text-gray-500 uppercase">YoY Growth</div>
                               <div className="text-lg md:text-xl font-bold text-neon-green">{region.growth}</div>
                            </div>
                         </div>
                         <div className={`absolute -right-4 -bottom-4 w-20 h-20 bg-${region.color}/5 blur-2xl rounded-full group-hover:bg-${region.color}/10 transition-all`} />
                      </div>
                   ))}
                </div>

                <button 
                  onClick={() => handleAction('Global Rankings')}
                  className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                >
                   View Detailed Global Rankings
                </button>
             </>
          )}
        </motion.div>

        {/* Publication Trends */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/[0.02] border border-white/5 p-6 md:p-8 rounded-3xl backdrop-blur-xl flex flex-col"
        >
          <div className="mb-8 flex justify-between items-start">
            <div>
               <h3 className="text-xl font-bold text-white uppercase tracking-tight">Trend Analysis</h3>
               <p className="text-sm text-gray-500 mt-1 font-mono uppercase tracking-widest">Publication Velocity</p>
            </div>
            <button 
               onClick={() => handleAction('Trend Export')}
               className="p-2 hover:bg-white/5 rounded-lg transition-colors text-gray-500 hover:text-white"
            >
               <TrendingUp size={16} />
            </button>
          </div>
          
          <div className="flex-1 min-h-[250px] md:min-h-[300px]">
             {isLoading ? (
                <div className="h-full flex items-center justify-center">
                   <Loader2 className="animate-spin text-neon-blue opacity-20" size={32} />
                </div>
             ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={pubTrends} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorResearch" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0066ff" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#0066ff" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff03" vertical={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#0a1422', border: '1px solid #ffffff10', borderRadius: '12px' }} />
                    <Area type="monotone" dataKey="ai" stroke="#0066ff" strokeWidth={3} fillOpacity={1} fill="url(#colorResearch)" />
                  </AreaChart>
                </ResponsiveContainer>
             )}
          </div>

          <div className="space-y-4 mt-8 pt-8 border-t border-white/5">
             {[
               { name: 'Total Citations', value: '4.2k', trend: '+14%' },
               { name: 'H-Index Median', value: '8.8', trend: '+2.4' },
               { name: 'Market Influence', value: '18%', trend: '+1.2%' }
             ].map((stat, i) => (
                <div key={i} className="flex justify-between items-center">
                   <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{stat.name}</span>
                   <div className="text-right">
                      <div className="text-sm font-bold text-white">{stat.value}</div>
                      <div className="text-[9px] text-neon-green font-mono">{stat.trend}</div>
                   </div>
                </div>
             ))}
          </div>
        </motion.div>
      </div>

      {/* Institutional Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
         {[
            { title: 'Collaboration Network', icon: <Users2 size={18} />, color: 'neon-cyan', text: 'Analyzing 12,000+ institutional links across strategic clusters.' },
            { title: 'Intel Hot-List', icon: <Search size={18} />, color: 'neon-blue', text: 'Hypersonics showing increased growth in Indo-Pacific.' },
            { title: 'Domain Synergy', icon: <BookOpen size={18} />, color: 'neon-green', text: 'Significant overlap detected in electronics publications.' }
         ].map((card, i) => (
            <motion.div 
               key={i}
               whileHover={{ y: -5 }}
               onClick={() => handleAction(card.title)}
               className="p-6 md:p-8 bg-white/[0.03] border border-white/5 rounded-3xl hover:border-white/10 transition-all group cursor-pointer"
            >
               <div className={`w-12 h-12 rounded-2xl bg-${card.color}/10 flex items-center justify-center text-${card.color} mb-6 group-hover:scale-110 transition-transform`}>
                  {card.icon}
               </div>
               <h4 className="text-lg font-bold text-white mb-3 uppercase tracking-tight">{card.title}</h4>
               <p className="text-[10px] md:text-xs text-gray-500 leading-relaxed font-mono italic">
                  {card.text}
               </p>
            </motion.div>
         ))}
      </div>
    </div>
  );
}
