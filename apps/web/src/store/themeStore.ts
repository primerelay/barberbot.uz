import { create } from 'zustand';

type Theme = 'light' | 'dark';

interface ThemeState {
  theme: Theme;
  toggle: () => void;
}

function applyTheme(theme: Theme) {
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

const stored = (typeof window !== 'undefined'
  ? localStorage.getItem('barberbot-theme')
  : null) as Theme | null;

const initial: Theme = stored === 'dark' ? 'dark' : 'light';
applyTheme(initial);

export const useThemeStore = create<ThemeState>((set) => ({
  theme: initial,
  toggle: () =>
    set((state) => {
      const next: Theme = state.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem('barberbot-theme', next);
      applyTheme(next);
      return { theme: next };
    }),
}));
