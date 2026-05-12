import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';

import type { OnboardingAddressInput, OnboardingPreferencesInput } from '@/api/contracts/auth';

type OnboardingState = {
  hasStarted: boolean;
  hasCompleted: boolean;
  selectedInterests: string[];
  district: string;
  neighborhood: string;
  addressLine: string;
  serviceAreaSupported: boolean | null;
  startOnboarding: () => void;
  setPreferences: (payload: OnboardingPreferencesInput) => void;
  setAddress: (payload: OnboardingAddressInput) => void;
  setServiceAreaSupported: (value: boolean | null) => void;
  completeOnboarding: () => void;
  skipOnboarding: () => void;
  resetOnboarding: () => void;
};

const initialState = {
  hasStarted: false,
  hasCompleted: false,
  selectedInterests: [],
  district: '',
  neighborhood: '',
  addressLine: '',
  serviceAreaSupported: null,
};

const onboardingMemoryStorage = new Map<string, string>();
let hasWarnedOnboardingStorageFallback = false;

function warnOnboardingStorageFallback(error: unknown) {
  if (!hasWarnedOnboardingStorageFallback && __DEV__) {
    console.warn('[onboarding] AsyncStorage unavailable. Using in-memory fallback.', error);
  }

  hasWarnedOnboardingStorageFallback = true;
}

const safeOnboardingStorage: StateStorage = {
  getItem: async (name) => {
    try {
      return await AsyncStorage.getItem(name);
    } catch (error) {
      warnOnboardingStorageFallback(error);
      return onboardingMemoryStorage.get(name) ?? null;
    }
  },
  setItem: async (name, value) => {
    try {
      await AsyncStorage.setItem(name, value);
    } catch (error) {
      warnOnboardingStorageFallback(error);
      onboardingMemoryStorage.set(name, value);
    }
  },
  removeItem: async (name) => {
    try {
      await AsyncStorage.removeItem(name);
    } catch (error) {
      warnOnboardingStorageFallback(error);
      onboardingMemoryStorage.delete(name);
    }
  },
};

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      ...initialState,
      startOnboarding: () => set({ hasStarted: true }),
      setPreferences: (payload) =>
        set({
          hasStarted: true,
          selectedInterests: payload.interests,
        }),
      setAddress: (payload) =>
        set({
          hasStarted: true,
          district: payload.district,
          neighborhood: payload.neighborhood,
          addressLine: payload.addressLine,
        }),
      setServiceAreaSupported: (value) => set({ serviceAreaSupported: value }),
      completeOnboarding: () => set({ hasCompleted: true, hasStarted: true }),
      skipOnboarding: () => set({ hasCompleted: true, hasStarted: true }),
      resetOnboarding: () => set({ ...initialState }),
    }),
    {
      name: 'mahallemden-onboarding-v1',
      storage: createJSONStorage(() => safeOnboardingStorage),
      partialize: (state) => ({
        hasStarted: state.hasStarted,
        hasCompleted: state.hasCompleted,
        selectedInterests: state.selectedInterests,
        district: state.district,
        neighborhood: state.neighborhood,
        addressLine: state.addressLine,
        serviceAreaSupported: state.serviceAreaSupported,
      }),
    }
  )
);
