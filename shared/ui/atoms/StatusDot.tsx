import React from 'react';

import { StyleSheet, View, ViewStyle } from 'react-native';

import type { ColorRoles } from '@shared/ui/theme/colors';
import { useTheme } from '@shared/ui/theme/useTheme';

/**
 * Color semántico para un estado: alive → success, dead → error,
 * cualquier otro (unknown) → warning. No distingue mayúsculas.
 */
export const getStatusColor = (status: string, colors: ColorRoles): string => {
  switch (status.toLowerCase()) {
    case 'alive':
      return colors.success;
    case 'dead':
      return colors.error;
    default:
      return colors.warning;
  }
};

type Props = {
  /** Estado a representar: `Alive`, `Dead` o cualquier otro (unknown). */
  status: string;
  /** Diámetro del punto en px. */
  size?: number;
  /** Estilos extra, por ejemplo para posicionarlo sobre un avatar. */
  style?: ViewStyle;
};

/**
 * Indicador de estado: un punto con el color semántico del estado.
 *
 * **Accesibilidad:** se anuncia como imagen "Status: <estado>". El color solo
 * no alcanza para transmitir el estado (personas con daltonismo): mostrarlo
 * siempre junto al texto del estado, como en `CharacterCard`.
 */
export const StatusDot: React.FC<Props> = ({ status, size = 12, style }) => {
  const { theme } = useTheme();

  return (
    <View
      testID="status-dot"
      accessibilityRole="image"
      accessibilityLabel={`Status: ${status}`}
      style={[
        styles.dot,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: getStatusColor(status, theme.colors),
        },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  dot: {
    borderWidth: 2,
    borderColor: '#fff',
  },
});
