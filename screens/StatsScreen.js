/**
 * StatsScreen.js
 * Statistics and analytics screen showing mood trends, distributions, and habit stats.
 */

import React, { useMemo, useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Animated,
    StatusBar,
} from 'react-native';
import Svg, { Circle as SvgCircle, Text as SvgText } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import MoodChart from '../components/MoodChart';
import EmptyState from '../components/EmptyState';
import {
    calculateAverageMood,
    getMoodDistribution,
    getMostCommonMood,
    getDailyMoodData,
    getHabitFrequency,
} from '../utils/statsUtils';
import { getMoodEmoji, getMoodLabel, getMoodColor, HABIT_TAGS } from '../utils/moodUtils';
import { spacing, borderRadius, typography } from '../utils/theme';

const StatsScreen = () => {
    const { entries, theme } = useAppContext();
    const [timeRange, setTimeRange] = useState(7);
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
        }).start();
    }, []);

    // Filter entries by time range
    const filteredEntries = useMemo(() => {
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - timeRange);
        return entries.filter((e) => new Date(e.date) >= cutoff);
    }, [entries, timeRange]);

    const averageMood = calculateAverageMood(filteredEntries);
    const distribution = getMoodDistribution(filteredEntries);
    const mostCommon = getMostCommonMood(filteredEntries);
    const weeklyData = getDailyMoodData(entries, 7);
    const habitFreq = getHabitFrequency(filteredEntries);

    // Sort habits by frequency
    const sortedHabits = Object.entries(habitFreq)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 6);

    const totalEntries = filteredEntries.length;

    // Simple donut chart data
    const donutData = Object.entries(distribution)
        .filter(([, count]) => count > 0)
        .map(([mood, count]) => ({
            mood: parseInt(mood),
            count,
            percentage: totalEntries > 0 ? Math.round((count / totalEntries) * 100) : 0,
            color: getMoodColor(parseInt(mood)),
        }));

    if (entries.length === 0) {
        return (
            <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
                <StatusBar barStyle={theme.dark ? 'light-content' : 'dark-content'} />
                <View style={[styles.header, { backgroundColor: theme.colors.surface }]}>
                    <Text style={[styles.title, { color: theme.colors.text }]}>
                        Statistics
                    </Text>
                </View>
                <EmptyState
                    icon="stats-chart-outline"
                    title="No data yet"
                    subtitle="Start logging your mood to see analytics and trends"
                />
            </View>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <StatusBar barStyle={theme.dark ? 'light-content' : 'dark-content'} />

            {/* Header */}
            <View style={[styles.header, { backgroundColor: theme.colors.surface }]}>
                <Text style={[styles.title, { color: theme.colors.text }]}>
                    Statistics
                </Text>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Time Range Selector */}
                <View style={styles.rangeRow}>
                    {[7, 14, 30].map((range) => (
                        <TouchableOpacity
                            key={range}
                            style={[
                                styles.rangeButton,
                                {
                                    backgroundColor:
                                        timeRange === range
                                            ? theme.colors.primary
                                            : theme.colors.surfaceVariant,
                                },
                            ]}
                            onPress={() => setTimeRange(range)}
                        >
                            <Text
                                style={[
                                    styles.rangeText,
                                    {
                                        color:
                                            timeRange === range
                                                ? '#FFFFFF'
                                                : theme.colors.textSecondary,
                                    },
                                ]}
                            >
                                {range}D
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Summary Cards */}
                <Animated.View style={[styles.summaryRow, { opacity: fadeAnim }]}>
                    <View
                        style={[
                            styles.summaryCard,
                            { backgroundColor: theme.colors.surface },
                        ]}
                    >
                        <Text style={styles.summaryEmoji}>
                            {mostCommon ? getMoodEmoji(mostCommon) : '—'}
                        </Text>
                        <Text style={[styles.summaryValue, { color: theme.colors.text }]}>
                            {mostCommon ? getMoodLabel(mostCommon) : 'N/A'}
                        </Text>
                        <Text
                            style={[styles.summaryLabel, { color: theme.colors.textSecondary }]}
                        >
                            Most Common
                        </Text>
                    </View>
                    <View
                        style={[
                            styles.summaryCard,
                            { backgroundColor: theme.colors.surface },
                        ]}
                    >
                        <Text style={styles.summaryEmoji}>📊</Text>
                        <Text style={[styles.summaryValue, { color: theme.colors.text }]}>
                            {averageMood || 'N/A'}
                        </Text>
                        <Text
                            style={[styles.summaryLabel, { color: theme.colors.textSecondary }]}
                        >
                            Average Mood
                        </Text>
                    </View>
                    <View
                        style={[
                            styles.summaryCard,
                            { backgroundColor: theme.colors.surface },
                        ]}
                    >
                        <Text style={styles.summaryEmoji}>📝</Text>
                        <Text style={[styles.summaryValue, { color: theme.colors.text }]}>
                            {totalEntries}
                        </Text>
                        <Text
                            style={[styles.summaryLabel, { color: theme.colors.textSecondary }]}
                        >
                            Entries
                        </Text>
                    </View>
                </Animated.View>

                {/* Weekly Mood Chart */}
                <MoodChart data={weeklyData} />

                {/* Mood Distribution */}
                <View
                    style={[
                        styles.card,
                        { backgroundColor: theme.colors.surface },
                    ]}
                >
                    <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
                        Mood Distribution
                    </Text>
                    {donutData.length > 0 ? (
                        <View style={styles.distributionContainer}>
                            {donutData.map((item) => (
                                <View key={item.mood} style={styles.distributionRow}>
                                    <View style={styles.distributionLeft}>
                                        <Text style={styles.distributionEmoji}>
                                            {getMoodEmoji(item.mood)}
                                        </Text>
                                        <Text
                                            style={[
                                                styles.distributionLabel,
                                                { color: theme.colors.text },
                                            ]}
                                        >
                                            {getMoodLabel(item.mood)}
                                        </Text>
                                    </View>
                                    <View style={styles.distributionRight}>
                                        <View style={styles.barContainer}>
                                            <View
                                                style={[
                                                    styles.bar,
                                                    {
                                                        width: `${item.percentage}%`,
                                                        backgroundColor: item.color,
                                                    },
                                                ]}
                                            />
                                        </View>
                                        <Text
                                            style={[
                                                styles.percentText,
                                                { color: theme.colors.textSecondary },
                                            ]}
                                        >
                                            {item.percentage}%
                                        </Text>
                                    </View>
                                </View>
                            ))}
                        </View>
                    ) : (
                        <Text style={[styles.noData, { color: theme.colors.textTertiary }]}>
                            No entries in this period
                        </Text>
                    )}
                </View>

                {/* Habit Frequency */}
                {sortedHabits.length > 0 && (
                    <View
                        style={[
                            styles.card,
                            { backgroundColor: theme.colors.surface },
                        ]}
                    >
                        <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
                            Top Activities
                        </Text>
                        {sortedHabits.map(([habitId, count]) => {
                            const habit = HABIT_TAGS.find((h) => h.id === habitId);
                            return (
                                <View key={habitId} style={styles.habitRow}>
                                    <View style={styles.habitLeft}>
                                        <Ionicons
                                            name="checkmark-circle"
                                            size={18}
                                            color={theme.colors.success}
                                        />
                                        <Text
                                            style={[styles.habitLabel, { color: theme.colors.text }]}
                                        >
                                            {habit ? habit.label : habitId}
                                        </Text>
                                    </View>
                                    <Text
                                        style={[
                                            styles.habitCount,
                                            { color: theme.colors.textSecondary },
                                        ]}
                                    >
                                        {count} {count === 1 ? 'time' : 'times'}
                                    </Text>
                                </View>
                            );
                        })}
                    </View>
                )}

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
    rangeRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: spacing.sm,
        paddingVertical: spacing.md,
    },
    rangeButton: {
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.sm,
        borderRadius: borderRadius.round,
    },
    rangeText: {
        ...typography.bodyBold,
    },
    summaryRow: {
        flexDirection: 'row',
        paddingHorizontal: spacing.md,
        gap: spacing.sm,
        marginBottom: spacing.sm,
    },
    summaryCard: {
        flex: 1,
        borderRadius: borderRadius.md,
        padding: spacing.md,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    summaryEmoji: {
        fontSize: 24,
        marginBottom: spacing.xs,
    },
    summaryValue: {
        ...typography.bodyBold,
        marginBottom: 2,
    },
    summaryLabel: {
        ...typography.small,
        textAlign: 'center',
    },
    card: {
        marginHorizontal: spacing.md,
        marginVertical: spacing.sm,
        borderRadius: borderRadius.lg,
        padding: spacing.lg,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    cardTitle: {
        ...typography.bodyBold,
        marginBottom: spacing.md,
    },
    distributionContainer: {
        gap: spacing.sm,
    },
    distributionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    distributionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        width: 100,
    },
    distributionEmoji: {
        fontSize: 20,
    },
    distributionLabel: {
        ...typography.caption,
    },
    distributionRight: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        marginLeft: spacing.md,
    },
    barContainer: {
        flex: 1,
        height: 10,
        backgroundColor: '#E5E7EB20',
        borderRadius: 5,
        overflow: 'hidden',
    },
    bar: {
        height: '100%',
        borderRadius: 5,
    },
    percentText: {
        ...typography.small,
        width: 35,
        textAlign: 'right',
    },
    noData: {
        ...typography.caption,
        textAlign: 'center',
        paddingVertical: spacing.lg,
    },
    habitRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: spacing.sm,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#E5E7EB20',
    },
    habitLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    habitLabel: {
        ...typography.body,
    },
    habitCount: {
        ...typography.caption,
    },
});

export default StatsScreen;
