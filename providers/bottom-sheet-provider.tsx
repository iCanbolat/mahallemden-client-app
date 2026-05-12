import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { PropsWithChildren } from 'react';

export function AppBottomSheetProvider({ children }: PropsWithChildren) {
  return <BottomSheetModalProvider>{children}</BottomSheetModalProvider>;
}