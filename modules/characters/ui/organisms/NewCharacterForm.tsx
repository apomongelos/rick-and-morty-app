import React, { useMemo, useState } from 'react';

import { StyleSheet, View } from 'react-native';

import { AppButton } from '@shared/ui/atoms/AppButton';
import { AppText } from '@shared/ui/atoms/AppText';
import { FormField } from '@shared/ui/molecules/FormField';

import {
  DIMENSION_HINT,
  hasErrors,
  NewCharacterValues,
  validateNewCharacter,
} from './newCharacterValidation';

type Field = keyof NewCharacterValues;

const emptyValues: NewCharacterValues = {
  name: '',
  species: '',
  dimension: '',
};
const noneTouched: Record<Field, boolean> = {
  name: false,
  species: false,
  dimension: false,
};
const allTouched: Record<Field, boolean> = {
  name: true,
  species: true,
  dimension: true,
};

type Props = {
  /** Se llama con los valores cuando el formulario no tiene errores. */
  onSubmit: (values: NewCharacterValues) => void;
  /** Valores iniciales de los campos. */
  initialValues?: Partial<NewCharacterValues>;
  /** Muestra la validación desde el inicio, sin esperar a que se edite. */
  validateOnMount?: boolean;
  /** Deshabilita todos los campos y el botón (por ejemplo, mientras se envía). */
  disabled?: boolean;
};

/**
 * Formulario de ejemplo para crear un personaje. Muestra los estados de
 * `FormField`: cada campo se valida al salir de él (o al enviar):
 * error bloquea el envío, advertencia no.
 *
 * **Accesibilidad:** se valida al salir del campo, no mientras se escribe,
 * para no interrumpir al lector de pantalla en cada letra. El botón de enviar
 * siempre está habilitado: si hay errores los muestra todos, en vez de quedar
 * deshabilitado sin explicar por qué.
 */
export const NewCharacterForm: React.FC<Props> = ({
  onSubmit,
  initialValues,
  validateOnMount = false,
  disabled = false,
}) => {
  const [values, setValues] = useState<NewCharacterValues>({
    ...emptyValues,
    ...initialValues,
  });
  const [touched, setTouched] = useState(
    validateOnMount ? allTouched : noneTouched
  );

  const validation = useMemo(() => validateNewCharacter(values), [values]);

  const fieldProps = (field: Field) => {
    const result = validation[field];
    const show = touched[field];
    return {
      value: values[field],
      disabled,
      onChangeText: (text: string) =>
        setValues(prev => ({ ...prev, [field]: text })),
      onBlur: () => setTouched(prev => ({ ...prev, [field]: true })),
      status: show ? result.status : 'default',
      message: show ? result.message : undefined,
    } as const;
  };

  const handleSubmit = () => {
    setTouched(allTouched);
    if (!hasErrors(validation)) onSubmit(values);
  };

  const dimension = fieldProps('dimension');

  return (
    <View style={styles.form}>
      <AppText variant="titleLarge">Nuevo personaje</AppText>

      <FormField
        label="Nombre"
        required
        placeholder="Rick Sanchez"
        {...fieldProps('name')}
      />
      <FormField
        label="Especie"
        required
        placeholder="Human"
        {...fieldProps('species')}
      />
      <FormField
        label="Dimensión"
        placeholder="C-137"
        autoCapitalize="characters"
        {...dimension}
        message={dimension.message ?? DIMENSION_HINT}
      />

      <AppButton
        title="Crear personaje"
        onPress={handleSubmit}
        disabled={disabled}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  form: {
    gap: 16,
  },
});
