import React, { useState, useEffect } from 'react';
import { Heart, Volume2, VolumeX, Sparkles, Settings, Menu, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Navbar() {
  const { wifeName, husbandName, isPlayingMusic, handleToggleMusic, setIsCustomizerOpen } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-slate-950/85 backdrop-blur-xl border-b border-rose-500/20 py-3 shadow-2xl shadow-rose-950/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Made by RAO ABDULLAH signature badge */}
        <div className="flex items-center gap-3">
          <div className="relative group cursor-pointer">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-rose-500 to-amber-500 rounded-full blur opacity-70 group-hover:opacity-100 transition duration-500"></div>
            <div className="relative w-10 h-10 rounded-full bg-slate-900 border border-rose-400/40 flex items-center justify-center text-rose-400">
              <Heart className="w-5 h-5 fill-rose-500/30 text-rose-400 animate-heartbeat" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-outfit font-bold text-sm sm:text-base tracking-wide text-white">
                {wifeName}
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300">
                My World
              </span>
            </div>
            <p className="text-[11px] text-slate-400 flex items-center gap-1 font-medium">
              <span>Made by</span>
              <span className="text-amber-400 font-semibold">{husbandName}</span>
              <span>for you</span>
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#hero" className="hover:text-rose-400 transition-colors flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Home
          </a>
          <a href="#emotions" className="hover:text-rose-400 transition-colors">
            Emotions
          </a>
          <a href="#vault" className="hover:text-rose-400 transition-colors">
            Love Letter
          </a>
          <a href="#reasons" className="hover:text-rose-400 transition-colors">
            12 Reasons
          </a>
          <a href="#journey" className="hover:text-rose-400 transition-colors">
            Our Journey
          </a>
        </div>

        {/* Right Actions (Audio + Customizer) */}
        <div className="flex items-center gap-3">
          
          {/* Audio Music Toggle */}
          <button
            onClick={handleToggleMusic}
            title={isPlayingMusic ? 'Mute Romantic Music' : 'Play Romantic Ambient Music'}
            className={`px-3 py-2 rounded-full text-xs font-semibold flex items-center gap-2 transition-all duration-300 border ${
              isPlayingMusic
                ? 'bg-rose-500/20 border-rose-500/50 text-rose-300 shadow-lg shadow-rose-500/20'
                : 'bg-slate-900/80 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            {isPlayingMusic ? (
              <>
                <Volume2 className="w-4 h-4 text-rose-400 animate-pulse" />
                <span className="hidden sm:inline">Music ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4" />
                <span className="hidden sm:inline">Play Music</span>
              </>
            )}
          </button>

          {/* Edit Customizer Trigger */}
          <button
            onClick={() => setIsCustomizerOpen(true)}
            className="p-2 rounded-full bg-slate-900/80 border border-slate-700 text-slate-300 hover:text-amber-400 hover:border-amber-500/40 transition-all duration-300"
            title="Edit Names & Love Message"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950/95 border-b border-rose-500/20 px-6 py-4 flex flex-col gap-4 text-sm text-slate-200 backdrop-blur-2xl">
          <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-rose-400">
            Home
          </a>
          <a href="#emotions" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-rose-400">
            Emotional Figures
          </a>
          <a href="#vault" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-rose-400">
            Love Letter Vault
          </a>
          <a href="#reasons" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-rose-400">
            12 Reasons I Love You
          </a>
          <a href="#journey" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-rose-400">
            Our Love Journey
          </a>
        </div>
      )}
    </nav>
  );
}
