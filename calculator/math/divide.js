/**
 * Divides the left-hand number by the right-hand number.
 * Prevents division by zero with a descriptive message.
 * @param {number} fnum - Left-hand operand (numerator).
 * @param {number} snum - Right-hand operand (denominator).
 * @returns {number|string} Quotient or an error message if invalid.
 */
module.exports = function (fnum, snum) {
  let result;
  if (snum === 0) {
    result = 'Can not divide by zero';
  } else {
    result = fnum / snum;
    if (!Number.isFinite(result) || result > Number.MAX_SAFE_INTEGER || result < Number.MIN_SAFE_INTEGER) {
      return 'Out of bounds';
    }
  }
  return result;
};
