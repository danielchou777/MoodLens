/**
 * JournalScreen.js
 * Displays a list of all journal entries with search, filter, and delete functionality.
 */

import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TextInput,
    TouchableOpacity,
    Animated,
    StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import EntryCard from '../components/EntryCard';
import EmptyState from '../components/EmptyState';
import { spacing, borderRadius, typography } from '../utils/theme';

const JournalScreen = ({ navigation }) => {
    const { entries, deleteEntry, theme } = useAppContext();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedMoodFilter, setSelectedMoodFilter] = useState(null);
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
        }).start();
    }, []);

    // Filter entries based on search and mood filter
    const filteredEntries = useMemo(() => {
        let result = [...entries];

        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            result = result.filter(
                (entry) =>
                    (entry.notes && entry.notes.toLowerCase().includes(query)) ||
                    (entry.habits &&
                        entry.habits.some((h) => h.toLowerCase().includes(query)))
            );
        }

        if (selectedMoodFilter) {
            result = result.filter((entry) => entry.mood === selectedMoodFilter);
        }

        // Sort by date, newest first
        result.sort((a, b) => new Date(b.date) - new Date(a.date));
        return result;
    }, [entries, searchQuery, selectedMoodFilter]);

    const moodFilters = [
        { value: null, label: 'All' },
        { value: 5, label: '😄' },
        { value: 4, label: '🙂' },
        { value: 3, label: '😐' },
        { value: 2, label: '😟' },
        { value: 1, label: '😢' },
    ];

    const renderEntry = ({ item, index }) => (
        <Animated.View
            style={{
                opacity: fadeAnim,
                transform: [
                    {
                        translateY: fadeAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [20, 0],
                        }),
                    },
                ],
            }}
        >
            <EntryCard
                entry={item}
                onDelete={deleteEntry}
                onPress={() => { }}
            />
        </Animated.View>
    );

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <StatusBar
                barStyle={theme.dark ? 'light-content' : 'dark-content'}
            />
            {/* Header */}
            <View style={[styles.header, { backgroundColor: theme.colors.surface }]}>
                <Text style={[styles.title, { color: theme.colors.text }]}>
                    Journal
                </Text>
                <TouchableOpacity
                    style={[styles.addButton, { backgroundColor: theme.colors.primary }]}
                    onPress={() => navigation.navigate('NewEntry')}
                >
                    <Ionicons name="add" size={22} color="#FFFFFF" />
                </TouchableOpacity>
            </View>

            {/* Search Bar */}
            <View style={[styles.searchContainer, { backgroundColor: theme.colors.surface }]}>
                <View
                    style={[
                        styles.searchBar,
                        { backgroundColor: theme.colors.surfaceVariant },
                    ]}
                >
                    <Ionicons
                        name="search"
                        size={18}
                        color={theme.colors.textTertiary}
                    />
                    <TextInput
                        style={[styles.searchInput, { color: theme.colors.text }]}
                        placeholder="Search entries..."
                        placeholderTextColor={theme.colors.textTertiary}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery('')}>
                            <Ionicons
                                name="close-circle"
                                size={18}
                                color={theme.colors.textTertiary}
                            />
                        </TouchableOpacity>
                    )}
                </View>

                {/* Mood filter chips */}
                <View style={styles.filterRow}>
                    {moodFilters.map((filter) => (
                        <TouchableOpacity
                            key={filter.label}
                            style={[
                                styles.filterChip,
                                {
                                    backgroundColor:
                                        selectedMoodFilter === filter.value
                                            ? theme.colors.primary + '20'
                                            : theme.colors.surfaceVariant,
                                    borderColor:
                                        selectedMoodFilter === filter.value
                                            ? theme.colors.primary
                                            : 'transparent',
                                },
                            ]}
                            onPress={() => setSelectedMoodFilter(filter.value)}
                        >
                            <Text
                                style={[
                                    styles.filterLabel,
                                    {
                                        color:
                                            selectedMoodFilter === filter.value
                                                ? theme.colors.primary
                                                : theme.colors.textSecondary,
                                    },
                                ]}
                            >
                                {filter.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            {/* Entry Count */}
            <Text style={[styles.countText, { color: theme.colors.textTertiary }]}>
                {filteredEntries.length}{' '}
                {filteredEntries.length === 1 ? 'entry' : 'entries'}
            </Text>

            {/* Entries List */}
            <FlatList
                data={filteredEntries}
                renderItem={renderEntry}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <EmptyState
                        icon="journal-outline"
                        title="No entries yet"
                        subtitle="Start tracking your mood by tapping the + button above"
                    />
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 60,
        paddingBottom: spacing.md,
        paddingHorizontal: spacing.lg,
    },
    title: {
        ...typography.h1,
    },
    addButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
    searchContainer: {
        paddingHorizontal: spacing.md,
        paddingBottom: spacing.md,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: borderRadius.md,
        gap: spacing.sm,
    },
    searchInput: {
        flex: 1,
        ...typography.body,
        paddingVertical: 4,
    },
    filterRow: {
        flexDirection: 'row',
        marginTop: spacing.sm,
        gap: spacing.xs,
    },
    filterChip: {
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.round,
        borderWidth: 1.5,
    },
    filterLabel: {
        ...typography.caption,
        fontWeight: '500',
    },
    countText: {
        ...typography.small,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.xs,
    },
    listContent: {
        paddingBottom: spacing.xxl * 2,
    },
});

export default JournalScreen;
