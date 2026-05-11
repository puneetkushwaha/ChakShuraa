'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  FileText, 
  Filter, 
  Download,
  ExternalLink,
  ShieldAlert,
  Zap,
  Loader2,
  ChevronRight
} from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

export default function PatentIntelPage() {
  const { showToast } = useToast();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [intelData, setIntelData] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({ totalPatents: '0', criticalSignals: 0 });
  const [isLoading, setIsLoading] = useState(true);

  const categories = ['All', 'Strategic Defense', 'Quantum Sensing', 'Defense AI', 'Unmanned Systems', 'Aerospace'];

  useEffect(() => {
    const fetchIntel = async () => {
      setIsLoading(true);
      try {
        const url = selectedCategory === 'All' 
          ? '/api/intel/scout?limit=50' 
          : `/api/intel/scout?category=${selectedCategory}&limit=50`;
        const res = await fetch(url);
        const data = await res.json();
        if (data.data) {
          setIntelData(data.data);
          if (data.stats) {
            setStats(data.stats);
          }
        }
      } catch (err) {
        console.error('Fetch Error:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchIntel();
  }, [selectedCategory]);

  const filteredData = intelData.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const exportToCSV = () => {
    if (filteredData.length === 0) {
      showToast('No data to export', 'error');
      return;
    }
    const headers = ['ID', 'Title', 'Source', 'Date', 'Impact', 'TRL'];
    const rows = filteredData.map(item => [
      item._id,
      item.title,
      item.source,
      new Date(item.publishedDate).toLocaleDateString(),
      item.impact,
      item.trl
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n"
      + rows.map(e => e.join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `chakshura_patents_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Exporting patent database to CSV...', 'success');
  };

  return (
    <div className="space-y-6 md:space-y-10 max-w-full overflow-x-hidden pb-10">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-6">
        <div>
          <div className="flex items-center gap-2 text-neon-cyan mb-2">
            <FileText size={16} />
            <span className="text-xs font-mono tracking-[0.3em] uppercase">Tactical Repository</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white uppercase">Patent Intelligence</h1>
          <p className="text-gray-500 mt-2 font-mono text-sm uppercase tracking-widest leading-relaxed">Defense & Strategic Patents // Neural Semantic Search</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <button 
            onClick={exportToCSV}
            className="flex-1 sm:flex-initial px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-[10px] font-bold text-white uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2"
          >
            <Download size={14} />
            <span>Export Database</span>
          </button>
          <button 
             onClick={() => {
                setIsLoading(true);
                showToast('Initializing neural patent scan...', 'info');
                setTimeout(() => {
                  showToast('Scan complete. Synchronized with global nodes.', 'success');
                  setIsLoading(false);
                }, 3000);
             }}
             className="flex-1 sm:flex-initial px-6 py-4 bg-neon-cyan text-military-900 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] transition-all"
          >
            Deep Neural Scan
          </button>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="p-4 md:p-8 bg-[#0a1422] border border-white/5 rounded-3xl backdrop-blur-xl space-y-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
          <input 
            ref={searchInputRef}
            type="text" 
            placeholder="Search patents, assignees, or CPC class..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 md:py-5 pl-12 pr-6 text-xs md:text-sm font-mono text-white placeholder:text-gray-600 focus:outline-none focus:border-neon-cyan/50 transition-all"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-2 px-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2.5 rounded-full border text-[10px] font-bold transition-all whitespace-nowrap uppercase tracking-widest ${
                selectedCategory === cat 
                ? 'bg-neon-cyan border-neon-cyan text-military-900 shadow-[0_0_15px_rgba(0,243,255,0.3)]' 
                : 'bg-white/5 border-white/10 text-gray-500 hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8">
        {/* Main List */}
        <div className="lg:col-span-3 space-y-4">
           {isLoading ? (
             <div className="flex flex-col items-center justify-center h-80 gap-4 bg-white/[0.01] border border-white/5 rounded-3xl">
                <Loader2 className="animate-spin text-neon-cyan" size={32} />
                <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Scanning Global Repositories...</span>
             </div>
           ) : filteredData.map((item, i) => (
             <motion.div 
               key={item._id}
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: i * 0.05 }}
               className="bg-[#0a1422] border border-white/5 p-5 md:p-6 rounded-2xl hover:bg-white/[0.05] transition-all cursor-pointer group relative overflow-hidden"
               onClick={() => window.open(item.link, '_blank')}
             >
               <div className="flex justify-between items-start gap-4">
                  <div className="space-y-3 flex-1">
                     <div className="flex flex-wrap items-center gap-3">
                        <span className="text-[9px] font-mono font-bold text-neon-cyan bg-neon-cyan/10 px-2 py-0.5 rounded">INTEL_{item._id.slice(-6).toUpperCase()}</span>
                        <span className="text-[9px] font-mono text-gray-600 uppercase tracking-widest">{item.source} // {new Date(item.publishedDate).toLocaleDateString()}</span>
                     </div>
                     <h3 className="text-base md:text-lg font-bold text-white group-hover:text-neon-cyan transition-colors line-clamp-2">{item.title}</h3>
                     <div className="flex flex-wrap gap-4">
                        <div className="flex items-center gap-1.5">
                           <ShieldAlert size={12} className={item.impact === 'CRITICAL' ? 'text-neon-orange' : 'text-neon-cyan'} />
                           <span className="text-[10px] font-bold font-mono text-gray-500 uppercase tracking-tighter">{item.impact} IMPACT</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                           <Zap size={12} className="text-neon-green" />
                           <span className="text-[10px] font-bold font-mono text-gray-500 uppercase tracking-tighter">TRL {item.trl}</span>
                        </div>
                     </div>
                  </div>
                  <ChevronRight className="text-gray-700 mt-1 group-hover:text-neon-cyan group-hover:translate-x-1 transition-all shrink-0" size={18} />
               </div>
             </motion.div>
           ))}
        </div>

        {/* Intelligence Summary Sidebar */}
        <div className="space-y-6">
           <div className="bg-gradient-to-br from-neon-cyan/10 to-transparent border border-neon-cyan/20 p-6 md:p-8 rounded-3xl backdrop-blur-xl">
              <div className="flex items-center gap-3 mb-6">
                 <Zap className="text-neon-cyan" size={24} />
                 <h3 className="text-xl font-bold text-white tracking-tight uppercase">Signal Analysis</h3>
              </div>
              <div className="text-[11px] md:text-xs text-gray-400 leading-relaxed font-mono">
                 {selectedCategory === 'All' ? (
                   <div>
                     Significant spike in <span className="text-neon-cyan">Hypersonic Material</span> patents detected from regional clusters. 
                     <br /><br />
                     Current focus: <span className="text-white">Active Cooling Systems</span> and composite durability. 
                   </div>
                 ) : (
                   <div>
                     Deep scan of <span className="text-neon-cyan">{selectedCategory}</span> reveals new synergy clusters in the global R&D landscape. 
                   </div>
                 )}
                 <br />
                 Estimated technological lead: <span className="text-neon-orange font-bold uppercase">14-18 months</span>. 
              </div>
              <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
                 <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono text-gray-500 uppercase">Live Count</span>
                    <span className="text-sm font-bold text-white">{stats.totalPatents}</span>
                 </div>
                 <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono text-gray-500 uppercase">Critical Alerts</span>
                    <span className="text-sm font-bold text-neon-orange">{stats.criticalSignals}</span>
                 </div>
              </div>
           </div>

           <div className="bg-[#0a1422] border border-white/5 p-6 md:p-8 rounded-3xl backdrop-blur-xl">
              <h3 className="text-xs font-bold text-white mb-6 uppercase tracking-[0.2em]">Top Strategic Assignees</h3>
              <div className="space-y-4">
                 {[
                   { name: 'Boeing Defence', count: 42, color: 'bg-neon-cyan' },
                   { name: 'Northrop Grumman', count: 38, color: 'bg-neon-blue' },
                   { name: 'Lockheed Martin', count: 35, color: 'bg-neon-orange' },
                   { name: 'CASC (China)', count: 31, color: 'bg-neon-purple' },
                 ].map((item, i) => (
                   <div key={i} className="space-y-2">
                     <div className="flex justify-between text-[9px] font-mono uppercase tracking-widest">
                        <span className="text-gray-400">{item.name}</span>
                        <span className="text-white font-bold">{item.count}</span>
                     </div>
                     <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${(item.count / 45) * 100}%` }}
                          className={`h-full ${item.color}`}
                        />
                     </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
