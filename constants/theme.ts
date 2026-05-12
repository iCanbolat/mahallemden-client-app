import { Platform } from 'react-native';
import {
  designTokens,
  radiusTokens,
  semanticColors,
  spacingTokens,
  stitchDesignSystem,
  typographyTokens,
} from '@/design/tokens';

const fallbackSans = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const fallbackMono =
  "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace";

export const DesignTokens = designTokens;
export const StitchDesignSystem = stitchDesignSystem;
export const Colors = semanticColors;
export const Spacing = spacingTokens;
export const Radius = radiusTokens;
export const Typography = typographyTokens.scale;

const bodyFont = typographyTokens.fontFamily.body;
const headlineFont = typographyTokens.fontFamily.headline;
const labelFont = typographyTokens.fontFamily.label;

export const Fonts =
  Platform.select({
    ios: {
      sans: bodyFont,
      serif: 'ui-serif',
      rounded: headlineFont,
      mono: 'ui-monospace',
      display: headlineFont,
      label: labelFont,
    },
    default: {
      sans: bodyFont,
      serif: 'serif',
      rounded: headlineFont,
      mono: 'monospace',
      display: headlineFont,
      label: labelFont,
    },
    web: {
      sans: `'${bodyFont}', ${fallbackSans}`,
      serif: "Georgia, 'Times New Roman', serif",
      rounded: `'${headlineFont}', ${fallbackSans}`,
      mono: fallbackMono,
      display: `'${headlineFont}', ${fallbackSans}`,
      label: `'${labelFont}', ${fallbackSans}`,
    },
  }) ?? {
    sans: bodyFont,
    serif: 'serif',
    rounded: headlineFont,
    mono: 'monospace',
    display: headlineFont,
    label: labelFont,
  };
