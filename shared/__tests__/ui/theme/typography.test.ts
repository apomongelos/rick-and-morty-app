import {
  defaultTypography,
  scaleTypography,
} from '@shared/ui/theme/typography';

describe('scaleTypography', () => {
  it('scales font size and line height of every variant', () => {
    const scaled = scaleTypography(defaultTypography, 2);

    Object.entries(defaultTypography).forEach(([variant, token]) => {
      const result = scaled[variant as keyof typeof defaultTypography];
      expect(result.fontSize).toBe(token.fontSize * 2);
      expect(result.lineHeight).toBe(token.lineHeight * 2);
    });
  });

  it('keeps the rest of the token unchanged', () => {
    const scaled = scaleTypography(defaultTypography, 1.5);

    expect(scaled.labelLarge.fontFamily).toBe(
      defaultTypography.labelLarge.fontFamily
    );
    expect(scaled.labelLarge.fontWeight).toBe(
      defaultTypography.labelLarge.fontWeight
    );
    expect(scaled.labelLarge.letterSpacing).toBe(
      defaultTypography.labelLarge.letterSpacing
    );
  });

  it('returns the same sizes at 100%', () => {
    expect(scaleTypography(defaultTypography, 1)).toEqual(defaultTypography);
  });
});
