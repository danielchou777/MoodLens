# MoodLens — Mood Journal & Wellness Tracker

A beautiful, feature-rich React Native mobile application for tracking your daily mood, journaling, and visualising emotional wellness trends over time.

## 📱 Features

- **Mood Logging** — Log your mood with 5 emoji options (😢 😟 😐 🙂 😄)
- **Journal Entries** — Write detailed notes about your day
- **Habit Tracking** — Tag activities (exercise, sleep, social, etc.)
- **Mood Analytics** — View weekly/monthly trends with interactive charts
- **Streak System** — Track your consecutive logging streak 🔥
- **Daily Quotes** — Get inspired with wellness quotes
- **Dark Mode** — Toggle between light and dark themes
- **Data Persistence** — All data persists locally via AsyncStorage
- **Search & Filter** — Find entries by text or mood

## 🛠 Tech Stack

- **React Native** with **Expo SDK**
- **React Navigation** (Bottom Tabs + Stack Navigator)
- **React Context API** with `useReducer` for state management
- **AsyncStorage** for persistent local storage
- **React Native SVG** for custom charts
- **Expo Linear Gradient** for premium UI effects
- **Jest** + **React Native Testing Library** for testing

## 📂 Project Structure

```
MoodLens/
├── App.js                    # Root component with AppProvider
├── context/
│   └── AppContext.js         # Global state management (Context + Reducer)
├── navigation/
│   └── AppNavigator.js       # Tab + Stack navigation setup
├── screens/
│   ├── HomeScreen.js         # Dashboard with mood, streak, quote, chart
│   ├── JournalScreen.js      # Entry list with search and filters
│   ├── NewEntryScreen.js     # Create new mood entry
│   ├── StatsScreen.js        # Analytics and mood distribution
│   └── SettingsScreen.js     # Profile, theme, data management
├── components/
│   ├── MoodSelector.js       # Animated mood emoji picker
│   ├── EntryCard.js          # Journal entry card with swipe delete
│   ├── HabitChip.js          # Toggleable habit tag
│   ├── StreakBadge.js         # Animated streak counter
│   ├── QuoteCard.js          # Inspirational quote with gradient
│   ├── EmptyState.js         # Empty state placeholder
│   └── MoodChart.js          # SVG mood trend line chart
├── utils/
│   ├── storage.js            # AsyncStorage helpers
│   ├── quotes.js             # Inspirational quotes dataset
│   ├── dateUtils.js          # Date formatting utilities
│   ├── moodUtils.js          # Mood mappings (emoji, color, etc.)
│   ├── statsUtils.js         # Stats calculation functions
│   └── theme.js              # Light/dark theme configuration
└── __tests__/
    ├── storage.test.js       # Storage utility tests
    ├── moodUtils.test.js     # Mood utility tests
    ├── dateUtils.test.js     # Date utility tests
    └── statsUtils.test.js    # Stats utility tests
```

## Getting Started

### Prerequisites
- Node.js (v18 or later)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your mobile device

### Installation

1. Navigate to the project directory:
   ```bash
   cd MoodLens
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npx expo start
   ```

4. Scan the QR code with Expo Go (Android) or Camera app (iOS)

### Running Tests

```bash
npm test
```

Or with coverage report:
```bash
npx jest --coverage
```

## 📋 Topics Covered

| Topic | Skill | Implementation |
|-------|-------|----------------|
| 1 | React Native Basics | JSX, components, props, state |
| 2 | UI Design & Wireframing | Polished UI, wireframes in report |
| 3 | Responsive Layouts | Flexbox, responsive design |
| 4 | State Management | Context API, useReducer, useEffect |
| 5 | User Feedback | Iterative testing documented in report |
| 6 | Navigation | React Navigation (Tabs + Stack) |
| 7 | Persistent Storage | AsyncStorage for entries & settings |
| 8 | Animations | Animated API for transitions |
| 9 | Testing | Jest unit & integration tests |
| 10 | Publishing | Expo deployment ready |
