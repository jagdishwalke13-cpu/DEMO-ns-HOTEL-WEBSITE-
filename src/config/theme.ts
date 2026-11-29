export const BRAND_COLORS = {
  primaryBlack: "#080808",
  secondaryCharcoal: "#252525",
  champagneGold: "#C69A43",
  lightGold: "#E3C477",
  warmWhite: "#F5F1E8",
  pureWhite: "#FFFFFF",
} as const;

export const BREAKPOINTS = {
  mobileMax: 767,
  tabletMin: 768,
  desktopMin: 1024,
  wideMin: 1280,
} as const;

export const HERO_MEDIA_QUERY = `(min-width: ${BREAKPOINTS.tabletMin}px)`;
