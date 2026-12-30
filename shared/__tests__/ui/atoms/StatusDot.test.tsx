import React from 'react';

import { StyleSheet } from 'react-native';

import { render, screen } from '@testing-library/react-native';

import { getStatusColor, StatusDot } from '@shared/ui/atoms/StatusDot';
import { lightColors } from '@shared/ui/theme/colors';
import { ThemeProvider } from '@shared/ui/theme/ThemeProvider';

describe('getStatusColor', () => {
  it.each([
    ['Alive', lightColors.success],
    ['alive', lightColors.success],
    ['Dead', lightColors.error],
    ['DEAD', lightColors.error],
    ['unknown', lightColors.warning],
    ['anything else', lightColors.warning],
  ])('maps "%s" to the right color', (status, expected) => {
    expect(getStatusColor(status, lightColors)).toBe(expected);
  });
});

describe('StatusDot', () => {
  const renderDot = (props: React.ComponentProps<typeof StatusDot>) =>
    render(
      <ThemeProvider>
        <StatusDot {...props} />
      </ThemeProvider>
    );

  it('uses the status color and the default size', () => {
    renderDot({ status: 'Dead' });

    const style = StyleSheet.flatten(
      screen.getByTestId('status-dot').props.style
    );
    expect(style.backgroundColor).toBe(lightColors.error);
    expect(style.width).toBe(12);
    expect(style.borderRadius).toBe(6);
  });

  it('respects a custom size', () => {
    renderDot({ status: 'Alive', size: 20 });

    const style = StyleSheet.flatten(
      screen.getByTestId('status-dot').props.style
    );
    expect(style.width).toBe(20);
    expect(style.height).toBe(20);
    expect(style.borderRadius).toBe(10);
  });

  it('exposes the status to accessibility', () => {
    renderDot({ status: 'unknown' });

    expect(screen.getByLabelText('Status: unknown')).toBeTruthy();
  });
});
