import { type PropsWithChildren } from 'react';
import { Text as RNText, type TextProps } from 'react-native';

type TextVariant = 'display' | 'title' | 'body' | 'label' | 'caption';

const variantClasses: Record<TextVariant, string> = {
  display: 'font-display text-3xl text-ink',
  title: 'font-display text-2xl text-ink',
  body: 'font-sans text-base text-ink',
  label: 'font-label text-sm text-ink',
  caption: 'font-sans text-xs text-ink-soft',
};

type AppTextProps = PropsWithChildren<
  TextProps & {
    variant?: TextVariant;
    className?: string;
  }
>;

export function Text({ variant = 'body', className, children, ...rest }: AppTextProps) {
  const mergedClassName = `${variantClasses[variant]}${className ? ` ${className}` : ''}`;

  return (
    <RNText className={mergedClassName} {...rest}>
      {children}
    </RNText>
  );
}

export default Text;