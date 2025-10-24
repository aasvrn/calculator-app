/**
 * Calculates a result based on a selected operation and operands.
 * Supported operations: A/a (add), S/s (subtract), M/m (multiply), D/d (divide)
 * Returns descriptive message for unknown operations.
 * @param {string} operation - Operation key (first letter).
 * @param {{lhs:number, rhs:number}} param1 - Operands container.
 * @returns {number|string} The calculated value or an error message.
 */
const { add, subtract, multiply, divide } = require('./math');

function calculate(operation, {lhs, rhs}) {
  let result;
  switch(operation) {
    case 'A':
    case 'a':
      result = add(lhs, rhs);
      break;
    case 'S':
    case 's':
      result = subtract(lhs, rhs);
      break;
    case 'M':
    case 'm':
      result = multiply(lhs, rhs);
      break;
    case 'D':
    case 'd':
      result = divide(lhs, rhs);
      break;
    default:
      result = 'Unknown operation';
      break;
  }

  return result;
}

module.exports = calculate;
