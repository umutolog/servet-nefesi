import React, { useEffect, useState, useRef } from 'react';
import { BreathingPhase, DEFAULT_CONFIG } from '../types';
import { AFFIRMATIONS } from '../constants';
import { Play, Pause, RefreshCw } from 'lucide-react';

const BreathingGuide: React.FC = () => {
  const [phase, setPhase] = useState<BreathingPhase>(BreathingPhase.IDLE);
  const [cycleCount, setCycleCount] = useState(0);
  const timerRef = useRef<number | null>(null);
  const isMounted = useRef(true);
  
  // Clean up timer on unmount and track mounted state
  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const startBreathing = () => {
    setPhase(BreathingPhase.INHALE);
    runCycle();
  };

  const stopBreathing = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setPhase(BreathingPhase.IDLE);
    // Do not reset cycle count, user might want to see how many they did
  };

  const resetBreathing = () => {
    stopBreathing();
    setCycleCount(0);
  }

  const runCycle = () => {
    // Ensure we don't start a cycle if unmounted
    if (!isMounted.current) return;

    // Start Inhale
    setPhase(BreathingPhase.INHALE);
    
    // Schedule Exhale
    timerRef.current = window.setTimeout(() => {
      if (!isMounted.current) return;
      setPhase(BreathingPhase.EXHALE);
      
      // Schedule Next Cycle or Loop
      timerRef.current = window.setTimeout(() => {
        if (!isMounted.current) return;
        setCycleCount(prev => prev + 1);
        runCycle(); // Recursively call for infinite loop
      }, DEFAULT_CONFIG.exhaleDuration);
      
    }, DEFAULT_CONFIG.inhaleDuration);
  };

  // Determine current text
  const currentText = phase === BreathingPhase.IDLE ? AFFIRMATIONS.IDLE : 
                      phase === BreathingPhase.INHALE ? AFFIRMATIONS.INHALE : 
                      AFFIRMATIONS.EXHALE;

  const subText = phase === BreathingPhase.INHALE ? "Nefes Al" : 
                  phase === BreathingPhase.EXHALE ? "Nefes Ver" : 
                  "Başlamak için tıklayın";

  // Dynamic Styles
  const circleBaseClasses = "w-64 h-64 md:w-80 md:h-80 rounded-full flex items-center justify-center relative transition-all ease-in-out shadow-[0_0_100px_rgba(251,191,36,0.2)] border border-white/10 backdrop-blur-sm z-10";
  
  // Calculate scale and styles based on phase
  // Using inline styles for specific durations to ensure sync with logic
  const circleStyle = {
    transform: phase === BreathingPhase.INHALE ? 'scale(1.25)' : 'scale(0.85)',
    transitionDuration: phase === BreathingPhase.INHALE 
      ? `${DEFAULT_CONFIG.inhaleDuration}ms` 
      : phase === BreathingPhase.IDLE ? '1000ms' : `${DEFAULT_CONFIG.exhaleDuration}ms`,
    backgroundColor: phase === BreathingPhase.INHALE 
      ? 'rgba(251, 191, 36, 0.15)' // Gold tint Inhale
      : 'rgba(16, 185, 129, 0.1)', // Emerald tint Exhale
    borderColor: phase === BreathingPhase.INHALE 
      ? 'rgba(251, 191, 36, 0.6)' 
      : 'rgba(16, 185, 129, 0.4)',
    boxShadow: phase === BreathingPhase.INHALE
      ? '0 0 120px rgba(251, 191, 36, 0.4), inset 0 0 40px rgba(251, 191, 36, 0.2)'
      : '0 0 60px rgba(16, 185, 129, 0.2), inset 0 0 20px rgba(16, 185, 129, 0.1)',
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] w-full max-w-2xl mx-auto p-8 z-10">
      
      {/* Circle Visualization */}
      <div className="relative mb-16 mt-8">
        {/* Outer Glow Ring (Static decoration) */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-white/5 pointer-events-none transition-all duration-[3000ms] ${phase === BreathingPhase.INHALE ? 'scale-110 opacity-50' : 'scale-90 opacity-20'}`}></div>
        
        {/* The Breathing Circle */}
        <div 
          className={circleBaseClasses}
          style={circleStyle}
        >
           {/* Inner Text */}
           <div className={`text-gold-200 font-display text-lg tracking-[0.2em] uppercase opacity-80 transition-opacity duration-1000 ${phase === BreathingPhase.IDLE ? 'animate-pulse' : ''}`}>
             {phase === BreathingPhase.IDLE ? 'Hazır' : phase === BreathingPhase.INHALE ? 'Al' : 'Ver'}
           </div>
        </div>
      </div>

      {/* Text Area */}
      <div className="h-32 flex flex-col items-center justify-center text-center space-y-4 max-w-lg">
        <h2 className={`text-2xl md:text-3xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-gold-200 via-gold-100 to-gold-400 font-medium transition-all duration-1000 leading-relaxed ${phase === BreathingPhase.IDLE ? 'opacity-70' : 'opacity-100'}`}>
          "{currentText}"
        </h2>
        <p className="text-slate-400 text-sm font-sans tracking-widest uppercase">
          {subText}
        </p>
      </div>

      {/* Controls */}
      <div className="mt-12 flex items-center space-x-8">
        {phase === BreathingPhase.IDLE ? (
          <button 
            onClick={startBreathing}
            aria-label="Başlat"
            className="group relative flex items-center justify-center w-16 h-16 rounded-full bg-gold-600/20 border border-gold-500/50 text-gold-400 hover:bg-gold-500 hover:text-white transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.5)]"
          >
             <Play className="w-6 h-6 ml-1 group-hover:scale-110 transition-transform" />
          </button>
        ) : (
          <button 
            onClick={stopBreathing}
            aria-label="Duraklat"
            className="group relative flex items-center justify-center w-16 h-16 rounded-full bg-slate-800 border border-slate-600 text-slate-300 hover:bg-red-900/30 hover:border-red-500/50 hover:text-red-400 transition-all duration-300"
          >
            <Pause className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>
        )}
        
        {cycleCount > 0 && phase === BreathingPhase.IDLE && (
           <button 
           onClick={resetBreathing}
           className="absolute -right-16 text-slate-500 hover:text-gold-400 transition-colors"
           title="Sıfırla"
           aria-label="Sayacı Sıfırla"
         >
           <RefreshCw className="w-5 h-5" />
         </button>
        )}
      </div>
      
      {/* Footer / Stats */}
      <div className="mt-8 text-slate-600 text-xs font-mono">
         {cycleCount > 0 && `Tamamlanan Döngü: ${cycleCount}`}
      </div>

    </div>
  );
};

export default BreathingGuide;