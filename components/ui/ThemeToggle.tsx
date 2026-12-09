'use client';

import { FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../theme/ThemeContext';
import { useEffect, useState } from 'react';

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export default function ThemeToggle({ className = '', showLabel = false }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const sizeClasses = showLabel ? 'px-3 py-2' : 'w-10 h-10 justify-center';

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className={`rounded-[10px] border border-border bg-surface/50 ${sizeClasses} ${className}`}
      />
    );
  }

  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className={`relative flex items-center gap-2 rounded-[10px] transition-[background-color,border-color,color,transform] duration-150 active:scale-95 border touch-manipulation cursor-pointer ${sizeClasses} ${
        isDark
          ? 'bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] hover:border-white/[0.18] text-text-secondary hover:text-text-primary'
          : 'bg-black/[0.03] hover:bg-black/[0.06] border-black/[0.08] hover:border-black/[0.18] text-text-secondary hover:text-text-primary'
      } ${className}`}
    >
      <span className="text-base flex items-center justify-center" aria-hidden="true">
        {isDark ? <FiSun className="text-accent" /> : <FiMoon className="text-accent" />}
      </span>

      {showLabel && (
        <span className="text-xs font-medium text-text-primary">
          {isDark ? 'Light' : 'Dark'} Mode
        </span>
      )}
    </button>
  );
}
