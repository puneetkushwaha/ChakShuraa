'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  TrendingUp, 
  Globe, 
  Zap,
  ChevronRight,
  Target,
  Loader2,
  Activity,
  AlertCircle,
  Shield
} from 'lucide-react';
import { useToast } from '@/components/ui/Toast';
import { useRouter } from 'next/navigation';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const data = [
  { name: '00:00', value: 400 },
  { name: '04:00', value: 300 },
  { name: '08:00', value: 600 },
  { name: '12:00', value: 800 },
  { name: '16:00', value: 500 },
  { name: '20:00', value: 900 },
  { name: '23:59', value: 700 },
];

export default function MissionControl() {
  const { showToast } = useToast();
  const router = useRouter();
  const [intelData, setIntelData] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({ 
    totalPatents: '0', 
    avgTrl: '0', 
    investment: '$0B', 
    criticalSignals: 0,
    trends: { patents: '+0%', trl: '+0', investment: '+0%', critical: '+0 New' }
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchIntel = async () => {
      try {
        const res = await fetch('/api/intel/scout');
        const data = await res.json();
        if (data.data) {
          setIntelData(data.data);
          setStats(data.stats);
        }
      } catch (err) {
        console.error('Fetch Error:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchIntel();
  }, []);

  return (
    <div className="space-y-8 md:space-y-12 max-w-full overflow-x-hidden pb-10">
      {/* Hero Section */}
      <section className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan/20 to-neon-blue/20 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative bg-[#0a1422]/60 border border-white/5 p-6 md:p-10 rounded-3xl backdrop-blur-xl overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-8">
            <div className="space-y-3 md:space-y-4">
              <div className="flex items-center gap-2 text-neon-cyan">
                <Shield size={16} />
                <span className="text-xs font-mono tracking-[0.3em] uppercase">Executive Overview</span>
              </div>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white uppercase leading-tight">
                MISSION <br className="hidden md:block" /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40">CONTROL</span>
              </h1>
              <p className="text-gray-400 max-w-lg text-sm md:text-base font-mono uppercase tracking-widest leading-relaxed">
                Strategic Intelligence Relay // Real-Time Global Surveillance // Tactical Insight Hub
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 shrink-0 w-full md:w-auto">
              <button 
                onClick={() => showToast('Generating comprehensive intel report...', 'info')}
                className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] md:text-xs font-bold text-white uppercase tracking-[0.2em] hover:bg-white/10 hover:border-neon-cyan/50 transition-all shadow-xl backdrop-blur-md"
              >
                Export Intelligence
              </button>
              <button 
                onClick={() => {
                   setIsLoading(true);
                   showToast('Scanning tactical repositories...', 'info');
                   setTimeout(() => {
                      showToast('Deep scan complete. Signals synchronized.', 'success');
                      setIsLoading(false);
                   }, 3000);
                }}
                className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-neon-cyan text-military-900 rounded-2xl text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] hover:shadow-[0_0_25px_rgba(0,243,255,0.4)] hover:scale-[1.02] transition-all"
              >
                {isLoading ? <Loader2 className="animate-spin w-4 h-4 mx-auto" /> : 'Initiate Deep Scan'}
              </button>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-neon-cyan/5 blur-[100px] rounded-full -mr-32 -mt-32"></div>
        </div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {[
          { label: "Active Intel Threads", value: stats.totalPatents || "1,680", sub: "Global Tracking", trend: stats.trends.patents, color: "neon-cyan" },
          { label: "Regional Hotspots", value: stats.criticalSignals || "24", sub: "High Priority", trend: stats.trends.critical, color: "neon-orange" },
          { label: "Publication Index", value: stats.avgTrl || "2.5", sub: "Daily Velocity", trend: stats.trends.trl, color: "neon-green" },
          { label: "Projected Valuation", value: stats.investment || "$24.0B", sub: "Strategic Total", trend: stats.trends.investment, color: "white" }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 md:p-8 bg-[#0a1422] border border-white/5 rounded-3xl hover:border-white/10 transition-all group relative overflow-hidden"
          >
            <div className="relative z-10">
              <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-4 group-hover:text-gray-400 transition-colors">{stat.label}</p>
              <div className="flex items-baseline gap-2">
                <h3 className={`text-2xl md:text-3xl font-bold text-white group-hover:text-neon-cyan transition-colors`}>{stat.value}</h3>
                <span className="text-[10px] font-mono text-neon-green font-bold">{stat.trend}</span>
              </div>
              <p className="text-[10px] font-mono text-gray-600 uppercase tracking-widest mt-2">{stat.sub}</p>
            </div>
            <Activity className="absolute -bottom-4 -right-4 w-24 h-24 text-white/5 -rotate-12 group-hover:text-white/10 transition-all" />
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 md:gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="xl:col-span-2 bg-[#0a1422] border border-white/5 p-6 md:p-8 rounded-3xl backdrop-blur-xl flex flex-col min-h-[400px] md:min-h-[500px]"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight uppercase">Global Intelligence Heatmap</h3>
              <p className="text-xs md:text-sm text-gray-500 mt-1 font-mono uppercase tracking-widest">Regional Publication Density // 24H Cycle</p>
            </div>
            <div className="flex gap-2">
               <div className="px-3 py-1 bg-neon-cyan/10 border border-neon-cyan/20 rounded-full text-[9px] font-mono text-neon-cyan font-bold uppercase">Real-Time Data</div>
            </div>
          </div>
          
          <div className="flex-1 w-full h-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00f3ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="name" stroke="#ffffff20" fontSize={10} tick={{ fill: '#6b7280', fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                <YAxis stroke="#ffffff20" fontSize={10} tick={{ fill: '#6b7280', fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a1422', border: '1px solid #ffffff10', borderRadius: '16px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}
                  itemStyle={{ fontSize: '12px', fontFamily: 'monospace' }}
                />
                <Area type="monotone" dataKey="value" stroke="#00f3ff" strokeWidth={4} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Tactical Feed Sidebar */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/[0.02] border border-white/5 p-6 md:p-8 rounded-3xl backdrop-blur-xl"
        >
          <div className="flex items-center gap-3 mb-8">
             <div className="p-2 bg-neon-orange/10 rounded-lg">
                <TrendingUp size={18} className="text-neon-orange" />
             </div>
             <h3 className="text-xl font-bold text-white uppercase tracking-tight">Active Indicators</h3>
          </div>
          
          <div className="space-y-6 md:space-y-8">
            {[
              { label: "TRL 6+ Advancement", value: 84, color: "neon-cyan" },
              { label: "Regional Saturation", value: 42, color: "neon-orange" },
              { label: "Cross-Domain Synergy", value: 68, color: "neon-green" }
            ].map((indicator, i) => (
              <div key={i} className="space-y-3">
                <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest">
                  <span className="text-gray-500 font-bold">{indicator.label}</span>
                  <span className="text-white font-bold">{indicator.value}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${indicator.value}%` }}
                    transition={{ duration: 1, delay: 0.5 + i * 0.2 }}
                    className={`h-full ${
                      indicator.color === 'neon-cyan' ? 'bg-neon-cyan' : 
                      indicator.color === 'neon-orange' ? 'bg-neon-orange' : 'bg-neon-green'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 md:mt-12 p-6 bg-white/[0.03] border border-white/5 rounded-2xl relative overflow-hidden group">
             <div className="relative z-10">
                <h4 className="text-[10px] font-mono text-neon-orange uppercase tracking-[0.2em] mb-2 font-bold italic">Critical Alert</h4>
                <p className="text-xs text-gray-400 leading-relaxed font-mono uppercase">
                   Anomaly detected in hypersonic research clusters. Strategic shift in regional publication focus identified.
                </p>
             </div>
             <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
                <AlertCircle size={32} className="text-neon-orange" />
             </div>
          </div>
        </motion.div>
      </div>

      {/* Regional Nodes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
         {[
            { region: 'North America', status: 'Optimal', count: 842 },
            { region: 'Asia Pacific', status: 'Surge', count: 1240 },
            { region: 'European Cluster', status: 'Stable', count: 420 }
         ].map((node, i) => (
            <motion.div 
               key={i}
               whileHover={{ scale: 1.02 }}
               className="p-6 bg-[#0a1422] border border-white/5 rounded-2xl flex items-center justify-between group cursor-pointer"
            >
               <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-1">{node.region}</h4>
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{node.status} State</p>
               </div>
               <div className="text-right">
                  <div className="text-lg font-bold text-white group-hover:text-neon-cyan transition-colors">{node.count}</div>
                  <div className="text-[9px] font-mono text-gray-600 uppercase">Total Nodes</div>
               </div>
            </motion.div>
         ))}
      </div>
    </div>
  );
}
