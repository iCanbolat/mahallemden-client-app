import { type ComponentProps } from 'react';

import { IconSymbol } from '@/components/ui/icon-symbol';
import { iconRegistry, type IconKey } from '@/design/icons/registry';

type AppIconProps = Omit<ComponentProps<typeof IconSymbol>, 'name'> & {
  name: IconKey;
};

export function AppIcon({ name, ...rest }: AppIconProps) {
  return <IconSymbol name={iconRegistry[name]} {...rest} />;
}

export default AppIcon;