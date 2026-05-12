import 'react-native-reanimated';
import '../global.css';

import { RootStackNavigator, unstableSettings } from '@/navigation/root-stack';
import { AppProviders } from '@/providers/app-providers';

export const unstable_settings = unstableSettings;

export default function RootLayout() {
  return (
    <AppProviders>
      <RootStackNavigator />
    </AppProviders>
  );
}
