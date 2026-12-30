import React from 'react';

import { fireEvent, render, screen } from '@testing-library/react-native';

import { CharacterList } from '@modules/characters/ui/organisms/CharacterList';

import { ThemeProvider } from '@shared/ui/theme/ThemeProvider';

const renderList = (
  props: Partial<React.ComponentProps<typeof CharacterList>> = {}
) => {
  const onRetry = jest.fn();
  render(
    <ThemeProvider>
      <CharacterList
        data={[]}
        loading={false}
        onRetry={onRetry}
        onPressItem={jest.fn()}
        {...props}
      />
    </ThemeProvider>
  );
  return { onRetry };
};

describe('CharacterList - accesibilidad', () => {
  it('announces the loading indicator', () => {
    renderList({ loading: true });

    expect(screen.getByLabelText('Cargando personajes')).toBeTruthy();
  });

  it('announces "Reintentar" as a button', () => {
    const { onRetry } = renderList({ error: 'Falló la carga' });

    fireEvent.press(screen.getByRole('button', { name: 'Reintentar' }));

    expect(onRetry).toHaveBeenCalled();
  });
});
