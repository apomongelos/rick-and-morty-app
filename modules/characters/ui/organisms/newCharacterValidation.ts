import type { InputStatus } from '@shared/ui/atoms/AppInput';

export type NewCharacterValues = {
  name: string;
  species: string;
  dimension: string;
};

export type FieldValidation = {
  status: InputStatus;
  message?: string;
};

export type NewCharacterValidation = Record<
  keyof NewCharacterValues,
  FieldValidation
>;

export const KNOWN_SPECIES = ['Human', 'Alien', 'Humanoid', 'Robot'];

const DIMENSION_PATTERN = /^[A-Z]-\d{2,4}$/i;

export const DIMENSION_HINT =
  'Opcional. Formato: letra, guion y número (C-137)';

export const validateName = (name: string): FieldValidation => {
  const value = name.trim();
  if (!value) return { status: 'error', message: 'El nombre es obligatorio' };
  if (value.length < 2) {
    return { status: 'error', message: 'Tiene que tener al menos 2 letras' };
  }
  return { status: 'success', message: 'Nombre válido' };
};

/** Una especie fuera de la lista no bloquea el envío: es una advertencia. */
export const validateSpecies = (species: string): FieldValidation => {
  const value = species.trim();
  if (!value) return { status: 'error', message: 'La especie es obligatoria' };
  const known = KNOWN_SPECIES.some(
    s => s.toLowerCase() === value.toLowerCase()
  );
  if (!known) {
    return {
      status: 'warning',
      message: 'Especie poco común en el multiverso. Revisá que esté bien.',
    };
  }
  return { status: 'success', message: 'Especie conocida' };
};

export const validateDimension = (dimension: string): FieldValidation => {
  const value = dimension.trim();
  if (!value) return { status: 'default', message: DIMENSION_HINT };
  if (!DIMENSION_PATTERN.test(value)) {
    return { status: 'error', message: 'Formato inválido. Ejemplo: C-137' };
  }
  return { status: 'success', message: 'Dimensión válida' };
};

export const validateNewCharacter = (
  values: NewCharacterValues
): NewCharacterValidation => ({
  name: validateName(values.name),
  species: validateSpecies(values.species),
  dimension: validateDimension(values.dimension),
});

/** Solo los errores bloquean el envío; las advertencias no. */
export const hasErrors = (validation: NewCharacterValidation): boolean =>
  Object.values(validation).some(field => field.status === 'error');
