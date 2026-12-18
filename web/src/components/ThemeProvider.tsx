import React from 'react';
import { useStore } from '../store/useStore';

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme, isDarkMode } = useStore();

  const themeClasses = {
    purple: {
      light: 'bg-purple-50 text-purple-900',
      dark: 'bg-gray-900 text-purple-100',
      primary: 'bg-purple-600 hover:bg-purple-700',
      secondary: 'bg-purple-200 text-purple-900',
    },
    red: {
      light: 'bg-red-50 text-red-900',
      dark: 'bg-gray-900 text-red-100',
      primary: 'bg-red-600 hover:bg-red-700',
      secondary: 'bg-red-200 text-red-900',
    },
  };

  const currentTheme = themeClasses[theme];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? currentTheme.dark : currentTheme.light}`}>
      {children}
    </div>
  );
};