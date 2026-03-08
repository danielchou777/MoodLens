# MoodLens — Project Report

## 1. Concept Development

MoodLens was conceived as a comprehensive mood journaling and wellness tracking application designed to help users maintain awareness of their emotional wellbeing. The idea emerged from identifying a gap in existing apps: many mood trackers focus solely on numeric logging, while journal apps lack quantitative analysis. MoodLens bridges these two worlds by combining mood emoji logging, free-form journaling, habit tracking, and data-driven analytics into a single cohesive experience.

The core concept revolves around the idea that understanding one's emotional patterns requires both qualitative reflection (journal entries) and quantitative tracking (mood scores, habit correlations, streak systems). By presenting this data through intuitive visualisations and a gamified streak mechanic, the app encourages daily engagement without feeling burdensome.

Key design decisions made during concept development:
- **Five-point mood scale** using universally understood emojis (😢 😟 😐 🙂 😄) for quick, intuitive logging
- **Habit tagging system** with 10 common wellness activities (exercise, sleep, social, reading, etc.)
- **Streak gamification** to promote consistent daily journaling
- **Dark mode support** for comfortable evening use
- **Local-first data storage** using AsyncStorage for privacy and offline access

## 2. Wireframing

Before any code was written, detailed wireframes were created for all five screens of the application. The wireframing process followed a mobile-first approach, considering the constraints and opportunities of smartphone interfaces.

### Screen Wireframes

**Home Screen**: The dashboard was designed with a gradient header containing the user's name and greeting, followed by a today's mood card, quick statistics row (total entries, weekly average, streak count), a weekly mood trend chart, and an inspirational quote card. A floating action button (FAB) provides quick access to mood logging.

**Journal Screen**: Designed with a search bar at the top, mood filter chips for quick filtering, and a scrollable list of entry cards. Each card displays the mood emoji, date, notes preview, and habit tags. The layout supports swipe-to-delete interactions.

**New Entry Screen**: A modal overlay with three distinct sections — mood selector (emoji row with animated selection), notes text area (multiline with character count), and habit chips (toggleable tags in a flow layout).

**Stats Screen**: Features a time range selector (7D/14D/30D), summary cards (most common mood, average, entry count), a mood trend line chart, mood distribution bars, and top activities list.

**Settings Screen**: Organised into grouped sections (Profile, Preferences, Data, About) following iOS settings patterns with icons, labels, and appropriate controls (switches, buttons).

## 3. User Feedback

Throughout the development process, feedback was gathered and incorporated iteratively:

- **Initial feedback** highlighted the need for a simpler mood logging flow — the original design required users to navigate to a separate screen. This led to the addition of the FAB (Floating Action Button) on the Home screen and the "How are you feeling today?" prompt card for one-tap navigation.
- **Visual feedback** suggested that mood colours needed more vibrancy and contrast. The colour palette was refined from muted tones to more distinct, saturated colours for each mood level.
- **Usability testing** revealed that the search functionality needed mood filter chips in addition to text search, as users naturally expected to filter by emotional state.
- **The dark mode** was initially not planned but was added after feedback indicated that many users prefer darker interfaces, especially when journaling in the evening.

## 4. Prototyping

The prototyping phase involved building the app incrementally:

1. **Phase 1 — Skeleton**: Basic navigation structure with tab bar and placeholder screens
2. **Phase 2 — Core Data**: AsyncStorage integration using a Context API + useReducer pattern for predictable state management
3. **Phase 3 — UI Components**: Building reusable components (MoodSelector, EntryCard, MoodChart, etc.) with consistent theming
4. **Phase 4 — Screen Integration**: Connecting components to screens with full data flow
5. **Phase 5 — Polish**: Animations, gradient effects, edge-case handling, and dark mode

Each phase was tested on a real device via Expo Go before proceeding to the next. This iterative approach allowed early detection of issues such as keyboard overlap on the New Entry screen (resolved using KeyboardAvoidingView) and performance concerns with the chart rendering (optimised using SVG with minimal re-renders).

## 5. Development

### Architecture

MoodLens follows a clean, modular architecture:

