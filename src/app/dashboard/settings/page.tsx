'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Settings, 
  Shield, 
  User, 
  Bell, 
  Database, 
  Globe,
  Lock,
  Cpu,
  ArrowLeft,
  Save,
  RefreshCw,
  ChevronRight
} from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

export default function SettingsPage() {
  const { showToast } = useToast();
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Settings State
  const [profile, setProfile] = useState({ name: 'Agent Alpha-4', code: 'VNT-992-SEC', clearance: 'Level 4' });
  const [security, setSecurity] = useState({ mfa: true, encryption: 'AES-256-GCM', autoLogout: '30m' });
  const [notifications, setNotifications] = useState({ critical: true, high: true, medium: false, email: true });
  const [aiParams, setAiParams] = useState({ temperature: 0.7, topP: 0.9, maxTokens: 2048 });
  const [dataSync, setDataSync] = useState({ interval: '15m', status: 'SYNCHRONIZED', lastSync: '2m ago' });

  useEffect(() => {
    const savedProfile = localStorage.getItem('chakshura_profile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, []);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      localStorage.setItem('chakshura_profile', JSON.stringify(profile));
      showToast('System parameters updated successfully.', 'success');
      setActiveSection(null);
      window.dispatchEvent(new Event('storage'));
    }, 1500);
  };

  const sections = [
    { id: 'profile', icon: <User size={20} />, title: "Personnel Profile", desc: "Manage agent identity." },
    { id: 'security', icon: <Lock size={20} />, title: "Security Protocols", desc: "Encryption & Auth." },
    { id: 'notifications', icon: <Bell size={20} />, title: "Notification Matrix", desc: "Configure alerts." },
    { id: 'sync', icon: <Database size={20} />, title: "Data Synch", desc: "Manage sync intervals." },
    { id: 'ai', icon: <Cpu size={20} />, title: "AI Parameters", desc: "Adjust reasoning depth." },
    { id: 'scope', icon: <Globe size={20} />, title: "Geographic Scope", desc: "Surveillance priorities." }
  ];

  const renderActiveSetting = () => {
    switch (activeSection) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Agent Callsign</label>
                <input 
                  type="text" 
                  value={profile.name} 
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-cyan/50 transition-all font-mono text-sm" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Clearance Level</label>
                <select 
                  value={profile.clearance} 
                  onChange={(e) => setProfile({...profile, clearance: e.target.value})}
                  className="w-full bg-[#0a1422] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-cyan/50 transition-all font-mono text-sm"
                >
                  <option>Level 1</option>
                  <option>Level 2</option>
                  <option>Level 3</option>
                  <option>Level 4</option>
                </select>
              </div>
            </div>
          </div>
        );
      case 'ai':
        return (
          <div className="space-y-10">
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Temperature</label>
                <span className="text-neon-cyan font-mono text-sm">{aiParams.temperature}</span>
              </div>
              <input 
                type="range" min="0" max="1" step="0.1" 
                value={aiParams.temperature}
                onChange={(e) => setAiParams({...aiParams, temperature: parseFloat(e.target.value)})}
                className="w-full accent-neon-cyan" 
              />
            </div>
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Top-P</label>
                <span className="text-neon-blue font-mono text-sm">{aiParams.topP}</span>
              </div>
              <input 
                type="range" min="0" max="1" step="0.05" 
                value={aiParams.topP}
                onChange={(e) => setAiParams({...aiParams, topP: parseFloat(e.target.value)})}
                className="w-full accent-neon-blue" 
              />
            </div>
          </div>
        );
      case 'notifications':
        return (
          <div className="space-y-4">
            {[
              { id: 'critical', label: 'Critical Threat Alerts', desc: 'Real-time push notifications.' },
              { id: 'email', label: 'Email Intelligence Digest', desc: '24-hour summary.' },
            ].map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 md:p-6 bg-white/[0.02] border border-white/5 rounded-2xl gap-4">
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-white mb-1 uppercase tracking-tight">{item.label}</h4>
                  <p className="text-[10px] text-gray-500 font-mono uppercase tracking-tighter">{item.desc}</p>
                </div>
                <button 
                  onClick={() => setNotifications({...notifications, [item.id]: !notifications[item.id as keyof typeof notifications]})}
                  className={`w-10 h-5 rounded-full transition-all relative shrink-0 ${notifications[item.id as keyof typeof notifications] ? 'bg-neon-cyan' : 'bg-white/10'}`}
                >
                  <motion.div 
                    animate={{ x: notifications[item.id as keyof typeof notifications] ? 20 : 2 }}
                    className="absolute top-0.5 w-4 h-4 rounded-full bg-military-900" 
                  />
                </button>
              </div>
            ))}
          </div>
        );
      case 'sync':
        return (
          <div className="space-y-8">
            <div className="p-6 md:p-8 bg-neon-cyan/5 border border-neon-cyan/20 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-2xl bg-neon-cyan/10 flex items-center justify-center text-neon-cyan animate-pulse shrink-0">
                  <Database size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white uppercase tracking-tight">Database Synched</h4>
                  <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">{dataSync.status} // {dataSync.lastSync}</p>
                </div>
              </div>
              <button 
                onClick={() => {
                  showToast('Re-synchronizing tactical repositories...', 'info');
                  setDataSync({...dataSync, status: 'SYNCING...'});
                  setTimeout(() => {
                    setDataSync({...dataSync, status: 'SYNCHRONIZED', lastSync: 'Just now'});
                    showToast('Data synchronization complete.', 'success');
                  }, 2000);
                }}
                className="w-full sm:w-auto p-3 bg-neon-cyan/10 border border-neon-cyan/20 rounded-xl text-neon-cyan hover:bg-neon-cyan/20 transition-all flex items-center justify-center"
              >
                <RefreshCw size={20} />
              </button>
            </div>
          </div>
        );
      case 'security':
        return (
          <div className="space-y-6">
            <div className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl flex items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold text-white mb-1 uppercase tracking-tight">Multi-Factor Auth</h4>
                <p className="text-[10px] text-gray-500 font-mono uppercase tracking-tighter">Biometric or hardware key access.</p>
              </div>
              <button 
                onClick={() => setSecurity({...security, mfa: !security.mfa})}
                className={`w-10 h-5 rounded-full transition-all relative shrink-0 ${security.mfa ? 'bg-neon-cyan' : 'bg-white/10'}`}
              >
                <motion.div 
                  animate={{ x: security.mfa ? 20 : 2 }}
                  className="absolute top-0.5 w-4 h-4 rounded-full bg-military-900" 
                />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Encryption</label>
                <select 
                  value={security.encryption} 
                  onChange={(e) => setSecurity({...security, encryption: e.target.value})}
                  className="w-full bg-[#0a1422] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-cyan/50 transition-all font-mono text-sm"
                >
                  <option>AES-256-GCM</option>
                  <option>RSA-4096-PSS</option>
                </select>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 md:space-y-10 max-w-full overflow-x-hidden pb-10">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-6">
        <div>
          <div className="flex items-center gap-2 text-gray-500 mb-2">
            <Settings size={16} />
            <span className="text-xs font-mono tracking-[0.3em] uppercase">System Configuration</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white uppercase">{activeSection ? activeSection.replace('_', ' ') : 'Settings'}</h1>
          <p className="text-gray-500 mt-2 font-mono text-sm uppercase tracking-widest leading-relaxed">Operational Parameters // Clearance Alpha-4</p>
        </div>
        
        {activeSection && (
          <button 
            onClick={() => setActiveSection(null)}
            className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-[10px] font-bold text-gray-400 hover:text-white transition-all uppercase tracking-widest"
          >
            <ArrowLeft size={16} />
            Back to Settings
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!activeSection ? (
          <motion.div 
            key="grid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
          >
            {sections.map((section, i) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setActiveSection(section.id)}
                className="p-6 md:p-8 bg-[#0a1422] border border-white/5 rounded-3xl backdrop-blur-xl hover:bg-white/[0.04] transition-all cursor-pointer group relative overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-start gap-4 md:gap-6">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-white/5 flex items-center justify-center text-gray-400 group-hover:text-neon-cyan group-hover:bg-neon-cyan/10 transition-all border border-white/5 group-hover:border-neon-cyan/20 shrink-0">
                      {section.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base md:text-lg font-bold text-white mb-1 uppercase tracking-tight">{section.title}</h3>
                      <p className="text-[10px] text-gray-500 leading-relaxed font-mono uppercase tracking-tighter">{section.desc}</p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-gray-800 group-hover:text-white transition-all" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            key="details"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-[#0a1422] border border-white/5 rounded-[32px] md:rounded-[40px] p-6 md:p-12 backdrop-blur-xl"
          >
            <div className="flex items-center gap-4 mb-10 md:mb-12">
               <div className="w-12 h-12 rounded-2xl bg-neon-cyan/10 flex items-center justify-center text-neon-cyan border border-neon-cyan/20 shrink-0">
                  {sections.find(s => s.id === activeSection)?.icon}
               </div>
               <div>
                  <h2 className="text-xl md:text-2xl font-bold text-white uppercase tracking-tight">{sections.find(s => s.id === activeSection)?.title}</h2>
                  <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">Tactical Config</p>
               </div>
            </div>

            <div className="min-h-[200px] md:min-h-[300px]">
               {renderActiveSetting()}
            </div>

            <div className="mt-10 md:mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-end gap-4">
               <button 
                  onClick={() => setActiveSection(null)}
                  className="w-full sm:w-auto px-8 py-4 bg-white/5 text-gray-400 font-bold rounded-2xl uppercase tracking-widest text-[10px] hover:bg-white/10 transition-all"
               >
                  Discard
               </button>
               <button 
                  onClick={handleSave}
                  disabled={isSaving}
                  className="w-full sm:w-auto px-10 py-4 bg-neon-cyan text-military-900 font-bold rounded-2xl uppercase tracking-widest text-[10px] hover:bg-neon-cyan/90 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
               >
                  {isSaving ? <RefreshCw size={16} className="animate-spin" /> : <Save size={16} />}
                  {isSaving ? 'Syncing...' : 'Save Config'}
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-neon-orange/5 border border-neon-orange/20 p-6 md:p-8 rounded-[32px] mt-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group overflow-hidden relative">
         <div className="flex items-center gap-4 md:gap-6 relative z-10">
            <div className="w-12 h-12 rounded-full bg-neon-orange/10 flex items-center justify-center text-neon-orange border border-neon-orange/20 shrink-0">
               <Shield size={24} />
            </div>
            <div>
               <h3 className="text-lg font-bold text-white uppercase tracking-tight">Operational Purge</h3>
               <p className="text-[10px] text-gray-500 font-mono uppercase tracking-tighter">Erase all scan logs and authentication cache // Irreversible.</p>
            </div>
         </div>
         <button 
           onClick={() => {
             const confirm = window.confirm("CAUTION: Irreversible action. Continue?");
             if (confirm) {
               showToast('Purging system data...', 'error');
               setTimeout(() => window.location.reload(), 2000);
             }
           }}
           className="w-full md:w-auto px-8 py-4 bg-neon-orange text-military-900 font-bold rounded-2xl uppercase tracking-widest text-[10px] transition-all shadow-[0_0_20px_rgba(255,59,0,0.2)]"
         >
            Purge All Data
         </button>
      </div>
    </div>
  );
}
