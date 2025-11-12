import React, { PropsWithChildren } from 'react';
import { StyleProp, View, ViewProps, ViewStyle } from 'react-native';

import { theme } from '../../theme';

type ThemedViewProps = PropsWithChildren<
  ViewProps & {
    backgroundColor?: keyof typeof theme.colors;
    padding?: keyof typeof theme.spacing;
    radius?: number;
    style?: StyleProp<ViewStyle>;
  }
>;

export const ThemedView: React.FC<ThemedViewProps> = ({
  backgroundColor = 'background',
  padding = 'lg',
  radius = 16,
  style,
  children,
  ...rest
}) => {
  const viewStyle: ViewStyle = {
    backgroundColor: theme.colors[backgroundColor],
    padding: theme.spacing[padding],
    borderRadius: radius,
  };

  return (
    <View style={[viewStyle, style]} {...rest}>
      {children}
    </View>
  );
};
