import { forwardRef } from 'react';
import { TextInput, type TextInputProps, View } from 'react-native';

import { Text } from '@/design/components/text';

type InputProps = TextInputProps & {
  label?: string;
  helperText?: string;
  errorText?: string;
  className?: string;
  inputClassName?: string;
};

export const Input = forwardRef<TextInput, InputProps>(function Input(
  { label, helperText, errorText, className, inputClassName, ...rest },
  ref
) {
  const hasError = Boolean(errorText);

  return (
    <View className={className}>
      {label ? (
        <Text variant="caption" className="mb-content-xs text-ink-soft">
          {label}
        </Text>
      ) : null}

      <TextInput
        ref={ref}
        className={[
          'rounded-brand border bg-surface-raised px-content-md py-content-sm text-base text-ink',
          hasError ? 'border-feedback-danger' : 'border-border-subtle',
          inputClassName ?? '',
        ]
          .filter(Boolean)
          .join(' ')}
        placeholderTextColor="#8C817A"
        {...rest}
      />

      {errorText ? (
        <Text variant="caption" className="mt-content-xs text-feedback-danger">
          {errorText}
        </Text>
      ) : helperText ? (
        <Text variant="caption" className="mt-content-xs text-ink-soft">
          {helperText}
        </Text>
      ) : null}
    </View>
  );
});

export default Input;