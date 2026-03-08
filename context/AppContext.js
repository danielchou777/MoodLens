/**
 * AppContext.js
 * Global application context provider using React Context API.
 * Manages journal entries, user settings, and provides CRUD operations.
 * Data is persisted to AsyncStorage and loaded on app mount.
 */

import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { saveEntries, loadEntries, saveSettings, loadSettings, clearAllData } from '../utils/storage';
import { lightTheme, darkTheme } from '../utils/theme';
import { calculateStreak } from '../utils/statsUtils';

// ─── Action Types ─────────────────────────────────────────────────
const ACTIONS = {
    SET_ENTRIES: 'SET_ENTRIES',
    ADD_ENTRY: 'ADD_ENTRY',
    DELETE_ENTRY: 'DELETE_ENTRY',
    UPDATE_ENTRY: 'UPDATE_ENTRY',
    SET_SETTINGS: 'SET_SETTINGS',
    TOGGLE_THEME: 'TOGGLE_THEME',
    UPDATE_PROFILE: 'UPDATE_PROFILE',
    SET_LOADING: 'SET_LOADING',
    CLEAR_ALL: 'CLEAR_ALL',
};

// ─── Initial State ────────────────────────────────────────────────
const initialState = {
    entries: [],
    settings: {
        darkMode: false,
        userName: 'User',
        notifications: true,
    },
    isLoading: true,
    streak: 0,
};

// ─── Reducer ──────────────────────────────────────────────────────
const appReducer = (state, action) => {
    switch (action.type) {
        case ACTIONS.SET_ENTRIES: {
            const entries = action.payload;
            return {
                ...state,
                entries,
                streak: calculateStreak(entries),
            };
        }
        case ACTIONS.ADD_ENTRY: {
            const newEntries = [action.payload, ...state.entries];
            return {
                ...state,
                entries: newEntries,
                streak: calculateStreak(newEntries),
            };
        }
        case ACTIONS.DELETE_ENTRY: {
            const filteredEntries = state.entries.filter(
                (entry) => entry.id !== action.payload
            );
            return {
                ...state,
                entries: filteredEntries,
                streak: calculateStreak(filteredEntries),
            };
        }
        case ACTIONS.UPDATE_ENTRY: {
            const updatedEntries = state.entries.map((entry) =>
                entry.id === action.payload.id ? action.payload : entry
            );
            return {
                ...state,
                entries: updatedEntries,
                streak: calculateStreak(updatedEntries),
            };
        }
        case ACTIONS.SET_SETTINGS:
            return {
                ...state,
                settings: { ...state.settings, ...action.payload },
            };
        case ACTIONS.TOGGLE_THEME:
            return {
                ...state,
                settings: {
                    ...state.settings,
                    darkMode: !state.settings.darkMode,
                },
            };
        case ACTIONS.UPDATE_PROFILE:
            return {
                ...state,
                settings: {
                    ...state.settings,
                    userName: action.payload,
                },
            };
        case ACTIONS.SET_LOADING:
            return {
                ...state,
                isLoading: action.payload,
            };
        case ACTIONS.CLEAR_ALL:
            return {
                ...initialState,
                isLoading: false,
                settings: {
                    ...initialState.settings,
                    darkMode: state.settings.darkMode,
                },
            };
        default:
            return state;
    }
};

// ─── Context ──────────────────────────────────────────────────────
const AppContext = createContext(null);

/**
 * AppProvider component wraps the app and provides global state.
 */
export const AppProvider = ({ children }) => {
    const [state, dispatch] = useReducer(appReducer, initialState);

    // Load persisted data on mount
    useEffect(() => {
        const loadData = async () => {
            try {
                const [entries, settings] = await Promise.all([
                    loadEntries(),
                    loadSettings(),
                ]);
                if (entries) {
                    dispatch({ type: ACTIONS.SET_ENTRIES, payload: entries });
                }
                if (settings) {
                    dispatch({ type: ACTIONS.SET_SETTINGS, payload: settings });
                }
            } catch (error) {
                console.error('Error loading data:', error);
            } finally {
                dispatch({ type: ACTIONS.SET_LOADING, payload: false });
            }
        };
        loadData();
    }, []);

    // Persist entries when they change
    useEffect(() => {
        if (!state.isLoading) {
            saveEntries(state.entries);
        }
    }, [state.entries, state.isLoading]);

    // Persist settings when they change
    useEffect(() => {
        if (!state.isLoading) {
            saveSettings(state.settings);
        }
    }, [state.settings, state.isLoading]);

    // ─── CRUD Operations ───────────────────────────────────────────
    const addEntry = useCallback((entry) => {
        const newEntry = {
            ...entry,
            id: Date.now().toString(),
            date: new Date().toISOString(),
        };
        dispatch({ type: ACTIONS.ADD_ENTRY, payload: newEntry });
        return newEntry;
    }, []);

    const deleteEntry = useCallback((id) => {
        dispatch({ type: ACTIONS.DELETE_ENTRY, payload: id });
    }, []);

    const updateEntry = useCallback((entry) => {
        dispatch({ type: ACTIONS.UPDATE_ENTRY, payload: entry });
    }, []);

    const toggleTheme = useCallback(() => {
        dispatch({ type: ACTIONS.TOGGLE_THEME });
    }, []);

    const updateProfile = useCallback((name) => {
        dispatch({ type: ACTIONS.UPDATE_PROFILE, payload: name });
    }, []);

    const clearAll = useCallback(async () => {
        await clearAllData();
        dispatch({ type: ACTIONS.CLEAR_ALL });
    }, []);

    // Get the current theme based on settings
    const theme = state.settings.darkMode ? darkTheme : lightTheme;

    const value = {
        ...state,
        theme,
        addEntry,
        deleteEntry,
        updateEntry,
        toggleTheme,
        updateProfile,
        clearAll,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

/**
 * Custom hook to access the app context
 * @returns {Object} App context value
 */
export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};

export default AppContext;
