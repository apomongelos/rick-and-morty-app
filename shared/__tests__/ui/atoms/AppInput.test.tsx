import React from 'react';

import { StyleSheet } from 'react-native';

import { fireEvent, render, screen } from '@testing-library/react-native';

import {
  AppInput,
  getInputBackgroundColor,
  getInputBorderColor,
} from '@shared/ui/atoms/AppInput';
import { lightColors } from '@shared/ui/theme/colors';
import { ThemeProvider } from '@shared/ui/theme/ThemeProvider';

const renderInput = (props: React.ComponentProps<typeof AppInput> = {}) =>
  render(
    <ThemeProvider>
      <AppInput accessibilityLabel="Nombre" {...props} />
    </ThemeProvider>
  );

const inputStyle = () =>
  StyleSheet.flatten(screen.getByLabelText('Nombre').props.style);

describe('getInputBorderColor', () => {
  it.each([
    ['error', false, lightColors.error],
    ['warning', false, lightColors.onWarning],
    ['success', false, lightColors.success],
    ['default', false, lightColors.outline],
    ['default', true, lightColors.secondary],
    ['error', true, lightColors.error],
  ] as const)('%s (focused: %s)', (status, focused, expected) => {
    expect(getInputBorderColor(status, focused, lightColors)).toBe(expected);
  });
});

describe('getInputBackgroundColor', () => {
  it('dims the background when disabled', () => {
    expect(getInputBackgroundColor('warning', true, lightColors)).toBe(
      lightColors.surface3
    );
  });

  it('tints the background on warning', () => {
    expect(getInputBackgroundColor('warning', false, lightColors)).toBe(
      `${lightColors.warning}40`
    );
  });

  it('uses the background color otherwise', () => {
    expect(getInputBackgroundColor('error', false, lightColors)).toBe(
      lightColors.background
    );
  });
});

describe('AppInput', () => {
  it('is editable by default and reports changes', () => {
    const onChangeText = jest.fn();
    renderInput({ onChangeText });

    fireEvent.changeText(screen.getByLabelText('Nombre'), 'Rick');

    expect(screen.getByLabelText('Nombre').props.editable).toBe(true);
    expect(onChangeText).toHaveBeenCalledWith('Rick');
  });

  it('highlights the border while focused and calls focus handlers', () => {
    const onFocus = jest.fn();
    const onBlur = jest.fn();
    renderInput({ onFocus, onBlur });

    expect(inputStyle().borderColor).toBe(lightColors.outline);
    expect(inputStyle().borderWidth).toBe(1);

    fireEvent(screen.getByLabelText('Nombre'), 'focus');
    expect(inputStyle().borderColor).toBe(lightColors.secondary);
    expect(inputStyle().borderWidth).toBe(2);
    expect(onFocus).toHaveBeenCalled();

    fireEvent(screen.getByLabelText('Nombre'), 'blur');
    expect(inputStyle().borderColor).toBe(lightColors.outline);
    expect(onBlur).toHaveBeenCalled();
  });

  it('shows the status border', () => {
    renderInput({ status: 'error' });

    expect(inputStyle().borderColor).toBe(lightColors.error);
    expect(inputStyle().borderWidth).toBe(2);
  });

  it('is not editable when disabled', () => {
    renderInput({ disabled: true });

    expect(screen.getByLabelText('Nombre').props.editable).toBe(false);
    expect(inputStyle().opacity).toBe(0.6);
  });
});
