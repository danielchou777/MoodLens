/**
 * App.js
 * Root component for MoodLens — Mood Journal & Wellness Tracker
 *
 * Wraps the entire app with the AppProvider context and renders
 * the main navigation structure. Shows a loading indicator while
 * persisted data is being loaded from AsyncStorage.
 */

import React from 'react';
import { View, ActivityIndicator, StyleSheet, StatusBar } from 'react-native';
import { AppProvider, useAppContext } from './context/AppContext';
import AppNavigator from './navigation/AppNavigator';

/**
 * Inner app component that has access to the context
 */
const AppContent = () => {
  const { isLoading, theme } = useAppContext();

  if (isLoading) {
    return (
      <View
        style={[
          styles.loadingContainer,
          { backgroundColor: theme.colors.background },
        ]}
      >
        <StatusBar
          barStyle={theme.dark ? 'light-content' : 'dark-content'}
        />
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return <AppNavigator />;
};

/**
 * Root App component — provides global context to the entire application
 */
export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
