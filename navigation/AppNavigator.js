/**
 * AppNavigator.js
 * Main navigation configuration for MoodLens.
 * Uses Bottom Tab Navigator with 4 tabs and Stack Navigator for Journal flow.
 */

import React, { useEffect } from 'react';
import { StyleSheet, Platform } from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';

// Import screens
import HomeScreen from '../screens/HomeScreen';
import JournalScreen from '../screens/JournalScreen';
import NewEntryScreen from '../screens/NewEntryScreen';
import StatsScreen from '../screens/StatsScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();
const JournalStack = createNativeStackNavigator();

/**
 * Journal stack navigator — contains Journal list and New Entry screens
 */
const JournalStackNavigator = () => {
    const navigation = useNavigation();

    useEffect(() => {
        const unsubscribe = navigation.addListener('tabPress', () => {
            navigation.navigate('JournalTab', { screen: 'JournalList' });
        });
        return unsubscribe;
    }, [navigation]);

    return (
        <JournalStack.Navigator screenOptions={{ headerShown: false }}>
            <JournalStack.Screen name="JournalList" component={JournalScreen} />
            <JournalStack.Screen
                name="NewEntry"
                component={NewEntryScreen}
                options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
            />
        </JournalStack.Navigator>
    );
};

/**
 * Tab icon mapping
 */
const TAB_ICONS = {
    Home: { focused: 'home', unfocused: 'home-outline' },
    JournalTab: { focused: 'journal', unfocused: 'journal-outline' },
    Stats: { focused: 'stats-chart', unfocused: 'stats-chart-outline' },
    Settings: { focused: 'settings', unfocused: 'settings-outline' },
};

/**
 * Main app navigator with bottom tabs
 */
const AppNavigator = () => {
    const { theme } = useAppContext();

    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    headerShown: false,
                    tabBarIcon: ({ focused, color, size }) => {
                        const icons = TAB_ICONS[route.name];
                        const iconName = focused ? icons.focused : icons.unfocused;
                        return <Ionicons name={iconName} size={size} color={color} />;
                    },
                    tabBarActiveTintColor: theme.colors.primary,
                    tabBarInactiveTintColor: theme.colors.tabBarInactive,
                    tabBarStyle: {
                        backgroundColor: theme.colors.tabBar,
                        borderTopColor: theme.colors.border,
                        borderTopWidth: StyleSheet.hairlineWidth,
                        paddingBottom: Platform.OS === 'ios' ? 20 : 8,
                        paddingTop: 8,
                        height: Platform.OS === 'ios' ? 85 : 65,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: -2 },
                        shadowOpacity: 0.05,
                        shadowRadius: 8,
                        elevation: 10,
                    },
                    tabBarLabelStyle: {
                        fontSize: 11,
                        fontWeight: '600',
                        marginTop: 2,
                    },
                })}
            >
                <Tab.Screen
                    name="Home"
                    component={HomeScreen}
                    options={{ tabBarLabel: 'Home' }}
                />
                <Tab.Screen
                    name="JournalTab"
                    component={JournalStackNavigator}
                    options={{ tabBarLabel: 'Journal' }}
                />
                <Tab.Screen
                    name="Stats"
                    component={StatsScreen}
                    options={{ tabBarLabel: 'Stats' }}
                />
                <Tab.Screen
                    name="Settings"
                    component={SettingsScreen}
                    options={{ tabBarLabel: 'Settings' }}
                />
            </Tab.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
