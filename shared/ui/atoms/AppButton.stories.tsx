import React from 'react';

import { View } from 'react-native';

import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { expect, fn, userEvent, waitFor } from 'storybook/test';

import { figmaDesign } from '../../../.storybook/figma';

import { AppButton } from './AppButton';

const meta = {
  title: 'Atoms/AppButton',
  component: AppButton,
  args: {
    title: 'Open portal',
    onPress: fn(),
  },
  parameters: {
    // AppButton hereda todas las props de Pressable: en Controls y en la
    // tabla de Docs se muestran solo las que importan para usarlo.
    controls: { include: ['title', 'variant', 'disabled', 'onPress', 'style'] },
    // Panel "Design": frame del botón en Figma
    ...figmaDesign(
      'https://www.figma.com/design/tGBtstnzYzR0CgC2LlajOH/RM-Design-System?node-id=1-2'
    ),
  },
  argTypes: {
    disabled: { control: 'boolean' },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'warning', 'error'],
    },
  },
} satisfies Meta<typeof AppButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: 'primary', disabled: true },
};

export const Secondary: Story = { args: { variant: 'secondary' } };

export const Warning: Story = { args: { variant: 'warning' } };

export const ErrorVariant: Story = {
  name: 'Error',
  args: { variant: 'error' },
};

export const AllVariants: Story = {
  render: args => (
    <View style={{ gap: 12 }}>
      <AppButton {...args} variant="primary" title="Primary" />
      <AppButton {...args} variant="secondary" title="Secondary" />
      <AppButton {...args} variant="warning" title="Warning" />
      <AppButton {...args} variant="error" title="Error" />
    </View>
  ),
};

// Pausa para que el estado presionado se vea en la demo (un click automático
// dura milisegundos y no se llega a ver).
const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Prueba de interacción: Storybook mantiene presionado el botón, lo suelta y
 * verifica que se llamó `onPress`. Los pasos se ven en el panel Interactions
 * (se pueden repetir paso a paso) y corre como test con
 * `npm run test:storybook`.
 */
export const PressCallsOnPress: Story = {
  name: 'Interaction: press',
  play: async ({ args, canvas, step }) => {
    // Una sola instancia: recuerda que el botón quedó presionado entre pasos
    const user = userEvent.setup();
    const button = canvas.getByRole('button', { name: 'Open portal' });

    await step(
      'Mantener presionado: el botón se achica y se oscurece',
      async () => {
        await user.pointer({ keys: '[MouseLeft>]', target: button });
        await waitFor(() => expect(button).toHaveStyle({ opacity: '0.8' }));
        await wait(600);
      }
    );

    await step('Soltar: se dispara onPress', async () => {
      await user.pointer({ keys: '[/MouseLeft]', target: button });
      await expect(args.onPress).toHaveBeenCalledTimes(1);
      await expect(button).toHaveStyle({ opacity: '1' });
    });
  },
};

/** Prueba de interacción: un botón deshabilitado no dispara `onPress`. */
export const DisabledDoesNotPress: Story = {
  name: 'Interaction: disabled',
  args: { disabled: true },
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole('button', { name: 'Open portal' });
    await expect(button).toHaveAttribute('aria-disabled', 'true');

    // El botón deshabilitado bloquea el puntero (pointer-events: none):
    // se fuerza el click para verificar que igual no dispara onPress.
    await userEvent.setup({ pointerEventsCheck: 0 }).click(button);

    await expect(args.onPress).not.toHaveBeenCalled();
  },
};
