import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Smile, Flame, Moon, Wand2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { playChimeSound } from '../../utils/audio';

const emotionFigures = [
  {
    id: 'romantic',
    title: 'Warm Tenderness',
    subtitle: 'Gentle & Loving',
    icon: Heart,
    color: 'from-rose-500 to-pink-600',
    borderColor: 'border-rose-500',
    quote: 'Your presence brings a gentle warmth to my heart that no words can describe.',
    soundFreq: 523.25, // C5
  },
  {
    id: 'passionate',
    title: 'Eternal Passion',
    subtitle: 'Deep & Intense',
    icon: Flame,
    color: 'from-red-500 to-rose-700',
    borderColor: 'border-red-500',
    quote: 'My love for you burns brighter with each passing day, fierce and unwavering.',
    soundFreq: 659.25, // E5
  },
  {
    id: 'serene',
    title: 'Pure Serenity',
    subtitle: 'Calm & Peaceful',
    icon: Moon,
    color: 'from-pink-400 to-purple-600',
    borderColor: 'border-pink-400',
    quote: 'In your arms, the chaotic world goes quiet. You are my peaceful sanctuary.',
    soundFreq: 587.33, // D5
  },
  {
    id: 'playful',
    title: 'Joy & Laughter',
    subtitle: 'Sweet & Cheerful',
    icon: Smile,
    color: 'from-amber-400 to-rose-500',
    borderColor: 'border-amber-400',
    quote: 'Your sweet laugh is my favorite melody. Living life with you is a joyful adventure.',
    soundFreq: 783.99, // G5
  },
  {
    id: 'magical',
    title: 'Cosmic Soulmates',
    subtitle: 'Destined & Enchanted',
    icon: Wand2,
    color: 'from-purple-500 to-indigo-600',
    borderColor: 'border-purple-500',
    quote: 'Our souls were written in the stars long before we met. We belong together.',
    soundFreq: 880.00, // A5
  },
];

export default function EmotionalFigures() {
  const { currentMood, setCurrentMood, wifeName } = useApp();

  const activeEmotion = emotionFigures.find((e) => e.id === currentMood) || emotionFigures[0];

  const handleSelectEmotion = (figure) => {
    setCurrentMood(figure.id);
    playChimeSound(figure.soundFreq);
  };

  return (
    <section id="emotions" className="py-24 relative overflow-hidden bg-slate-950/60 border-t border-b border-rose-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Interactive Emotions
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-romantic font-bold mb-4">
            Expressions of <span className="text-gradient-romantic">Our Love</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Click on any emotional figure below to transform the site's atmosphere and reveal my heart's deepest feelings for you, {wifeName}.
          </p>
        </div>

        {/* 5 Interactive Emotion Figures Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 mb-12">
          {emotionFigures.map((fig) => {
            const Icon = fig.icon;
            const isActive = currentMood === fig.id;

            return (
              <motion.div
                key={fig.id}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelectEmotion(fig)}
                className={`cursor-pointer rounded-2xl p-5 relative overflow-hidden transition-all duration-500 flex flex-col items-center text-center ${
                  isActive
                    ? `bg-slate-900 border-2 ${fig.borderColor} shadow-xl shadow-rose-950/50`
                    : 'glass-card hover:border-slate-700'
                }`}
              >
                {/* Active Glow Accent */}
                {isActive && (
                  <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${fig.color}`}></div>
                )}

                {/* 3D-styled Icon Orb */}
                <div
                  className={`w-14 h-14 rounded-2xl mb-4 flex items-center justify-center bg-gradient-to-br ${fig.color} text-white shadow-lg transition-transform duration-500 ${
                    isActive ? 'scale-110 rotate-3 shadow-rose-500/30' : ''
                  }`}
                >
                  <Icon className="w-7 h-7" />
                </div>

                <h3 className="font-bold text-sm text-slate-100 mb-1">{fig.title}</h3>
                <p className="text-[11px] text-slate-400 font-medium">{fig.subtitle}</p>

                {isActive && (
                  <div className="mt-3 inline-flex items-center gap-1 text-[10px] text-rose-300 font-bold bg-rose-500/20 px-2 py-0.5 rounded-full">
                    <span>Active Mood</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Emotion Quote Display Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeEmotion.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl mx-auto p-8 rounded-3xl glass-panel text-center relative border border-rose-500/30 shadow-2xl"
          >
            <div className="text-3xl mb-3">💬</div>
            <p className="text-lg sm:text-xl font-serif-romantic italic text-rose-100 mb-4 leading-relaxed">
              "{activeEmotion.quote}"
            </p>
            <div className="flex items-center justify-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-wider">
              <span>— Written by RAO ABDULLAH for {wifeName}</span>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
