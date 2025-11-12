import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { CreatePostScreen } from '../screens/main/CreatePostScreen';
import { FeedScreen } from '../screens/main/FeedScreen';
import { ProfileScreen } from '../screens/main/ProfileScreen';
import { theme } from '../theme';
import { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

const TAB_ICON = {
  Feed: 'home',
  Create: 'add-circle',
  Profile: 'person',
} as const;

type TabIconName = (typeof TAB_ICON)[keyof typeof TAB_ICON];

const renderTabIcon = (name: TabIconName, color: string, size: number) => (
  <Ionicons name={name} color={color} size={size} />
);

const renderCreateIcon = (focused: boolean) => (
  <Ionicons
    name="add-circle"
    size={focused ? 36 : 32}
    color={theme.colors.gradientPurple}
  />
);

export const MainNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.textPrimary,
        tabBarInactiveTintColor: theme.colors.textMuted,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
          elevation: 0,
        },
        tabBarIcon: ({ color, focused }) => {
          const tabName = route.name as keyof MainTabParamList;
          const iconName = TAB_ICON[tabName] as TabIconName;

          return renderTabIcon(iconName, color, focused ? 28 : 24);
        },
      })}
    >
      <Tab.Screen name="Feed" component={FeedScreen} />
      <Tab.Screen
        name="Create"
        component={CreatePostScreen}
        options={{
          tabBarIcon: ({ focused }) => renderCreateIcon(focused),
        }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};
