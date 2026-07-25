import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Lock, Unlock, Mail, Sparkles, Check, Copy } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { playEnvelopeOpenSound, playHeartBurstSound } from '../../utils/audio';

export default function LoveLetterVault() {
  const { mainLetter, wifeName, husbandName } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleOpenEnvelope = () => {
    if (!isOpen) {
      setIsOpen(true);
      playEnvelopeOpenSound();
      playHeartBurstSound();

      // Launch romantic heart confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#f43f5e', '#fb7185', '#fbbf24', '#e11d48'],
        });
      } catch (e) {}
    } else {
      setIsOpen(false);
    }
  };

  const handleCopyLetter = () => {
    navigator.clipboard.writeText(mainLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="vault" className="py-24 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-600/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-widest mb-3">
            <Mail className="w-3.5 h-3.5 text-rose-400" />
            Secret Heart Vault
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-romantic font-bold mb-4">
            A Letter From <span className="text-gradient-romantic">My Heart</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Click on the wax-sealed envelope to unlock your personal letter written with all my love.
          </p>
        </div>

        {/* Envelope Container */}
        <div className="max-w-2xl mx-auto">
          <motion.div
            layout
            className="relative cursor-pointer group"
            onClick={handleOpenEnvelope}
          >
            {!isOpen ? (
              /* Closed Envelope View */
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.02 }}
                className="w-full h-80 rounded-3xl bg-gradient-to-br from-slate-900 via-rose-950/40 to-slate-900 border-2 border-rose-500/40 p-8 shadow-2xl flex flex-col items-center justify-center text-center relative overflow-hidden group hover:border-rose-400 transition-all duration-500"
              >
                {/* Envelope Flap Vector Lines */}
                <div className="absolute top-0 inset-x-0 h-36 bg-slate-900/60 border-b border-rose-500/30 clip-polygon"></div>

                {/* Golden Wax Seal */}
                <div className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 p-1 shadow-2xl shadow-amber-500/40 flex items-center justify-center animate-pulse-glow">
                  <div className="w-full h-full rounded-full border-2 border-amber-200/40 flex flex-col items-center justify-center text-white">
                    <Heart className="w-8 h-8 fill-rose-600 text-rose-600 animate-heartbeat" />
                    <span className="text-[9px] font-bold uppercase tracking-tighter mt-0.5 text-amber-100">RAO ABDULLAH</span>
                  </div>
                </div>

                <div className="mt-6 z-10">
                  <div className="inline-flex items-center gap-2 text-rose-300 font-bold text-sm bg-rose-950/80 px-4 py-1.5 rounded-full border border-rose-500/30">
                    <Lock className="w-4 h-4 text-amber-400" />
                    <span>Click to Break Seal & Open</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-2 font-medium">Addressed to: <span className="text-amber-300 font-semibold">{wifeName}</span></p>
                </div>
              </motion.div>
            ) : (
              /* Opened Letter View */
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6 }}
                className="w-full rounded-3xl bg-slate-900/90 border-2 border-rose-500/50 p-8 sm:p-12 shadow-2xl backdrop-blur-2xl relative overflow-hidden"
              >
                {/* Letter Header */}
                <div className="flex items-center justify-between border-b border-rose-500/20 pb-6 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400">
                      <Unlock className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-100 text-base">Unsealed Love Note</h3>
                      <p className="text-xs text-amber-400">From {husbandName} to {wifeName}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopyLetter();
                      }}
                      className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 hover:text-white text-xs flex items-center gap-1.5"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsOpen(false);
                      }}
                      className="p-2 rounded-lg bg-rose-500/20 border border-rose-500/40 text-rose-300 hover:bg-rose-500/30 text-xs font-semibold"
                    >
                      Reseal
                    </button>
                  </div>
                </div>

                {/* Letter Body Text */}
                <div className="prose prose-invert max-w-none text-slate-200 font-serif-romantic text-base sm:text-lg leading-relaxed whitespace-pre-line mb-8 bg-slate-950/60 p-6 sm:p-8 rounded-2xl border border-rose-500/20 shadow-inner max-h-[550px] overflow-y-auto pr-4 font-light">
                  {mainLetter}
                </div>

                {/* Signature Badge */}
                <div className="flex items-center justify-between pt-4 border-t border-rose-500/20 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    Made by <strong className="text-amber-400 font-semibold">{husbandName}</strong> for you
                  </span>
                  <span className="text-rose-400 font-serif-romantic text-sm italic">Forever & Always</span>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
