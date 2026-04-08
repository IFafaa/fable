import { create } from "zustand";
import { ETheme } from "../enums/e-theme.enum";

interface ThemeStoreState {
  theme: ETheme;
}

export const useThemeStore = create<ThemeStoreState>(() => ({ theme: ETheme.DARK }));
