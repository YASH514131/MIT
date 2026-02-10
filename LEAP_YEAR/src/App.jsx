import React, { useState } from 'react';

export default function App() {
  const [year, setYear] = useState('');
  const [result, setResult] = useState(null);

  const checkLeapYear = () => {
    const y = parseInt(year);

    if (isNaN(y) || y < 1) {
      setResult({ isLeap: null, message: 'Please enter a valid year' });
      return;
    }

    let isLeap = false;

    if ((y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0)) {
      isLeap = true;
    }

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

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      checkLeapYear();
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Leap Year Checker</h1>

        <div className="input-group">
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter a year"
            className="input"
          />
          <button onClick={checkLeapYear} className="button">
            Check
          </button>
        </div>

        {result && (
          <div className={`result ${result.isLeap ? 'leap' : 'not-leap'}`}>
            <p>{result.message}</p>
          </div>
        )}

        <div className="info">
          <p>
            <strong>Leap Year Rules:</strong>
          </p>
          <ul>
            <li>Divisible by 4 AND not by 100 = Leap Year</li>
            <li>Divisible by 400 = Leap Year</li>
            <li>Otherwise = Not a Leap Year</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
