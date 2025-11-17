import React from 'react';
import { StatusBar, SafeAreaView, View } from 'react-native';
import { AppNavigator } from './src/navigation/AppNavigator';
import { theme } from './src/styles/theme';

export default function App() {
  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={theme.colors.background}
      />
      <AppNavigator />
    </View>
  );
}