import { defineStore } from 'pinia';

export type ThemeMode = 'light' | 'dark';

interface ThemeState {
  mode: ThemeMode;
}

const STORAGE_KEY = 'rocket-explorer-theme';

function loadInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'dark';
  }

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') return stored;
  return 'dark';
}

export const useThemeStore = defineStore('theme', {
  state: (): ThemeState => ({
    mode: loadInitialTheme(),
  }),
  actions: {
    setTheme(mode: ThemeMode) {
      this.mode = mode;
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(STORAGE_KEY, mode);
      }
    },
    toggleTheme() {
      const next: ThemeMode = this.mode === 'dark' ? 'light' : 'dark';
      this.setTheme(next);
    },
  },
});

