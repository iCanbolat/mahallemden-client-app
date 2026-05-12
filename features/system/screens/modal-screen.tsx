import { type Href, Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { GlassSurface } from '@/design/components';

export default function ModalScreen() {
  return (
    <ThemedView style={styles.container}>
      <GlassSurface
        className="w-full max-w-md rounded-brand border border-border-subtle px-content-lg py-content-xl"
        effect="regular"
        interactive>
        <ThemedText type="title">This is a modal</ThemedText>
        <Link href={'/(tabs)' as Href} dismissTo style={styles.link}>
          <ThemedText type="link">Go to home screen</ThemedText>
        </Link>
      </GlassSurface>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});