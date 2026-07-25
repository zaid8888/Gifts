import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, X, Star } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { playChimeSound } from '../../utils/audio';

export default function ReasonsGalaxy() {
  const { reasons, wifeName } = useApp();
  const [selectedReason, setSelectedReason] = useState(null);

  const handleOpenReason = (reason) => {
    setSelectedReason(reason);
    playChimeSound(500 + reason.id * 30);
  };

  return (
    <section id="reasons" className="py-24 relative overflow-hidden bg-slate-950/80 border-t border-rose-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest mb-3">
            <Star className="w-3.5 h-3.5 text-amber-400" />
            Constellation of Love
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-romantic font-bold mb-4">
            12 Reasons Why <span className="text-gradient-gold">I Love You</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Click on any glowing orb in the constellation to reveal a reason why you are my world, {wifeName}.
          </p>
        </div>

        {/* 12 Orbs Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {reasons.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleOpenReason(item)}
              className="cursor-pointer rounded-2xl p-5 glass-card flex flex-col items-center text-center relative group overflow-hidden border border-rose-500/20 hover:border-amber-400/50"
            >
              {/* Background Orb Glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-amber-400/10 to-rose-500/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>

              {/* Number Badge */}
              <div className="absolute top-3 left-3 text-[10px] font-bold text-amber-400/70 font-mono">
                #{String(item.id).padStart(2, '0')}
              </div>

              {/* Emoji Icon Badge */}
              <div className="w-12 h-12 rounded-full bg-slate-900 border border-amber-400/30 flex items-center justify-center text-2xl shadow-lg my-2 group-hover:border-amber-400 group-hover:rotate-12 transition-all duration-300">
                {item.icon}
              </div>

              <h3 className="font-bold text-slate-200 text-sm mb-1 group-hover:text-amber-300 transition-colors">
                {item.title}
              </h3>
              <p className="text-[11px] text-slate-400 line-clamp-2 font-medium">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Modal Pop-up for Reason Detail */}
        <AnimatePresence>
          {selectedReason && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 20 }}
                className="w-full max-w-md bg-slate-900 border-2 border-amber-400/50 rounded-3xl p-8 shadow-2xl relative overflow-hidden"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedReason(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="text-center flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-4xl mb-4 shadow-xl shadow-amber-500/20">
                    {selectedReason.icon}
                  </div>

                  <span className="text-xs font-bold text-amber-400 tracking-widest uppercase mb-1">
                    Reason #{selectedReason.id}
                  </span>

                  <h3 className="text-2xl font-serif-romantic font-bold text-white mb-4">
                    {selectedReason.title}
                  </h3>

                  <p className="text-slate-200 text-base leading-relaxed mb-6 font-light">
                    "{selectedReason.desc}"
                  </p>

                  <div className="w-full pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1 text-rose-400">
                      <Heart className="w-3.5 h-3.5 fill-rose-500" />
                      Made for {wifeName}
                    </span>
                    <span className="text-amber-400 font-semibold">RAO ABDULLAH</span>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
