import React, { useState } from 'react';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumberClick = (num) => {
    if (newNumber) {
      setDisplay(String(num));
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay('0.');
      setNewNumber(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const result = calculate(previousValue, inputValue, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setNewNumber(true);
    setOperation(nextOperation);
  };

  const calculate = (prev, current, op) => {
    switch (op) {
      case '+':
        return prev + current;
      case '-':
        return prev - current;
      case '*':
        return prev * current;
      case '/':
        return current !== 0 ? prev / current : 0;
      case '%':
        return prev % current;
      default:
        return current;
    }
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const result = calculate(previousValue, inputValue, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleBackspace = () => {
    if (!newNumber && display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else if (display.length === 1) {
      setDisplay('0');
      setNewNumber(true);
    }
  };

  const handleToggleSign = () => {
    const value = parseFloat(display);
    setDisplay(String(value * -1));
  };

  const handlePercent = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  };

  const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: '#333',
    fontFamily: 'Arial, sans-serif'
  };

  const calcStyle = {
    background: '#222',
    borderRadius: '10px',
    padding: '15px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
    maxWidth: '300px',
    width: '100%'
  };

  const displayStyle = {
    background: '#111',
    color: '#0f0',
    fontSize: '2.5rem',
    padding: '15px',
    borderRadius: '5px',
    marginBottom: '15px',
    textAlign: 'right',
    wordWrap: 'break-word',
    wordBreak: 'break-all',
    minHeight: '50px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end'
  };

  const buttonsStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '8px'
  };

  const btnStyle = {
    padding: '15px',
    fontSize: '1.2rem',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: '0.2s'
  };

  const btnNumberStyle = { ...btnStyle, background: '#444', color: '#fff' };
  const btnOperationStyle = { ...btnStyle, background: '#e74c3c', color: '#fff' };
  const btnFunctionStyle = { ...btnStyle, background: '#f39c12', color: '#fff' };
  const btnEqualsStyle = { ...btnStyle, background: '#27ae60', color: '#fff' };

  return (
    <div style={containerStyle}>
      <div style={calcStyle}>
        <div style={displayStyle}>{display}</div>
        <div style={buttonsStyle}>
          <button style={btnFunctionStyle} onClick={handleClear}>AC</button>
          <button style={btnFunctionStyle} onClick={handleBackspace}>DEL</button>
          <button style={btnFunctionStyle} onClick={handleToggleSign}>+/-</button>
          <button style={btnFunctionStyle} onClick={handlePercent}>%</button>

          <button style={btnNumberStyle} onClick={() => handleNumberClick(7)}>7</button>
          <button style={btnNumberStyle} onClick={() => handleNumberClick(8)}>8</button>
          <button style={btnNumberStyle} onClick={() => handleNumberClick(9)}>9</button>
          <button style={btnOperationStyle} onClick={() => handleOperation('/')}>÷</button>

          <button style={btnNumberStyle} onClick={() => handleNumberClick(4)}>4</button>
          <button style={btnNumberStyle} onClick={() => handleNumberClick(5)}>5</button>
          <button style={btnNumberStyle} onClick={() => handleNumberClick(6)}>6</button>
          <button style={btnOperationStyle} onClick={() => handleOperation('*')}>×</button>

          <button style={btnNumberStyle} onClick={() => handleNumberClick(1)}>1</button>
          <button style={btnNumberStyle} onClick={() => handleNumberClick(2)}>2</button>
          <button style={btnNumberStyle} onClick={() => handleNumberClick(3)}>3</button>
          <button style={btnOperationStyle} onClick={() => handleOperation('-')}>−</button>

          <button style={{...btnNumberStyle, gridColumn: 'span 1'}} onClick={() => handleNumberClick(0)}>0</button>
          <button style={btnNumberStyle} onClick={handleDecimal}>.</button>
          <button style={btnOperationStyle} onClick={() => handleOperation('+')}>+</button>
          <button style={btnEqualsStyle} onClick={handleEquals}>=</button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
