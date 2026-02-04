
import React from 'react';
import { Language } from '../types';

interface LanguageScreenProps {
  currentLang: Language;
  onSelect: (lang: Language) => void;
  onBack: () => void;
}

const LanguageScreen: React.FC<LanguageScreenProps> = ({ currentLang, onSelect, onBack }) => {
  const languages = [
    { id: Language.English, name: 'English', sub: 'Default System Language', icon: 'language' },
    { id: Language.TraditionalChinese, name: 'Traditional Chinese', sub: '(繁體中文)', icon: 'translate' },
  ];

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-white dark:bg-background-dark">
      <div className="flex items-center bg-white dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10">
        <div 
          onClick={onBack}
          className="text-[#111318] dark:text-white flex size-12 shrink-0 items-center justify-start cursor-pointer hover:translate-x-[-2px] transition-transform"
        >
          <span className="material-symbols-outlined text-2xl font-bold">arrow_back_ios</span>
        </div>
        <h2 className="text-[#111318] dark:text-white text-lg font-bold leading-tight flex-1 text-center pr-12">Language</h2>
      </div>

      <div className="flex flex-col flex-1 px-4">
        <div className="flex flex-col items-center py-8">
          <div className="relative w-20 h-20 mb-6 bg-primary/10 rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-5xl">visibility</span>
            <div className="absolute -bottom-1 -right-1 bg-primary text-white p-1 rounded-full border-2 border-white dark:border-background-dark">
              <span className="material-symbols-outlined text-sm">ads_click</span>
            </div>
          </div>
          <h3 className="text-[#111318] dark:text-white text-2xl font-bold leading-tight text-center pb-2">Choose your language</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm text-center px-8">Select your preferred language for accessibility controls and floating windows.</p>
        </div>

        <div className="space-y-3">
          {languages.map((lang) => (
            <div 
              key={lang.id}
              onClick={() => onSelect(lang.id)}
              className={`flex items-center gap-4 px-4 min-h-[72px] rounded-xl cursor-pointer transition-all border-2 ${
                currentLang === lang.id 
                ? 'bg-white dark:bg-background-dark border-primary shadow-md' 
                : 'bg-white dark:bg-background-dark border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center gap-4 flex-1">
                <div className={`flex items-center justify-center rounded-lg shrink-0 size-10 ${currentLang === lang.id ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-gray-800 text-slate-600 dark:text-slate-300'}`}>
                  <span className="material-symbols-outlined">{lang.icon}</span>
                </div>
                <div className="flex flex-col">
                  <p className={`text-base font-bold leading-normal truncate ${currentLang === lang.id ? 'text-primary' : 'text-[#111318] dark:text-white'}`}>
                    {lang.name}
                  </p>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">{lang.sub}</p>
                </div>
              </div>
              {currentLang === lang.id && (
                <div className="shrink-0 text-primary flex size-7 items-center justify-center">
                  <span className="material-symbols-outlined">check_circle</span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8">
          <div className="p-4 bg-blue-50 dark:bg-primary/5 rounded-xl flex gap-3 border border-blue-100 dark:border-primary/20">
            <span className="material-symbols-outlined text-primary">info</span>
            <p className="text-primary text-xs leading-relaxed font-medium">You can change these settings later in the Accessibility Control floating menu.</p>
          </div>
        </div>
      </div>

      <div className="mt-auto p-4 bg-white dark:bg-background-dark border-t border-gray-100 dark:border-gray-800">
        <button 
          onClick={onBack}
          className="flex min-w-[84px] max-w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 flex-1 bg-primary text-white text-lg font-bold shadow-lg shadow-primary/30 active:scale-[0.98] transition-all hover:brightness-110"
        >
          <span className="truncate">Confirm Selection</span>
        </button>
      </div>
    </div>
  );
};

export default LanguageScreen;
