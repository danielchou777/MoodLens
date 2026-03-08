/**
 * dateUtils.js
 * Date formatting and manipulation helper functions.
 */

/**
 * Format a date object into a readable string
 * @param {Date|string} date - Date to format
 * @returns {string} Formatted date string (e.g., "Mon, 8 Mar 2026")
 */
export const formatDate = (date) => {
    const d = new Date(date);
    const options = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
    return d.toLocaleDateString('en-GB', options);
};

/**
 * Format a date into a short form
 * @param {Date|string} date - Date to format
 * @returns {string} Short date string (e.g., "8 Mar")
 */
export const formatShortDate = (date) => {
    const d = new Date(date);
    const options = { day: 'numeric', month: 'short' };
    return d.toLocaleDateString('en-GB', options);
};

/**
 * Format time from a date object
 * @param {Date|string} date - Date to format
 * @returns {string} Time string (e.g., "14:30")
 */
export const formatTime = (date) => {
    const d = new Date(date);
    return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
};

/**
 * Get greeting based on time of day
 * @returns {string} Greeting message
 */
export const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    if (hour < 21) return 'Good Evening';
    return 'Good Night';
};

/**
 * Check if a date is today
 * @param {Date|string} date - Date to check
 * @returns {boolean} True if the date is today
 */
export const isToday = (date) => {
    const d = new Date(date);
    const today = new Date();
    return (
        d.getFullYear() === today.getFullYear() &&
        d.getMonth() === today.getMonth() &&
        d.getDate() === today.getDate()
    );
};

/**
 * Check if a date is yesterday
 * @param {Date|string} date - Date to check
 * @returns {boolean} True if the date is yesterday
 */
export const isYesterday = (date) => {
    const d = new Date(date);
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return (
        d.getFullYear() === yesterday.getFullYear() &&
        d.getMonth() === yesterday.getMonth() &&
        d.getDate() === yesterday.getDate()
    );
};

/**
 * Get a relative date label (Today, Yesterday, or formatted date)
 * @param {Date|string} date - Date to label
 * @returns {string} Relative date label
 */
export const getRelativeDate = (date) => {
    if (isToday(date)) return 'Today';
    if (isYesterday(date)) return 'Yesterday';
    return formatDate(date);
};

/**
 * Get the start and end of a week containing the given date
 * @param {Date} date - Any date in the week
 * @returns {Object} Object with start and end Date objects
 */
export const getWeekRange = (date) => {
    const d = new Date(date);
    const day = d.getDay();
    const start = new Date(d);
    start.setDate(d.getDate() - day);
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    end.setHours(23, 59, 59, 999);
    return { start, end };
};

/**
 * Get dates for the last N days
 * @param {number} n - Number of days
 * @returns {Array<Date>} Array of Date objects
 */
export const getLastNDays = (n) => {
    const dates = [];
    for (let i = n - 1; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        d.setHours(0, 0, 0, 0);
        dates.push(d);
    }
    return dates;
};
