import React from 'react';

import { StyleSheet } from 'react-native';

import { fireEvent, render, screen } from '@testing-library/react-native';

import { AppButton } from '@shared/ui/atoms/AppButton';
import { lightColors } from '@shared/ui/theme/colors';
import { ThemeProvider } from '@shared/ui/theme/ThemeProvider';

const renderButton = (
  props: Partial<React.ComponentProps<typeof AppButton>> = {}
) => {
  const onPress = jest.fn();
  render(
    <ThemeProvider>
      <AppButton title="Open portal" onPress={onPress} {...props} />
    </ThemeProvider>
  );
  return { onPress };
};

const buttonStyle = () =>
  StyleSheet.flatten(screen.getByRole('button').props.style);

describe('AppButton', () => {
  it('is exposed as a button and calls onPress', () => {
    const { onPress } = renderButton();

    fireEvent.press(screen.getByRole('button', { name: 'Open portal' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['primary', lightColors.primary],
    ['secondary', lightColors.secondary],
    ['warning', lightColors.warning],
    ['error', lightColors.error],
  ] as const)('uses the %s color', (variant, color) => {
    renderButton({ variant });

    expect(buttonStyle().backgroundColor).toBe(color);
  });

  it('gives visual feedback while pressed', () => {
    // testOnly_pressed fuerza el estado presionado de Pressable (el efecto
    // real al tocar se prueba en la story "Interaction: press")
    renderButton({ testOnly_pressed: true });

    expect(buttonStyle().opacity).toBe(0.8);
    expect(buttonStyle().transform).toEqual([{ scale: 0.97 }]);
  });

  it('has no pressed feedback at rest', () => {
    renderButton();

    expect(buttonStyle().opacity).toBeUndefined();
  });

  it('looks and reports disabled, and does not press', () => {
    const { onPress } = renderButton({ disabled: true });

    fireEvent.press(screen.getByRole('button'));

    expect(onPress).not.toHaveBeenCalled();
    expect(buttonStyle().opacity).toBe(0.5);
    expect(screen.getByRole('button')).toBeDisabled();
  });
});
