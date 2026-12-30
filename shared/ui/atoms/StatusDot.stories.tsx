import React from 'react';

import { View } from 'react-native';

import type { Meta, StoryObj } from '@storybook/react-native-web-vite';

import { AppText } from './AppText';
import { StatusDot } from './StatusDot';

const meta = {
  title: 'Atoms/StatusDot',
  component: StatusDot,
  args: {
    status: 'Alive',
    size: 12,
  },
  argTypes: {
    status: { control: 'select', options: ['Alive', 'Dead', 'unknown'] },
    size: { control: { type: 'range', min: 8, max: 48, step: 2 } },
  },
} satisfies Meta<typeof StatusDot>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Alive: Story = {};

export const Dead: Story = { args: { status: 'Dead' } };

export const Unknown: Story = { args: { status: 'unknown' } };

export const AllStatuses: Story = {
  render: args => (
    <View style={{ gap: 12 }}>
      {['Alive', 'Dead', 'unknown'].map(status => (
        <View
          key={status}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}
        >
          <StatusDot {...args} status={status} />
          <AppText>{status}</AppText>
        </View>
      ))}
    </View>
  ),
};
