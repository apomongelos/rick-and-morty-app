import React from 'react';

import { StyleSheet, View, ViewStyle } from 'react-native';

import { AppText } from '@shared/ui/atoms/AppText';
import { useTheme } from '@shared/ui/theme/useTheme';

type Props = {
  /** Nombre del dato, por ejemplo "Especie". */
  label: string;
  /** Valor del dato, por ejemplo "Human". */
  value: string;
  /** Estilos extra para el contenedor. */
  style?: ViewStyle;
};

/**
 * Par etiqueta/valor sobre una superficie elevada, para fichas de detalle.
 *
 * **Accesibilidad:** el lector de pantalla lo lee como un solo elemento,
 * "Etiqueta: valor", en lugar de dos elementos separados.
 */
export const DetailItem: React.FC<Props> = ({ label, value, style }) => {
  const { theme } = useTheme();

  return (
    <View
      // Un solo elemento para el lector de pantalla: "Especie: Human"
      accessible
      accessibilityLabel={`${label}: ${value}`}
      style={[
        styles.container,
        { backgroundColor: theme.colors.surface1 },
        style,
      ]}
    >
      <AppText
        style={[
          theme.typography.labelMedium,
          { color: theme.colors.onSurfaceVariant },
        ]}
      >
        {label}
      </AppText>
      <AppText
        style={[theme.typography.bodyLarge, { color: theme.colors.onSurface }]}
      >
        {value}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 12,
    gap: 4,
  },
});
