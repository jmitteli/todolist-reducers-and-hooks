# Todo List – Reducers and Hooks

A simple todo list app built with React Native, Expo and TypeScript.
Extends the previous todo list exercise: all state and related functions are implemented
in a custom hook (`useTodos`), and the task list is managed with `useReducer`.
Made as an exercise for the course *Web- ja hybriditeknologiat mobiiliohjelmoinnissa* (Oamk).

## Features

- Display a list of tasks
- Add a new task with the Save button or the Enter key
- Tap a task to mark it done/undone (done tasks are shown with a strikethrough)
- Long press a task to remove it
- Tasks are kept in memory while the app is running (no persistent storage)

## Project structure

```
.
├── App.tsx                 # Main component: UI only, uses the useTodos hook
├── components/
│   ├── Row.tsx             # A single task row: tap = toggle, long press = remove
│   └── TaskInput.tsx       # Text field and Save button
├── hooks/
│   └── useTodos.ts         # Custom hook: all state and functions (useReducer + useState)
├── reducers/
│   └── todoReducer.ts      # Reducer and action types (ADD, TOGGLE, REMOVE)
└── types/
    └── Task.ts             # Task type definition
```

## How it works

1. A component calls a function from `useTodos`, for example `removeTask(id)`.
2. The hook sends an action to the reducer: `dispatch({ type: 'REMOVE', id })`.
3. `todoReducer` returns a new task array based on the action.
4. React re-renders the list with the new state.

Task ids are created with `Date.now()` in the hook, so they stay unique even after tasks are removed.
The id is generated outside the reducer because a reducer must be a pure function.

## Getting started

### Requirements

- Node.js (LTS)
- Expo Go app on your phone

### Install and run

```bash
npm install
npx expo start
```

Scan the QR code shown in the terminal with the Expo Go app.

### Type check

```bash
npx tsc --noEmit
```

## Technologies

- React Native
- Expo
- TypeScript
- React hooks: `useReducer`, `useState` and a custom hook