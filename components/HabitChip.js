/**
 * HabitChip.js
 * Toggleable habit tag chip component.
 * Used in the NewEntryScreen for selecting habits.
 */

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { spacing, borderRadius, typography } from '../utils/theme';

/**
 * Icon mapping for habit categories
 */
const ICON_MAP = {
    'fitness-center': 'fitness-outline',
    'bedtime': 'moon-outline',
    'people': 'people-outline',
    'work': 'briefcase-outline',
    'park': 'leaf-outline',
    'book': 'book-outline',
    'self-improvement': 'flower-outline',
    'music-note': 'musical-notes-outline',
    'restaurant': 'restaurant-outline',
    'palette': 'color-palette-outline',
};

/**
 * HabitChip component
 * @param {Object} props
 * @param {string} props.label - Display text
 * @param {string} props.icon - Icon identifier
 * @param {boolean} props.isSelected - Whether the chip is selected
 * @param {Function} props.onPress - Callback when chip is pressed
 */
const HabitChip = ({ label, icon, isSelected, onPress }) => {
    const { theme } = useAppContext();
    const ionIcon = ICON_MAP[icon] || 'ellipse-outline';

    return (
        <TouchableOpacity
            style={[
                styles.chip,
                {
                    backgroundColor: isSelected
                        ? theme.colors.primary + '15'
                        : theme.colors.surfaceVariant,
                    borderColor: isSelected
                        ? theme.colors.primary
                        : theme.colors.border,
                },
            ]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <Ionicons
                name={ionIcon}
                size={16}
                color={isSelected ? theme.colors.primary : theme.colors.textSecondary}
                style={styles.icon}
            />
            <Text
                style={[
                    styles.label,
                    {
                        color: isSelected
                            ? theme.colors.primary
                            : theme.colors.textSecondary,
                    },
                ]}
            >
                {label}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: borderRadius.round,
        borderWidth: 1.5,
        margin: 4,
    },
    icon: {
        marginRight: spacing.xs,
    },
    label: {
        ...typography.caption,
        fontWeight: '500',
    },
});

export default HabitChip;
