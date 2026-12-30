import React from 'react';

import { NavigationContainer } from '@react-navigation/native';

import { SafeAreaProvider } from 'react-native-safe-area-context';

import { FavoritesProvider } from '@modules/favorites/infrastructure/FavoritesContext';

import { useAppFonts } from '@shared/ui/theme/fonts';
import { ThemeProvider } from '@shared/ui/theme/ThemeProvider';

import { RootNavigator } from './navigation/RootNavigator';

export default function App() {
  const fontsReady = useAppFonts();

  // Mientras cargan las fuentes queda visible el splash nativo
  if (!fontsReady) return null;

  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <FavoritesProvider>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
        </FavoritesProvider>
      </SafeAreaProvider>
    </ThemeProvider>
  );
}
