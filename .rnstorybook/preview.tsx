import React, { PropsWithChildren } from 'react';

import { View } from 'react-native';

import type { Preview } from '@storybook/react-native';

import { useAppFonts } from '../shared/ui/theme/fonts';
import { ThemeProvider } from '../shared/ui/theme/ThemeProvider';

// Misma carga de fuentes que App.tsx, para ver los componentes con Inter
const FontsGate = ({ children }: PropsWithChildren) => {
  const fontsReady = useAppFonts();
  return fontsReady ? children : null;
};

const preview: Preview = {
  decorators: [
    Story => (
      <FontsGate>
        <ThemeProvider>
          <View style={{ padding: 16 }}>
            <Story />
          </View>
        </ThemeProvider>
      </FontsGate>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
      },
    },
  },
};

export default preview;
