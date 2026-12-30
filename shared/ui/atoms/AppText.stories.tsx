import React from 'react';

import { View } from 'react-native';

import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import type { TypographyVariant } from '../theme/typography';
import { AppText } from './AppText';

const variants: TypographyVariant[] = [
  'displayLarge',
  'displayMedium',
  'displaySmall',
  'headlineLarge',
  'headlineMedium',
  'headlineSmall',
  'titleLarge',
  'titleMedium',
  'titleSmall',
  'labelLarge',
  'labelMedium',
  'labelSmall',
  'bodyLarge',
  'bodyMedium',
  'bodySmall',
];

const meta = {
  title: 'Atoms/AppText',
  component: AppText,
  args: {
    children: 'Wubba Lubba Dub Dub!',
    variant: 'bodyMedium',
  },
  argTypes: {
    variant: { control: 'select', options: variants },
    color: { control: 'color' },
  },
} satisfies Meta<typeof AppText>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: () => (
    <View style={{ gap: 8 }}>
      {variants.map(variant => (
        <AppText key={variant} variant={variant}>
          {variant}
        </AppText>
      ))}
    </View>
  ),
};
