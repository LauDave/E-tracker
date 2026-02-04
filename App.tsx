
import React, { useState, useEffect } from 'react';
import { Screen, Language, AppSettings } from './types';
import LoadingScreen from './screens/LoadingScreen';
import MainMenu from './screens/MainMenu';
import OverlayActiveScreen from './screens/OverlayActiveScreen';
import LanguageScreen from './screens/LanguageScreen';
import CursorSettingsScreen from './screens/CursorSettingsScreen';
import { GazeProvider } from './GazeProvider';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.Loading);
  const [settings, setSettings] = useState<AppSettings>({
    cursorSpeed: 50,
    cursorSize: 'Large',
    language: Language.English,
  });

  // Handle loading progression
  useEffect(() => {
    if (currentScreen === Screen.Loading) {
      const timer = setTimeout(() => {
        setCurrentScreen(Screen.MainMenu);
      }, 3000); // 3 seconds splash/loading
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.Loading:
        return <LoadingScreen />;
      case Screen.MainMenu:
        return (
          <MainMenu 
            onNavigate={(screen) => setCurrentScreen(screen)} 
          />
        );
      case Screen.OverlayActive:
        return (
          <OverlayActiveScreen 
            onBack={() => setCurrentScreen(Screen.MainMenu)}
            onSettings={() => setCurrentScreen(Screen.CursorSettings)}
          />
        );
      case Screen.Language:
        return (
          <LanguageScreen 
            currentLang={settings.language}
            onSelect={(lang) => {
              setSettings(prev => ({ ...prev, language: lang }));
              setCurrentScreen(Screen.MainMenu);
            }}
            onBack={() => setCurrentScreen(Screen.MainMenu)}
          />
        );
      case Screen.CursorSettings:
        return (
          <CursorSettingsScreen 
            settings={settings}
            onSave={(newSettings) => {
              setSettings(newSettings);
              setCurrentScreen(Screen.MainMenu);
            }}
            onBack={() => setCurrentScreen(Screen.MainMenu)}
          />
        );
      default:
        return <MainMenu onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <GazeProvider>
      <div className="min-h-screen bg-background-light dark:bg-background-dark font-display selection:bg-primary/20">
        <div
          id="eyecontrol-root"
          className="max-w-[480px] mx-auto min-h-screen relative overflow-hidden bg-white dark:bg-background-dark shadow-2xl"
        >
          {renderScreen()}
        </div>
      </div>
    </GazeProvider>
  );
};

export default App;
