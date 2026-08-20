import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ThemeToggleProps {
  className?: string;
  showLabels?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '', showLabels = false }) => {
  const { theme, toggleTheme, language } = useApp();
  const isDark = theme === 'dark';

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <button
        type="button"
        onClick={toggleTheme}
        id="navbar-theme-toggle"
        dir="ltr"
        aria-label={
          isDark
            ? language === 'ar' ? 'التحويل إلى الوضع النهاري' : 'Switch to Light Mode'
            : language === 'ar' ? 'التحويل إلى الوضع الليلي' : 'Switch to Dark Mode'
        }
        title={
          isDark
            ? language === 'ar' ? 'الوضع النهاري (Light Mode)' : 'Switch to Light Mode'
            : language === 'ar' ? 'الوضع الليلي (Dark Mode)' : 'Switch to Dark Mode'
        }
        className="relative inline-flex items-center justify-between w-13 h-7 p-0.5 rounded-full bg-[#EFE4D6] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] hover:border-[#D97706] dark:hover:border-[#D97706] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] cursor-pointer shadow-2xs group"
      >
        {/* Track Icons */}
        <span className="w-full flex items-center justify-between px-1.5 pointer-events-none select-none text-[10px]">
          <Sun className={`w-3.5 h-3.5 text-[#D97706] transition-all duration-300 ${isDark ? 'opacity-30 scale-90' : 'opacity-100 scale-100'}`} />
          <Moon className={`w-3.5 h-3.5 text-[#E0A96D] transition-all duration-300 ${isDark ? 'opacity-100 scale-100' : 'opacity-30 scale-90'}`} />
        </span>

        {/* Sliding Thumb */}
        <span
          className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] shadow-sm flex items-center justify-center transition-transform duration-300 ease-out ${
            isDark ? 'translate-x-6' : 'translate-x-0'
          }`}
        >
          {isDark ? (
            <Moon className="w-3.5 h-3.5 text-[#291811] fill-[#291811]" />
          ) : (
            <Sun className="w-3.5 h-3.5 text-[#F59E0B]" />
          )}
        </span>
      </button>

      {showLabels && (
        <span className="text-xs font-medium text-[#5A3825] dark:text-[#D8C7B5]">
          {isDark
            ? language === 'ar' ? 'الوضع الليلي' : 'Dark Mode'
            : language === 'ar' ? 'الوضع النهاري' : 'Light Mode'}
        </span>
      )}
    </div>
  );
};
