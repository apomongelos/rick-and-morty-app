import React from 'react';

import { StyleSheet, View, ViewStyle } from 'react-native';

import { AppInput, InputStatus } from '@shared/ui/atoms/AppInput';
import { AppText } from '@shared/ui/atoms/AppText';
import type { ColorRoles } from '@shared/ui/theme/colors';
import { useTheme } from '@shared/ui/theme/useTheme';

const statusIcon: Record<InputStatus, string> = {
  default: '',
  success: '✓ ',
  warning: '⚠ ',
  error: '✕ ',
};

/**
 * Color del mensaje según el estado. Se usan tonos oscuros de cada rol para
 * que el texto tenga contraste suficiente sobre fondo claro.
 */
export const getMessageColor = (
  status: InputStatus,
  colors: ColorRoles
): string => {
  switch (status) {
    case 'error':
      return colors.error;
    case 'warning':
      return colors.onWarning;
    case 'success':
      return colors.onSurface;
    default:
      return colors.onSurfaceVariant;
  }
};

type Props = React.ComponentProps<typeof AppInput> & {
  /** Etiqueta visible del campo. También es su nombre accesible. */
  label: string;
  /** Mensaje bajo el campo: ayuda, o el resultado de la validación. */
  message?: string;
  /** Marca el campo como obligatorio (agrega * a la etiqueta). */
  required?: boolean;
  /** Estilos extra para el contenedor. */
  containerStyle?: ViewStyle;
};

/**
 * Campo de formulario completo: etiqueta + `AppInput` + mensaje de ayuda o
 * de validación, con color e ícono según el estado.
 *
 * **Accesibilidad:** la etiqueta es el nombre accesible del campo. El mensaje
 * se anuncia solo cuando cambia (`accessibilityLiveRegion`), así quien usa
 * lector de pantalla se entera del error sin buscarlo. Cada estado tiene
 * ícono (✓ ⚠ ✕) además de color.
 */
export const FormField: React.FC<Props> = ({
  label,
  message,
  required = false,
  status = 'default',
  containerStyle,
  ...inputProps
}) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, containerStyle]}>
      <AppText variant="labelLarge" color={theme.colors.onSurface}>
        {label}
        {required ? ' *' : ''}
      </AppText>
      <AppInput {...inputProps} status={status} accessibilityLabel={label} />
      {message ? (
        <AppText
          variant="bodySmall"
          color={getMessageColor(status, theme.colors)}
          accessibilityLiveRegion="polite"
        >
          {statusIcon[status]}
          {message}
        </AppText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
});
