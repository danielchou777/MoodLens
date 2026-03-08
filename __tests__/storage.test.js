/**
 * storage.test.js
 * Unit tests for AsyncStorage helper utilities.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    saveEntries,
    loadEntries,
    saveSettings,
    loadSettings,
    clearAllData,
} from '../utils/storage';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
    setItem: jest.fn(() => Promise.resolve()),
    getItem: jest.fn(() => Promise.resolve(null)),
    multiRemove: jest.fn(() => Promise.resolve()),
}));

describe('Storage Utilities', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('saveEntries', () => {
        it('should save entries to AsyncStorage', async () => {
            const entries = [
                { id: '1', mood: 4, notes: 'Good day', date: '2026-03-01' },
            ];
            const result = await saveEntries(entries);
            expect(result).toBe(true);
            expect(AsyncStorage.setItem).toHaveBeenCalledWith(
                '@moodlens_entries',
                JSON.stringify(entries)
            );
        });

        it('should handle save errors gracefully', async () => {
            AsyncStorage.setItem.mockRejectedValueOnce(new Error('Storage full'));
            const result = await saveEntries([]);
            expect(result).toBe(false);
        });

        it('should save an empty array', async () => {
            const result = await saveEntries([]);
            expect(result).toBe(true);
            expect(AsyncStorage.setItem).toHaveBeenCalledWith(
                '@moodlens_entries',
                '[]'
            );
        });
    });

    describe('loadEntries', () => {
        it('should load entries from AsyncStorage', async () => {
            const entries = [{ id: '1', mood: 3 }];
            AsyncStorage.getItem.mockResolvedValueOnce(JSON.stringify(entries));
            const result = await loadEntries();
            expect(result).toEqual(entries);
        });

        it('should return empty array when no data exists', async () => {
            AsyncStorage.getItem.mockResolvedValueOnce(null);
            const result = await loadEntries();
            expect(result).toEqual([]);
        });

        it('should handle load errors gracefully', async () => {
            AsyncStorage.getItem.mockRejectedValueOnce(new Error('Read error'));
            const result = await loadEntries();
            expect(result).toEqual([]);
        });
    });

    describe('saveSettings', () => {
        it('should save settings to AsyncStorage', async () => {
            const settings = { darkMode: true, userName: 'Test' };
            const result = await saveSettings(settings);
            expect(result).toBe(true);
            expect(AsyncStorage.setItem).toHaveBeenCalledWith(
                '@moodlens_settings',
                JSON.stringify(settings)
            );
        });

        it('should handle save errors', async () => {
            AsyncStorage.setItem.mockRejectedValueOnce(new Error('Error'));
            const result = await saveSettings({});
            expect(result).toBe(false);
        });
    });

    describe('loadSettings', () => {
        it('should load settings from AsyncStorage', async () => {
            const settings = { darkMode: false, userName: 'User' };
            AsyncStorage.getItem.mockResolvedValueOnce(JSON.stringify(settings));
            const result = await loadSettings();
            expect(result).toEqual(settings);
        });

        it('should return null when no settings exist', async () => {
            AsyncStorage.getItem.mockResolvedValueOnce(null);
            const result = await loadSettings();
            expect(result).toBeNull();
        });
    });

    describe('clearAllData', () => {
        it('should clear all app data', async () => {
            const result = await clearAllData();
            expect(result).toBe(true);
            expect(AsyncStorage.multiRemove).toHaveBeenCalledWith([
                '@moodlens_entries',
                '@moodlens_settings',
            ]);
        });

        it('should handle clear errors', async () => {
            AsyncStorage.multiRemove.mockRejectedValueOnce(new Error('Error'));
            const result = await clearAllData();
            expect(result).toBe(false);
        });
    });
});
