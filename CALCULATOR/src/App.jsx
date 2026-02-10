import React from 'react';
import Calculator from './Calculator';

function App() {
  const appStyle = {
    width: '100%',
    minHeight: '100vh',
    margin: 0,
    padding: 0,
    boxSizing: 'border-box'
  };

  return (
    <div style={appStyle}>
      <Calculator />
    </div>
  );
}

export default App;
