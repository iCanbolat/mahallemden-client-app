import { type ComponentType, type PropsWithChildren } from 'react';
import { Platform, UIManager, type StyleProp, type ViewStyle, View } from 'react-native';

import type { BlurViewProps } from 'expo-blur';
import type { LiquidGlassViewProps } from '@callstack/liquid-glass';

type LiquidGlassRuntime = {
  LiquidGlassView: ComponentType<PropsWithChildren<LiquidGlassViewProps>>;
  isLiquidGlassSupported: boolean;
};

type BlurRuntime = {
  BlurView: ComponentType<PropsWithChildren<BlurViewProps>>;
};

let liquidGlassRuntime: LiquidGlassRuntime | null | undefined;
let blurRuntime: BlurRuntime | null | undefined;

function getLiquidGlassRuntime() {
  if (liquidGlassRuntime !== undefined) {
    return liquidGlassRuntime;
  }

  try {
    const module = require('@callstack/liquid-glass') as {
      LiquidGlassView?: LiquidGlassRuntime['LiquidGlassView'];
      isLiquidGlassSupported?: boolean;
    };

    if (module.LiquidGlassView) {
      liquidGlassRuntime = {
        LiquidGlassView: module.LiquidGlassView,
        isLiquidGlassSupported: Boolean(module.isLiquidGlassSupported),
      };
    } else {
      liquidGlassRuntime = null;
    }
  } catch {
    liquidGlassRuntime = null;
  }

  return liquidGlassRuntime;
}

function isBlurManagerAvailable() {
  if (Platform.OS !== 'ios' && Platform.OS !== 'android') {
    return false;
  }

  if (typeof UIManager.getViewManagerConfig !== 'function') {
    return false;
  }

  return Boolean(UIManager.getViewManagerConfig('ExpoBlurView'));
}

function getBlurRuntime() {
  if (blurRuntime !== undefined) {
    return blurRuntime;
  }

  if (!isBlurManagerAvailable()) {
    blurRuntime = null;
    return blurRuntime;
  }

  try {
    const module = require('expo-blur') as {
      BlurView?: BlurRuntime['BlurView'];
    };

    if (module.BlurView) {
      blurRuntime = {
        BlurView: module.BlurView,
      };
    } else {
      blurRuntime = null;
    }
  } catch {
    blurRuntime = null;
  }

  return blurRuntime;
}

type GlassSurfaceProps = PropsWithChildren<
  Omit<LiquidGlassViewProps, 'children'> & {
    className?: string;
    style?: StyleProp<ViewStyle>;
    fallbackStyle?: StyleProp<ViewStyle>;
    intensity?: number;
  }
>;

const defaultFallbackStyle: ViewStyle = {
  backgroundColor: 'rgba(255,255,255,0.72)',
};

export function GlassSurface({
  children,
  className,
  style,
  fallbackStyle,
  intensity = 36,
  ...glassProps
}: GlassSurfaceProps) {
  const liquidGlass = Platform.OS === 'ios' ? getLiquidGlassRuntime() : null;
  const blur = Platform.OS === 'ios' || Platform.OS === 'android' ? getBlurRuntime() : null;

  if (Platform.OS === 'ios' && liquidGlass?.isLiquidGlassSupported) {
    const LiquidGlassView = liquidGlass.LiquidGlassView;

    return (
      <LiquidGlassView className={className} style={style} {...glassProps}>
        {children}
      </LiquidGlassView>
    );
  }

  if (blur?.BlurView) {
    const BlurView = blur.BlurView;

    return (
      <BlurView
        intensity={intensity}
        tint="light"
        className={className}
        style={[defaultFallbackStyle, style, fallbackStyle]}>
        {children}
      </BlurView>
    );
  }

  return (
    <View className={className} style={[defaultFallbackStyle, style, fallbackStyle]}>
      {children}
    </View>
  );
}

export default GlassSurface;