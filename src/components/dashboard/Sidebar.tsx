'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Search, 
  TrendingUp, 
  Activity, 
  Merge, 
  AlertCircle, 
  Settings, 
  MessageSquare,
  Shield,
  LogOut,
  User,
  BookOpen,
  BarChart3
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useToast } from '@/components/ui/Toast';

const Sidebar = ({ isOpen, setIsOpen }: { isOpen: boolean, setIsOpen: (val: boolean) => void }) => {
  const pathname = usePathname();
  const { showToast } = useToast();

  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Executive Overview', href: '/dashboard' },
    { icon: <Search size={20} />, label: 'Patent Intel', href: '/dashboard/patents' },
    { icon: <BookOpen size={20} />, label: 'Research Intel', href: '/dashboard/research' },
    { icon: <TrendingUp size={20} />, label: 'TRL Tracker', href: '/dashboard/trl' },
    { icon: <BarChart3 size={20} />, label: 'Market Intel', href: '/dashboard/market' },
    { icon: <Activity size={20} />, label: 'Forecasting', href: '/dashboard/forecasting' },
    { icon: <Merge size={20} />, label: 'Convergence', href: '/dashboard/convergence' },
  ];

  const secondaryItems = [
    { icon: <AlertCircle size={20} />, label: 'Alerts', href: '/dashboard/alerts' },
    { icon: <Settings size={20} />, label: 'Settings', href: '/dashboard/settings' },
  ];

  const [profile, setProfile] = React.useState({ name: 'Sr. Research Analyst', designation: 'Strategic Intelligence Unit' });

  React.useEffect(() => {
    const updateProfile = () => {
      const saved = localStorage.getItem('chakshura_profile');
      if (saved) {
        const data = JSON.parse(saved);
        setProfile({ name: data.name, designation: data.clearance === 'Level 4' ? 'Strategic Intelligence Unit' : 'Research Directorate' });
      }
    };
    
    updateProfile();
    window.addEventListener('storage', updateProfile);
    return () => window.removeEventListener('storage', updateProfile);
  }, []);

  const handleLogout = async () => {
    showToast('Logging out of secure session...', 'info');
    await fetch('/api/auth/logout', { method: 'POST' });
    setTimeout(() => {
      window.location.href = '/login';
    }, 1000);
  };

  return (
    <aside className={`
      fixed lg:sticky top-0 left-0 z-50 w-64 bg-[#0a1422] border-r border-white/5 flex flex-col h-screen overflow-hidden transition-transform duration-300
      ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
    `}>
      <div className="p-8 flex items-center gap-3">
        <div className="w-8 h-8 bg-neon-cyan rounded-lg flex items-center justify-center shadow-[0_0_10px_#00f3ff]">
          <Shield className="text-military-900 w-5 h-5" />
        </div>
        <span className="font-bold text-xl tracking-wider text-white uppercase">CHAKSHURA</span>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto scrollbar-hide">
        {/* Intelligence Section - Standalone at Top */}
        <div className="pt-2 pb-6 px-2">
          <div className="text-[10px] font-mono text-neon-cyan uppercase tracking-[0.3em] mb-4 px-2 opacity-80 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse"></span>
            Intelligence Hub
          </div>
          <Link
            href="/chat"
            onClick={() => setIsOpen(false)}
            className={`flex items-center gap-3 px-5 py-4 rounded-2xl transition-all duration-500 group relative overflow-hidden border ${
              pathname === '/chat' 
                ? 'bg-neon-cyan border-neon-cyan text-military-900 font-bold shadow-[0_0_30px_rgba(0,243,255,0.4)]' 
                : 'bg-white/[0.04] text-gray-300 border-white/5 hover:bg-white/[0.08] hover:text-white hover:border-neon-cyan/40 hover:shadow-[0_0_20px_rgba(0,243,255,0.1)]'
            }`}
          >
            <div className={`transition-all duration-500 ${pathname === '/chat' ? 'text-military-900 scale-110' : 'text-neon-cyan group-hover:scale-110'}`}>
              <MessageSquare size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-xs tracking-[0.2em] uppercase font-black">Chakra AI</span>
              <span className={`text-[8px] font-mono uppercase tracking-widest ${pathname === '/chat' ? 'text-military-900/60' : 'text-gray-500'}`}>Tactical Agent</span>
            </div>
          </Link>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mx-4 mb-8" />

        <div className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em] mb-4 px-4">Primary Systems</div>
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setIsOpen(false)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
              pathname === item.href 
                ? 'bg-neon-cyan text-military-900 font-bold shadow-[0_0_15px_rgba(0,243,255,0.2)]' 
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <span className={`${pathname === item.href ? 'text-military-900' : 'group-hover:text-neon-cyan'} transition-colors`}>
              {item.icon}
            </span>
            <span className="text-sm tracking-wide">{item.label}</span>
          </Link>
        ))}

        <div className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em] mt-8 mb-4 px-4">Operations</div>
        {secondaryItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all group"
          >
            <span className="group-hover:text-neon-cyan transition-colors">{item.icon}</span>
            <span className="text-sm tracking-wide">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5 mt-auto bg-[#0a1422]">
        <div className="px-4 py-3 flex flex-col mb-2">
           <span className="text-sm font-bold text-white tracking-wide">{profile.name}</span>
           <span className="text-[10px] text-gray-500 font-mono uppercase tracking-[0.2em] mt-1">{profile.designation}</span>
        </div>

        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-gray-400 hover:bg-neon-orange/10 hover:text-neon-orange transition-all group"
        >
          <LogOut size={20} className="group-hover:scale-110 transition-transform" />
          <span className="text-sm tracking-wide">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
