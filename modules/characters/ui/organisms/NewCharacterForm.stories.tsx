import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { expect, fn, userEvent } from 'storybook/test';

import { NewCharacterForm } from './NewCharacterForm';

const meta = {
  title: 'Characters/NewCharacterForm',
  component: NewCharacterForm,
  args: {
    onSubmit: fn(),
  },
} satisfies Meta<typeof NewCharacterForm>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Formulario vacío: la validación aparece al salir de cada campo. */
export const Empty: Story = {};

/** Un campo de cada estado: error, advertencia y éxito. */
export const MixedStates: Story = {
  args: {
    initialValues: { name: 'R', species: 'Gromflomite', dimension: 'C-137' },
    validateOnMount: true,
  },
};

export const Valid: Story = {
  args: {
    initialValues: {
      name: 'Rick Sanchez',
      species: 'Human',
      dimension: 'C-137',
    },
    validateOnMount: true,
  },
};

export const Disabled: Story = {
  args: {
    initialValues: { name: 'Rick Sanchez', species: 'Human' },
    disabled: true,
  },
};

/** Prueba de interacción: enviar vacío muestra los errores y no envía. */
export const SubmitEmptyShowsErrors: Story = {
  name: 'Interaction: submit empty',
  play: async ({ args, canvas }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Crear personaje' })
    );

    await expect(
      canvas.getByText('El nombre es obligatorio', { exact: false })
    ).toBeVisible();
    await expect(
      canvas.getByText('La especie es obligatoria', { exact: false })
    ).toBeVisible();
    await expect(args.onSubmit).not.toHaveBeenCalled();
  },
};

/**
 * Prueba de interacción: completar el formulario paso a paso, pasando por un
 * error, una advertencia y finalmente un envío correcto.
 */
export const FillAndSubmit: Story = {
  name: 'Interaction: fill and submit',
  play: async ({ args, canvas, step }) => {
    const name = canvas.getByLabelText('Nombre');
    const species = canvas.getByLabelText('Especie');
    const dimension = canvas.getByLabelText('Dimensión');

    await step('Nombre muy corto: error', async () => {
      await userEvent.type(name, 'M', { delay: 60 });
      await userEvent.tab();
      await expect(
        canvas.getByText('Tiene que tener al menos 2 letras', { exact: false })
      ).toBeVisible();
    });

    await step('Corregir el nombre: éxito', async () => {
      await userEvent.type(name, 'orty Smith', { delay: 60 });
      await expect(
        canvas.getByText('Nombre válido', { exact: false })
      ).toBeVisible();
    });

    await step('Especie poco común: advertencia (no bloquea)', async () => {
      await userEvent.type(species, 'Gazorpian', { delay: 60 });
      await userEvent.tab();
      await expect(
        canvas.getByText('Especie poco común', { exact: false })
      ).toBeVisible();
    });

    await step('Dimensión con formato válido', async () => {
      await userEvent.type(dimension, 'C-137', { delay: 60 });
      await userEvent.tab();
      await expect(
        canvas.getByText('Dimensión válida', { exact: false })
      ).toBeVisible();
    });

    await step('Enviar', async () => {
      await userEvent.click(
        canvas.getByRole('button', { name: 'Crear personaje' })
      );
      await expect(args.onSubmit).toHaveBeenCalledWith({
        name: 'Morty Smith',
        species: 'Gazorpian',
        dimension: 'C-137',
      });
    });
  },
};
