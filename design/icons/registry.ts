export const iconRegistry = {
  home: 'house.fill',
  explore: 'paperplane.fill',
  orders: 'list.bullet.rectangle.portrait.fill',
  profile: 'person.crop.circle.fill',
  code: 'chevron.left.forwardslash.chevron.right',
  chevronRight: 'chevron.right',
} as const;

export type IconKey = keyof typeof iconRegistry;
export type IconSymbolName = (typeof iconRegistry)[IconKey];