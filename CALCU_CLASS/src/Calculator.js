import React from 'react';
import './Calculator.css';

class Calculator extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      display: '0',
      previousValue: null,
      operation: null,
      waitingForNewValue: false,
    };
  }

  handleNumberClick = (num) => {
    const { display, waitingForNewValue } = this.state;

    if (waitingForNewValue) {
      this.setState({
        display: String(num),
        waitingForNewValue: false,
      });
    } else {
      this.setState({
        display: display === '0' ? String(num) : display + num,
      });
    }
  };

  handleDecimal = () => {
    const { display, waitingForNewValue } = this.state;

    if (waitingForNewValue) {
      this.setState({
        display: '0.',
        waitingForNewValue: false,
      });
    } else if (display.indexOf('.') === -1) {
      this.setState({
        display: display + '.',
      });
    }
  };

  handleOperation = (nextOperation) => {
    const { display, previousValue, operation, waitingForNewValue } = this.state;
    const displayValue = parseFloat(display);

    if (previousValue === null) {
      this.setState({
        previousValue: displayValue,
        operation: nextOperation,
        waitingForNewValue: true,
      });
    } else if (operation && !waitingForNewValue) {
      const result = this.calculate(previousValue, displayValue, operation);

      this.setState({
        display: String(result),
        previousValue: result,
        operation: nextOperation,
        waitingForNewValue: true,
      });
    }
  };

  calculate = (prev, current, operation) => {
    switch (operation) {
      case '+':
        return prev + current;
      case '-':
        return prev - current;
      case '*':
        return prev * current;
      case '/':
        return prev / current;
      default:
        return current;
    }
  };

  handleEquals = () => {
    const { display, previousValue, operation } = this.state;
    const displayValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const result = this.calculate(previousValue, displayValue, operation);

      this.setState({
        display: String(result),
        previousValue: null,
        operation: null,
        waitingForNewValue: true,
      });
    }
  };

  handleClear = () => {
    this.setState({
      display: '0',
      previousValue: null,
      operation: null,
      waitingForNewValue: false,
    });
  };

  handleBackspace = () => {
    const { display } = this.state;

    if (display.length > 1) {
      this.setState({
        display: display.slice(0, -1),
      });
    } else {
      this.setState({
        display: '0',
      });
    }
  };

  render() {
    const { display } = this.state;

    return (
      <div className="calculator-container">
        <div className="calculator">
          <div className="display">{display}</div>

          <div className="button-grid">
            {/* Row 1 */}
            <button className="btn btn-function" onClick={this.handleClear}>
              C
            </button>
            <button className="btn btn-function" onClick={this.handleBackspace}>
              ←
            </button>
            <button
              className="btn btn-operation"
              onClick={() => this.handleOperation('/')}
            >
              ÷
            </button>
            <button
              className="btn btn-operation"
              onClick={() => this.handleOperation('*')}
            >
              ×
            </button>

            {/* Row 2 */}
            <button className="btn" onClick={() => this.handleNumberClick(7)}>
              7
            </button>
            <button className="btn" onClick={() => this.handleNumberClick(8)}>
              8
            </button>
            <button className="btn" onClick={() => this.handleNumberClick(9)}>
              9
            </button>
            <button
              className="btn btn-operation"
              onClick={() => this.handleOperation('-')}
            >
              −
            </button>

            {/* Row 3 */}
            <button className="btn" onClick={() => this.handleNumberClick(4)}>
              4
            </button>
            <button className="btn" onClick={() => this.handleNumberClick(5)}>
              5
            </button>
            <button className="btn" onClick={() => this.handleNumberClick(6)}>
              6
            </button>
            <button
              className="btn btn-operation"
              onClick={() => this.handleOperation('+')}
            >
              +
            </button>

            {/* Row 4 */}
            <button className="btn" onClick={() => this.handleNumberClick(1)}>
              1
            </button>
            <button className="btn" onClick={() => this.handleNumberClick(2)}>
              2
            </button>
            <button className="btn" onClick={() => this.handleNumberClick(3)}>
              3
            </button>
            <button
              className="btn btn-equals"
              onClick={this.handleEquals}
              style={{ gridRow: 'span 2' }}
            >
              =
            </button>

            {/* Row 5 */}
            <button
              className="btn"
              onClick={() => this.handleNumberClick(0)}
              style={{ gridColumn: 'span 2' }}
            >
              0
            </button>
            <button className="btn" onClick={this.handleDecimal}>
              .
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default Calculator;
