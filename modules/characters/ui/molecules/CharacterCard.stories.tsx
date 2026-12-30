import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { expect, fn, userEvent } from 'storybook/test';

import { Character, Gender, Status } from '../../domain/Character';
import { CharacterCard } from './CharacterCard';

const rick: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: Status.Alive,
  species: 'Human',
  type: '',
  gender: Gender.Male,
  origin: { name: 'Earth (C-137)', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  episode: [],
  url: '',
  created: '2017-11-04T18:48:46.250Z',
};

const meta = {
  title: 'Characters/CharacterCard',
  component: CharacterCard,
  args: {
    character: rick,
    onPress: fn(),
  },
} satisfies Meta<typeof CharacterCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Alive: Story = {};

export const Dead: Story = {
  args: {
    character: {
      ...rick,
      id: 8,
      name: 'Adjudicator Rick',
      status: Status.Dead,
      image: 'https://rickandmortyapi.com/api/character/avatar/8.jpeg',
    },
  },
};

export const Unknown: Story = {
  args: {
    character: {
      ...rick,
      id: 6,
      name: 'Abadango Cluster Princess',
      status: Status.Unknown,
      species: 'Alien',
      image: 'https://rickandmortyapi.com/api/character/avatar/6.jpeg',
    },
  },
};

/** Prueba de interacción: tocar la card avisa el `id` del personaje. */
export const PressSendsCharacterId: Story = {
  name: 'Interaction: press',
  play: async ({ args, canvas }) => {
    await expect(canvas.getByText('Rick Sanchez')).toBeVisible();
    await expect(canvas.getByLabelText('Status: Alive')).toBeVisible();

    await userEvent.click(canvas.getByText('Rick Sanchez'));

    await expect(args.onPress).toHaveBeenCalledWith(1);
  },
};

/**
 * Texto al 200% (tamaño máximo de accesibilidad del sistema). Verifica que
 * el nombre, la especie y el estado entren completos dentro de la card.
 */
export const LargeText: Story = {
  name: 'Accessibility: large text (200%)',
  globals: { fontScale: 2 },
  args: {
    character: { ...rick, name: 'Rick Sanchez of Dimension C-137' },
  },
  play: async ({ canvas }) => {
    const card = canvas.getByRole('button').getBoundingClientRect();

    for (const text of [/Rick Sanchez/, 'Human', 'Alive']) {
      const box = canvas.getByText(text).getBoundingClientRect();
      await expect(box.top).toBeGreaterThanOrEqual(card.top);
      await expect(box.bottom).toBeLessThanOrEqual(card.bottom);
    }
  },
};
