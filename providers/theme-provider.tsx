import { DarkTheme, DefaultTheme, ThemeProvider as NavigationThemeProvider } from '@react-navigation/native';
import { PropsWithChildren, createContext, useContext, useMemo } from 'react';

import { Colors } from '@/constants/theme';
import type { AppThemeMode } from '@/design/tokens';
import { useColorScheme } from '@/hooks/use-color-scheme';

type ThemeColors = typeof Colors.light;

type AppThemeContextValue = {
  mode: AppThemeMode;
  isDark: boolean;
  colors: ThemeColors;
};

const AppThemeContext = createContext<AppThemeContextValue | undefined>(undefined);

const navigationThemes = {
  light: {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: Colors.light.tint,
      background: Colors.light.background,
      card: Colors.light.card,
      text: Colors.light.text,
      border: Colors.light.border,
      notification: Colors.light.warning,
    },
  },
  dark: {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      primary: Colors.dark.tint,
      background: Colors.dark.background,
      card: Colors.dark.card,
      text: Colors.dark.text,
      border: Colors.dark.border,
      notification: Colors.dark.warning,
    },
  },
};

export function AppThemeProvider({ children }: PropsWithChildren) {
  const colorScheme = useColorScheme();
  const mode: AppThemeMode = colorScheme === 'dark' ? 'dark' : 'light';

  const value = useMemo<AppThemeContextValue>(
    () => ({
      mode,
      isDark: mode === 'dark',
      colors: Colors[mode],
    }),
    [mode]
  );

  return (
    <AppThemeContext.Provider value={value}>
      <NavigationThemeProvider value={navigationThemes[mode]}>{children}</NavigationThemeProvider>
    </AppThemeContext.Provider>
  );
}

export function useAppTheme() {
  const context = useContext(AppThemeContext);

  if (!context) {
    throw new Error('useAppTheme must be used within AppThemeProvider');
  }

  return context;
}