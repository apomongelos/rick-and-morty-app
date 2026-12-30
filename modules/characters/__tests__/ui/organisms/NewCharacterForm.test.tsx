import React from 'react';

import { fireEvent, render, screen } from '@testing-library/react-native';

import { NewCharacterForm } from '@modules/characters/ui/organisms/NewCharacterForm';

import { ThemeProvider } from '@shared/ui/theme/ThemeProvider';

const renderForm = (
  props: Partial<React.ComponentProps<typeof NewCharacterForm>> = {}
) => {
  const onSubmit = jest.fn();
  render(
    <ThemeProvider>
      <NewCharacterForm onSubmit={onSubmit} {...props} />
    </ThemeProvider>
  );
  return { onSubmit };
};

const submit = () => fireEvent.press(screen.getByText('Crear personaje'));

describe('NewCharacterForm', () => {
  it('does not show validation before the user edits', () => {
    renderForm();

    expect(screen.queryByText(/obligatorio/)).toBeNull();
    // La dimensión siempre muestra su ayuda
    expect(screen.getByText(/Formato: letra, guion y número/)).toBeTruthy();
  });

  it('validates a field when leaving it', () => {
    renderForm();

    fireEvent.changeText(screen.getByLabelText('Nombre'), 'R');
    fireEvent(screen.getByLabelText('Nombre'), 'blur');

    expect(
      screen.getByText('✕ Tiene que tener al menos 2 letras')
    ).toBeTruthy();
    expect(screen.queryByText(/La especie es obligatoria/)).toBeNull();
  });

  it('shows every error and does not submit when empty', () => {
    const { onSubmit } = renderForm();

    submit();

    expect(screen.getByText('✕ El nombre es obligatorio')).toBeTruthy();
    expect(screen.getByText('✕ La especie es obligatoria')).toBeTruthy();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits with warnings', () => {
    const { onSubmit } = renderForm();

    fireEvent.changeText(screen.getByLabelText('Nombre'), 'Squanchy');
    fireEvent.changeText(screen.getByLabelText('Especie'), 'Cat-person');
    submit();

    expect(screen.getByText(/⚠ Especie poco común/)).toBeTruthy();
    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Squanchy',
      species: 'Cat-person',
      dimension: '',
    });
  });

  it('shows validation on mount when asked', () => {
    renderForm({
      initialValues: { name: 'Rick', species: 'Human', dimension: 'C-137' },
      validateOnMount: true,
    });

    expect(screen.getByText('✓ Nombre válido')).toBeTruthy();
    expect(screen.getByText('✓ Especie conocida')).toBeTruthy();
    expect(screen.getByText('✓ Dimensión válida')).toBeTruthy();
  });

  it('disables inputs and the button', () => {
    const { onSubmit } = renderForm({
      initialValues: { name: 'Rick', species: 'Human' },
      disabled: true,
    });

    expect(screen.getByLabelText('Nombre').props.editable).toBe(false);
    submit();
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
