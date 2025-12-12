import React from 'react';
import BreathingGuide from './components/BreathingGuide';
import BackgroundParticles from './components/BackgroundParticles';

const App: React.FC = () => {
  return (
    <div className="min-h-[100dvh] bg-slate-950 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white overflow-hidden relative selection:bg-gold-500/30">
      
      {/* Background Ambience */}
      <BackgroundParticles />
      
      {/* Radial Gradient Overlay for focus */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(2,6,23,0.8)_100%)] pointer-events-none" />

      {/* Header */}
      <header className="absolute top-0 left-0 right-0 p-6 pt-[max(1.5rem,env(safe-area-inset-top))] flex justify-between items-center z-20">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-gold-400 shadow-[0_0_10px_rgba(251,191,36,0.8)]"></div>
          <h1 className="font-display text-gold-100 tracking-widest text-sm md:text-base opacity-90">
            SERVET NEFESİ
          </h1>
        </div>
        <nav className="hidden md:flex gap-4 text-xs font-sans text-slate-400">
          <span>Bolluk</span>
          <span>•</span>
          <span>Bereket</span>
          <span>•</span>
          <span>Akış</span>
        </nav>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[100dvh]">
        <BreathingGuide />
      </main>

      {/* Footer Quote */}
      <footer className="absolute bottom-6 left-0 right-0 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center z-20">
        <p className="text-slate-600 text-[10px] md:text-xs uppercase tracking-[0.3em] font-sans opacity-60">
          Zenginliği İçine Çek
        </p>
      </footer>
    </div>
  );
};

export default App;