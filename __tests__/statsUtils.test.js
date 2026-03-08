/**
 * statsUtils.test.js
 * Unit tests for statistics calculation utilities.
 */

import {
    calculateAverageMood,
    getMoodDistribution,
    getMostCommonMood,
    calculateStreak,
    getEntriesByDateRange,
    getDailyMoodData,
    getHabitFrequency,
} from '../utils/statsUtils';

describe('Statistics Utilities', () => {
    const mockEntries = [
        { id: '1', mood: 5, date: new Date().toISOString(), habits: ['exercise', 'sleep'] },
        { id: '2', mood: 4, date: new Date().toISOString(), habits: ['exercise'] },
        { id: '3', mood: 3, date: new Date(Date.now() - 86400000).toISOString(), habits: ['reading'] },
        { id: '4', mood: 4, date: new Date(Date.now() - 86400000 * 2).toISOString(), habits: ['exercise', 'social'] },
        { id: '5', mood: 2, date: new Date(Date.now() - 86400000 * 3).toISOString(), habits: [] },
    ];

    describe('calculateAverageMood', () => {
        it('should calculate correct average', () => {
            const avg = calculateAverageMood(mockEntries);
            expect(avg).toBe(3.6); // (5+4+3+4+2)/5 = 3.6
        });

        it('should return 0 for empty array', () => {
            expect(calculateAverageMood([])).toBe(0);
        });

        it('should return 0 for null input', () => {
            expect(calculateAverageMood(null)).toBe(0);
        });

        it('should handle single entry', () => {
            expect(calculateAverageMood([{ mood: 5 }])).toBe(5);
        });
    });

    describe('getMoodDistribution', () => {
        it('should count mood occurrences correctly', () => {
            const dist = getMoodDistribution(mockEntries);
            expect(dist[5]).toBe(1);
            expect(dist[4]).toBe(2);
            expect(dist[3]).toBe(1);
            expect(dist[2]).toBe(1);
            expect(dist[1]).toBe(0);
        });

        it('should return zero counts for empty array', () => {
            const dist = getMoodDistribution([]);
            expect(dist).toEqual({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 });
        });

        it('should handle null input', () => {
            const dist = getMoodDistribution(null);
            expect(dist).toEqual({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 });
        });
    });

    describe('getMostCommonMood', () => {
        it('should return the most common mood', () => {
            expect(getMostCommonMood(mockEntries)).toBe(4);
        });

        it('should return null for empty array', () => {
            expect(getMostCommonMood([])).toBeNull();
        });

        it('should return null for null input', () => {
            expect(getMostCommonMood(null)).toBeNull();
        });
    });

    describe('calculateStreak', () => {
        it('should calculate streak for consecutive days', () => {
            const streak = calculateStreak(mockEntries);
            expect(streak).toBeGreaterThanOrEqual(1);
        });

        it('should return 0 for empty array', () => {
            expect(calculateStreak([])).toBe(0);
        });

        it('should return 0 for null input', () => {
            expect(calculateStreak(null)).toBe(0);
        });

        it('should return 0 if last entry is more than 1 day old', () => {
            const oldEntries = [
                { id: '1', mood: 3, date: new Date(Date.now() - 86400000 * 5).toISOString() },
            ];
            expect(calculateStreak(oldEntries)).toBe(0);
        });
    });

    describe('getEntriesByDateRange', () => {
        it('should filter entries within date range', () => {
            const start = new Date(Date.now() - 86400000 * 2);
            const end = new Date();
            const filtered = getEntriesByDateRange(mockEntries, start, end);
            expect(filtered.length).toBeGreaterThan(0);
            expect(filtered.length).toBeLessThanOrEqual(mockEntries.length);
        });

        it('should return empty array for null input', () => {
            const result = getEntriesByDateRange(null, new Date(), new Date());
            expect(result).toEqual([]);
        });

        it('should return empty array for out-of-range dates', () => {
            const start = new Date(2020, 0, 1);
            const end = new Date(2020, 0, 2);
            const result = getEntriesByDateRange(mockEntries, start, end);
            expect(result).toEqual([]);
        });
    });

    describe('getDailyMoodData', () => {
        it('should return data for the specified number of days', () => {
            const data = getDailyMoodData(mockEntries, 7);
            expect(data).toHaveLength(7);
        });

        it('should have date, mood, and label properties', () => {
            const data = getDailyMoodData(mockEntries, 3);
            data.forEach((item) => {
                expect(item).toHaveProperty('date');
                expect(item).toHaveProperty('mood');
                expect(item).toHaveProperty('label');
            });
        });

        it('should return empty array for null entries', () => {
            expect(getDailyMoodData(null, 7)).toEqual([]);
        });
    });

    describe('getHabitFrequency', () => {
        it('should count habit occurrences', () => {
            const freq = getHabitFrequency(mockEntries);
            expect(freq.exercise).toBe(3);
            expect(freq.sleep).toBe(1);
            expect(freq.reading).toBe(1);
            expect(freq.social).toBe(1);
        });

        it('should return empty object for no entries', () => {
            expect(getHabitFrequency([])).toEqual({});
        });

        it('should return empty object for null input', () => {
            expect(getHabitFrequency(null)).toEqual({});
        });
    });
});
