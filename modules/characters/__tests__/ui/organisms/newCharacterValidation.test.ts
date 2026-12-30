import {
  DIMENSION_HINT,
  hasErrors,
  validateDimension,
  validateName,
  validateNewCharacter,
  validateSpecies,
} from '@modules/characters/ui/organisms/newCharacterValidation';

describe('validateName', () => {
  it.each([
    ['', 'error', 'El nombre es obligatorio'],
    ['   ', 'error', 'El nombre es obligatorio'],
    ['R', 'error', 'Tiene que tener al menos 2 letras'],
    ['Rick', 'success', 'Nombre válido'],
  ])('"%s" → %s', (value, status, message) => {
    expect(validateName(value)).toEqual({ status, message });
  });
});

describe('validateSpecies', () => {
  it('requires a value', () => {
    expect(validateSpecies('').status).toBe('error');
  });

  it('accepts known species, ignoring case', () => {
    expect(validateSpecies('human').status).toBe('success');
    expect(validateSpecies('Alien').status).toBe('success');
  });

  it('warns about unknown species', () => {
    expect(validateSpecies('Gromflomite').status).toBe('warning');
  });
});

describe('validateDimension', () => {
  it('is optional: empty shows the hint', () => {
    expect(validateDimension('')).toEqual({
      status: 'default',
      message: DIMENSION_HINT,
    });
  });

  it.each(['C-137', 'j-19', 'D-9999'])('accepts "%s"', value => {
    expect(validateDimension(value).status).toBe('success');
  });

  it.each(['C137', '137', 'CC-137', 'C-1'])('rejects "%s"', value => {
    expect(validateDimension(value).status).toBe('error');
  });
});

describe('validateNewCharacter / hasErrors', () => {
  it('blocks submit when any field has an error', () => {
    const result = validateNewCharacter({
      name: '',
      species: 'Human',
      dimension: '',
    });

    expect(result.name.status).toBe('error');
    expect(hasErrors(result)).toBe(true);
  });

  it('does not block submit on warnings', () => {
    const result = validateNewCharacter({
      name: 'Squanchy',
      species: 'Cat-person',
      dimension: '',
    });

    expect(result.species.status).toBe('warning');
    expect(hasErrors(result)).toBe(false);
  });
});
