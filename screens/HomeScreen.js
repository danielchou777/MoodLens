/**
 * HomeScreen.js
 * Main dashboard screen showing today's mood, streak, quote, and quick actions.
 */

import React, { useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Animated,
    StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import StreakBadge from '../components/StreakBadge';
import QuoteCard from '../components/QuoteCard';
import MoodChart from '../components/MoodChart';
import { getDailyQuote } from '../utils/quotes';
import { getGreeting, isToday } from '../utils/dateUtils';
import { getMoodEmoji, getMoodLabel, getMoodColor } from '../utils/moodUtils';
import { getDailyMoodData, calculateAverageMood } from '../utils/statsUtils';
import { spacing, borderRadius, typography } from '../utils/theme';

const HomeScreen = ({ navigation }) => {
    const { entries, streak, settings, theme } = useAppContext();
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(30)).current;

    // Find today's entries
    const todaysEntries = entries.filter((entry) => isToday(entry.date));
    const latestMood = todaysEntries.length > 0 ? todaysEntries[0].mood : null;
    const dailyQuote = getDailyQuote();
    const weeklyData = getDailyMoodData(entries, 7);
    const weeklyAverage = calculateAverageMood(
        entries.filter((e) => {
            const d = new Date(e.date);
            const weekAgo = new Date();
            weekAgo.setDate(weekAgo.getDate() - 7);
            return d >= weekAgo;
        })
    );

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 600,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 600,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <StatusBar
                barStyle={theme.dark ? 'light-content' : 'dark-content'}
                backgroundColor={theme.colors.background}
            />
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Header */}
                <LinearGradient
                    colors={theme.colors.headerGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.header}
                >
                    <Animated.View
                        style={[
                            styles.headerContent,
                            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
                        ]}
                    >
                        <Text style={styles.greeting}>{getGreeting()},</Text>
                        <Text style={styles.userName}>{settings.userName} 👋</Text>

                        <View style={styles.streakRow}>
                            <StreakBadge streak={streak} size="small" />
                        </View>
                    </Animated.View>
                </LinearGradient>

                {/* Today's Mood Status */}
                <Animated.View
                    style={[
                        styles.todayCard,
                        {
                            backgroundColor: theme.colors.surface,
                            shadowColor: theme.colors.shadow,
                            opacity: fadeAnim,
                            transform: [{ translateY: slideAnim }],
                        },
                    ]}
                >
                    {latestMood ? (
                        <View style={styles.moodDisplay}>
                            <Text style={styles.todayEmoji}>{getMoodEmoji(latestMood)}</Text>
                            <View>
                                <Text style={[styles.todayLabel, { color: theme.colors.text }]}>
                                    Today you're feeling
                                </Text>
                                <Text
                                    style={[
                                        styles.todayMood,
                                        { color: getMoodColor(latestMood) },
                                    ]}
                                >
                                    {getMoodLabel(latestMood)}
                                </Text>
                            </View>
                        </View>
                    ) : (
                        <TouchableOpacity
                            style={styles.logPrompt}
                            onPress={() => navigation.navigate('JournalTab', { screen: 'NewEntry' })}
                        >
                            <Ionicons
                                name="add-circle"
                                size={40}
                                color={theme.colors.primary}
                            />
                            <View style={styles.logPromptText}>
                                <Text style={[styles.todayLabel, { color: theme.colors.text }]}>
                                    How are you feeling today?
                                </Text>
                                <Text style={[styles.todaySubtitle, { color: theme.colors.textSecondary }]}>
                                    Tap to log your mood
                                </Text>
                            </View>
                        </TouchableOpacity>
                    )}
                </Animated.View>

                {/* Quick Stats Row */}
                <View style={styles.statsRow}>
                    <View
                        style={[
                            styles.statCard,
                            { backgroundColor: theme.colors.surface },
                        ]}
                    >
                        <Text style={[styles.statNumber, { color: theme.colors.primary }]}>
                            {entries.length}
                        </Text>
                        <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                            Total Entries
                        </Text>
                    </View>
                    <View
                        style={[
                            styles.statCard,
                            { backgroundColor: theme.colors.surface },
                        ]}
                    >
                        <Text style={[styles.statNumber, { color: theme.colors.primary }]}>
                            {weeklyAverage || '—'}
                        </Text>
                        <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                            Weekly Avg
                        </Text>
                    </View>
                    <View
                        style={[
                            styles.statCard,
                            { backgroundColor: theme.colors.surface },
                        ]}
                    >
                        <Text style={[styles.statNumber, { color: '#FF6B35' }]}>
                            🔥 {streak}
                        </Text>
                        <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                            Streak
                        </Text>
                    </View>
                </View>

                {/* Weekly Mood Chart */}
                <MoodChart data={weeklyData} />

                {/* Daily Quote */}
                <QuoteCard quote={dailyQuote} />

                {/* Bottom spacing */}
                <View style={{ height: spacing.xxl }} />
            </ScrollView>

            {/* Floating Action Button */}
            <TouchableOpacity
                style={[styles.fab, { backgroundColor: theme.colors.primary }]}
                onPress={() => navigation.navigate('JournalTab', { screen: 'NewEntry' })}
                activeOpacity={0.8}
            >
                <Ionicons name="add" size={28} color="#FFFFFF" />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: spacing.xxl,
    },
    header: {
        paddingTop: 60,
        paddingBottom: spacing.xl,
        paddingHorizontal: spacing.lg,
        borderBottomLeftRadius: borderRadius.xl,
        borderBottomRightRadius: borderRadius.xl,
    },
    headerContent: {
        gap: spacing.xs,
    },
    greeting: {
        ...typography.body,
        color: 'rgba(255,255,255,0.8)',
    },
    userName: {
        ...typography.h1,
        color: '#FFFFFF',
        marginBottom: spacing.sm,
    },
    streakRow: {
        flexDirection: 'row',
        marginTop: spacing.sm,
    },
    todayCard: {
        marginHorizontal: spacing.md,
        marginTop: -spacing.lg,
        borderRadius: borderRadius.lg,
        padding: spacing.lg,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
    moodDisplay: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
    },
    todayEmoji: {
        fontSize: 48,
    },
    todayLabel: {
        ...typography.body,
    },
    todayMood: {
        ...typography.h2,
        marginTop: spacing.xs,
    },
    todaySubtitle: {
        ...typography.caption,
        marginTop: spacing.xs,
    },
    logPrompt: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
    },
    logPromptText: {
        flex: 1,
    },
    statsRow: {
        flexDirection: 'row',
        paddingHorizontal: spacing.md,
        marginTop: spacing.md,
        gap: spacing.sm,
    },
    statCard: {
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
    statNumber: {
        ...typography.h2,
        marginBottom: spacing.xs,
    },
    statLabel: {
        ...typography.small,
        textAlign: 'center',
    },
    fab: {
        position: 'absolute',
        bottom: spacing.lg,
        right: spacing.lg,
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#6C63FF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
});

export default HomeScreen;
