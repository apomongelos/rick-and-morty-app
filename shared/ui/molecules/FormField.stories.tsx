import React from 'react';

import { View } from 'react-native';

import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { fn } from 'storybook/test';

import { FormField } from './FormField';

const meta = {
  title: 'Molecules/FormField',
  component: FormField,
  args: {
    label: 'Especie',
    placeholder: 'Human',
    onChangeText: fn(),
  },
  parameters: {
    controls: {
      include: [
        'label',
        'message',
        'required',
        'status',
        'disabled',
        'value',
        'placeholder',
      ],
    },
  },
  argTypes: {
    status: {
      control: 'select',
      options: ['default', 'success', 'warning', 'error'],
    },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
    value: { control: 'text' },
    message: { control: 'text' },
  },
} satisfies Meta<typeof FormField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithHelpText: Story = {
  args: { message: 'La especie del personaje, por ejemplo Human o Alien' },
};

export const Required: Story = {
  args: { required: true },
};

export const Success: Story = {
  args: { status: 'success', value: 'Human', message: 'Especie conocida' },
};

export const Warning: Story = {
  args: {
    status: 'warning',
    value: 'Gromflomite',
    message: 'Especie poco común en el multiverso. Revisá que esté bien.',
  },
};

export const ErrorState: Story = {
  name: 'Error',
  args: {
    status: 'error',
    value: '',
    required: true,
    message: 'La especie es obligatoria',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    value: 'Human',
    message: 'No se puede cambiar una vez creado',
  },
};

/** Todos los estados juntos, para comparar. */
export const AllStates: Story = {
  render: args => (
    <View style={{ gap: 20 }}>
      <FormField
        {...args}
        label="Default"
        message="Texto de ayuda"
        status="default"
      />
      <FormField
        {...args}
        label="Success"
        value="Human"
        message="Especie conocida"
        status="success"
      />
      <FormField
        {...args}
        label="Warning"
        value="Gromflomite"
        message="Especie poco común en el multiverso"
        status="warning"
      />
      <FormField
        {...args}
        label="Error"
        value=""
        message="La especie es obligatoria"
        status="error"
        required
      />
      <FormField
        {...args}
        label="Disabled"
        value="Human"
        message="No se puede cambiar"
        disabled
      />
    </View>
  ),
};
