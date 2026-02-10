# React Calculator

A modern, fully-functional calculator app built with React using function components with Hooks.

## Features

✨ **Core Operations**: Addition, Subtraction, Multiplication, Division, Modulus
✨ **Additional Functions**:
  - Clear (AC) - Reset calculator
  - Delete (DEL) - Remove last digit
  - Toggle Sign (+/-) - Change positive/negative
  - Percentage (%) - Convert to percentage
  - Decimal Point (.) - Floating-point numbers

✨ **Modern UI**: 
  - Dark theme with gradient background
  - Responsive design (works on mobile, tablet, desktop)
  - Smooth animations and hover effects
  - Color-coded buttons for different operations

## Project Structure

```
CALCULATOR/
├── public/
│   └── index.html
├── src/
│   ├── index.js          # React entry point
│   ├── App.jsx           # Main app component (function)
│   ├── App.css           # App styles
│   ├── Calculator.jsx    # Calculator component (function)
│   └── Calculator.css    # Calculator styles
├── package.json          # Project configuration
├── .gitignore           # Git ignore rules
└── README.md            # This file
```

## Functional Components Used

- **Calculator**: Main calculator component using React Hooks (`useState`)
  - Manages display state
  - Tracks previous value and operation
  - Handles all button click events
  - Performs calculations

## Getting Started

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm build
```

## Technologies

- React 18.2.0
- React Hooks (useState)
- CSS3
- JavaScript ES6+

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs tests
- `npm eject` - Ejects from create-react-app (irreversible)

## How It Works

The calculator uses React's `useState` hook to manage:
- `display`: Current display value
- `previousValue`: Previous number entered
- `operation`: Current operation (+, -, *, /, %)
- `newNumber`: Flag to indicate if next digit starts new number

All operations are handled through event handlers that update the state, and React automatically re-renders the component with the new values.

## License

Free to use and modify!
