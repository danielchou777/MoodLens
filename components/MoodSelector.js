/**
 * MoodSelector.js
 * Animated mood emoji picker component.
 * Displays 5 mood options with selection animation.
 */

import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { useAppContext } from '../context/AppContext';
import { MOOD_EMOJIS, MOOD_LABELS, MOOD_COLORS } from '../utils/moodUtils';
import { spacing, borderRadius, typography } from '../utils/theme';

const MoodOption = ({ mood, emoji, label, isSelected, onPress, color }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const bgAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.spring(scaleAnim, {
                toValue: isSelected ? 1.2 : 1,
                friction: 4,
                tension: 100,
                useNativeDriver: true,
            }),
            Animated.timing(bgAnim, {
                toValue: isSelected ? 1 : 0,
                duration: 200,
                useNativeDriver: false,
            }),
        ]).start();
    }, [isSelected]);

    const backgroundColor = bgAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['transparent', color + '20'],
    });

    return (
        <TouchableOpacity onPress={() => onPress(mood)} activeOpacity={0.7}>
            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                <Animated.View
                    style={[
                        styles.moodOption,
                        {
                            backgroundColor,
                            borderColor: isSelected ? color : 'transparent',
                            borderWidth: 2,
                        },
                    ]}
                >
                    <Text style={styles.emoji}>{emoji}</Text>
                    <Text
                        style={[
                            styles.label,
                            { color: isSelected ? color : '#9CA3AF' },
                        ]}
                    >
                        {label}
                    </Text>
                </Animated.View>
            </Animated.View>
        </TouchableOpacity>
    );
};

/**
 * MoodSelector component
 * @param {Object} props
 * @param {number} props.selectedMood - Currently selected mood value (1-5)
 * @param {Function} props.onMoodSelect - Callback when a mood is selected
 */
const MoodSelector = ({ selectedMood, onMoodSelect }) => {
    const { theme } = useAppContext();

    return (
        <View style={styles.container}>
            <Text style={[styles.title, { color: theme.colors.text }]}>
                How are you feeling?
            </Text>
            <View style={styles.moodRow}>
                {Object.entries(MOOD_EMOJIS).map(([value, emoji]) => (
                    <MoodOption
                        key={value}
                        mood={parseInt(value)}
                        emoji={emoji}
                        label={MOOD_LABELS[value]}
                        isSelected={selectedMood === parseInt(value)}
                        onPress={onMoodSelect}
                        color={MOOD_COLORS[value]}
                    />
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        paddingVertical: spacing.md,
    },
    title: {
        ...typography.h3,
        marginBottom: spacing.lg,
    },
    moodRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        paddingHorizontal: spacing.sm,
    },
    moodOption: {
        alignItems: 'center',
        padding: spacing.sm,
        borderRadius: borderRadius.lg,
        minWidth: 60,
    },
    emoji: {
        fontSize: 36,
        marginBottom: spacing.xs,
    },
    label: {
        ...typography.small,
        fontWeight: '600',
    },
});

export default MoodSelector;
