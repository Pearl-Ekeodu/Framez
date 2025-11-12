import React, { PropsWithChildren } from 'react';
import { SafeAreaView, ScrollView, StyleProp, StyleSheet, ViewStyle } from 'react-native';

import { theme, useTheme } from '../../theme';

type ScreenContainerProps = PropsWithChildren<{
  scrollable?: boolean;
  style?: StyleProp<ViewStyle>;
}>;

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  scrollable = false,
  style,
}) => {
  const currentTheme = useTheme();

  if (scrollable) {
    return (
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        style={[styles.base, { backgroundColor: currentTheme.colors.background }, style]}
      >
        {children}
      </ScrollView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.base, { backgroundColor: currentTheme.colors.background }, style]}
    >
      {children}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  base: {
    flex: 1,
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.xxl,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: theme.spacing.xl,
  },
});
