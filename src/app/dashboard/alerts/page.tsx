'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  AlertTriangle, 
  ShieldAlert, 
  Bell, 
  ChevronRight,
  Filter,
  CheckCircle2,
  Loader2
} from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

export default function AlertsPage() {
  const { showToast } = useToast();
  const [alerts, setAlerts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const res = await fetch('/api/intel/scout');
        const data = await res.json();
        if (data.data) {
          const criticalItems = data.data.filter((item: any) => 
            item.impact === 'CRITICAL' || item.impact === 'HIGH'
          );
          setAlerts(criticalItems);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchAlerts();
  }, []);

  return (
    <div className="space-y-6 md:space-y-10 max-w-full overflow-x-hidden pb-10">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-6">
        <div>
          <div className="flex items-center gap-2 text-neon-orange mb-2">
            <AlertTriangle size={16} />
            <span className="text-xs font-mono tracking-[0.3em] uppercase">Tactical Warning System</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white uppercase">Threat Alerts</h1>
          <p className="text-gray-500 mt-2 font-mono text-sm uppercase tracking-widest leading-relaxed">Real-time Signal Anomalies // Strategic Disruption Logs</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
           <button 
              onClick={() => showToast('Filtering alerts...', 'info')}
              className="flex-1 sm:flex-initial px-6 py-4 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center gap-2 text-[10px] font-bold text-gray-400 hover:text-white transition-all uppercase tracking-widest"
           >
              <Filter size={14} />
              <span>Filter Priority</span>
           </button>
           <button 
              onClick={() => {
                setAlerts([]);
                showToast('All alerts acknowledged.', 'success');
              }}
              className="flex-1 sm:flex-initial px-6 py-4 bg-neon-cyan/10 border border-neon-cyan/20 rounded-xl flex items-center justify-center gap-2 text-[10px] font-bold text-neon-cyan hover:bg-neon-cyan/20 transition-all uppercase tracking-widest"
           >
              <CheckCircle2 size={14} />
              <span>Mark All Read</span>
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {isLoading ? (
           <div className="flex flex-col items-center justify-center h-80 bg-white/[0.01] border border-white/5 rounded-3xl gap-4">
              <Loader2 className="animate-spin text-neon-orange" size={32} />
              <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Synchronizing Signals...</span>
           </div>
        ) : alerts.length > 0 ? (
          alerts.map((alert, i) => (
            <motion.div 
              key={alert._id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`p-5 md:p-6 border rounded-3xl backdrop-blur-xl group transition-all cursor-pointer relative overflow-hidden ${
                alert.impact === 'CRITICAL' 
                  ? 'bg-neon-orange/5 border-neon-orange/20 hover:border-neon-orange/40' 
                  : 'bg-neon-blue/5 border-neon-blue/20 hover:border-neon-blue/40'
              }`}
              onClick={() => window.open(alert.link, '_blank')}
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:gap-6">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border shrink-0 ${
                  alert.impact === 'CRITICAL' ? 'bg-neon-orange/10 border-neon-orange/20 text-neon-orange' : 'bg-neon-blue/10 border-neon-blue/20 text-neon-blue'
                }`}>
                  <ShieldAlert size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-1">
                    <span className={`text-[9px] font-mono font-bold uppercase tracking-widest ${
                      alert.impact === 'CRITICAL' ? 'text-neon-orange' : 'text-neon-blue'
                    }`}>[{alert.impact}] SIGNAL DETECTED</span>
                    <span className="text-[9px] text-gray-600 font-mono tracking-widest uppercase">// SOURCE: {alert.source}</span>
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-white group-hover:text-neon-cyan transition-colors line-clamp-2">{alert.title}</h3>
                </div>
                <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2 border-t border-white/5 sm:border-none pt-4 sm:pt-0">
                   <div className="text-left sm:text-right">
                      <div className="text-[9px] text-gray-600 font-mono uppercase">Detection Time</div>
                      <div className="text-sm font-bold text-white font-mono">{new Date(alert.publishedDate).toLocaleTimeString()}</div>
                   </div>
                   <ChevronRight size={18} className="text-gray-700 group-hover:text-white transition-all sm:ml-4" />
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center h-80 bg-white/[0.01] border border-white/5 rounded-3xl gap-4">
             <Bell className="text-gray-700 opacity-20" size={48} />
             <span className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.3em]">No tactical threats detected.</span>
          </div>
        )}
      </div>
    </div>
  );
}
