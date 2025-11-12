export const typography = {
  fonts: {
    heading: 'Poppins_600SemiBold',
    subheading: 'Poppins_500Medium',
    body: 'Inter_400Regular',
    bodyStrong: 'Inter_600SemiBold',
    caption: 'Inter_400Regular',
  },
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 32,
  },
  lineHeights: {
    tight: 1.2,
    cozy: 1.4,
    relaxed: 1.6,
  },
} as const;

export type TypographyToken = keyof typeof typography;
