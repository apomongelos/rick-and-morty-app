import React from 'react';

import { View } from 'react-native';

import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { expect, fn, userEvent } from 'storybook/test';

import { AppInput } from './AppInput';

const meta = {
  title: 'Atoms/AppInput',
  component: AppInput,
  args: {
    placeholder: 'Rick Sanchez',
    accessibilityLabel: 'Nombre',
    onChangeText: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
  parameters: {
    // AppInput hereda todas las props de TextInput: se muestran las principales
    controls: {
      include: [
        'status',
        'disabled',
        'value',
        'placeholder',
        'onChangeText',
        'style',
      ],
    },
  },
  argTypes: {
    status: {
      control: 'select',
      options: ['default', 'success', 'warning', 'error'],
    },
    disabled: { control: 'boolean' },
    value: { control: 'text' },
    placeholder: { control: 'text' },
  },
} satisfies Meta<typeof AppInput>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Filled: Story = { args: { value: 'Morty Smith' } };

export const Success: Story = {
  args: { status: 'success', value: 'Morty Smith' },
};

export const Warning: Story = {
  args: { status: 'warning', value: 'Gromflomite' },
};

export const ErrorState: Story = {
  name: 'Error',
  args: { status: 'error', value: 'M' },
};

export const Disabled: Story = {
  args: { disabled: true, value: 'Birdperson' },
};

export const AllStates: Story = {
  render: args => (
    <View style={{ gap: 12 }}>
      <AppInput {...args} accessibilityLabel="Default" />
      <AppInput
        {...args}
        accessibilityLabel="Success"
        status="success"
        value="Morty Smith"
      />
      <AppInput
        {...args}
        accessibilityLabel="Warning"
        status="warning"
        value="Gromflomite"
      />
      <AppInput {...args} accessibilityLabel="Error" status="error" value="M" />
      <AppInput
        {...args}
        accessibilityLabel="Disabled"
        disabled
        value="Birdperson"
      />
    </View>
  ),
};

/** Prueba de interacción: foco (borde azul), escritura y salida del campo. */
export const TypingInteraction: Story = {
  name: 'Interaction: typing',
  play: async ({ args, canvas, step }) => {
    const input = canvas.getByLabelText('Nombre');

    await step('Foco: el borde se resalta', async () => {
      await userEvent.click(input);
      await expect(args.onFocus).toHaveBeenCalled();
    });

    await step('Escribir un nombre', async () => {
      await userEvent.type(input, 'Squanchy', { delay: 60 });
      await expect(args.onChangeText).toHaveBeenLastCalledWith('Squanchy');
    });

    await step('Salir del campo', async () => {
      await userEvent.tab();
      await expect(args.onBlur).toHaveBeenCalled();
    });
  },
};

/** Prueba de interacción: un campo deshabilitado no se puede editar. */
export const DisabledInteraction: Story = {
  name: 'Interaction: disabled',
  args: { disabled: true, value: 'Birdperson' },
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText('Nombre');

    await userEvent.type(input, 'xyz');

    await expect(input).toHaveValue('Birdperson');
    await expect(args.onChangeText).not.toHaveBeenCalled();
  },
};
