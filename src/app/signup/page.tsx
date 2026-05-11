'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Mail, Lock, User, ArrowRight, LogIn } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
   const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

   const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        router.push('/dashboard');
      } else {
        setError(data.error || 'Registration Failed');
      }
    } catch (err) {
      setError('Connection Error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-military-900 flex items-center justify-center p-6 font-sans">
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="bg-grid-pattern absolute inset-0" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white/[0.02] border border-white/10 p-10 rounded-3xl backdrop-blur-2xl shadow-2xl relative z-10"
      >
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-neon-cyan/10 rounded-2xl flex items-center justify-center mb-6 border border-neon-cyan/20">
            <Shield className="text-neon-cyan w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white">RECRUITMENT</h1>
          <p className="text-gray-500 mt-2 font-mono text-[10px] uppercase tracking-[0.2em]">New Personnel Registration</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-5">
          <div className="space-y-2">
            <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest ml-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
              <input 
                type="text" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 focus:outline-none focus:border-neon-cyan/50 transition-all text-sm text-white"
                placeholder="Agent Name"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest ml-1">Official Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 focus:outline-none focus:border-neon-cyan/50 transition-all text-sm text-white"
                placeholder="email@defence.gov"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest ml-1">Establish Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 focus:outline-none focus:border-neon-cyan/50 transition-all text-sm text-white"
                placeholder="••••••••"
              />
            </div>
          </div>

           {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="text-neon-orange text-[10px] font-mono uppercase tracking-widest text-center bg-neon-orange/5 py-3 border border-neon-orange/20 rounded-lg"
            >
              ⚠️ Error: {error}
            </motion.div>
          )}

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-neon-cyan text-military-900 font-bold rounded-xl flex items-center justify-center gap-3 hover:bg-neon-cyan/90 transition-all shadow-[0_0_20px_rgba(0,243,255,0.2)] mt-8 uppercase tracking-widest text-sm disabled:opacity-50"
          >
            <span>{isLoading ? 'Creating Identity...' : 'Register Account'}</span>
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col items-center gap-4">
          <Link href="/login" className="text-xs text-gray-500 hover:text-neon-cyan transition-colors flex items-center gap-2">
            <LogIn size={14} />
            <span>Already have access? Login here</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
