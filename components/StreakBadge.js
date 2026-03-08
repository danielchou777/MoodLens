/**
 * StreakBadge.js
 * Animated streak counter badge component.
 * Shows the current logging streak with a fire icon.
 */

import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { spacing, borderRadius, typography } from '../utils/theme';

/**
 * StreakBadge component
 * @param {Object} props
 * @param {number} props.streak - Current streak count
 * @param {string} props.size - 'small' or 'large'
 */
const StreakBadge = ({ streak, size = 'large' }) => {
    const { theme } = useAppContext();
    const bounceAnim = useRef(new Animated.Value(0)).current;
    const glowAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Entrance bounce animation
        Animated.spring(bounceAnim, {
            toValue: 1,
            friction: 3,
            tension: 100,
            useNativeDriver: true,
        }).start();

        // Continuous glow pulse
        Animated.loop(
            Animated.sequence([
                Animated.timing(glowAnim, {
                    toValue: 1,
                    duration: 1500,
                    useNativeDriver: true,
                }),
                Animated.timing(glowAnim, {
                    toValue: 0,
                    duration: 1500,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, []);

    const isSmall = size === 'small';
    const fireOpacity = glowAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0.7, 1],
    });

    if (streak === 0) {
        return (
            <View
                style={[
                    styles.badge,
                    isSmall && styles.badgeSmall,
                    { backgroundColor: theme.colors.surfaceVariant },
                ]}
            >
                <Ionicons
                    name="flame-outline"
                    size={isSmall ? 16 : 24}
                    color={theme.colors.textTertiary}
                />
                <Text
                    style={[
                        styles.text,
                        isSmall && styles.textSmall,
                        { color: theme.colors.textTertiary },
                    ]}
                >
                    Start your streak!
                </Text>
            </View>
        );
    }

    return (
        <Animated.View
            style={[
                styles.badge,
                isSmall && styles.badgeSmall,
                {
                    backgroundColor: '#FF6B3510',
                    borderColor: '#FF6B35',
                    borderWidth: 1.5,
                    transform: [{ scale: bounceAnim }],
                },
            ]}
        >
            <Animated.View style={{ opacity: fireOpacity }}>
                <Ionicons
                    name="flame"
                    size={isSmall ? 16 : 28}
                    color="#FF6B35"
                />
            </Animated.View>
            <Text
                style={[
                    styles.streakNumber,
                    isSmall && styles.streakNumberSmall,
                    { color: '#FF6B35' },
                ]}
            >
                {streak}
            </Text>
            <Text
                style={[
                    styles.text,
                    isSmall && styles.textSmall,
                    { color: '#FF6B35' },
                ]}
            >
                {streak === 1 ? 'day' : 'days'}
            </Text>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: borderRadius.round,
        gap: spacing.xs,
    },
    badgeSmall: {
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
    },
    streakNumber: {
        ...typography.h2,
        color: '#FF6B35',
    },
    streakNumberSmall: {
        ...typography.bodyBold,
    },
    text: {
        ...typography.caption,
        fontWeight: '600',
    },
    textSmall: {
        ...typography.small,
    },
});

export default StreakBadge;
