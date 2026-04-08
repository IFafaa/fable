import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useThemeStore } from '../../stores/theme.store';
import { ETheme } from '../../enums/e-theme.enum';

export function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <Button variant="outline" size="icon" onClick={toggleTheme} aria-label="Alternar tema">
      {theme === ETheme.DARK ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </Button>
  );
}
