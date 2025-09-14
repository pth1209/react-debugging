# React Debugging Challenge

A simple React TypeScript application designed for debugging practice. This app contains several intentional bugs that you'll need to identify and fix.

## About the Application

This is a basic React app with the following features:

- **Task Manager**: Add and display tasks (with delete buttons)
- **Counter**: Increment, decrement, and reset a counter with even/odd indicator
- **User Profile**: Display user information with a toggle button
- **Responsive Design**: Clean, modern UI that works on different screen sizes

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

## 🐛 Known Issues

This application contains **3 intentional bugs** for debugging practice:

### Bug #1: Infinite Re-render Issue
- **Category**: React State Management
- **Severity**: High (will crash the app)
- **Symptoms**: The application becomes unresponsive, browser may freeze, or you'll see "Maximum update depth exceeded" error
- **Component Affected**: Main application logic

### Bug #2: TypeScript Type Error
- **Category**: Type Safety
- **Severity**: Medium (will prevent compilation)
- **Symptoms**: TypeScript compiler errors, development server won't start or will show type errors
- **Component Affected**: Task management functionality

### Bug #3: Logic Error in Conditional
- **Category**: JavaScript Logic
- **Severity**: Low (app runs but behaves incorrectly)
- **Symptoms**: A feature doesn't work as expected, incorrect behavior in UI updates
- **Component Affected**: Interactive counter feature

## Debugging Tips

- Open the browser's Developer Tools to see console errors
- Pay attention to TypeScript compilation errors in your terminal
- Test all interactive features thoroughly
- Look for components that don't behave as expected
- Watch for performance issues or unresponsive behavior

## Technologies Used

- React 18
- TypeScript
- Vite
- CSS3

## Goal

Your mission is to find and fix all three bugs. Once fixed, the application should:
- Run without any console errors
- Compile without TypeScript errors  
- Have all features working as expected
- Be responsive and performant

Happy debugging! 🕵️‍♀️🐛
