import React from 'react';

import { StyleSheet } from 'react-native';
import * as ReactNative from 'react-native';

import { fireEvent, render, screen } from '@testing-library/react-native';

import { Gender, Status } from '@modules/characters/domain/Character';
import {
  CharacterCard,
  getCharacterRowHeight,
} from '@modules/characters/ui/molecules/CharacterCard';

import { ThemeProvider } from '@shared/ui/theme/ThemeProvider';
import { defaultTypography } from '@shared/ui/theme/typography';

const rick = {
  id: 1,
  name: 'Rick Sanchez',
  status: Status.Alive,
  species: 'Human',
  type: '',
  gender: Gender.Male,
  origin: { name: 'Earth (C-137)', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: 'https://example.com/rick.jpeg',
  episode: [],
  url: '',
  created: '2017-11-04T18:48:46.250Z',
};

describe('getCharacterRowHeight', () => {
  it('keeps the original 88px row at normal text size', () => {
    expect(getCharacterRowHeight(defaultTypography, 1)).toBe(88);
  });

  it('grows with the system text size', () => {
    // (24 + 20 + 16) * 2 + 4 de márgenes + 24 de padding
    expect(getCharacterRowHeight(defaultTypography, 2)).toBe(148);
  });

  it('never gets shorter than the avatar', () => {
    expect(getCharacterRowHeight(defaultTypography, 0.5)).toBe(88);
  });
});

describe('CharacterCard', () => {
  const renderCard = () => {
    const onPress = jest.fn();
    render(
      <ThemeProvider>
        <CharacterCard character={rick} onPress={onPress} />
      </ThemeProvider>
    );
    return { onPress };
  };

  afterEach(() => jest.restoreAllMocks());

  it('is announced as a button with name, species and status', () => {
    const { onPress } = renderCard();

    const card = screen.getByRole('button', {
      name: 'Rick Sanchez, Human, Alive',
    });
    expect(card.props.accessibilityHint).toBe('Abre el detalle del personaje');

    fireEvent.press(card);
    expect(onPress).toHaveBeenCalledWith(1);
  });

  it('uses the row height for the current system text size', () => {
    jest.spyOn(ReactNative, 'useWindowDimensions').mockReturnValue({
      width: 400,
      height: 800,
      scale: 2,
      fontScale: 2,
    });

    renderCard();

    const style = StyleSheet.flatten(screen.getByRole('button').props.style);
    expect(style.height).toBe(148);
  });

  it('keeps each text on one line', () => {
    renderCard();

    expect(screen.getByText('Rick Sanchez').props.numberOfLines).toBe(1);
    expect(screen.getByText('Human').props.numberOfLines).toBe(1);
    expect(screen.getByText('Alive').props.numberOfLines).toBe(1);
  });
});
