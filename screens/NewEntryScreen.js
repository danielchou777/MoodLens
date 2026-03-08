/**
 * NewEntryScreen.js
 * Screen for creating a new mood journal entry.
 * Includes mood selection, notes input, habit tagging, and save functionality.
 */

import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TextInput,
    TouchableOpacity,
    Alert,
    Animated,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import MoodSelector from '../components/MoodSelector';
import HabitChip from '../components/HabitChip';
import { HABIT_TAGS } from '../utils/moodUtils';
import { spacing, borderRadius, typography } from '../utils/theme';

const NewEntryScreen = ({ navigation }) => {
    const { addEntry, theme } = useAppContext();
    const [selectedMood, setSelectedMood] = useState(null);
    const [notes, setNotes] = useState('');
    const [selectedHabits, setSelectedHabits] = useState([]);
    const saveAnim = useRef(new Animated.Value(1)).current;

    const toggleHabit = (habitId) => {
        setSelectedHabits((prev) =>
            prev.includes(habitId)
                ? prev.filter((id) => id !== habitId)
                : [...prev, habitId]
        );
    };

    const handleSave = () => {
        if (!selectedMood) {
            Alert.alert('Select a Mood', 'Please select how you are feeling before saving.');
            return;
        }

        // Animate save button
        Animated.sequence([
            Animated.timing(saveAnim, {
                toValue: 0.9,
                duration: 100,
                useNativeDriver: true,
            }),
            Animated.spring(saveAnim, {
                toValue: 1,
                friction: 3,
                tension: 100,
                useNativeDriver: true,
            }),
        ]).start();

        const entry = {
            mood: selectedMood,
            notes: notes.trim(),
            habits: selectedHabits,
        };

        addEntry(entry);

        Alert.alert(
            'Entry Saved! ✨',
            'Your mood has been logged successfully.',
            [
                {
                    text: 'OK',
                    onPress: () => navigation.goBack(),
                },
            ]
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <StatusBar barStyle={theme.dark ? 'light-content' : 'dark-content'} />

            {/* Header */}
            <View style={[styles.header, { backgroundColor: theme.colors.surface }]}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                    <Ionicons name="close" size={24} color={theme.colors.text} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
                    New Entry
                </Text>
                <View style={{ width: 24 }} />
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                >
                    {/* Mood Selector */}
                    <View
                        style={[
                            styles.section,
                            { backgroundColor: theme.colors.surface },
                        ]}
                    >
                        <MoodSelector
                            selectedMood={selectedMood}
                            onMoodSelect={setSelectedMood}
                        />
                    </View>

                    {/* Notes Input */}
                    <View
                        style={[
                            styles.section,
                            { backgroundColor: theme.colors.surface },
                        ]}
                    >
                        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                            <Ionicons name="create-outline" size={18} color={theme.colors.primary} />
                            {'  '}What's on your mind?
                        </Text>
                        <TextInput
                            style={[
                                styles.notesInput,
                                {
                                    color: theme.colors.text,
                                    backgroundColor: theme.colors.surfaceVariant,
                                    borderColor: theme.colors.border,
                                },
                            ]}
                            placeholder="Write about your day..."
                            placeholderTextColor={theme.colors.textTertiary}
                            multiline
                            numberOfLines={6}
                            textAlignVertical="top"
                            value={notes}
                            onChangeText={setNotes}
                            maxLength={1000}
                        />
                        <Text style={[styles.charCount, { color: theme.colors.textTertiary }]}>
                            {notes.length}/1000
                        </Text>
                    </View>

                    {/* Habit Tags */}
                    <View
                        style={[
                            styles.section,
                            { backgroundColor: theme.colors.surface },
                        ]}
                    >
                        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                            <Ionicons name="pricetag-outline" size={18} color={theme.colors.primary} />
                            {'  '}Activities & Habits
                        </Text>
                        <View style={styles.habitsContainer}>
                            {HABIT_TAGS.map((habit) => (
                                <HabitChip
                                    key={habit.id}
                                    label={habit.label}
                                    icon={habit.icon}
                                    isSelected={selectedHabits.includes(habit.id)}
                                    onPress={() => toggleHabit(habit.id)}
                                />
                            ))}
                        </View>
                    </View>

                    {/* Save Button */}
                    <Animated.View
                        style={[
                            styles.saveButtonContainer,
                            { transform: [{ scale: saveAnim }] },
                        ]}
                    >
                        <TouchableOpacity
                            style={[
                                styles.saveButton,
                                {
                                    backgroundColor: selectedMood
                                        ? theme.colors.primary
                                        : theme.colors.textTertiary,
                                },
                            ]}
                            onPress={handleSave}
                            activeOpacity={0.8}
                        >
                            <Ionicons name="checkmark-circle" size={22} color="#FFFFFF" />
                            <Text style={styles.saveButtonText}>Save Entry</Text>
                        </TouchableOpacity>
                    </Animated.View>

                    <View style={{ height: spacing.xxl }} />
                </ScrollView>
            </KeyboardAvoidingView>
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
    headerTitle: {
        ...typography.h3,
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: spacing.xxl,
    },
    section: {
        marginHorizontal: spacing.md,
        marginTop: spacing.md,
        borderRadius: borderRadius.lg,
        padding: spacing.lg,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    sectionTitle: {
        ...typography.bodyBold,
        marginBottom: spacing.md,
    },
    notesInput: {
        ...typography.body,
        borderRadius: borderRadius.md,
        padding: spacing.md,
        minHeight: 120,
        borderWidth: 1,
        lineHeight: 24,
    },
    charCount: {
        ...typography.small,
        textAlign: 'right',
        marginTop: spacing.xs,
    },
    habitsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    saveButtonContainer: {
        marginHorizontal: spacing.md,
        marginTop: spacing.lg,
    },
    saveButton: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: spacing.md,
        borderRadius: borderRadius.md,
        gap: spacing.sm,
        shadowColor: '#6C63FF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    saveButtonText: {
        ...typography.bodyBold,
        color: '#FFFFFF',
    },
});

export default NewEntryScreen;
