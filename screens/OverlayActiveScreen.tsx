
import React, { useState } from 'react';
import { useGazeTarget } from '../GazeProvider';
import GazeKeyboard from '../GazeKeyboard';

interface OverlayActiveScreenProps {
  onBack: () => void;
  onSettings: () => void;
}

const OverlayActiveScreen: React.FC<OverlayActiveScreenProps> = ({ onBack, onSettings }) => {
  const [typed, setTyped] = useState('');

  const backGaze = useGazeTarget<HTMLDivElement>({
    onDwell: onBack,
  });

  const settingsGaze = useGazeTarget<HTMLButtonElement>({
    onDwell: onSettings,
  });

  const handleKey = (value: string) => {
    setTyped((prev) => (prev + value).slice(-16));
  };

  return (
    <div className="relative h-screen w-full flex flex-col overflow-hidden bg-background-dark">
      {/* Wallpaper Background (Blurred) */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center blur-md brightness-[0.6] scale-110" 
        style={{ backgroundImage: 'url("https://picsum.photos/seed/eyecontrol/480/800")' }}
      ></div>

      {/* Simulated Status Bar */}
      <div className="relative z-50 flex justify-between items-center px-6 py-2 text-white text-sm font-medium">
        <span>12:45</span>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-sm">network_cell</span>
          <span className="material-symbols-outlined text-sm">wifi</span>
          <span className="material-symbols-outlined text-sm">battery_full</span>
        </div>
      </div>

      {/* Top App Bar Component */}
      <div className="relative z-50 mx-4 mt-2 glass-panel rounded-xl shadow-lg">
        <div className="flex items-center p-4 justify-between">
          <div
            ref={backGaze.ref}
            onClick={onBack}
            className={`text-primary flex size-10 shrink-0 items-center justify-center rounded-full cursor-pointer transition-colors ${
              backGaze.isGazed
                ? 'bg-primary text-white shadow-lg shadow-primary/40'
                : 'bg-primary/10 hover:bg-primary/20'
            }`}
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </div>
          <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 ml-3">
            Overlay Active
          </h2>
          <div className="flex items-center gap-2">
            <button
              ref={settingsGaze.ref}
              onClick={onSettings}
              className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg transition-all ${
                settingsGaze.isGazed
                  ? 'bg-primary text-white shadow-lg shadow-primary/40 scale-[1.05]'
                  : 'bg-primary text-white hover:brightness-110'
              }`}
            >
              <span className="material-symbols-outlined">settings</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Workspace Area */}
      <div className="relative flex-1 p-4 flex flex-col items-center justify-center">
        {/* Simulated App Grid (Background Layer) */}
        <div className="grid grid-cols-4 gap-8 opacity-30 grayscale pointer-events-none mb-20">
          {[ 'mail', 'photo_library', 'map', 'chat', 'calendar_today', 'shopping_cart', 'music_note', 'videocam' ].map((icon, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-3xl">{icon}</span>
              </div>
            </div>
          ))}
        </div>

        {/* THE EYE CURSOR */}
        <div className="absolute top-[45%] left-[60%] -translate-x-1/2 -translate-y-1/2 z-50">
          <div className="relative">
            {/* Ripple effect circles */}
            <div className="absolute inset-0 scale-[2] rounded-full border border-primary/40 animate-[ping_3s_linear_infinite]"></div>
            <div className="absolute inset-0 scale-150 rounded-full border border-primary/40 animate-pulse"></div>
            <div className="bg-primary text-white p-3 rounded-full shadow-[0_0_30px_rgba(19,91,236,0.8)] border-2 border-white flex items-center justify-center relative">
              <span className="material-symbols-outlined text-3xl">visibility</span>
            </div>
          </div>
          <div className="mt-4 glass-panel p-2 rounded-lg shadow-xl min-w-[140px] border-l-4 border-primary">
            <p className="text-slate-900 dark:text-white text-xs font-bold leading-tight">Cursor Active</p>
            <p className="text-slate-500 dark:text-slate-400 text-[10px] font-normal leading-normal">Pos: 720, 1440</p>
          </div>
        </div>

        {/* FLOATING WINDOWS */}
        
        {/* Top Control: Visual Control */}
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[260px] z-40 transform hover:scale-[1.02] transition-transform">
          <div className="glass-panel rounded-xl overflow-hidden shadow-lg border-t-4 border-primary">
            <div 
              className="bg-cover bg-center h-20 flex flex-col justify-end p-3 relative" 
              style={{ 
                backgroundImage: 'linear-gradient(0deg, rgba(19, 91, 236, 0.9) 0%, rgba(0, 0, 0, 0) 100%), url("https://picsum.photos/seed/tech/400/200")' 
              }}
            >
              <p className="text-white text-sm font-bold">Top: Visual Control</p>
              <p className="text-white/80 text-[10px]">Brightness & Contrast</p>
            </div>
            <div className="p-3 flex justify-around">
              <span className="material-symbols-outlined text-primary cursor-pointer hover:bg-primary/10 p-1 rounded">light_mode</span>
              <span className="material-symbols-outlined text-slate-400 cursor-pointer hover:bg-slate-400/10 p-1 rounded">contrast</span>
              <span className="material-symbols-outlined text-slate-400 cursor-pointer hover:bg-slate-400/10 p-1 rounded">filter_vintage</span>
            </div>
          </div>
        </div>

        {/* Left Control: Scroll */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 w-[90px] z-40">
          <div className="glass-panel rounded-xl overflow-hidden shadow-lg border-l-4 border-primary p-3 flex flex-col items-center gap-4">
            <p className="text-slate-900 dark:text-white text-[10px] font-bold uppercase tracking-wider">Scroll</p>
            <span className="material-symbols-outlined text-primary cursor-pointer animate-bounce">keyboard_double_arrow_up</span>
            <div className="h-16 w-1.5 bg-slate-200 dark:bg-slate-700 rounded-full relative">
              <div className="absolute top-0 w-full h-1/2 bg-primary rounded-full"></div>
            </div>
            <span className="material-symbols-outlined text-primary cursor-pointer">keyboard_double_arrow_down</span>
          </div>
        </div>

        {/* Right Control: Actions */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 w-[90px] z-40">
          <div className="glass-panel rounded-xl overflow-hidden shadow-lg border-r-4 border-primary p-3 flex flex-col items-center gap-4">
            <p className="text-slate-900 dark:text-white text-[10px] font-bold uppercase tracking-wider">Actions</p>
            <button className="bg-primary/20 p-2 rounded-lg text-primary hover:bg-primary/30 transition-colors">
              <span className="material-symbols-outlined">backspace</span>
            </button>
            <button className="bg-primary/20 p-2 rounded-lg text-primary hover:bg-primary/30 transition-colors">
              <span className="material-symbols-outlined">home</span>
            </button>
            <button className="bg-primary/20 p-2 rounded-lg text-primary hover:bg-primary/30 transition-colors">
              <span className="material-symbols-outlined">apps</span>
            </button>
          </div>
        </div>

        {/* Bottom Control: Gaze Keyboard (9 buttons) */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[340px] z-40">
          <div className="glass-panel rounded-2xl p-4 shadow-2xl border-b-4 border-primary bg-slate-900/70 backdrop-blur">
            <div className="flex items-center gap-3 mb-3">
              <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">keyboard</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-slate-50 text-sm font-semibold leading-none">Gaze Keyboard</p>
                <p className="text-slate-400 text-[10px] mt-1 uppercase tracking-[0.16em]">
                  Look to type
                </p>
              </div>
              <div className="px-2 py-1 rounded-full bg-primary/20 border border-primary/40">
                <p className="text-[9px] font-semibold text-primary uppercase tracking-[0.18em]">
                  9 Keys
                </p>
              </div>
            </div>

            <div className="mb-3 px-2 py-1.5 rounded-xl bg-black/40 border border-white/10">
              <p className="text-[10px] font-semibold text-slate-300 uppercase tracking-[0.16em] mb-1">
                Preview
              </p>
              <div className="h-7 flex items-center">
                <p className="text-xs font-mono text-slate-50 truncate">
                  {typed || 'Look at a number key to start typing'}
                </p>
              </div>
            </div>

            <GazeKeyboard onKey={handleKey} />
          </div>
        </div>
      </div>

      {/* Android Home Gesture Bar */}
      <div className="relative z-50 flex justify-center pb-4">
        <div className="w-32 h-1.5 bg-white/40 rounded-full"></div>
      </div>
    </div>
  );
};

export default OverlayActiveScreen;
