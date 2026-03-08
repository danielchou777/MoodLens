/**
 * moodUtils.js
 * Mood-related utility functions and mappings.
 * Maps mood values (1-5) to emojis, labels, and colour schemes.
 */

/**
 * Mood emoji mapping (1 = worst, 5 = best)
 */
export const MOOD_EMOJIS = {
    1: '😢',
    2: '😟',
    3: '😐',
    4: '🙂',
    5: '😄',
};

/**
 * Mood label mapping
 */
export const MOOD_LABELS = {
    1: 'Terrible',
    2: 'Bad',
    3: 'Okay',
    4: 'Good',
    5: 'Great',
};

/**
 * Mood colour mapping (used for backgrounds, charts, etc.)
 */
export const MOOD_COLORS = {
    1: '#FF6B6B',
    2: '#FFA06B',
    3: '#FFD93D',
    4: '#6BCB77',
    5: '#4D96FF',
};

/**
 * Mood gradient mapping (used for backgrounds)
 */
export const MOOD_GRADIENTS = {
    1: ['#FF6B6B', '#EE5A5A'],
    2: ['#FFA06B', '#FF8C42'],
    3: ['#FFD93D', '#FFC107'],
    4: ['#6BCB77', '#4CAF50'],
    5: ['#4D96FF', '#2196F3'],
};

/**
 * Get the emoji for a mood value
 * @param {number} mood - Mood value (1-5)
 * @returns {string} Emoji character
 */
export const getMoodEmoji = (mood) => {
    return MOOD_EMOJIS[mood] || '😐';
};

/**
 * Get the label for a mood value
 * @param {number} mood - Mood value (1-5)
 * @returns {string} Mood label
 */
export const getMoodLabel = (mood) => {
    return MOOD_LABELS[mood] || 'Unknown';
};

/**
 * Get the colour for a mood value
 * @param {number} mood - Mood value (1-5)
 * @returns {string} Hex colour string
 */
export const getMoodColor = (mood) => {
    return MOOD_COLORS[mood] || '#FFD93D';
};

/**
 * Get the gradient colours for a mood value
 * @param {number} mood - Mood value (1-5)
 * @returns {Array<string>} Array of gradient colour strings
 */
export const getMoodGradient = (mood) => {
    return MOOD_GRADIENTS[mood] || ['#FFD93D', '#FFC107'];
};

/**
 * Get all available mood values
 * @returns {Array<number>} Array of mood values [1, 2, 3, 4, 5]
 */
export const getAllMoodValues = () => {
    return [1, 2, 3, 4, 5];
};

/**
 * Available habit tags for journal entries
 */
export const HABIT_TAGS = [
    { id: 'exercise', label: 'Exercise', icon: 'fitness-center' },
    { id: 'sleep', label: 'Good Sleep', icon: 'bedtime' },
    { id: 'social', label: 'Social', icon: 'people' },
    { id: 'work', label: 'Productive', icon: 'work' },
    { id: 'nature', label: 'Nature', icon: 'park' },
    { id: 'reading', label: 'Reading', icon: 'book' },
    { id: 'meditation', label: 'Meditation', icon: 'self-improvement' },
    { id: 'music', label: 'Music', icon: 'music-note' },
    { id: 'cooking', label: 'Cooking', icon: 'restaurant' },
    { id: 'creative', label: 'Creative', icon: 'palette' },
];
