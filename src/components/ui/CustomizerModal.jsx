import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, Heart, Sparkles, User, Calendar, Edit3 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { playChimeSound } from '../../utils/audio';

export default function CustomizerModal() {
  const {
    wifeName,
    setWifeName,
    anniversaryDate,
    setAnniversaryDate,
    mainLetter,
    setMainLetter,
    isCustomizerOpen,
    setIsCustomizerOpen,
  } = useApp();

  const [tempName, setTempName] = useState(wifeName);
  const [tempDate, setTempDate] = useState(anniversaryDate);
  const [tempLetter, setTempLetter] = useState(mainLetter);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isCustomizerOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    setWifeName(tempName || 'Dr. Sahiba');
    setAnniversaryDate(tempDate || 'Our Special Day');
    setMainLetter(tempLetter);
    setSavedSuccess(true);
    playChimeSound(600);
    setTimeout(() => {
      setSavedSuccess(false);
      setIsCustomizerOpen(false);
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-lg">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="w-full max-w-xl bg-slate-900 border-2 border-rose-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
        >
          {/* Close Header */}
          <div className="flex items-center justify-between border-b border-rose-500/20 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <Edit3 className="w-5 h-5 text-amber-400" />
              <h3 className="font-bold text-white text-lg font-serif-romantic">
                Personalize Your Website
              </h3>
            </div>
            <button
              onClick={() => setIsCustomizerOpen(false)}
              className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-5">
            {/* Wife's Name Field */}
            <div>
              <label className="block text-xs font-semibold text-rose-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <User className="w-4 h-4 text-amber-400" />
                Wife's Name / Pet Name
              </label>
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                placeholder="e.g. Dr. Sahiba, My Love"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-rose-500/30 text-white placeholder-slate-500 focus:outline-none focus:border-rose-400 text-sm font-medium"
              />
            </div>

            {/* Special Date Field */}
            <div>
              <label className="block text-xs font-semibold text-rose-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-amber-400" />
                Anniversary or Special Date
              </label>
              <input
                type="text"
                value={tempDate}
                onChange={(e) => setTempDate(e.target.value)}
                placeholder="e.g. 2024-05-15 or May 15th"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-rose-500/30 text-white placeholder-slate-500 focus:outline-none focus:border-rose-400 text-sm font-medium"
              />
            </div>

            {/* Custom Love Letter Field */}
            <div>
              <label className="block text-xs font-semibold text-rose-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-rose-400 fill-rose-500/30" />
                Custom Love Letter Message
              </label>
              <textarea
                rows={5}
                value={tempLetter}
                onChange={(e) => setTempLetter(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-rose-500/30 text-white placeholder-slate-500 focus:outline-none focus:border-rose-400 text-sm font-serif-romantic leading-relaxed"
              />
            </div>

            {/* Save Button */}
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsCustomizerOpen(false)}
                className="px-5 py-2.5 rounded-full text-xs font-semibold text-slate-400 hover:text-white"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 text-white text-xs font-bold shadow-lg shadow-rose-600/30 hover:scale-105 transition-all flex items-center gap-2"
              >
                {savedSuccess ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>Saved Beautifully!</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
