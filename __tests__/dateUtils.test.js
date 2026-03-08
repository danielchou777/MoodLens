/**
 * dateUtils.test.js
 * Unit tests for date formatting and manipulation utilities.
 */

import {
    formatDate,
    formatShortDate,
    formatTime,
    getGreeting,
    isToday,
    isYesterday,
    getRelativeDate,
    getWeekRange,
    getLastNDays,
} from '../utils/dateUtils';

describe('Date Utilities', () => {
    describe('formatDate', () => {
        it('should format a date correctly', () => {
            const result = formatDate('2026-03-08T12:00:00');
            expect(result).toContain('Mar');
            expect(result).toContain('2026');
        });

        it('should handle Date object input', () => {
            const result = formatDate(new Date(2026, 2, 8));
            expect(result).toContain('8');
            expect(result).toContain('Mar');
        });
    });

    describe('formatShortDate', () => {
        it('should return short date format', () => {
            const result = formatShortDate('2026-03-08T12:00:00');
            expect(result).toContain('8');
            expect(result).toContain('Mar');
        });
    });

    describe('formatTime', () => {
        it('should return a time string', () => {
            const result = formatTime('2026-03-08T14:30:00');
            expect(result).toMatch(/\d{2}:\d{2}/);
        });
    });

    describe('getGreeting', () => {
        it('should return a greeting string', () => {
            const greeting = getGreeting();
            expect(['Good Morning', 'Good Afternoon', 'Good Evening', 'Good Night']).toContain(
                greeting
            );
        });
    });

    describe('isToday', () => {
        it('should return true for today', () => {
            expect(isToday(new Date())).toBe(true);
        });

        it('should return false for yesterday', () => {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            expect(isToday(yesterday)).toBe(false);
        });

        it('should return false for a future date', () => {
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            expect(isToday(tomorrow)).toBe(false);
        });
    });

    describe('isYesterday', () => {
        it('should return true for yesterday', () => {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            expect(isYesterday(yesterday)).toBe(true);
        });

        it('should return false for today', () => {
            expect(isYesterday(new Date())).toBe(false);
        });
    });

    describe('getRelativeDate', () => {
        it('should return "Today" for today', () => {
            expect(getRelativeDate(new Date())).toBe('Today');
        });

        it('should return "Yesterday" for yesterday', () => {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            expect(getRelativeDate(yesterday)).toBe('Yesterday');
        });

        it('should return formatted date for older dates', () => {
            const oldDate = new Date(2025, 0, 1);
            const result = getRelativeDate(oldDate);
            expect(result).toContain('Jan');
            expect(result).toContain('2025');
        });
    });

    describe('getWeekRange', () => {
        it('should return start and end of week', () => {
            const date = new Date(2026, 2, 8); // Sunday
            const range = getWeekRange(date);
            expect(range).toHaveProperty('start');
            expect(range).toHaveProperty('end');
            expect(range.start).toBeInstanceOf(Date);
            expect(range.end).toBeInstanceOf(Date);
            expect(range.end >= range.start).toBe(true);
        });
    });

    describe('getLastNDays', () => {
        it('should return correct number of dates', () => {
            const dates = getLastNDays(7);
            expect(dates).toHaveLength(7);
        });

        it('should end with today', () => {
            const dates = getLastNDays(7);
            const lastDate = dates[dates.length - 1];
            const today = new Date();
            expect(lastDate.getDate()).toBe(today.getDate());
        });

        it('should return dates in ascending order', () => {
            const dates = getLastNDays(5);
            for (let i = 1; i < dates.length; i++) {
                expect(dates[i] > dates[i - 1]).toBe(true);
            }
        });
    });
});
