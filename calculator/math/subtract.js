/**
 * Subtracts the right-hand number from the left-hand number.
 * @param {number} fnum - Left-hand operand.
 * @param {number} snum - Right-hand operand.
 * @returns {number|string} Difference `fnum - snum`, or error message if out of bounds.
 */
module.exports = function (fnum, snum) {
  const result = fnum - snum;
  if (!Number.isFinite(result) || result > Number.MAX_SAFE_INTEGER || result < Number.MIN_SAFE_INTEGER) {
    return 'Out of bounds';
  }
  return result;
};
