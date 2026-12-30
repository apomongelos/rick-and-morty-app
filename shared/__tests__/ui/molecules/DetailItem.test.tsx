import React from 'react';

import { render, screen } from '@testing-library/react-native';

import { DetailItem } from '@shared/ui/molecules/DetailItem';
import { ThemeProvider } from '@shared/ui/theme/ThemeProvider';

describe('DetailItem', () => {
  it('shows the label and the value', () => {
    render(
      <ThemeProvider>
        <DetailItem label="Especie" value="Human" />
      </ThemeProvider>
    );

    expect(screen.getByText('Especie')).toBeTruthy();
    expect(screen.getByText('Human')).toBeTruthy();
  });

  it('is read as a single element by screen readers', () => {
    render(
      <ThemeProvider>
        <DetailItem label="Especie" value="Human" />
      </ThemeProvider>
    );

    const item = screen.getByLabelText('Especie: Human');
    expect(item.props.accessible).toBe(true);
  });
});
