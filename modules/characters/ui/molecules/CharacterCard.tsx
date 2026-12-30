import React, { useCallback } from 'react';

import {
  Image,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';

import { Character } from '@modules/characters/domain/Character';

import { AppText } from '@shared/ui/atoms/AppText';
import { getStatusColor, StatusDot } from '@shared/ui/atoms/StatusDot';
import type { TypographyScale } from '@shared/ui/theme/typography';
import { fontFamilies } from '@shared/ui/theme/typography';
import { useTheme } from '@shared/ui/theme/useTheme';

type Props = {
  /** Personaje a mostrar (avatar, nombre, especie y estado). */
  character: Character;
  /** Se llama con el `id` del personaje al tocar la card. */
  onPress: (id: number) => void;
};

const AVATAR_SIZE = 64;
const ROW_PADDING = 12;
const TEXT_GAPS = 4; // marginBottom del nombre + marginTop del estado

/**
 * Alto de la fila: el mayor entre el avatar y las tres líneas de texto
 * (nombre, especie, estado), más el padding. Crece con el tamaño de texto del
 * sistema (`fontScale`) para que el texto agrandado no se corte. La lista lo
 * usa en `getItemLayout`, por eso no alcanza con dejar la altura libre.
 */
export const getCharacterRowHeight = (
  typography: TypographyScale,
  fontScale: number
): number => {
  const textHeight =
    (typography.bodyLarge.lineHeight +
      typography.bodyMedium.lineHeight +
      typography.labelSmall.lineHeight) *
      fontScale +
    TEXT_GAPS;
  return Math.ceil(Math.max(AVATAR_SIZE, textHeight) + ROW_PADDING * 2);
};

/** Alto de la fila con el tema y el tamaño de texto actuales del sistema. */
export const useCharacterRowHeight = (): number => {
  const { theme } = useTheme();
  const { fontScale } = useWindowDimensions();
  return getCharacterRowHeight(theme.typography, fontScale);
};

/**
 * Fila de la lista de personajes: avatar con `StatusDot`, nombre, especie y
 * estado.
 *
 * **Accesibilidad:** se anuncia como un botón con nombre, especie y estado
 * ("Rick Sanchez, Human, Alive") y la pista "Abre el detalle del personaje".
 * La altura crece con el tamaño de texto del sistema; los textos largos se
 * cortan con "…" en una línea.
 */
export const CharacterCard: React.FC<Props> = React.memo(
  ({ character, onPress }) => {
    const { theme } = useTheme();
    const rowHeight = useCharacterRowHeight();
    const handlePress = useCallback(
      () => onPress(character.id),
      [onPress, character.id]
    );

    const statusColor = getStatusColor(character.status, theme.colors);

    return (
      <Pressable
        onPress={handlePress}
        accessibilityRole="button"
        accessibilityLabel={`${character.name}, ${character.species}, ${character.status}`}
        accessibilityHint="Abre el detalle del personaje"
        style={[
          styles.row,
          {
            height: rowHeight,
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.outlineVariant,
          },
        ]}
      >
        <View style={styles.avatarContainer}>
          <Image source={{ uri: character.image }} style={styles.avatar} />
          <StatusDot status={character.status} style={styles.statusIndicator} />
        </View>

        <View style={styles.info}>
          <AppText
            numberOfLines={1}
            style={[
              theme.typography.bodyLarge,
              {
                color: theme.colors.onSurface,
                fontFamily: fontFamilies.bold,
                fontWeight: 'bold',
                marginBottom: 2,
              },
            ]}
          >
            {character.name}
          </AppText>
          <AppText
            numberOfLines={1}
            style={[
              theme.typography.bodyMedium,
              { color: theme.colors.onSurfaceVariant },
            ]}
          >
            {character.species}
          </AppText>
          <AppText
            numberOfLines={1}
            style={[
              theme.typography.labelSmall,
              {
                color: statusColor,
                marginTop: 2,
                fontWeight: '600',
              },
            ]}
          >
            {character.status}
          </AppText>
        </View>
      </Pressable>
    );
  }
);

CharacterCard.displayName = 'CharacterCard';

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: ROW_PADDING,
    borderRadius: 8,
    borderWidth: 1,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
  },
  statusIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
});
