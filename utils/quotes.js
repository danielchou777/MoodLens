/**
 * quotes.js
 * Collection of inspirational wellness and mindfulness quotes.
 * Used by the HomeScreen to display a daily quote.
 */

const quotes = [
    { text: "The greatest glory in living lies not in never falling, but in rising every time we fall.", author: "Nelson Mandela" },
    { text: "Your mental health is a priority. Your happiness is essential. Your self-care is a necessity.", author: "Unknown" },
    { text: "Almost everything will work again if you unplug it for a few minutes, including you.", author: "Anne Lamott" },
    { text: "You don't have to control your thoughts. You just have to stop letting them control you.", author: "Dan Millman" },
    { text: "Self-care is not self-indulgence, it is self-preservation.", author: "Audre Lorde" },
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
    { text: "You are enough just as you are.", author: "Meghan Markle" },
    { text: "Be gentle with yourself, you're doing the best you can.", author: "Unknown" },
    { text: "Every day may not be good, but there is something good in every day.", author: "Alice Morse Earle" },
    { text: "Take a deep breath. It's just a bad day, not a bad life.", author: "Unknown" },
    { text: "The mind is everything. What you think you become.", author: "Buddha" },
    { text: "You are braver than you believe, stronger than you seem, and smarter than you think.", author: "A.A. Milne" },
    { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
    { text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson" },
    { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
    { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
    { text: "Mental health...is not a destination, but a process. It's about how you drive, not where you're going.", author: "Noam Shpancer" },
    { text: "Feelings are much like waves, we can't stop them from coming but we can choose which one to surf.", author: "Jonatan Mårtensson" },
    { text: "Nothing can dim the light that shines from within.", author: "Maya Angelou" },
    { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
    { text: "What we achieve inwardly will change outer reality.", author: "Plutarch" },
    { text: "Owning our story and loving ourselves through that process is the bravest thing that we'll ever do.", author: "Brené Brown" },
    { text: "Rest when you're weary. Refresh and renew yourself, your body, your mind, your spirit. Then get back to work.", author: "Ralph Marston" },
    { text: "Caring for your body, mind, and spirit is your greatest and grandest responsibility.", author: "Deepak Chopra" },
    { text: "Don't believe everything you think.", author: "Unknown" },
    { text: "You, yourself, as much as anybody in the entire universe, deserve your love and affection.", author: "Buddha" },
    { text: "Promise me you'll always remember: You're braver than you believe, and stronger than you seem.", author: "A.A. Milne" },
    { text: "The only person you are destined to become is the person you decide to be.", author: "Ralph Waldo Emerson" },
    { text: "Life isn't about waiting for the storm to pass, it's about learning to dance in the rain.", author: "Vivian Greene" },
];

/**
 * Get a random quote from the collection
 * @returns {Object} Quote object with text and author properties
 */
export const getRandomQuote = () => {
    const index = Math.floor(Math.random() * quotes.length);
    return quotes[index];
};

/**
 * Get the "quote of the day" — consistent for the same date
 * @returns {Object} Quote object with text and author properties
 */
export const getDailyQuote = () => {
    const today = new Date();
    const dayOfYear = Math.floor(
        (today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24)
    );
    const index = dayOfYear % quotes.length;
    return quotes[index];
};

export default quotes;
