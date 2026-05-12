import { type PropsWithChildren } from 'react';
import { type ViewProps, View } from 'react-native';

type BoxProps = PropsWithChildren<
  ViewProps & {
    className?: string;
  }
>;

export function Box({ className, children, ...rest }: BoxProps) {
  return (
    <View className={className} {...rest}>
      {children}
    </View>
  );
}

export default Box;