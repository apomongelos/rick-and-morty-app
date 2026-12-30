import React, { useMemo } from 'react';

import { View } from 'react-native';

import type { Decorator, Preview } from '@storybook/react-native-web-vite';

import { getColors } from '../shared/ui/theme/colors';
import { ThemeContext } from '../shared/ui/theme/ThemeProvider';
import type { ThemeContextValue } from '../shared/ui/theme/types';
import {
  defaultTypography,
  scaleTypography,
} from '../shared/ui/theme/typography';

/**
 * Tema de la app con la tipografía escalada según el selector "Tamaño de
 * texto" de la barra. Simula el tamaño de texto del sistema (Dynamic Type en
 * iOS, Tamaño de fuente en Android), que en la web no se aplica solo.
 */
const ScaledTheme = ({
  fontScale,
  children,
}: {
  fontScale: number;
  children: React.ReactNode;
}) => {
  const value = useMemo<ThemeContextValue>(
    () => ({
      theme: {
        colors: getColors(),
        typography: scaleTypography(defaultTypography, fontScale),
      },
    }),
    [fontScale]
  );
  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

const withTheme: Decorator = (Story, context) => (
  <ScaledTheme fontScale={Number(context.globals.fontScale ?? 1)}>
    <View style={{ padding: 16 }}>
      <Story />
    </View>
  </ScaledTheme>
);

// Tamaños de pantalla de referencia para revisar los componentes
const viewports = {
  smallPhone: {
    name: 'Teléfono chico (320 × 568)',
    styles: { width: '320px', height: '568px' },
    type: 'mobile',
  },
  iphone: {
    name: 'iPhone 15 (393 × 852)',
    styles: { width: '393px', height: '852px' },
    type: 'mobile',
  },
  android: {
    name: 'Pixel 8 (412 × 915)',
    styles: { width: '412px', height: '915px' },
    type: 'mobile',
  },
  tablet: {
    name: 'Tablet (768 × 1024)',
    styles: { width: '768px', height: '1024px' },
    type: 'tablet',
  },
} as const;

const preview: Preview = {
  // Genera una página de documentación por componente (props + variantes)
  tags: ['autodocs'],
  decorators: [withTheme],
  globalTypes: {
    fontScale: {
      description: 'Tamaño de texto del sistema',
      toolbar: {
        title: 'Tamaño de texto',
        icon: 'paragraph',
        items: [
          { value: 1, title: '100% (normal)' },
          { value: 1.3, title: '130%' },
          { value: 1.5, title: '150%' },
          { value: 2, title: '200% (máximo accesibilidad)' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    fontScale: 1,
  },
  parameters: {
    options: {
      storySort: {
        // El orden de las páginas de Docs lo define main.ts (stories)
        order: ['Docs', 'Atoms', 'Molecules', 'Characters'],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
      },
    },
    viewport: {
      options: viewports,
    },
    a11y: {
      config: {
        rules: [
          // WCAG 2.2: los elementos táctiles tienen que medir al menos 24 × 24
          { id: 'target-size', enabled: true },
        ],
      },
      // 'todo': las violaciones se muestran como advertencias en el panel
      // Accessibility y en los tests, sin hacerlos fallar. Pasar a 'error'
      // cuando se corrija el contraste de la paleta (ver Docs/Introducción).
      test: 'todo',
    },
  },
};

export default preview;
