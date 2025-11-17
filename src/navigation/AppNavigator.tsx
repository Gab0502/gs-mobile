import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { theme } from '../styles/theme';

import { DashboardScreen } from '../screens/DashboardScreen';
import { MoodCheckInScreen } from '../screens/MoodCheckInScreen';
import { FocusModeScreen } from '../screens/FocusModeScreen';
import { BreaksScreen } from '../screens/BreaksScreen';
import { AchievementsScreen } from '../screens/AchievementScreen';
import { ChallengesScreen } from '../screens/ChallengeScreen';


const Tab = createBottomTabNavigator();

const TabIcon = ({ emoji, focused }: { emoji: string; focused: boolean }) => (
    <Text>{emoji}</Text>
  );
  
export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: {
            backgroundColor: theme.colors.white,
            borderTopWidth: 1,
            borderTopColor: theme.colors.border,
            paddingBottom: 8,
            paddingTop: 8,
            height: 70,
          },
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.textSecondary,
          headerShown: false,
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
          },
        }}
      >
        <Tab.Screen
          name="Dashboard"
          component={DashboardScreen}
          options={{
            tabBarLabel: 'Home',
            tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="MoodCheckIn"
          component={MoodCheckInScreen}
          options={{
            tabBarLabel: 'Mood',
            tabBarIcon: ({ focused }) => <TabIcon emoji="😊" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="FocusMode"
          component={FocusModeScreen}
          options={{
            tabBarLabel: 'Focus',
            tabBarIcon: ({ focused }) => <TabIcon emoji="⏱️" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="Breaks"
          component={BreaksScreen}
          options={{
            tabBarLabel: 'Breaks',
            tabBarIcon: ({ focused }) => <TabIcon emoji="☕" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="Challenges"
          component={ChallengesScreen}
          options={{
            tabBarLabel: 'Journey',
            tabBarIcon: ({ focused }) => <TabIcon emoji="🎯" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="Achievements"
          component={AchievementsScreen}
          options={{
            tabBarLabel: 'Badges',
            tabBarIcon: ({ focused }) => <TabIcon emoji="🏆" focused={focused} />,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};