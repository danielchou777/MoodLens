/**
 * storage.js
 * AsyncStorage helper utilities for persisting and retrieving data.
 * Provides a clean abstraction layer over @react-native-async-storage/async-storage.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const ENTRIES_KEY = '@moodlens_entries';
const SETTINGS_KEY = '@moodlens_settings';

/**
 * Save journal entries to AsyncStorage
 * @param {Array} entries - Array of journal entry objects
 * @returns {Promise<boolean>} Success status
 */
export const saveEntries = async (entries) => {
  try {
    const jsonValue = JSON.stringify(entries);
    await AsyncStorage.setItem(ENTRIES_KEY, jsonValue);
    return true;
  } catch (error) {
    console.error('Error saving entries:', error);
    return false;
  }
};

/**
 * Load journal entries from AsyncStorage
 * @returns {Promise<Array>} Array of journal entry objects
 */
export const loadEntries = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(ENTRIES_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Error loading entries:', error);
    return [];
  }
};

/**
 * Save user settings to AsyncStorage
 * @param {Object} settings - Settings object
 * @returns {Promise<boolean>} Success status
 */
export const saveSettings = async (settings) => {
  try {
    const jsonValue = JSON.stringify(settings);
    await AsyncStorage.setItem(SETTINGS_KEY, jsonValue);
    return true;
  } catch (error) {
    console.error('Error saving settings:', error);
    return false;
  }
};

/**
 * Load user settings from AsyncStorage
 * @returns {Promise<Object|null>} Settings object or null
 */
export const loadSettings = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(SETTINGS_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error('Error loading settings:', error);
    return null;
  }
};

/**
 * Clear all app data from AsyncStorage
 * @returns {Promise<boolean>} Success status
 */
export const clearAllData = async () => {
  try {
    await AsyncStorage.multiRemove([ENTRIES_KEY, SETTINGS_KEY]);
    return true;
  } catch (error) {
    console.error('Error clearing data:', error);
    return false;
  }
};
