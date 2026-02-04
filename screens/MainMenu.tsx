
import React from 'react';
import { Screen } from '../types';

interface MainMenuProps {
  onNavigate: (screen: Screen) => void;
}

const MainMenu: React.FC<MainMenuProps> = ({ onNavigate }) => {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-white dark:bg-background-dark overflow-x-hidden pb-8">
      <div className="flex items-center bg-white dark:bg-background-dark p-4 pb-2 justify-between">
        <div className="text-primary flex size-12 shrink-0 items-center justify-center">
          <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 48" }}>
            visibility
          </span>
        </div>
        <h2 className="text-[#111318] dark:text-white text-xl font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">Main Menu</h2>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="mb-12 w-full aspect-square max-w-[280px] bg-primary/5 dark:bg-primary/10 rounded-full flex items-center justify-center relative mt-8">
          <div className="absolute inset-0 border-2 border-dashed border-primary/20 rounded-full animate-[spin_20s_linear_infinite]"></div>
          <div className="z-10 bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-xl flex flex-col items-center gap-4 border border-gray-50 dark:border-slate-700 transform transition-transform hover:scale-105">
            <span className="material-symbols-outlined text-primary text-6xl">ads_click</span>
            <div className="text-center">
              <p className="text-[#111318] dark:text-white font-bold">Tech Accessibility</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Floating Window Control</p>
            </div>
          </div>
          <div className="absolute top-0 right-0 size-12 bg-primary rounded-xl shadow-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-2xl">drag_pan</span>
          </div>
          <div className="absolute bottom-4 left-0 size-10 bg-white dark:bg-slate-700 rounded-lg shadow-md flex items-center justify-center text-primary border border-primary/20">
            <span className="material-symbols-outlined text-xl">settings_accessibility</span>
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full items-stretch py-6 mb-4">
          <button 
            onClick={() => onNavigate(Screen.CursorSettings)}
            className="flex min-w-[84px] cursor-pointer items-center justify-between overflow-hidden rounded-xl h-16 px-6 bg-[#f0f2f4] dark:bg-slate-800 text-[#111318] dark:text-white text-lg font-bold leading-normal tracking-[0.015em] w-full border border-transparent active:scale-[0.98] transition-all hover:bg-gray-200 dark:hover:bg-slate-700"
          >
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-primary">settings</span>
              <span className="truncate">Settings</span>
            </div>
            <span className="material-symbols-outlined text-gray-400">chevron_right</span>
          </button>
          
          <button 
            onClick={() => onNavigate(Screen.Language)}
            className="flex min-w-[84px] cursor-pointer items-center justify-between overflow-hidden rounded-xl h-16 px-6 bg-[#f0f2f4] dark:bg-slate-800 text-[#111318] dark:text-white text-lg font-bold leading-normal tracking-[0.015em] w-full border border-transparent active:scale-[0.98] transition-all hover:bg-gray-200 dark:hover:bg-slate-700"
          >
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-primary">language</span>
              <span className="truncate">Language</span>
            </div>
            <span className="material-symbols-outlined text-gray-400">chevron_right</span>
          </button>

          <button 
            onClick={() => onNavigate(Screen.OverlayActive)}
            className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-16 px-6 bg-primary text-white text-lg font-bold leading-normal tracking-[0.015em] w-full shadow-lg shadow-primary/30 active:scale-[0.98] transition-all mt-4 hover:brightness-110"
          >
            <span className="truncate">Start Using App</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MainMenu;
