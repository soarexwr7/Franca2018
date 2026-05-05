import { useTheme } from '@/contexts/ThemeContext';
import { Moon, Sun } from 'lucide-react';

/**
 * Theme Toggle - MangoTech
 * Button to switch between light and dark modes
 */

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg hover:bg-muted transition-colors"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <Moon size={20} className="text-foreground" />
      ) : (
        <Sun size={20} className="text-foreground" />
      )}
    </button>
  );
}
