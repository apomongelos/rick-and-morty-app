import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { useFonts } from 'expo-font';

// Las claves tienen que coincidir con los fontFamily de defaultTypography
// (typography.ts). Se importa cada peso por separado para no sumar al bundle
// los 18 archivos de @expo-google-fonts/inter.
export const appFonts = {
  'Inter-Regular': Inter_400Regular,
  'Inter-Medium': Inter_500Medium,
  'Inter-SemiBold': Inter_600SemiBold,
  'Inter-Bold': Inter_700Bold,
};

/**
 * Carga las fuentes de la app. Devuelve true cuando están listas o cuando la
 * carga falló: en ese caso se sigue con la fuente del sistema en lugar de
 * dejar la pantalla en blanco.
 */
export const useAppFonts = (): boolean => {
  const [loaded, error] = useFonts(appFonts);
  return loaded || error !== null;
};
