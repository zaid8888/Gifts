import React from 'react';
import { AppProvider } from './context/AppContext';
import Navbar from './components/ui/Navbar';
import HeroSection from './components/ui/HeroSection';
import EmotionalFigures from './components/ui/EmotionalFigures';
import LoveLetterVault from './components/ui/LoveLetterVault';
import ReasonsGalaxy from './components/ui/ReasonsGalaxy';
import LoveTimeline from './components/ui/LoveTimeline';
import CustomizerModal from './components/ui/CustomizerModal';
import Footer from './components/ui/Footer';

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-rose-500 selection:text-white">
        <Navbar />
        <main>
          <HeroSection />
          <EmotionalFigures />
          <LoveLetterVault />
          <ReasonsGalaxy />
          <LoveTimeline />
        </main>
        <CustomizerModal />
        <Footer />
      </div>
    </AppProvider>
  );
}
