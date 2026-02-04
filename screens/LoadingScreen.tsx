
import React, { useState, useEffect } from 'react';

const LoadingScreen: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1.5; // Simulate loading speed
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-center bg-gradient-to-br from-[#e0e7ff] to-[#f3e8ff] dark:from-[#101622] dark:to-[#1e1b4b]">
      <div className="flex flex-col items-center justify-center w-full max-w-[480px] px-6">
        <div className="w-full flex justify-center mb-8">
          <div className="relative w-48 h-48 flex items-center justify-center">
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="relative z-10 w-40 h-40 bg-white dark:bg-slate-800 rounded-full shadow-2xl flex items-center justify-center border-4 border-primary/20">
              <div className="relative">
                <span className="material-symbols-outlined text-[80px] text-primary" style={{ fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 48" }}>
                  visibility
                </span>
                <div className="absolute -top-2 -right-2 bg-primary text-white p-1 rounded-lg">
                  <span className="material-symbols-outlined text-[20px]">ads_click</span>
                </div>
                <div className="absolute -bottom-1 -left-1 text-primary/40">
                  <span className="material-symbols-outlined text-[32px]">memory</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="w-full text-center">
          <h1 className="text-slate-900 dark:text-white tracking-tight text-[36px] font-bold leading-tight pb-2">
            EyeControl
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg font-medium leading-normal pb-12">
            Precision at a glance
          </p>
        </div>

        <div className="w-full max-w-xs space-y-4">
          <div className="flex flex-col gap-3">
            <div className="flex gap-6 justify-between items-center">
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-normal">
                {progress < 100 ? 'Initializing neural tracking...' : 'Ready'}
              </p>
              <p className="text-primary text-sm font-bold">{Math.floor(progress)}%</p>
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div 
                className="h-full rounded-full bg-primary transition-all duration-300 ease-out" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-4 opacity-60">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/50 dark:bg-slate-800/50 rounded-full border border-white/20">
            <span className="material-symbols-outlined text-[18px] text-primary">track_changes</span>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">CURSOR</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/50 dark:bg-slate-800/50 rounded-full border border-white/20">
            <span className="material-symbols-outlined text-[18px] text-primary">layers</span>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">OVERLAYS</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/50 dark:bg-slate-800/50 rounded-full border border-white/20">
            <span className="material-symbols-outlined text-[18px] text-primary">accessibility_new</span>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">ASSISTIVE</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
