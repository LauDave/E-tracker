
export enum Screen {
  Loading = 'LOADING',
  MainMenu = 'MAIN_MENU',
  OverlayActive = 'OVERLAY_ACTIVE',
  Language = 'LANGUAGE',
  CursorSettings = 'CURSOR_SETTINGS',
}

export enum Language {
  English = 'English',
  TraditionalChinese = 'Traditional Chinese',
}

export interface AppSettings {
  cursorSpeed: number;
  cursorSize: 'Small' | 'Standard' | 'Large';
  language: Language;
}
