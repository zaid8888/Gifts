import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Stethoscope, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function DoctorCoatStage() {
  const { wifeName, husbandName } = useApp();

  return (
    <div className="w-full relative flex flex-col items-center justify-center p-4">
      
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[450px] h-[350px] sm:h-[450px] bg-gradient-to-tr from-rose-600/20 via-amber-500/15 to-rose-400/20 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Floating 3D Coat Card Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        whileHover={{ scale: 1.02, rotateY: 3, rotateX: -2 }}
        className="relative max-w-md w-full rounded-3xl p-6 glass-panel border-2 border-amber-400/40 shadow-2xl shadow-rose-950/60 overflow-hidden group"
      >
        {/* Top Floating Glow Border */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-rose-500 via-amber-400 to-rose-600"></div>

        {/* Floating Particle Stars around Image */}
        <div className="absolute top-4 right-4 animate-bounce">
          <Sparkles className="w-6 h-6 text-amber-400" />
        </div>
        <div className="absolute bottom-6 left-4 animate-pulse">
          <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
        </div>

        {/* Doctor Coat Image */}
        <div className="relative w-full rounded-2xl overflow-hidden bg-slate-950/60 p-4 border border-rose-500/20 flex items-center justify-center">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLevp-L1M8zYsuQ-a7d_X3-R3qlngI1tMZy1eZnmNUOqXGZVfUXch-Eek&s=10"
            alt="Doctor Coat for Dr. Zaima Asif"
            onError={(e) => {
              e.target.src = '/doctor-coat.jpg';
            }}
            className="w-full max-h-[400px] object-contain drop-shadow-2xl transition-transform duration-700 group-hover:scale-105"
          />

          {/* CUSTOM BADGE PINNED ON LEFT CHEST */}
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
            className="absolute top-1/3 left-3 xs:left-6 sm:left-10 bg-slate-950/95 border-2 border-amber-400 p-2.5 sm:p-3.5 rounded-2xl shadow-2xl backdrop-blur-md flex items-center gap-2 sm:gap-3 z-30 max-w-[185px] xs:max-w-[210px] sm:max-w-[230px] animate-pulse-glow"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500 to-amber-500 p-0.5 flex-shrink-0">
              <div className="w-full h-full rounded-xl bg-slate-900 flex items-center justify-center">
                <Stethoscope className="w-5 h-5 text-amber-400" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1">
                <span className="text-[10px] uppercase font-bold tracking-widest text-rose-400">Offical Badge</span>
                <ShieldCheck className="w-3 h-3 text-amber-400" />
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-white leading-tight font-serif-romantic">
                DR. {wifeName.toUpperCase()}
              </h4>
              <p className="text-[10px] text-amber-300 font-medium leading-none mt-0.5">
                Soulmate & Beloved Wife
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Badge Caption */}
        <div className="mt-4 flex items-center justify-between text-xs text-slate-300 pt-3 border-t border-slate-800">
          <span className="flex items-center gap-1 text-rose-300 font-semibold">
            <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500 animate-heartbeat" />
            Dedicated to Dr. {wifeName}
          </span>
          <span className="text-amber-400 text-[11px] font-mono font-bold">
            By {husbandName}
          </span>
        </div>

      </motion.div>

    </div>
  );
}
