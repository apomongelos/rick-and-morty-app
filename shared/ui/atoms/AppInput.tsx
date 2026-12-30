import React, { useState } from 'react';

import { StyleSheet, TextInput, TextInputProps, ViewStyle } from 'react-native';

import type { ColorRoles } from '@shared/ui/theme/colors';
import { useTheme } from '@shared/ui/theme/useTheme';

export type InputStatus = 'default' | 'success' | 'warning' | 'error';

/** Color del borde según el estado (y el foco, cuando no hay estado). */
export const getInputBorderColor = (
  status: InputStatus,
  focused: boolean,
  colors: ColorRoles
): string => {
  switch (status) {
    case 'error':
      return colors.error;
    case 'warning':
      return colors.onWarning;
    case 'success':
      return colors.success;
    default:
      return focused ? colors.secondary : colors.outline;
  }
};

/**
 * Fondo del campo. En warning se tiñe de amarillo: el amarillo de la paleta
 * no se distingue como borde sobre blanco, y el borde oscuro solo se
 * confundiría con el verde de success.
 */
export const getInputBackgroundColor = (
  status: InputStatus,
  disabled: boolean,
  colors: ColorRoles
): string => {
  if (disabled) return colors.surface3;
  if (status === 'warning') return `${colors.warning}40`;
  return colors.background;
};

type Props = Omit<TextInputProps, 'style' | 'editable'> & {
  /** Estado de validación: cambia el color del borde. */
  status?: InputStatus;
  /** Deshabilita el campo: no se puede editar y se ve atenuado. */
  disabled?: boolean;
  /** Estilos extra para el campo. */
  style?: ViewStyle;
};

/**
 * Campo de texto base de la app. Acepta las props de `TextInput`
 * (`value`, `onChangeText`, `placeholder`, `keyboardType`...).
 * Para usarlo con etiqueta y mensaje de ayuda, ver `FormField`.
 *
 * **Accesibilidad:** solo, no tiene nombre accesible: pasar
 * `accessibilityLabel` o usar `FormField`. El placeholder no reemplaza a la
 * etiqueta (desaparece al escribir). El estado no depende solo del color: el
 * borde se engrosa y `FormField` agrega ícono y mensaje.
 */
export const AppInput: React.FC<Props> = ({
  status = 'default',
  disabled = false,
  style,
  onFocus,
  onBlur,
  ...inputProps
}) => {
  const { theme } = useTheme();
  const [focused, setFocused] = useState(false);

  return (
    <TextInput
      {...inputProps}
      editable={!disabled}
      onFocus={e => {
        setFocused(true);
        onFocus?.(e);
      }}
      onBlur={e => {
        setFocused(false);
        onBlur?.(e);
      }}
      placeholderTextColor={theme.colors.outline}
      style={[
        theme.typography.bodyLarge,
        styles.input,
        {
          color: theme.colors.onSurface,
          backgroundColor: getInputBackgroundColor(
            status,
            disabled,
            theme.colors
          ),
          borderColor: getInputBorderColor(status, focused, theme.colors),
        },
        (focused || status !== 'default') && styles.emphasized,
        disabled && styles.disabled,
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  // Borde más grueso con foco o con estado de validación
  emphasized: {
    borderWidth: 2,
    paddingHorizontal: 13,
  },
  disabled: {
    opacity: 0.6,
  },
});
