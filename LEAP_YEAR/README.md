# Leap Year Checker

A simple React website that determines whether a given year is a leap year or not. Built with Vite and React, this project demonstrates state management, form handling, and conditional rendering in React.

## Features
- Enter a year and check if it's a leap year
- Displays clear results with color-coded feedback
- Shows leap year rules for reference
- Press Enter to quickly check a year
- Input validation for non-numeric or invalid years

## Leap Year Rules
1. **Divisible by 4 AND not by 100** = Leap Year
   - Example: 2024, 2020, 2016 are leap years
2. **Divisible by 400** = Always a Leap Year (Exception Rule)
   - Example: 2000, 1600 are leap years even though divisible by 100
3. **All other years** = Not a leap year
   - Example: 2100, 2200, 2300 are NOT leap years

## Installation & Setup

1. Navigate to the project directory
2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```

4. Open your browser and go to `http://localhost:5173`

## Build for Production
```
npm run build
```

## Project Structure

### Files Overview
- `index.html` - Main HTML file that serves as the entry point
- `src/App.jsx` - Main React component containing the leap year logic and UI
- `src/main.jsx` - React entry point that renders the App component
- `src/index.css` - Styling with gradient background and card layout
- `vite.config.js` - Vite configuration for development and production builds
- `package.json` - Project dependencies and scripts

---

## Code Explanation

### 1. **App.jsx - Main Component**

#### State Management
```javascript
const [year, setYear] = useState('');           // Stores the user's input
const [result, setResult] = useState(null);     // Stores the leap year check result
```

- **`year`** - Tracks the value entered in the input field
- **`result`** - Stores an object containing whether the year is a leap year and a message to display

#### Leap Year Checking Logic
```javascript
const checkLeapYear = () => {
  const y = parseInt(year);  // Convert string input to integer

  if (isNaN(y) || y < 1) {
    setResult({ isLeap: null, message: 'Please enter a valid year' });
    return;
  }

  let isLeap = false;

  // The leap year formula:
  // 1. If divisible by 4 AND not by 100 → Leap Year
  // 2. OR if divisible by 400 → Leap Year
  if ((y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0)) {
    isLeap = true;
  }

  // Update result based on calculation
  if (isLeap) {
    setResult({
      isLeap: true,
      message: `${y} is a LEAP YEAR! 🎉`,
    });
  } else {
    setResult({
      isLeap: false,
      message: `${y} is NOT a leap year.`,
    });
  }
};
```

**How it works:**
1. Converts the input string to a number using `parseInt()`
2. **Input Validation**: Checks if the input is a valid number (`isNaN()`) and greater than 0
3. **Leap Year Formula**: Uses modulo operator (`%`) to check divisibility
4. **Result State**: Updates the result state with the leap year status and a corresponding message

#### Event Handlers

**`handleKeyPress`** - Allows pressing Enter to check the year
```javascript
const handleKeyPress = (e) => {
  if (e.key === 'Enter') {  // Check if Enter key was pressed
    checkLeapYear();         // Trigger the leap year check
  }
};
```

**`onChange` in Input** - Updates state as user types
```javascript
onChange={(e) => setYear(e.target.value)}
```

#### Component JSX Structure

```javascript
<div className="container">              {/* Outer wrapper for centering */}
  <div className="card">                 {/* White card container */}
    <h1>Leap Year Checker</h1>
    
    <div className="input-group">        {/* Input and button container */}
      <input
        type="number"
        value={year}
        onChange={(e) => setYear(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Enter a year"
      />
      <button onClick={checkLeapYear}>Check</button>
    </div>

    {/* Conditional rendering - only shows if result exists */}
    {result && (
      <div className={`result ${result.isLeap ? 'leap' : 'not-leap'}`}>
        <p>{result.message}</p>
      </div>
    )}

    {/* Information box showing leap year rules */}
    <div className="info">
      <p><strong>Leap Year Rules:</strong></p>
      <ul>
        <li>Divisible by 4 AND not by 100 = Leap Year</li>
        <li>Divisible by 400 = Leap Year</li>
        <li>Otherwise = Not a Leap Year</li>
      </ul>
    </div>
  </div>
</div>
```

### 2. **index.css - Styling**

#### Key CSS Features

**Gradient Background**
```css
body {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```
Creates a purple gradient background from top-left to bottom-right.

**Card Layout** - Centers content in the middle of the screen
```css
.card {
  background: white;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}
```

**Result Styling** - Conditional coloring based on leap year status
```css
.result.leap {
  background: #d4edda;  /* Light green for leap years */
  color: #155724;
}

.result.not-leap {
  background: #f8d7da;  /* Light red for non-leap years */
  color: #721c24;
}
```

**Input and Button Styling**
```css
.input-group {
  display: flex;          /* Arrange input and button side by side */
  gap: 10px;
}

.button:hover {
  background: #764ba2;   /* Color change on hover */
}
```

### 3. **main.jsx - Entry Point**

```javascript
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

This mounts the React app to the HTML element with `id="root"` defined in `index.html`.

### 4. **vite.config.js - Build Configuration**

```javascript
export default defineConfig({
  plugins: [react()],    // Enables React JSX transformation
})
```

Vite is a fast build tool that provides hot module reloading (HMR) for development.

---

## How to Use the Application

1. **Enter a Year**: Type any year in the input field
2. **Check**: Click the "Check" button or press Enter
3. **View Result**: The app displays whether it's a leap year with color-coded feedback
4. **Review Rules**: See the leap year rules at the bottom for reference

## Technical Concepts Used

- **React Hooks**: `useState()` for state management
- **Conditional Rendering**: Shows result only when available
- **Event Handling**: Click and keyboard events (Enter key)
- **Form Input**: Controlled input component with state binding
- **Modulo Operator**: `%` for checking divisibility
- **Vite**: Fast development server and build tool
- **CSS Flexbox**: Layout for centering and input grouping
