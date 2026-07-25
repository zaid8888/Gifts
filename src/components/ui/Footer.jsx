import React from 'react';
import { Heart, ArrowUp, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Footer() {
  const { wifeName, husbandName } = useApp();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-950 border-t border-rose-500/20 pt-16 pb-12 overflow-hidden text-slate-400">
      
      {/* Soft Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[200px] bg-rose-600/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center">
          
          {/* Main Glowing Signature Badge */}
          <div className="mb-8 relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-rose-500 via-amber-500 to-rose-600 rounded-full blur-md opacity-70 group-hover:opacity-100 transition duration-500"></div>
            <div className="relative px-8 py-4 rounded-full bg-slate-900 border border-rose-500/40 text-white font-serif-romantic text-lg sm:text-xl flex items-center gap-3 shadow-2xl">
              <Heart className="w-6 h-6 fill-rose-500 text-rose-500 animate-heartbeat" />
              <span>Made by <strong className="text-amber-400 font-sans font-bold">{husbandName}</strong> for <span className="text-rose-300 font-semibold">{wifeName}</span></span>
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>
          </div>

          <p className="text-sm max-w-md text-slate-400 mb-8 font-light">
            You are my yesterday, my today, my tomorrow, and my forever. Designed and built with boundless love.
          </p>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold text-slate-300 mb-10">
            <a href="#hero" className="hover:text-rose-400 transition-colors">Hero Stage</a>
            <a href="#emotions" className="hover:text-rose-400 transition-colors">3D Emotions</a>
            <a href="#vault" className="hover:text-rose-400 transition-colors">Love Vault</a>
            <a href="#reasons" className="hover:text-rose-400 transition-colors">12 Reasons</a>
            <a href="#journey" className="hover:text-rose-400 transition-colors">Our Journey</a>
          </div>

          {/* Scroll to top button */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-slate-900 border border-rose-500/30 text-rose-300 hover:text-white hover:border-rose-400 transition-all duration-300 shadow-lg group mb-8"
            title="Back to top"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>

          {/* Copyright */}
          <div className="text-xs text-slate-500 pt-6 border-t border-slate-900 w-full flex flex-col sm:flex-row items-center justify-between gap-4">
            <span>© {new Date().getFullYear()} RAO ABDULLAH • All Rights Reserved</span>
            <span className="text-slate-400 font-mono text-[11px]">Prepared for Vercel Deployment</span>
          </div>

        </div>
      </div>
    </footer>
  );
}
