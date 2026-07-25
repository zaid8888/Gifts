import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Send, Music, Stethoscope } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import DoctorCoatStage from '../3d/DoctorCoatStage';
import Heart3DCanvas from '../3d/Heart3DCanvas';
import { playHeartBurstSound } from '../../utils/audio';

export default function HeroSection() {
  const { wifeName, husbandName, handleToggleMusic, isPlayingMusic } = useApp();
  const [view3DMode, setView3DMode] = useState('coat'); // 'coat' or 'heart'
  const [autoTransition, setAutoTransition] = useState(true);

  // Automatic 3-second transition from Doctor Coat to Heart & cyclical loop
  useEffect(() => {
    if (!autoTransition) return;

    const timer = setTimeout(() => {
      setView3DMode((prev) => (prev === 'coat' ? 'heart' : 'coat'));
    }, 3500);

    return () => clearTimeout(timer);
  }, [view3DMode, autoTransition]);

  const handleManualSwitch = (mode) => {
    setAutoTransition(false); // Pause auto loop on manual click
    setView3DMode(mode);
  };

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex flex-col justify-center items-center overflow-hidden">
      
      {/* Soft Ambient Background Light Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-rose-600/15 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
        
        {/* Left Content Column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
        >
          {/* Top Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm font-medium mb-6 backdrop-blur-md shadow-lg shadow-rose-950/40">
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin-slow" />
            <span>Dedicated with Infinite Love</span>
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
            <span className="text-amber-300 font-semibold">{wifeName}</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold font-serif-romantic tracking-tight leading-[1.1] mb-6">
            To My Dearest <span className="text-gradient-gold">{wifeName}</span> <br />
            <span className="text-gradient-romantic italic">Soulmate & Wife</span>
          </h1>

          {/* Subtitle Message */}
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl font-light leading-relaxed mb-8">
            This website is lovingly dedicated to you. Every page reflects a piece of our journey, every word carries my love, and every memory reminds me how blessed I am to have you in my life. You are my greatest happiness, my constant support, and the reason behind so many of my smiles.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start items-center mb-10">
            <a
              href="#vault"
              onClick={playHeartBurstSound}
              className="px-7 py-3.5 rounded-full bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 text-white font-semibold text-sm shadow-xl shadow-rose-600/30 hover:shadow-rose-600/50 hover:scale-105 transition-all duration-300 flex items-center gap-2 group"
            >
              <Heart className="w-4 h-4 fill-white text-white group-hover:animate-bounce" />
              <span>Open My Love Letter</span>
              <Send className="w-4 h-4 text-rose-100 group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              onClick={() => {
                handleToggleMusic();
                playHeartBurstSound();
              }}
              className="px-6 py-3.5 rounded-full bg-slate-900/90 border border-rose-500/30 text-rose-200 font-medium text-sm hover:bg-slate-800/90 hover:border-rose-500/60 transition-all duration-300 flex items-center gap-2 backdrop-blur-md"
            >
              <Music className="w-4 h-4 text-amber-400" />
              <span>{isPlayingMusic ? 'Mute Music' : 'Play Ambient Music'}</span>
            </button>
          </div>

          {/* Signature Banner */}
          <div className="w-full max-w-md p-4 rounded-2xl glass-card flex items-center justify-between border-l-4 border-l-rose-500">
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">Crafted Expressly For You</p>
              <p className="text-sm font-semibold text-rose-300 mt-0.5">Made by {husbandName}</p>
            </div>
            <div className="text-2xl">🩺 🌹</div>
          </div>
        </motion.div>

        {/* Right Stage Column with Animated Transition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:col-span-5 flex flex-col justify-center items-center relative"
        >
          {/* Mode Switcher Toggle */}
          <div className="mb-2 flex items-center gap-2 bg-slate-900/90 p-1.5 rounded-full border border-rose-500/30 backdrop-blur-md z-30">
            <button
              onClick={() => handleManualSwitch('coat')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                view3DMode === 'coat'
                  ? 'bg-amber-400 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Stethoscope className="w-3.5 h-3.5" />
              <span>Doctor Coat 🩺</span>
            </button>
            <button
              onClick={() => handleManualSwitch('heart')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                view3DMode === 'heart'
                  ? 'bg-rose-500 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>3D Heart ❤️</span>
            </button>
          </div>

          <div className="w-full relative min-h-[480px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {view3DMode === 'coat' ? (
                <motion.div
                  key="coat"
                  initial={{ opacity: 0, scale: 0.85, rotateY: -15 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.85, rotateY: 15 }}
                  transition={{ duration: 0.7, ease: 'easeInOut' }}
                  className="w-full"
                >
                  <DoctorCoatStage />
                </motion.div>
              ) : (
                <motion.div
                  key="heart"
                  initial={{ opacity: 0, scale: 0.85, rotateY: 15 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.85, rotateY: -15 }}
                  transition={{ duration: 0.7, ease: 'easeInOut' }}
                  className="w-full"
                >
                  <Heart3DCanvas />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400 text-xs">
        <span className="text-[10px] tracking-widest uppercase text-slate-500">Scroll to Explore</span>
        <div className="w-5 h-8 rounded-full border border-slate-700 flex justify-center pt-1">
          <div className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
}
