import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { DetailItem } from './DetailItem';

const meta = {
  title: 'Molecules/DetailItem',
  component: DetailItem,
  args: {
    label: 'Species',
    value: 'Human',
  },
} satisfies Meta<typeof DetailItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongValue: Story = {
  args: {
    label: 'Origin',
    value: 'Earth (Replacement Dimension), a very long value to check wrapping',
  },
};
