import React from 'react';

import { StyleSheet } from 'react-native';

import { render, screen } from '@testing-library/react-native';

import { FormField, getMessageColor } from '@shared/ui/molecules/FormField';
import { lightColors } from '@shared/ui/theme/colors';
import { ThemeProvider } from '@shared/ui/theme/ThemeProvider';

const renderField = (props: Partial<React.ComponentProps<typeof FormField>>) =>
  render(
    <ThemeProvider>
      <FormField label="Especie" {...props} />
    </ThemeProvider>
  );

describe('getMessageColor', () => {
  it.each([
    ['error', lightColors.error],
    ['warning', lightColors.onWarning],
    ['success', lightColors.onSurface],
    ['default', lightColors.onSurfaceVariant],
  ] as const)('%s', (status, expected) => {
    expect(getMessageColor(status, lightColors)).toBe(expected);
  });
});

describe('FormField', () => {
  it('uses the label as the input accessible name', () => {
    renderField({});

    expect(screen.getByText('Especie')).toBeTruthy();
    expect(screen.getByLabelText('Especie')).toBeTruthy();
  });

  it('marks required fields', () => {
    renderField({ required: true });

    expect(screen.getByText('Especie *')).toBeTruthy();
  });

  it('shows no message when there is none', () => {
    renderField({});

    expect(screen.queryByText(/✕|⚠|✓/)).toBeNull();
  });

  it.each([
    ['error', '✕ ', lightColors.error],
    ['warning', '⚠ ', lightColors.onWarning],
    ['success', '✓ ', lightColors.onSurface],
    ['default', '', lightColors.onSurfaceVariant],
  ] as const)(
    'shows a %s message with its icon and color',
    (status, icon, color) => {
      renderField({ status, message: 'Mensaje' });

      const message = screen.getByText(`${icon}Mensaje`);
      expect(StyleSheet.flatten(message.props.style).color).toBe(color);
    }
  );

  it('passes the status to the input', () => {
    renderField({ status: 'error' });

    const input = screen.getByLabelText('Especie');
    expect(StyleSheet.flatten(input.props.style).borderColor).toBe(
      lightColors.error
    );
  });
});
