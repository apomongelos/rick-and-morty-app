import { renderHook } from '@testing-library/react-native';

import { useFonts } from 'expo-font';

import { appFonts, useAppFonts } from '@shared/ui/theme/fonts';
import { defaultTypography } from '@shared/ui/theme/typography';

jest.mock('expo-font', () => ({ useFonts: jest.fn() }));

const mockedUseFonts = useFonts as jest.MockedFunction<typeof useFonts>;

describe('appFonts', () => {
  it('registers every fontFamily used by the typography scale', () => {
    const families = new Set(
      Object.values(defaultTypography).map(token => token.fontFamily)
    );

    families.forEach(family => {
      expect(appFonts).toHaveProperty(family);
    });
  });
});

describe('useAppFonts', () => {
  afterEach(() => mockedUseFonts.mockReset());

  it('loads the app fonts', () => {
    mockedUseFonts.mockReturnValue([false, null]);

    renderHook(() => useAppFonts());

    expect(mockedUseFonts).toHaveBeenCalledWith(appFonts);
  });

  it('is not ready while the fonts are loading', () => {
    mockedUseFonts.mockReturnValue([false, null]);

    const { result } = renderHook(() => useAppFonts());

    expect(result.current).toBe(false);
  });

  it('is ready once the fonts are loaded', () => {
    mockedUseFonts.mockReturnValue([true, null]);

    const { result } = renderHook(() => useAppFonts());

    expect(result.current).toBe(true);
  });

  it('is ready if loading fails, falling back to the system font', () => {
    mockedUseFonts.mockReturnValue([false, new Error('boom')]);

    const { result } = renderHook(() => useAppFonts());

    expect(result.current).toBe(true);
  });
});
