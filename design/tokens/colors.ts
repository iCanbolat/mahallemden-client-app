import rawTokens from './mahallemden.tokens.json';

export const colors = rawTokens.colors;
export const semantic = rawTokens.semantic;

export type ColorTokens = typeof colors;
export type SemanticColors = typeof semantic;
export type SemanticColorMode = keyof SemanticColors;