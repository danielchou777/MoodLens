/**
 * EntryCard.js
 * Journal entry card component with swipe-to-delete functionality.
 * Displays mood emoji, date, preview text, and habit tags.
 */

import React, { useRef } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Animated,
    Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { getMoodEmoji, getMoodColor, HABIT_TAGS } from '../utils/moodUtils';
import { getRelativeDate, formatTime } from '../utils/dateUtils';
import { spacing, borderRadius, typography } from '../utils/theme';

/**
 * EntryCard component
 * @param {Object} props
 * @param {Object} props.entry - Journal entry object
 * @param {Function} props.onPress - Callback when card is pressed
 * @param {Function} props.onDelete - Callback when delete is confirmed
 */
const EntryCard = ({ entry, onPress, onDelete }) => {
    const { theme } = useAppContext();
    const fadeAnim = useRef(new Animated.Value(1)).current;

    const handleDelete = () => {
        Alert.alert(
            'Delete Entry',
            'Are you sure you want to delete this journal entry?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => {
                        Animated.timing(fadeAnim, {
                            toValue: 0,
                            duration: 300,
                            useNativeDriver: true,
                        }).start(() => {
                            if (onDelete) onDelete(entry.id);
                        });
                    },
                },
            ]
        );
    };

    const moodColor = getMoodColor(entry.mood);
    const habitLabels = entry.habits
        ? entry.habits
            .map((h) => {
                const tag = HABIT_TAGS.find((t) => t.id === h);
                return tag ? tag.label : h;
            })
            .slice(0, 3)
        : [];

    return (
        <Animated.View style={{ opacity: fadeAnim }}>
            <TouchableOpacity
                style={[
                    styles.card,
                    {
                        backgroundColor: theme.colors.surface,
                        shadowColor: theme.colors.shadow,
                        borderLeftColor: moodColor,
                    },
                ]}
                onPress={onPress}
                onLongPress={handleDelete}
                activeOpacity={0.8}
            >
                <View style={styles.cardHeader}>
                    <View style={styles.moodSection}>
                        <Text style={styles.moodEmoji}>{getMoodEmoji(entry.mood)}</Text>
                        <View style={styles.dateSection}>
                            <Text style={[styles.dateText, { color: theme.colors.text }]}>
                                {getRelativeDate(entry.date)}
                            </Text>
                            <Text style={[styles.timeText, { color: theme.colors.textTertiary }]}>
                                {formatTime(entry.date)}
                            </Text>
                        </View>
                    </View>
                    <TouchableOpacity
                        onPress={handleDelete}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                        <Ionicons
                            name="trash-outline"
                            size={18}
                            color={theme.colors.textTertiary}
                        />
                    </TouchableOpacity>
                </View>

                {entry.notes ? (
                    <Text
                        style={[styles.notes, { color: theme.colors.textSecondary }]}
                        numberOfLines={2}
                    >
                        {entry.notes}
                    </Text>
                ) : null}

                {habitLabels.length > 0 && (
                    <View style={styles.tagsRow}>
                        {habitLabels.map((label, index) => (
                            <View
                                key={index}
                                style={[
                                    styles.tag,
                                    { backgroundColor: moodColor + '15', borderColor: moodColor + '30' },
                                ]}
                            >
                                <Text style={[styles.tagText, { color: moodColor }]}>
                                    {label}
                                </Text>
                            </View>
                        ))}
                        {entry.habits && entry.habits.length > 3 && (
                            <Text style={[styles.moreText, { color: theme.colors.textTertiary }]}>
                                +{entry.habits.length - 3} more
                            </Text>
                        )}
                    </View>
                )}
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    card: {
        borderRadius: borderRadius.lg,
        padding: spacing.md,
        marginHorizontal: spacing.md,
        marginVertical: spacing.xs,
        borderLeftWidth: 4,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.xs,
    },
    moodSection: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    moodEmoji: {
        fontSize: 28,
        marginRight: spacing.sm,
    },
    dateSection: {
        justifyContent: 'center',
    },
    dateText: {
        ...typography.bodyBold,
    },
    timeText: {
        ...typography.small,
        marginTop: 2,
    },
    notes: {
        ...typography.caption,
        lineHeight: 20,
        marginTop: spacing.xs,
        marginBottom: spacing.xs,
    },
    tagsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: spacing.xs,
        gap: spacing.xs,
    },
    tag: {
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.round,
        borderWidth: 1,
    },
    tagText: {
        ...typography.small,
        fontWeight: '500',
    },
    moreText: {
        ...typography.small,
        alignSelf: 'center',
        marginLeft: spacing.xs,
    },
});

export default EntryCard;
