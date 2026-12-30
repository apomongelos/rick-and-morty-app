import React from 'react';

import { Pressable, PressableProps, StyleSheet, ViewStyle } from 'react-native';

import { useTheme } from '@shared/ui/theme/useTheme';

import { AppText } from './AppText';

type ButtonVariant = 'primary' | 'secondary' | 'warning' | 'error';

type Props = PressableProps & {
  /** Texto del botón. */
  title: string;
  /**
   * Color semántico del botón. `primary` para la acción principal,
   * `secondary` para acciones alternativas, `warning` para acciones que
   * conviene revisar y `error` para acciones destructivas.
   */
  variant?: ButtonVariant;
  /** Estilos extra para el contenedor (márgenes, ancho, etc.). */
  style?: ViewStyle;
};

/**
 * Botón base de la app. Acepta todas las props de `Pressable`
 * (`onPress`, `disabled`, props de accesibilidad...).
 *
 * **Accesibilidad:** se anuncia como botón con el texto de `title` y avisa
 * cuando está deshabilitado. Si el texto no alcanza para entender la acción
 * (por ejemplo, solo un ícono), pasar `accessibilityLabel`. El área táctil
 * mide al menos 48 px de alto.
 */
export const AppButton: React.FC<Props> = ({
  title,
  variant = 'primary',
  style,
  ...pressableProps
}) => {
  const { theme } = useTheme();

  const getButtonColors = () => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: theme.colors.primary,
          textColor: theme.colors.onPrimary,
        };
      case 'secondary':
        return {
          backgroundColor: theme.colors.secondary,
          textColor: theme.colors.onSecondary,
        };
      case 'warning':
        return {
          backgroundColor: theme.colors.warning,
          textColor: theme.colors.onWarning,
        };
      case 'error':
        return {
          backgroundColor: theme.colors.error,
          textColor: theme.colors.onError,
        };
      default:
        return {
          backgroundColor: theme.colors.primary,
          textColor: theme.colors.onPrimary,
        };
    }
  };

  const { backgroundColor, textColor } = getButtonColors();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!pressableProps.disabled }}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor },
        pressed && styles.pressed,
        pressableProps.disabled && styles.disabled,
        style,
      ]}
      {...pressableProps}
    >
      <AppText
        style={[
          theme.typography.labelLarge,
          { color: textColor, fontWeight: '600' },
        ]}
      >
        {title}
      </AppText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  // Feedback al presionar
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },
  disabled: {
    opacity: 0.5,
  },
});
