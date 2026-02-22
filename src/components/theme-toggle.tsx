'use client';

import { Sun, Moon } from 'lucide-react';
import { useTheme } from './theme-provider';

export function ThemeToggle({
  variant = 'tabs',
}: {
  variant?: 'tabs' | 'minimal';
}) {
  const { theme, setTheme } = useTheme();

  if (variant === 'minimal') {
    return (
      <button
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        className='p-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors duration-300'
        aria-label='Toggle theme'
      >
        {theme === 'dark' ? (
          <Sun className='size-4 text-foreground' />
        ) : (
          <Moon className='size-4 text-foreground' />
        )}
      </button>
    );
  }

  return (
    <div className='flex items-center bg-secondary/50 rounded-lg p-1 gap-1'>
      <button
        onClick={() => setTheme('light')}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-300 ${
          theme === 'light'
            ? 'bg-background text-foreground shadow-sm'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        <Sun className='size-3.5' />
        <span className='hidden sm:inline'>light</span>
      </button>
      <button
        onClick={() => setTheme('dark')}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-300 ${
          theme === 'dark'
            ? 'bg-background text-foreground shadow-sm'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        <Moon className='size-3.5' />
        <span className='hidden sm:inline'>dark</span>
      </button>
    </div>
  );
}
