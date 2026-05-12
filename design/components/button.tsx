import { ActivityIndicator, Pressable, type PressableProps } from 'react-native';

import { Text } from '@/design/components/text';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

const containerClasses: Record<ButtonVariant, string> = {
  primary: 'bg-brand-500 border border-brand-500',
  secondary: 'bg-surface-raised border border-border-subtle',
  ghost: 'bg-transparent border border-transparent',
};

const labelClasses: Record<ButtonVariant, string> = {
  primary: 'text-white',
  secondary: 'text-ink',
  ghost: 'text-brand-600',
};

type ButtonProps = PressableProps & {
  label: string;
  isLoading?: boolean;
  variant?: ButtonVariant;
  className?: string;
};

export function Button({
  label,
  isLoading = false,
  variant = 'primary',
  disabled,
  className,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || isLoading;
  const mergedClassName = [
    'items-center justify-center rounded-pill px-content-lg py-content-md',
    containerClasses[variant],
    isDisabled ? 'opacity-60' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Pressable className={mergedClassName} disabled={isDisabled} {...rest}>
      {isLoading ? (
        <ActivityIndicator color={variant === 'primary' ? '#FFFFFF' : '#1F1A17'} />
      ) : (
        <Text variant="label" className={labelClasses[variant]}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}

export default Button;