- **Context Layer** (`context/AppContext.js`): Centralised state management using `useReducer` with clearly defined action types (ADD_ENTRY, DELETE_ENTRY, TOGGLE_THEME, etc.). The context provider handles loading from and persisting to AsyncStorage automatically via `useEffect` hooks.
- **Navigation Layer** (`navigation/AppNavigator.js`): React Navigation v7 with Bottom Tab Navigator for the four main screens and a Stack Navigator wrapping the Journal tab for the New Entry modal.
- **Screen Layer** (`screens/`): Five screens implementing the app's user interface, each consuming the global context for data and actions.
- **Component Layer** (`components/`): Seven reusable components built with consistent prop interfaces, including animated elements using React Native's Animated API.
- **Utility Layer** (`utils/`): Pure functions for date formatting, mood mappings, statistics calculations, and AsyncStorage operations — all independently testable.

### Key Technical Implementations

**State Management**: The `useReducer` pattern was chosen over simpler `useState` because the app manages multiple related state values (entries, settings, streak, loading). The reducer provides predictable state transitions and makes the codebase easier to debug and test.

**Persistent Storage**: AsyncStorage is used for offline-first data persistence. The context automatically loads data on mount and saves changes via `useEffect` dependencies, ensuring data is never lost. Error handling is comprehensive, with try-catch blocks and graceful fallbacks.

**Custom SVG Charts**: Rather than relying on a heavy charting library, MoodLens uses `react-native-svg` to render custom line charts with bezier curves, adding to both performance and the uniqueness of the visualisation.

**Theming**: A dual-theme system (light and dark) provides design tokens for colours, spacing, border radii, and typography, ensuring consistency across all screens and components.

**Animations**: Spring and timing animations are used throughout — mood selection bounces, streak badge pulses, entry cards fade in, and screens slide into view, creating a polished and dynamic user experience.

## 6. Unit Testing

Comprehensive unit tests were written using Jest, covering the four main utility modules:

- **storage.test.js** (11 tests): Tests AsyncStorage save, load, and clear operations with mocked AsyncStorage, including error handling edge cases.
- **moodUtils.test.js** (10 tests): Tests mood-to-emoji, mood-to-label, mood-to-colour mappings, gradient functions, and HABIT_TAGS constant validation (unique IDs, required properties).
- **dateUtils.test.js** (12 tests): Tests date formatting, relative date labels (Today/Yesterday), greeting generation, today/yesterday detection, week ranges, and date array generation.
- **statsUtils.test.js** (17 tests): Tests average mood calculation, mood distribution counting, most common mood detection, streak calculation, date range filtering, daily mood data generation, and habit frequency analysis. Includes edge cases for null/empty inputs.

Total: **50 tests** across 4 test suites covering all pure utility functions, providing confidence in the application's data processing logic.

## 7. Evaluation

### Strengths

- **Comprehensive Feature Set**: The app successfully combines mood tracking, journaling, habit logging, analytics, and personalisation into a cohesive experience.
- **Professional UI/UX**: The gradient headers, animated components, card-based layouts, and theme system create an app-store-ready visual experience.
- **Clean Code Architecture**: The modular structure with separated concerns (context, screens, components, utilities) makes the codebase maintainable and extensible.
- **Thorough Testing**: 50 unit tests cover data processing logic comprehensively, with proper mocking and edge case coverage.
- **Accessibility**: The app supports both light and dark modes and uses clear visual indicators for mood states.

### Areas for Future Improvement

- **Cloud Sync**: Adding Firebase or similar backend for cross-device data synchronisation
- **Notifications**: Push notifications for daily mood logging reminders
- **Extended Analytics**: Monthly/yearly trends, mood-habit correlation analysis
- **Export**: Full data export to CSV/PDF format
- **Onboarding**: First-time user onboarding flow with tutorial

### Topics Demonstrated

The application demonstrates proficiency across all 10 module topics:
1. React Native fundamentals (JSX, components, props, state)
2. UI design and wireframing (documented above)
3. Responsive layouts using Flexbox
4. Advanced state management (Context API, useReducer, useEffect)
5. User feedback and iterative improvement
6. Multi-screen navigation (tabs, stacks, modals)
7. Persistent local storage (AsyncStorage)
8. Animations (Animated API with spring/timing)
9. Testing (Jest with 50 unit tests)
10. App deployment readiness (Expo)
