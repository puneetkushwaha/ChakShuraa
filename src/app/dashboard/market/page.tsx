'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  DollarSign, 
  PieChart as PieIcon, 
  ArrowUpRight, 
  Loader2,
  TrendingUp,
  Briefcase
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

import { useToast } from '@/components/ui/Toast';

const marketData = [
  { sector: 'AI Defense', value: 45.2, cagr: 18.4 },
  { sector: 'Quantum Sensing', value: 12.8, cagr: 22.1 },
  { sector: 'Space-Tech', value: 38.5, cagr: 14.2 },
  { sector: 'Cyber Security', value: 65.4, cagr: 12.8 },
  { sector: 'Hypersonics', value: 8.4, cagr: 28.5 },
  { sector: 'Robotics', value: 24.6, cagr: 15.6 },
];

const fundingDist = [
  { name: 'VC Funding', value: 400, color: '#00f3ff' },
  { name: 'Govt Grants', value: 300, color: '#ff4800' },
  { name: 'Corporate R&D', value: 200, color: '#00ff9d' },
  { name: 'Crowdfunding', value: 100, color: '#7000ff' },
];

export default function MarketIntelPage() {
  const { showToast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [dynamicMarketData, setDynamicMarketData] = useState(marketData);
  const [dynamicFundingDist, setDynamicFundingDist] = useState(fundingDist);
  const [showRawData, setShowRawData] = useState(false);

  const handleExport = (type: string) => {
    showToast(`Initializing secure export for ${type}...`, 'info');
    setTimeout(() => {
      showToast(`${type} exported successfully as encrypted PDF.`, 'success');
    }, 1500);
  };

  const categories = ['All', 'Aerospace', 'AI/Data', 'Quantum', 'Unmanned', 'Cyber'];
  
  // Calculate multiplier for render-time stats
  const multiplier = selectedCategory === 'All' ? 1 : 0.85;

  useEffect(() => {
    setIsLoading(true);
    const currentMultiplier = selectedCategory === 'All' ? 1 : Math.random() * 0.5 + 0.8;
    
    setTimeout(() => {
      setDynamicMarketData(marketData.map(item => ({
        ...item,
        value: Number((item.value * currentMultiplier).toFixed(1)),
        cagr: Number((item.cagr * (currentMultiplier + 0.1)).toFixed(1))
      })));
      
      setDynamicFundingDist(fundingDist.map(item => ({
        ...item,
        value: Number((item.value * currentMultiplier).toFixed(0))
      })));
      
      setIsLoading(false);
    }, 600);
  }, [selectedCategory]);

  return (
    <div className="space-y-6 md:space-y-10 max-w-full overflow-x-hidden pb-10">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-6">
        <div>
          <div className="flex items-center gap-2 text-neon-orange mb-2">
            <BarChart3 size={16} />
            <span className="text-xs font-mono tracking-[0.3em] uppercase">Market Analysis</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white uppercase">Market Intelligence</h1>
          <p className="text-gray-500 mt-2 font-mono text-sm uppercase tracking-widest leading-relaxed">Growth Analytics & Global Valuation // USD Billions</p>
        </div>
        <button 
          onClick={() => handleExport('Market Summary')}
          className="w-full md:w-auto px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-[10px] font-bold text-white uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2"
        >
           <TrendingUp size={14} />
           <span>Export Summary</span>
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
                  ? 'bg-neon-orange border-neon-orange text-military-900 shadow-[0_0_15px_rgba(255,72,0,0.3)]' 
                  : 'bg-white/5 border-white/10 text-gray-500 hover:border-white/20'
               }`}
            >
               {cat}
            </button>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Market Valuation Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 bg-[#0a1422] border border-white/5 p-5 md:p-8 rounded-3xl backdrop-blur-xl flex flex-col min-h-[400px] md:min-h-[500px]"
        >
          {isLoading ? (
             <div className="flex-1 flex flex-col items-center justify-center gap-4">
                <Loader2 className="animate-spin text-neon-orange" size={32} />
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Updating Market Matrix...</span>
             </div>
          ) : (
             <>
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">Market Valuation Matrix</h3>
                    <p className="text-xs md:text-sm text-gray-500 mt-1 font-mono uppercase tracking-widest">Growth vs Size // {selectedCategory}</p>
                  </div>
                  <div className="flex gap-4">
                     <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded bg-neon-orange" />
                        <span className="text-[9px] md:text-[10px] font-mono text-gray-500 uppercase">Valuation</span>
                     </div>
                     <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded bg-neon-cyan" />
                        <span className="text-[9px] md:text-[10px] font-mono text-gray-500 uppercase">CAGR %</span>
                     </div>
                  </div>
                </div>
                
                <div className="flex-1 w-full min-h-[250px] md:min-h-[350px]">
                  {showRawData ? (
                    <div className="h-full overflow-y-auto space-y-2 p-4 bg-black/20 rounded-2xl border border-white/5">
                       {dynamicMarketData.map((d, i) => (
                          <div key={i} className="flex justify-between text-[10px] font-mono p-2 border-b border-white/5">
                             <span className="text-gray-400">{d.sector}</span>
                             <span className="text-white">${d.value}B / {d.cagr}% CAGR</span>
                          </div>
                       ))}
                    </div>
                  ) : (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={dynamicMarketData} margin={{ top: 20, right: 0, left: -20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                        <XAxis dataKey="sector" stroke="#ffffff20" fontSize={9} tick={{ fill: '#6b7280', fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                        <YAxis stroke="#ffffff20" fontSize={9} tick={{ fill: '#6b7280', fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#0a1422', border: '1px solid #ffffff10', borderRadius: '16px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}
                          itemStyle={{ fontSize: '10px', fontFamily: 'monospace' }}
                        />
                        <Bar dataKey="value" fill="#ff4800" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="cagr" fill="#00f3ff" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
                
                <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-white/5">
                   {[
                     { label: 'Market Cap', val: `$${(240 * multiplier).toFixed(0)}B` },
                     { label: 'Avg Growth', val: `${(14.2 * multiplier).toFixed(1)}%` },
                     { label: 'Sector Surge', val: selectedCategory === 'Cyber' ? 'CRITICAL' : 'High' },
                     { label: 'Volatility', val: selectedCategory === 'Quantum' ? 'High' : 'Medium' }
                   ].map((stat, i) => (
                      <div key={i}>
                         <div className="text-[9px] font-mono text-gray-500 uppercase mb-1">{stat.label}</div>
                         <div className="text-base md:text-lg font-bold text-white">{stat.val}</div>
                      </div>
                   ))}
                </div>
             </>
          )}
        </motion.div>

        {/* Investment Origin Analysis */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-[#0a1422] border border-white/5 p-6 md:p-8 rounded-3xl backdrop-blur-xl flex flex-col"
        >
          <div className="mb-8 flex justify-between items-start">
            <div>
               <h3 className="text-xl font-bold text-white uppercase tracking-tight">Investment Mix</h3>
               <p className="text-sm text-gray-500 mt-1 font-mono uppercase tracking-widest">Origin Distribution</p>
            </div>
            <button 
               onClick={() => handleExport('Funding Audit')}
               className="p-2 hover:bg-white/5 rounded-lg transition-colors text-gray-500 hover:text-white"
            >
               <TrendingUp size={16} />
            </button>
          </div>
          
          <div className="flex-1 min-h-[250px] md:min-h-[300px]">
             {isLoading ? (
                <div className="h-full flex items-center justify-center">
                   <Loader2 className="animate-spin text-neon-orange opacity-20" size={40} />
                </div>
             ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={dynamicFundingDist}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={8}
                      dataKey="value"
                      stroke="none"
                    >
                      {dynamicFundingDist.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} opacity={0.8} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#0a1422', border: '1px solid #ffffff10', borderRadius: '12px' }} />
                  </PieChart>
                </ResponsiveContainer>
             )}
          </div>

          <div className="space-y-4 mt-8 pt-8 border-t border-white/5">
             {dynamicFundingDist.map((item, i) => (
                <div key={i} className="flex justify-between items-center group">
                   <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-[10px] font-mono text-gray-500 uppercase group-hover:text-white transition-colors">{item.name}</span>
                   </div>
                   <span className="text-xs font-bold text-white">{(item.value / 10).toFixed(1)}%</span>
                </div>
             ))}
          </div>
        </motion.div>
      </div>

      {/* Strategic Market Players */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
         <motion.div 
           initial={{ opacity: 0, scale: 0.98 }}
           animate={{ opacity: 1, scale: 1 }}
           className="bg-white/[0.02] border border-white/5 p-6 md:p-8 rounded-3xl"
         >
            <div className="flex items-center gap-4 mb-8">
               <div className="p-3 bg-neon-cyan/10 rounded-2xl">
                  <Briefcase className="text-neon-cyan" size={24} />
               </div>
               <div>
                  <h3 className="text-xl font-bold text-white uppercase tracking-tight">Industry Leaders</h3>
                  <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest mt-1">Market Position</p>
               </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {[
                  { company: "Lockheed Martin", sector: "Aerospace", valuation: "$124B", trend: "+4.2%" },
                  { company: "Palantir Technologies", sector: "Analytics", valuation: "$42B", trend: "+12.1%" },
                  { company: "Northrop Grumman", sector: "Defense", valuation: "$72B", trend: "+2.8%" },
                  { company: "Anduril Industries", sector: "Autonomy", valuation: "$8.5B", trend: "+28.4%" },
               ].map((item, i) => (
                  <div 
                    key={i} 
                    onClick={() => showToast(`Opening summary for ${item.company}...`, 'info')}
                    className="p-5 bg-white/[0.03] border border-white/5 rounded-2xl hover:bg-white/[0.05] hover:border-white/10 transition-all group cursor-pointer"
                  >
                     <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-bold text-white group-hover:text-neon-cyan transition-colors">{item.company}</span>
                        <ArrowUpRight size={14} className="text-gray-600" />
                     </div>
                     <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-3">{item.sector}</div>
                     <div className="flex justify-between items-center">
                        <span className="text-base md:text-lg font-bold text-white">{item.valuation}</span>
                        <span className="text-[9px] font-mono text-neon-green font-bold bg-neon-green/10 px-2 py-0.5 rounded">{item.trend}</span>
                     </div>
                  </div>
               ))}
            </div>
         </motion.div>

         <motion.div 
           initial={{ opacity: 0, scale: 0.98 }}
           animate={{ opacity: 1, scale: 1 }}
           className="bg-neon-orange/[0.02] border border-neon-orange/10 p-6 md:p-8 rounded-3xl relative overflow-hidden"
         >
            <div className="flex items-center gap-4 mb-8">
               <div className="p-3 bg-neon-orange/10 rounded-2xl">
                  <TrendingUp className="text-neon-orange" size={24} />
               </div>
               <div>
                  <h3 className="text-xl font-bold text-white uppercase tracking-tight">Growth Radar</h3>
                  <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest mt-1">High-CAGR Identification</p>
               </div>
            </div>
            <div className="space-y-6">
               <div className="p-5 md:p-6 bg-[#0a1422] border border-white/5 rounded-2xl">
                  <p className="text-xs md:text-sm text-gray-400 font-mono leading-relaxed">
                     Recent analysis detected outlier growth in <span className="text-neon-orange font-bold">Hypersonics</span> and <span className="text-neon-cyan font-bold">Unmanned Systems</span>. 
                     Total market capture is projected to exceed <span className="text-white font-bold">$140.4B</span> by 2030.
                  </p>
               </div>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button 
                    onClick={() => handleExport('Strategic Report')}
                    className="py-4 bg-neon-orange text-military-900 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] hover:shadow-[0_0_20px_rgba(255,72,0,0.4)] transition-all"
                  >
                     Export Strategic Report
                  </button>
                  <button 
                    onClick={() => setShowRawData(!showRawData)}
                    className={`py-4 border rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] transition-all ${
                       showRawData ? 'bg-white/20 border-white/40 text-white' : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                    }`}
                  >
                     {showRawData ? 'Show Visual' : 'Show Data'}
                  </button>
               </div>
            </div>
         </motion.div>
      </div>
    </div>
  );
}
