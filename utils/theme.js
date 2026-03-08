/**
 * theme.js
 * App theme configuration with light and dark mode colour palettes.
 * Provides consistent design tokens across the entire application.
 */

export const lightTheme = {
    dark: false,
    colors: {
        primary: '#6C63FF',
        primaryLight: '#8B85FF',
        primaryDark: '#5A52E0',
        secondary: '#FF6584',
        background: '#F8F9FE',
        surface: '#FFFFFF',
        surfaceVariant: '#F0F0F8',
        text: '#1A1A2E',
        textSecondary: '#6B7280',
        textTertiary: '#9CA3AF',
        border: '#E5E7EB',
        error: '#EF4444',
        success: '#10B981',
        warning: '#F59E0B',
        card: '#FFFFFF',
        shadow: 'rgba(0, 0, 0, 0.08)',
        overlay: 'rgba(0, 0, 0, 0.5)',
        tabBar: '#FFFFFF',
        tabBarInactive: '#9CA3AF',
        gradient: ['#6C63FF', '#8B85FF'],
        headerGradient: ['#6C63FF', '#A78BFA'],
    },
};

export const darkTheme = {
    dark: true,
    colors: {
        primary: '#8B85FF',
        primaryLight: '#A78BFA',
        primaryDark: '#6C63FF',
        secondary: '#FF6584',
        background: '#0F0F1A',
        surface: '#1A1A2E',
        surfaceVariant: '#252540',
        text: '#F8F9FE',
        textSecondary: '#9CA3AF',
        textTertiary: '#6B7280',
        border: '#2D2D44',
        error: '#EF4444',
        success: '#10B981',
        warning: '#F59E0B',
        card: '#1A1A2E',
        shadow: 'rgba(0, 0, 0, 0.3)',
        overlay: 'rgba(0, 0, 0, 0.7)',
        tabBar: '#1A1A2E',
        tabBarInactive: '#6B7280',
        gradient: ['#1A1A2E', '#252540'],
        headerGradient: ['#2D1B69', '#1A1A2E'],
    },
};

/**
 * Common spacing values
 */
export const spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};

/**
 * Common border radius values
 */
export const borderRadius = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    round: 50,
};

/**
 * Typography scale
 */
export const typography = {
    h1: { fontSize: 32, fontWeight: '700', letterSpacing: -0.5 },
    h2: { fontSize: 24, fontWeight: '600', letterSpacing: -0.3 },
    h3: { fontSize: 20, fontWeight: '600' },
    body: { fontSize: 16, fontWeight: '400' },
    bodyBold: { fontSize: 16, fontWeight: '600' },
    caption: { fontSize: 14, fontWeight: '400' },
    small: { fontSize: 12, fontWeight: '400' },
};
