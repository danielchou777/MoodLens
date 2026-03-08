/**
 * QuoteCard.js
 * Inspirational quote card component with gradient background.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { spacing, borderRadius, typography } from '../utils/theme';

/**
 * QuoteCard component
 * @param {Object} props
 * @param {Object} props.quote - Quote object with text and author properties
 */
const QuoteCard = ({ quote }) => {
    const { theme } = useAppContext();

    if (!quote) return null;

    return (
        <LinearGradient
            colors={theme.colors.headerGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.card}
        >
            <Ionicons
                name="chatbubble-ellipses"
                size={20}
                color="rgba(255,255,255,0.6)"
                style={styles.icon}
            />
            <Text style={styles.quoteText}>"{quote.text}"</Text>
            <Text style={styles.authorText}>— {quote.author}</Text>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    card: {
        borderRadius: borderRadius.lg,
        padding: spacing.lg,
        marginHorizontal: spacing.md,
        marginVertical: spacing.sm,
    },
    icon: {
        marginBottom: spacing.sm,
    },
    quoteText: {
        ...typography.caption,
        color: '#FFFFFF',
        fontStyle: 'italic',
        lineHeight: 22,
        marginBottom: spacing.sm,
    },
    authorText: {
        ...typography.small,
        color: 'rgba(255,255,255,0.7)',
        textAlign: 'right',
    },
});

export default QuoteCard;
