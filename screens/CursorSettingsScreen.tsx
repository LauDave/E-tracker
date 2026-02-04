
import React, { useState } from 'react';
import { AppSettings } from '../types';

interface CursorSettingsScreenProps {
  settings: AppSettings;
  onSave: (settings: AppSettings) => void;
  onBack: () => void;
}

const CursorSettingsScreen: React.FC<CursorSettingsScreenProps> = ({ settings, onSave, onBack }) => {
  const [localSettings, setLocalSettings] = useState(settings);

  const sizes: AppSettings['cursorSize'][] = ['Small', 'Standard', 'Large'];

  return (
    <div className="relative flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
      <div className="flex items-center bg-white dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10 border-b border-gray-100 dark:border-gray-800 shadow-sm">
        <div 
          onClick={onBack}
          className="text-[#111318] dark:text-white flex size-12 shrink-0 items-center cursor-pointer hover:translate-x-[-2px] transition-transform"
        >
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </div>
        <h2 className="text-[#111318] dark:text-white text-lg font-bold flex-1 text-center pr-12">Cursor Settings</h2>
      </div>

      <div className="px-4 py-6 flex-1 overflow-y-auto scrollbar-hide">
        <div className="flex flex-col items-center justify-center mb-8 bg-white dark:bg-[#1a2130] rounded-2xl p-8 shadow-sm border border-gray-50 dark:border-gray-800">
          <div className="size-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
            <span className="material-symbols-outlined text-primary !text-5xl">visibility</span>
          </div>
          <p className="text-[#111318] dark:text-white font-semibold text-center">Tech-Eye Accessibility</p>
          <p className="text-[#616f89] dark:text-gray-400 text-sm text-center">Virtual cursor enabled</p>
        </div>

        <h3 className="text-[#111318] dark:text-white text-2xl font-bold leading-tight pb-4 pt-4">Cursor Controls</h3>
        
        {/* Cursor Speed Slider */}
        <div className="mb-6 bg-white dark:bg-[#1a2130] rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800 p-4">
          <div className="flex w-full items-center justify-between mb-4">
            <p className="text-[#111318] dark:text-white text-base font-medium">Cursor Speed</p>
            <p className="text-primary text-sm font-bold">{localSettings.cursorSpeed}%</p>
          </div>
          <input 
            type="range"
            min="0"
            max="100"
            value={localSettings.cursorSpeed}
            onChange={(e) => setLocalSettings(prev => ({ ...prev, cursorSpeed: parseInt(e.target.value) }))}
            className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between mt-3 text-[#616f89] dark:text-gray-400 text-xs">
            <span>Min: Slow</span>
            <span>Max: Fast</span>
          </div>
        </div>

        {/* Cursor Size Selector */}
        <div className="bg-white dark:bg-[#1a2130] rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800 p-4">
          <div className="flex w-full items-center justify-between mb-4">
            <p className="text-[#111318] dark:text-white text-base font-medium">Cursor Size</p>
            <p className="text-primary text-sm font-bold">{localSettings.cursorSize}</p>
          </div>
          <div className="flex justify-between gap-1">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setLocalSettings(prev => ({ ...prev, cursorSize: size }))}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
                  localSettings.cursorSize === size 
                  ? 'bg-primary text-white shadow-md' 
                  : 'bg-gray-100 dark:bg-gray-800 text-slate-500 hover:bg-gray-200'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-[#616f89] dark:text-gray-400 text-[10px] uppercase tracking-widest px-1">
            <span>Small</span>
            <span>Standard</span>
            <span>Large</span>
          </div>
        </div>
      </div>

      <div className="mt-auto p-4 bg-white dark:bg-background-dark border-t border-gray-100 dark:border-gray-800">
        <button 
          onClick={() => onSave(localSettings)}
          className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/30 active:scale-95 transition-all hover:brightness-110"
        >
          Apply Settings
        </button>
      </div>
    </div>
  );
};

export default CursorSettingsScreen;
