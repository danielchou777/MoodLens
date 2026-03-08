/**
 * EmptyState.js
 * Empty state placeholder component.
 * Shown when lists have no data to display.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { spacing, typography } from '../utils/theme';

/**
 * EmptyState component
 * @param {Object} props
 * @param {string} props.icon - Ionicons icon name
 * @param {string} props.title - Main message
 * @param {string} props.subtitle - Secondary message
 */
const EmptyState = ({ icon = 'journal-outline', title, subtitle }) => {
    const { theme } = useAppContext();

    return (
        <View style={styles.container}>
            <Ionicons
                name={icon}
                size={64}
                color={theme.colors.textTertiary}
                style={styles.icon}
            />
            <Text style={[styles.title, { color: theme.colors.textSecondary }]}>
                {title || 'Nothing here yet'}
            </Text>
            {subtitle && (
                <Text style={[styles.subtitle, { color: theme.colors.textTertiary }]}>
                    {subtitle}
                </Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.xxl,
    },
    icon: {
        marginBottom: spacing.md,
        opacity: 0.5,
    },
    title: {
        ...typography.h3,
        textAlign: 'center',
        marginBottom: spacing.sm,
    },
    subtitle: {
        ...typography.caption,
        textAlign: 'center',
        lineHeight: 20,
    },
});

export default EmptyState;
