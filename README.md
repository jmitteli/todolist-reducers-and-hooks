# Todo List
 
A simple todo list app built with React Native, Expo and TypeScript.
Made as an exercise for the course *Web- ja hybriditeknologiat mobiiliohjelmoinnissa* (Oamk).
 
## Features
 
- Display a list of tasks
- Add a new task with the Save button or the Enter key
- Mark a task as done/undone by tapping it (done tasks are shown with a strikethrough)
- Tasks are saved to the phone's memory with AsyncStorage, so they persist after restarting the app
## Project structure
 
```
.
├── App.tsx                 # Main component: state, loading and saving tasks
├── components/
│   ├── Row.tsx             # A single task row, tappable to toggle done/undone
│   └── TaskInput.tsx       # Text field and Save button
└── types/
    └── Task.ts             # Task type definition
```
 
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
- @react-native-async-storage/async-storage
 