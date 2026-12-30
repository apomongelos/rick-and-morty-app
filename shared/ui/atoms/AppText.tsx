import React from 'react';

import { Text, TextProps } from 'react-native';

import type { TypographyVariant } from '../theme/typography';
import { useTheme } from '../theme/useTheme';

type Props = TextProps & {
  /** Estilo de la escala tipográfica del tema (`typography.ts`). */
  variant?: TypographyVariant;
  /** Color del texto. Por defecto usa `onSurface` del tema. */
  color?: string;
};

/**
 * Texto base de la app: aplica la tipografía y el color del tema.
 * Usar siempre este componente en lugar de `Text` de React Native.
 *
 * **Accesibilidad:** escala con el tamaño de texto del sistema. Probar cada
 * pantalla con el selector "Tamaño de texto" al 200%: el contenedor tiene que
 * crecer, no cortar el texto. Para títulos, pasar `accessibilityRole="header"`.
 */
export const AppText: React.FC<Props> = ({
  variant = 'bodyMedium',
  color,
  style,
  children,
  ...rest
}) => {
  const { theme } = useTheme();
  const t = theme.typography[variant];
  const fallbackColor = theme.colors.onSurface;
  return (
    <Text style={[t, { color: color ?? fallbackColor }, style]} {...rest}>
      {children}
    </Text>
  );
};
