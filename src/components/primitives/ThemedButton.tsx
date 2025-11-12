import React from 'react';
import {
  ActivityIndicator,
  GestureResponderEvent,
  Pressable,
  PressableProps,
  PressableStateCallbackType,
  StyleProp,
  StyleSheet,
  TextStyle,
  ViewStyle,
} from 'react-native';

import { theme } from '../../theme';
import { ThemedText } from './ThemedText';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

type ThemedButtonProps = PressableProps & {
  label: string;
  loading?: boolean;
  variant?: ButtonVariant;
};

const containerStyles: Record<ButtonVariant, ViewStyle> = {
  primary: {
    backgroundColor: theme.colors.primary,
    borderRadius: 14,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondary: {
    backgroundColor: theme.colors.primarySoft,
    borderRadius: 14,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghost: {
    backgroundColor: 'transparent',
    borderRadius: 14,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
};

const labelColorTokens: Record<ButtonVariant, keyof typeof theme.colors> = {
  primary: 'surface',
  secondary: 'primary',
  ghost: 'textSecondary',
};

export const ThemedButton: React.FC<ThemedButtonProps> = ({
  label,
  loading = false,
  variant = 'primary',
  disabled,
  onPress,
  style,
  ...rest
}) => {
  const handlePress = (event: GestureResponderEvent) => {
    if (disabled || loading) {
      return;
    }
    onPress?.(event);
  };

  const containerStyle = containerStyles[variant];
  const labelColorToken = labelColorTokens[variant];
  const labelStyle: TextStyle = {
    color: theme.colors[labelColorToken],
  };

  const pressableStyle = ({
    pressed,
  }: PressableStateCallbackType): StyleProp<ViewStyle> =>
    StyleSheet.flatten([
      containerStyle,
      pressed ? styles.pressed : null,
      disabled || loading ? styles.disabled : null,
      style,
    ]) as ViewStyle;

  return (
    <Pressable
      accessibilityRole="button"
      android_ripple={{ color: theme.colors.primarySoft }}
      style={pressableStyle}
      disabled={disabled || loading}
      onPress={handlePress}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={theme.colors[labelColorToken]} />
      ) : (
        <ThemedText variant="bodyStrong" style={labelStyle} color={labelColorToken}>
          {label}
        </ThemedText>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
  disabled: {
    opacity: 0.5,
  },
});
