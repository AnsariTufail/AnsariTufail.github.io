import { Moon, Sun, Palette } from 'lucide-react';
import { Button } from './ui/button';
import { useTheme } from './ThemeProvider';
import { motion } from 'motion/react';

const colorSchemes = [
  { name: 'Blue', value: 'blue' as const, color: '#6366f1', gradient: 'from-blue-500 to-indigo-600' },
  { name: 'Purple', value: 'purple' as const, color: '#8b5cf6', gradient: 'from-purple-500 to-violet-600' },
  { name: 'Green', value: 'green' as const, color: '#10b981', gradient: 'from-emerald-500 to-green-600' },
  { name: 'Orange', value: 'orange' as const, color: '#f59e0b', gradient: 'from-orange-500 to-amber-600' },
  { name: 'Pink', value: 'pink' as const, color: '#ec4899', gradient: 'from-pink-500 to-rose-600' },
];

export function ThemeToggle() {
  const { theme, colorScheme, setTheme, setColorScheme } = useTheme();

  const currentSchemeIndex = colorSchemes.findIndex(s => s.value === colorScheme);

  // Cycle to the next color scheme on click
  const handleNextColorScheme = () => {
    const nextIndex = (currentSchemeIndex + 1) % colorSchemes.length;
    setColorScheme(colorSchemes[nextIndex].value);
  };

  const currentScheme = colorSchemes[currentSchemeIndex];

  return (
    <div className="flex gap-2">
      {/* Light/Dark Theme Toggle */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        className="relative h-9 w-9 p-0 hover:bg-accent transition-all duration-300"
      >
        <motion.div
          key={theme}
          initial={{ scale: 0.8, opacity: 0, rotate: -90 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="absolute inset-0 flex items-center justify-center"
        >
          {theme === 'light' ? (
            <Moon className="h-4 w-4" />
          ) : (
            <Sun className="h-4 w-4" />
          )}
        </motion.div>
      </Button>

      {/* Color Scheme Cycle Button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={handleNextColorScheme}
        className="relative h-9 w-9 p-0 hover:bg-accent transition-all duration-300"
      >
        <motion.div
          key={currentScheme.value}
          initial={{ scale: 0.5, opacity: 0, rotate: -90 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          exit={{ scale: 0.5, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="relative flex items-center justify-center"
        >
          <Palette className="h-4 w-4" />
          <div
            className="absolute -bottom-1 -right-1 w-2 h-2 rounded-full border border-background"
            style={{ backgroundColor: currentScheme.color }}
          />
        </motion.div>
      </Button>
    </div>
  );
}
