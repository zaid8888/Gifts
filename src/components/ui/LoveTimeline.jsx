import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Heart, Sparkles, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function LoveTimeline() {
  const { timeline, wifeName, husbandName } = useApp();

  return (
    <section id="journey" className="py-24 relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-rose-600/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-widest mb-3">
            <Calendar className="w-3.5 h-3.5 text-rose-400" />
            Milestones of Our Hearts
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-romantic font-bold mb-4">
            Our Unforgettable <span className="text-gradient-romantic">Love Journey</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Every step with you has been a beautiful chapter in the greatest story ever written.
          </p>
        </div>

        {/* Timeline Path Container */}
        <div className="relative">
          {/* Vertical Glowing Center Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-4 bottom-4 w-1 bg-gradient-to-b from-rose-500 via-amber-400 to-rose-600 hidden md:block opacity-40 shadow-lg shadow-rose-500/50"></div>

          <div className="space-y-12 relative">
            {timeline.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: idx * 0.15 }}
                  viewport={{ once: true }}
                  className={`flex flex-col md:flex-row items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Empty Side for balance */}
                  <div className="w-full md:w-1/2 p-4 hidden md:block"></div>

                  {/* Center Node Indicator */}
                  <div className="z-10 w-12 h-12 rounded-full bg-slate-900 border-2 border-rose-500 flex items-center justify-center text-rose-400 shadow-xl shadow-rose-950/80 my-4 md:my-0">
                    <Heart className="w-5 h-5 fill-rose-500/30 text-rose-400 animate-pulse" />
                  </div>

                  {/* Content Card */}
                  <div className="w-full md:w-1/2 p-4">
                    <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-rose-500/20 hover:border-rose-400/40 transition-all duration-300 shadow-xl relative overflow-hidden group">
                      
                      {/* Top Tag & Year */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-bold text-amber-400 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30">
                          {item.year}
                        </span>
                        <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-rose-400" />
                          {item.tag}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-serif-romantic font-bold text-white mb-2 group-hover:text-rose-300 transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-slate-300 text-sm leading-relaxed mb-4 font-light">
                        {item.desc}
                      </p>

                      <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                        <span>{item.date}</span>
                        <span className="text-rose-400 font-semibold flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-amber-400" />
                          {husbandName} & {wifeName}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
