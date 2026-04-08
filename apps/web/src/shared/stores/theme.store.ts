import { create } from 'zustand';
import { ETheme } from '../enums/e-theme.enum';

interface ThemeStoreState {
  theme: ETheme;
  setTheme: (theme: ETheme) => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeStoreState>((set) => ({
  theme: ETheme.DARK,
  setTheme: (theme) => set({ theme }),
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === ETheme.DARK ? ETheme.LIGHT : ETheme.DARK,
    })),
}));
