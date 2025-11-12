import React from 'react';
import {
  StyleProp,
  Text as RNText,
  TextProps as RNTextProps,
  TextStyle,
} from 'react-native';

import { theme } from '../../theme';

type TextVariant = 'heading' | 'subheading' | 'body' | 'bodyStrong' | 'caption';

type ThemedTextProps = RNTextProps & {
  color?: keyof typeof theme.colors;
  style?: StyleProp<TextStyle>;
  variant?: TextVariant;
};

const variantMapping: Record<TextVariant, TextStyle> = {
  heading: {
    fontFamily: theme.typography.fonts.heading,
    fontSize: theme.typography.sizes.xl,
    lineHeight: theme.typography.sizes.xl * theme.typography.lineHeights.relaxed,
  },
  subheading: {
    fontFamily: theme.typography.fonts.subheading,
    fontSize: theme.typography.sizes.lg,
    lineHeight: theme.typography.sizes.lg * theme.typography.lineHeights.cozy,
  },
  body: {
    fontFamily: theme.typography.fonts.body,
    fontSize: theme.typography.sizes.md,
    lineHeight: theme.typography.sizes.md * theme.typography.lineHeights.relaxed,
  },
  bodyStrong: {
    fontFamily: theme.typography.fonts.bodyStrong,
    fontSize: theme.typography.sizes.md,
    lineHeight: theme.typography.sizes.md * theme.typography.lineHeights.cozy,
  },
  caption: {
    fontFamily: theme.typography.fonts.caption,
    fontSize: theme.typography.sizes.sm,
    lineHeight: theme.typography.sizes.sm * theme.typography.lineHeights.cozy,
  },
};

export const ThemedText: React.FC<ThemedTextProps> = ({
  color = 'textPrimary',
  style,
  variant = 'body',
  children,
  ...rest
}) => {
  const baseStyle: TextStyle = {
    color: theme.colors[color],
  };

  return (
    <RNText style={[baseStyle, variantMapping[variant], style]} {...rest}>
      {children}
    </RNText>
  );
};
