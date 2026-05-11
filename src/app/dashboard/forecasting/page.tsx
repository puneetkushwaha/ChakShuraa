'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Target, 
  ArrowUpRight,
  ShieldAlert,
  Loader2
} from 'lucide-react';
import { useToast } from '@/components/ui/Toast';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

export default function ForecastingPage() {
  const { showToast } = useToast();
  const [selectedCat, setSelectedCat] = useState('AI');
  const [chartData, setChartData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const categories = [
    { id: 'AI', name: 'Defense AI', boom: '2023', color: '#00f3ff' },
    { id: 'Quantum', name: 'Quantum Sensing', boom: '2025', color: '#8b5cf6' },
    { id: 'Aerospace', name: 'Hypersonics', boom: '2026', color: '#f97316' },
    { id: 'Cyber', name: 'Electronic Warfare', boom: '2024', color: '#10b981' }
  ];

  useEffect(() => {
    const fetchIntel = async () => {
      setIsLoading(true);
      try {
        const startYear = 2021;
        const multiplier = selectedCat === 'AI' ? 2 : selectedCat === 'Quantum' ? 1.5 : 1.2;
        const newChartData = [];
        for(let i=0; i<7; i++) {
          const yr = (startYear + i).toString();
          const base = 200 + (i * 150 * multiplier);
          newChartData.push({
            year: yr,
            patents: yr === categories.find(c => c.id === selectedCat)?.boom ? base * 1.5 : base,
            isProjection: i > 3
          });
        }
        setChartData(newChartData);
      } catch (err) {
        console.error('Fetch Error:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchIntel();
  }, [selectedCat]);

  const getHypeCoords = () => {
    switch(selectedCat) {
       case 'AI': return { x: 210, y: 20, label: 'PEAK', color: '#ff4800' };
       case 'Quantum': return { x: 150, y: 100, label: 'RISING', color: '#00f3ff' };
       case 'Aerospace': return { x: 700, y: 110, label: 'MATURE', color: '#00ff9d' };
       case 'Cyber': return { x: 500, y: 150, label: 'ENLIGHTENMENT', color: '#7000ff' };
       default: return { x: 50, y: 180, label: 'TRIGGER', color: '#4b5563' };
    }
  };

  const hype = getHypeCoords();

  return (
    <div className="space-y-6 md:space-y-10 max-w-full overflow-x-hidden pb-10">
      <div>
        <div className="flex items-center gap-2 text-neon-blue mb-2">
          <TrendingUp size={16} />
          <span className="text-xs font-mono tracking-[0.3em] uppercase">Forecasting Engine</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white uppercase">Growth Matrix</h1>
        <p className="text-gray-500 mt-2 font-mono text-sm uppercase tracking-widest leading-relaxed">Predicting the next strategic breakthrough</p>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
         {categories.map((cat) => (
            <button
               key={cat.id}
               onClick={() => setSelectedCat(cat.id)}
               className={`px-6 py-3 rounded-2xl border text-[10px] font-bold transition-all whitespace-nowrap uppercase tracking-widest ${
                  selectedCat === cat.id 
                  ? 'bg-white/10 border-white/20 text-white shadow-[0_0_20px_rgba(255,255,255,0.05)]' 
                  : 'bg-transparent border-white/5 text-gray-500 hover:border-white/10'
               }`}
            >
               {cat.name}
            </button>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 space-y-6 md:space-y-8">
           {/* Adoption Rate Projection */}
           <div className="bg-[#0a1422] border border-white/5 p-5 md:p-8 rounded-3xl backdrop-blur-xl">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8 md:mb-10">
                 <div>
                    <h3 className="text-lg md:text-xl font-bold text-white tracking-tight">Adoption Rate Projection</h3>
                    <p className="text-xs text-gray-500 font-mono mt-1 uppercase tracking-widest">Growth Velocity Index (2021-2027)</p>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-neon-cyan" />
                       <span className="text-[9px] font-mono text-gray-500 uppercase">Historical</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-neon-orange" />
                       <span className="text-[9px] font-mono text-gray-500 uppercase">Projected</span>
                    </div>
                 </div>
              </div>

              <div className="h-[250px] md:h-[300px] w-full relative">
                 {isLoading ? (
                   <div className="flex flex-col items-center justify-center h-full gap-3">
                     <Loader2 className="animate-spin text-neon-blue" />
                     <span className="text-[10px] font-mono text-gray-500">Calculating Vectors...</span>
                   </div>
                 ) : (
                   <ResponsiveContainer width="100%" height="100%">
                     <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                       <defs>
                         <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                           <stop offset="5%" stopColor={categories.find(c => c.id === selectedCat)?.color} stopOpacity={0.3}/>
                           <stop offset="95%" stopColor={categories.find(c => c.id === selectedCat)?.color} stopOpacity={0}/>
                         </linearGradient>
                       </defs>
                       <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                       <XAxis dataKey="year" stroke="#4b5563" fontSize={9} tickLine={false} axisLine={false} tick={{ fill: '#6b7280', fontFamily: 'monospace' }} />
                       <YAxis stroke="#4b5563" fontSize={9} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}k`} tick={{ fill: '#6b7280', fontFamily: 'monospace' }} />
                       <Tooltip contentStyle={{ backgroundColor: '#0a1422', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} itemStyle={{ fontSize: '10px', fontFamily: 'monospace' }} />
                       <Area type="monotone" dataKey="patents" stroke={categories.find(c => c.id === selectedCat)?.color} strokeWidth={3} fillOpacity={1} fill="url(#colorForecast)" />
                     </AreaChart>
                   </ResponsiveContainer>
                 )}
              </div>
           </div>

           {/* Hype Cycle Visualization */}
           <div className="bg-[#0a1422] border border-white/5 p-5 md:p-8 rounded-3xl backdrop-blur-xl relative overflow-hidden">
              <div className="flex justify-between items-center mb-8">
                 <div>
                    <h3 className="text-lg md:text-xl font-bold text-white uppercase tracking-tight">Hype Cycle Analysis</h3>
                    <p className="text-xs text-gray-500 font-mono mt-1 uppercase tracking-widest">Expectations Matrix</p>
                 </div>
                 <div className="px-3 py-1 bg-neon-cyan/10 border border-neon-cyan/20 rounded-full text-[9px] font-mono text-neon-cyan font-bold animate-pulse">PROJECTION_ACTIVE</div>
              </div>

              <div className="h-[200px] md:h-[250px] w-full relative pt-6 md:pt-10 overflow-hidden">
                 {/* Hype Curve Background Drawing */}
                 <svg viewBox="0 0 800 200" className="w-full h-full overflow-visible">
                    <path 
                      d="M 0 180 Q 150 180 200 40 Q 250 -40 350 140 Q 450 180 600 120 L 800 100" 
                      fill="none" 
                      stroke="url(#hypeGradient)" 
                      strokeWidth="4"
                      className="drop-shadow-[0_0_10px_rgba(0,243,255,0.3)]"
                    />
                    <defs>
                      <linearGradient id="hypeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#4b5563" />
                        <stop offset="25%" stopColor="#00f3ff" />
                        <stop offset="50%" stopColor="#ff4800" />
                        <stop offset="100%" stopColor="#00ff9d" />
                      </linearGradient>
                    </defs>
                    
                    {/* Dynamic Data Point on Curve */}
                    <motion.g
                      initial={false}
                      animate={{ x: hype.x, y: hype.y }}
                      transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    >
                       <circle cx="0" cy="0" r="6" fill={hype.color} className="animate-ping opacity-40" />
                       <circle cx="0" cy="0" r="4" fill={hype.color} />
                       <text x="10" y="-10" fill={hype.color} fontSize="12" fontWeight="bold" className="font-mono uppercase">
                          {hype.label}
                       </text>
                    </motion.g>
                 </svg>

                 {/* Axis Labels */}
                 <div className="absolute bottom-0 left-0 w-full flex justify-between text-[7px] md:text-[8px] font-mono text-gray-600 uppercase tracking-tighter pt-4 border-t border-white/5">
                    <span>Trigger</span>
                    <span className="hidden sm:block">Peak</span>
                    <span className="hidden sm:block">Trough</span>
                    <span>Enlightenment</span>
                    <span>Plateau</span>
                 </div>
              </div>
              <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/5 text-center">
                 <p className="text-[10px] font-mono text-gray-400 leading-relaxed uppercase">
                    [ANALYSIS] <span className="text-white">{selectedCat}</span> phase: <span className="font-bold" style={{ color: hype.color }}>{hype.label}</span>. 
                    <br className="sm:hidden" /> Strategy: <span className="text-white font-bold">{selectedCat === 'AI' ? 'STRATEGIC_CAUTION' : 'ACCELERATE_R&D'}</span>.
                 </p>
              </div>
           </div>
        </div>

        <div className="space-y-6">
           <div className="bg-[#0a1422] border border-white/5 p-6 md:p-8 rounded-3xl backdrop-blur-xl">
              <div className="flex items-center gap-3 mb-8">
                 <Target className="text-neon-cyan" size={20} />
                 <h3 className="font-bold text-white tracking-tight uppercase">Strategic Metrics</h3>
              </div>
              <div className="space-y-8">
                 {[
                   { label: 'Saturation Window', value: selectedCat === 'AI' ? '2027-Q4' : '2029-Q2', trend: 'Neutral' },
                   { label: 'Boom Threshold', value: categories.find(c => c.id === selectedCat)?.boom, trend: 'Critical' },
                   { label: 'System Maturity', value: selectedCat === 'AI' ? 'HIGH' : 'EMERGING', trend: 'Stable' },
                 ].map((item, i) => (
                    <div key={i}>
                       <div className="text-[9px] font-mono text-gray-500 uppercase tracking-widest mb-1">{item.label}</div>
                       <div className="flex justify-between items-end">
                          <div className="text-xl font-bold text-white">{item.value}</div>
                          <div className="text-[9px] font-mono text-neon-green uppercase font-bold">{item.trend}</div>
                       </div>
                    </div>
                  ))}
              </div>
           </div>

           <div className="bg-neon-orange/5 border border-neon-orange/20 p-6 md:p-8 rounded-3xl backdrop-blur-xl relative overflow-hidden group">
              <ShieldAlert className="text-neon-orange mb-4" size={24} />
              <h3 className="text-lg font-bold text-white mb-2 uppercase tracking-tight">Disruption Radar</h3>
              <p className="text-[11px] text-gray-400 leading-relaxed font-mono uppercase tracking-tighter">
                [SIGNAL_ANOMALY] High-velocity patent filings in <span className="text-neon-orange">Bioresonant Sensors</span> detected.
              </p>
              <button 
                onClick={() => showToast('Deep signal analysis initiated...', 'info')}
                className="flex items-center gap-2 text-[10px] font-bold text-neon-orange uppercase tracking-[0.2em] mt-8 hover:gap-4 transition-all"
              >
                 <span>Investigate</span>
                 <ArrowUpRight size={14} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
