/**
 * moodUtils.test.js
 * Unit tests for mood utility functions and mappings.
 */

import {
    getMoodEmoji,
    getMoodLabel,
    getMoodColor,
    getMoodGradient,
    getAllMoodValues,
    MOOD_EMOJIS,
    MOOD_LABELS,
    MOOD_COLORS,
    MOOD_GRADIENTS,
    HABIT_TAGS,
} from '../utils/moodUtils';

describe('Mood Utilities', () => {
    describe('getMoodEmoji', () => {
        it('should return correct emoji for each mood value', () => {
            expect(getMoodEmoji(1)).toBe('😢');
            expect(getMoodEmoji(2)).toBe('😟');
            expect(getMoodEmoji(3)).toBe('😐');
            expect(getMoodEmoji(4)).toBe('🙂');
            expect(getMoodEmoji(5)).toBe('😄');
        });

        it('should return default emoji for invalid mood', () => {
            expect(getMoodEmoji(0)).toBe('😐');
            expect(getMoodEmoji(6)).toBe('😐');
            expect(getMoodEmoji(undefined)).toBe('😐');
        });
    });

    describe('getMoodLabel', () => {
        it('should return correct label for each mood value', () => {
            expect(getMoodLabel(1)).toBe('Terrible');
            expect(getMoodLabel(2)).toBe('Bad');
            expect(getMoodLabel(3)).toBe('Okay');
            expect(getMoodLabel(4)).toBe('Good');
            expect(getMoodLabel(5)).toBe('Great');
        });

        it('should return "Unknown" for invalid mood', () => {
            expect(getMoodLabel(0)).toBe('Unknown');
            expect(getMoodLabel(99)).toBe('Unknown');
        });
    });

    describe('getMoodColor', () => {
        it('should return a valid hex color for each mood', () => {
            for (let i = 1; i <= 5; i++) {
                const color = getMoodColor(i);
                expect(color).toMatch(/^#[0-9A-Fa-f]{6}$/);
            }
        });

        it('should return default color for invalid mood', () => {
            expect(getMoodColor(0)).toBe('#FFD93D');
        });
    });

    describe('getMoodGradient', () => {
        it('should return an array of 2 colors for each mood', () => {
            for (let i = 1; i <= 5; i++) {
                const gradient = getMoodGradient(i);
                expect(gradient).toHaveLength(2);
                expect(gradient[0]).toMatch(/^#[0-9A-Fa-f]{6}$/);
                expect(gradient[1]).toMatch(/^#[0-9A-Fa-f]{6}$/);
            }
        });

        it('should return default gradient for invalid mood', () => {
            const gradient = getMoodGradient(0);
            expect(gradient).toEqual(['#FFD93D', '#FFC107']);
        });
    });

    describe('getAllMoodValues', () => {
        it('should return array [1, 2, 3, 4, 5]', () => {
            expect(getAllMoodValues()).toEqual([1, 2, 3, 4, 5]);
        });
    });

    describe('MOOD_EMOJIS constant', () => {
        it('should have entries for moods 1-5', () => {
            expect(Object.keys(MOOD_EMOJIS)).toHaveLength(5);
        });
    });

    describe('HABIT_TAGS constant', () => {
        it('should have at least 5 habit tags', () => {
            expect(HABIT_TAGS.length).toBeGreaterThanOrEqual(5);
        });

        it('should have id, label, and icon for each tag', () => {
            HABIT_TAGS.forEach((tag) => {
                expect(tag).toHaveProperty('id');
                expect(tag).toHaveProperty('label');
                expect(tag).toHaveProperty('icon');
            });
        });

        it('should have unique IDs', () => {
            const ids = HABIT_TAGS.map((t) => t.id);
            const uniqueIds = new Set(ids);
            expect(uniqueIds.size).toEqual(ids.length);
        });
    });
});
