/**
 * SettingsScreen.js
 * Settings screen for profile, theme, data management, and about info.
 */

import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Switch,
    TextInput,
    Alert,
    StatusBar,
    Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { spacing, borderRadius, typography } from '../utils/theme';

const SettingsScreen = () => {
    const {
        settings,
        theme,
        toggleTheme,
        updateProfile,
        clearAll,
        entries,
    } = useAppContext();

    const [editingName, setEditingName] = useState(false);
    const [tempName, setTempName] = useState(settings.userName);

    const handleSaveName = () => {
        if (tempName.trim()) {
            updateProfile(tempName.trim());
        }
        setEditingName(false);
    };

    const handleClearData = () => {
        Alert.alert(
            'Clear All Data',
            'This will permanently delete all your journal entries. This action cannot be undone.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Clear All',
                    style: 'destructive',
                    onPress: () => {
                        clearAll();
                        Alert.alert('Done', 'All data has been cleared.');
                    },
                },
            ]
        );
    };

    const handleExportData = () => {
        if (entries.length === 0) {
            Alert.alert('No Data', 'There are no entries to export.');
            return;
        }
        // In a real app, this would use Share API or write to file
        const summary = `MoodLens Data Export\n\nTotal Entries: ${entries.length}\nDate Range: ${entries.length > 0 ? new Date(entries[entries.length - 1].date).toLocaleDateString() : 'N/A'} – ${entries.length > 0 ? new Date(entries[0].date).toLocaleDateString() : 'N/A'}`;
        Alert.alert('Export Summary', summary);
    };

    const SettingRow = ({ icon, iconColor, title, subtitle, right, onPress }) => (
        <TouchableOpacity
            style={[styles.settingRow, { borderBottomColor: theme.colors.border }]}
            onPress={onPress}
            disabled={!onPress}
            activeOpacity={onPress ? 0.7 : 1}
        >
            <View style={[styles.settingIcon, { backgroundColor: (iconColor || theme.colors.primary) + '15' }]}>
                <Ionicons
                    name={icon}
                    size={20}
                    color={iconColor || theme.colors.primary}
                />
            </View>
            <View style={styles.settingContent}>
                <Text style={[styles.settingTitle, { color: theme.colors.text }]}>
                    {title}
                </Text>
                {subtitle && (
                    <Text style={[styles.settingSubtitle, { color: theme.colors.textSecondary }]}>
                        {subtitle}
                    </Text>
                )}
            </View>
            {right || (
                onPress && (
                    <Ionicons
                        name="chevron-forward"
                        size={18}
                        color={theme.colors.textTertiary}
                    />
                )
            )}
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <StatusBar barStyle={theme.dark ? 'light-content' : 'dark-content'} />

            {/* Header */}
            <View style={[styles.header, { backgroundColor: theme.colors.surface }]}>
                <Text style={[styles.title, { color: theme.colors.text }]}>
                    Settings
                </Text>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Profile Section */}
                <Text style={[styles.sectionHeader, { color: theme.colors.textSecondary }]}>
                    PROFILE
                </Text>
                <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
                    <View style={styles.profileSection}>
                        <View
                            style={[
                                styles.avatar,
                                { backgroundColor: theme.colors.primary + '20' },
                            ]}
                        >
                            <Text style={styles.avatarText}>
                                {settings.userName.charAt(0).toUpperCase()}
                            </Text>
                        </View>
                        {editingName ? (
                            <View style={styles.nameEditRow}>
                                <TextInput
                                    style={[
                                        styles.nameInput,
                                        {
                                            color: theme.colors.text,
                                            borderColor: theme.colors.primary,
                                            backgroundColor: theme.colors.surfaceVariant,
                                        },
                                    ]}
                                    value={tempName}
                                    onChangeText={setTempName}
                                    autoFocus
                                    onSubmitEditing={handleSaveName}
                                    maxLength={30}
                                />
                                <TouchableOpacity
                                    style={[styles.saveNameBtn, { backgroundColor: theme.colors.primary }]}
                                    onPress={handleSaveName}
                                >
                                    <Ionicons name="checkmark" size={18} color="#FFF" />
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <TouchableOpacity
                                style={styles.nameRow}
                                onPress={() => {
                                    setTempName(settings.userName);
                                    setEditingName(true);
                                }}
                            >
                                <Text style={[styles.profileName, { color: theme.colors.text }]}>
                                    {settings.userName}
                                </Text>
                                <Ionicons
                                    name="pencil"
                                    size={16}
                                    color={theme.colors.textTertiary}
                                />
                            </TouchableOpacity>
                        )}
                    </View>
                </View>

                {/* Preferences Section */}
                <Text style={[styles.sectionHeader, { color: theme.colors.textSecondary }]}>
                    PREFERENCES
                </Text>
                <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
                    <SettingRow
                        icon="moon"
                        iconColor="#6C63FF"
                        title="Dark Mode"
                        subtitle={theme.dark ? 'On' : 'Off'}
                        right={
                            <Switch
                                value={settings.darkMode}
                                onValueChange={toggleTheme}
                                trackColor={{
                                    false: theme.colors.border,
                                    true: theme.colors.primary + '50',
                                }}
                                thumbColor={settings.darkMode ? theme.colors.primary : '#f4f3f4'}
                            />
                        }
                    />
                </View>

                {/* Data Section */}
                <Text style={[styles.sectionHeader, { color: theme.colors.textSecondary }]}>
                    DATA
                </Text>
                <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
                    <SettingRow
                        icon="download-outline"
                        iconColor="#10B981"
                        title="Export Data"
                        subtitle={`${entries.length} entries`}
                        onPress={handleExportData}
                    />
                    <SettingRow
                        icon="trash-outline"
                        iconColor="#EF4444"
                        title="Clear All Data"
                        subtitle="Permanently delete all entries"
                        onPress={handleClearData}
                    />
                </View>

                {/* About Section */}
                <Text style={[styles.sectionHeader, { color: theme.colors.textSecondary }]}>
                    ABOUT
                </Text>
                <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
                    <SettingRow
                        icon="information-circle-outline"
                        iconColor="#6C63FF"
                        title="MoodLens"
                        subtitle="Version 1.0.0"
                    />
                    <SettingRow
                        icon="heart-outline"
                        iconColor="#FF6584"
                        title="Made with React Native"
                        subtitle="Powered by Expo"
                    />
                </View>

                <Text style={[styles.footer, { color: theme.colors.textTertiary }]}>
                    MoodLens © 2026. All rights reserved.
                </Text>

                <View style={{ height: spacing.xxl * 2 }} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        paddingTop: 60,
        paddingBottom: spacing.md,
        paddingHorizontal: spacing.lg,
    },
    title: {
        ...typography.h1,
    },
    scrollContent: {
        paddingBottom: spacing.xxl,
    },
    sectionHeader: {
        ...typography.small,
        fontWeight: '600',
        letterSpacing: 1,
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.lg,
        paddingBottom: spacing.sm,
    },
    section: {
        marginHorizontal: spacing.md,
        borderRadius: borderRadius.lg,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    profileSection: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.lg,
        gap: spacing.md,
    },
    avatar: {
        width: 52,
        height: 52,
        borderRadius: 26,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: 24,
        fontWeight: '700',
        color: '#6C63FF',
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    profileName: {
        ...typography.h3,
    },
    nameEditRow: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    nameInput: {
        flex: 1,
        ...typography.body,
        borderWidth: 1.5,
        borderRadius: borderRadius.sm,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
    },
    saveNameBtn: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        paddingHorizontal: spacing.lg,
        borderBottomWidth: StyleSheet.hairlineWidth,
    },
    settingIcon: {
        width: 36,
        height: 36,
        borderRadius: borderRadius.sm,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.md,
    },
    settingContent: {
        flex: 1,
    },
    settingTitle: {
        ...typography.body,
    },
    settingSubtitle: {
        ...typography.small,
        marginTop: 2,
    },
    footer: {
        ...typography.small,
        textAlign: 'center',
        paddingTop: spacing.xl,
    },
});

export default SettingsScreen;
