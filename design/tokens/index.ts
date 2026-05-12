import rawTokens from './mahallemden.tokens.json';
import { colors } from '@/design/tokens/colors';
import { radius } from '@/design/tokens/radius';
import { spacing } from '@/design/tokens/spacing';
import { typography } from '@/design/tokens/typography';

export const designTokens = rawTokens;
export const stitchDesignSystem = rawTokens.meta;
export const colorTokens = colors;
export const semanticColors = rawTokens.semantic;
export const spacingTokens = spacing;
export const radiusTokens = radius;
export const typographyTokens = typography;

export type DesignTokens = typeof rawTokens;
export type AppThemeMode = keyof typeof semanticColors;