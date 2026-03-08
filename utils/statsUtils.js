/**
 * statsUtils.js
 * Utility functions for calculating mood statistics and trends.
 */

/**
 * Calculate the average mood from an array of entries
 * @param {Array} entries - Array of journal entry objects with mood property
 * @returns {number} Average mood value (1-5), or 0 if no entries
 */
export const calculateAverageMood = (entries) => {
    if (!entries || entries.length === 0) return 0;
    const sum = entries.reduce((acc, entry) => acc + entry.mood, 0);
    return Math.round((sum / entries.length) * 10) / 10;
};

/**
 * Get mood distribution (count of each mood value)
 * @param {Array} entries - Array of journal entry objects
 * @returns {Object} Object with mood values as keys and counts as values
 */
export const getMoodDistribution = (entries) => {
    const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    if (!entries) return distribution;
    entries.forEach((entry) => {
        if (distribution[entry.mood] !== undefined) {
            distribution[entry.mood]++;
        }
    });
    return distribution;
};

/**
 * Get the most common mood from entries
 * @param {Array} entries - Array of journal entry objects
 * @returns {number|null} Most common mood value, or null if no entries
 */
export const getMostCommonMood = (entries) => {
    if (!entries || entries.length === 0) return null;
    const distribution = getMoodDistribution(entries);
    let maxCount = 0;
    let maxMood = null;
    Object.entries(distribution).forEach(([mood, count]) => {
        if (count > maxCount) {
            maxCount = count;
            maxMood = parseInt(mood);
        }
    });
    return maxMood;
};

/**
 * Calculate the current streak (consecutive days with entries)
 * @param {Array} entries - Array of journal entry objects sorted by date (newest first)
 * @returns {number} Current streak count
 */
export const calculateStreak = (entries) => {
    if (!entries || entries.length === 0) return 0;

    // Sort entries by date, newest first
    const sorted = [...entries].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
    );

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Check if most recent entry is today or yesterday
    const lastEntryDate = new Date(sorted[0].date);
    lastEntryDate.setHours(0, 0, 0, 0);

    const diffDays = Math.floor((today - lastEntryDate) / (1000 * 60 * 60 * 24));
    if (diffDays > 1) return 0; // Streak broken

    // Count consecutive days
    let currentDate = new Date(lastEntryDate);
    const entryDates = new Set(
        sorted.map((entry) => {
            const d = new Date(entry.date);
            d.setHours(0, 0, 0, 0);
            return d.getTime();
        })
    );

    while (entryDates.has(currentDate.getTime())) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
    }

    return streak;
};

/**
 * Get entries filtered by date range
 * @param {Array} entries - Array of journal entry objects
 * @param {Date} startDate - Start of date range
 * @param {Date} endDate - End of date range
 * @returns {Array} Filtered entries
 */
export const getEntriesByDateRange = (entries, startDate, endDate) => {
    if (!entries) return [];
    return entries.filter((entry) => {
        const entryDate = new Date(entry.date);
        return entryDate >= startDate && entryDate <= endDate;
    });
};

/**
 * Get daily mood averages for a date range (for charting)
 * @param {Array} entries - Array of journal entry objects
 * @param {number} days - Number of past days to include
 * @returns {Array} Array of { date, mood, label } objects
 */
export const getDailyMoodData = (entries, days = 7) => {
    if (!entries) return [];
    const data = [];
    const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    for (let i = days - 1; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        d.setHours(0, 0, 0, 0);

        const nextDay = new Date(d);
        nextDay.setDate(d.getDate() + 1);

        const dayEntries = entries.filter((entry) => {
            const entryDate = new Date(entry.date);
            return entryDate >= d && entryDate < nextDay;
        });

        const avgMood = dayEntries.length > 0
            ? dayEntries.reduce((sum, e) => sum + e.mood, 0) / dayEntries.length
            : null;

        data.push({
            date: d.toISOString(),
            mood: avgMood,
            label: dayLabels[d.getDay()],
        });
    }

    return data;
};

/**
 * Get habit frequency from entries
 * @param {Array} entries - Array of journal entry objects
 * @returns {Object} Object with habit IDs as keys and counts as values
 */
export const getHabitFrequency = (entries) => {
    const frequency = {};
    if (!entries) return frequency;
    entries.forEach((entry) => {
        if (entry.habits) {
            entry.habits.forEach((habit) => {
                frequency[habit] = (frequency[habit] || 0) + 1;
            });
        }
    });
    return frequency;
};
