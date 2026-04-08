import { describe, expect, it } from 'vitest';
import { useThemeStore } from './theme.store';
import { ETheme } from '../enums/e-theme.enum';

describe('theme store', () => {
  it('toggles theme between dark and light', () => {
    useThemeStore.setState({ theme: ETheme.DARK, setTheme: useThemeStore.getState().setTheme, toggleTheme: useThemeStore.getState().toggleTheme });

    useThemeStore.getState().toggleTheme();
    expect(useThemeStore.getState().theme).toBe(ETheme.LIGHT);

    useThemeStore.getState().toggleTheme();
    expect(useThemeStore.getState().theme).toBe(ETheme.DARK);
  });
});
