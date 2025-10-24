const assert = require('chai').assert;
const packageFile = require('../package.json');
const calculator = require('../calculator');
const glob = require('glob');
const fs = require('fs');

// variable declairation
let sum = 0;
let sub = 0;
let mul = 0;
let div = 0;

// testsuit
describe('Calculator testing', function () {
  describe('Project setup sanity', function () {
    it('Has math modules present', function () {
      const files = glob.sync('calculator/math/*.js');
      assert.isAtLeast(files.length, 4, 'Expected at least 4 math modules');
    });

    it('Has required dependencies declared', function () {
      assert.property(packageFile.dependencies, 'readline-sync');
      assert.property(packageFile.devDependencies, 'mocha');
      assert.property(packageFile.devDependencies, 'chai');
    });
  });

  describe('Functionality testing', function () {
    describe('Addition functionality testing', function () {
      it('Add two positive numbers, returning get positive sum', function () {
        sum = calculator('A', { lhs: 10, rhs: 20 });
        assert.strictEqual(sum, 30);
      });

      it('Add two negative numbers, returning get negative sum', function () {
        const result = calculator('A', { lhs: -5, rhs: -7 });
        assert.strictEqual(result, -12);
      });

      it('Add two number, with either of them is negative, producing subtracted output', function () {
        const result1 = calculator('A', { lhs: 10, rhs: -3 });
        const result2 = calculator('A', { lhs: -10, rhs: 3 });
        assert.strictEqual(result1, 7);
        assert.strictEqual(result2, -7);
      });

      it('Add zeros, produces zero', function () {
        const result = calculator('A', { lhs: 0, rhs: 0 });
        assert.strictEqual(result, 0);
      });
    });

    describe('Subtraction functionality testing', function () {
      it('Subtract two positive numbers, returning get positive subtraction', function () {
        sub = calculator('S', { lhs: 20, rhs: 10 });
        assert.strictEqual(sub, 10);
      });

      it('Subtract two negative numbers, returning get negative subtraction', function () {
        const result = calculator('S', { lhs: -10, rhs: -4 });
        assert.strictEqual(result, -6);
      });

      it('Subtract two number, with either of them is negative, producing sum output', function () {
        const result1 = calculator('S', { lhs: 10, rhs: -3 });
        const result2 = calculator('S', { lhs: -10, rhs: 3 });
        assert.strictEqual(result1, 13);
        assert.strictEqual(result2, -13);
      });

      it('Subtract zeros, produces zero', function () {
        const result = calculator('S', { lhs: 0, rhs: 0 });
        assert.strictEqual(result, 0);
      });
    });

    describe('Multiplication functionality testing', function () {
      it('Multiply two positive numbers, returning get positive Multiplication', function () {
        mul = calculator('M', { lhs: 7, rhs: 6 });
        assert.strictEqual(mul, 42);
      });

      it('Multiply two negative numbers, returning get positive Multiplication', function () {
        const result = calculator('M', { lhs: -7, rhs: -6 });
        assert.strictEqual(result, 42);
      });

      it('Multiply two number, with either of them is negative, producing negative multiplication output', function () {
        const result1 = calculator('M', { lhs: -7, rhs: 6 });
        const result2 = calculator('M', { lhs: 7, rhs: -6 });
        assert.strictEqual(result1, -42);
        assert.strictEqual(result2, -42);
      });

      it('Multiply zeros, produces zero', function () {
        const result = calculator('M', { lhs: 0, rhs: 12345 });
        assert.strictEqual(result, 0);
      });
    });

    describe('Division functionality testing', function () {
      it('Divide two positive numbers, returning get positive Multiplication', function () {
        div = calculator('D', { lhs: 60, rhs: 12 });
        assert.strictEqual(div, 5);
      });

      it('Divide two negative numbers, returning get positive Multiplication', function () {
        const result = calculator('D', { lhs: -60, rhs: -12 });
        assert.strictEqual(result, 5);
      });

      it('Divide two number, with either of them is negative, producing negative Division output', function () {
        const result1 = calculator('D', { lhs: -60, rhs: 12 });
        const result2 = calculator('D', { lhs: 60, rhs: -12 });
        assert.strictEqual(result1, -5);
        assert.strictEqual(result2, -5);
      });

      it("Should not divide by 0, producing 'Can not divide by zero' message", function () {
        const result = calculator('D', { lhs: 10, rhs: 0 });
        assert.strictEqual(result, 'Can not divide by zero');
      });
    });

    describe('Unknown operation testing', function () {
      it("should not calculate if unknown operation is passed, producing 'Unknown operation' message", function () {
        const result = calculator('X', { lhs: 1, rhs: 2 });
        assert.strictEqual(result, 'Unknown operation');
      });
    });

    describe('Sequential operations (chaining) testing', function () {
      it('Supports sequential calculations using previous result', function () {
        const step1 = calculator('A', { lhs: 5, rhs: 3 }); // 8
        const step2 = calculator('M', { lhs: step1, rhs: 2 }); // 16
        const step3 = calculator('S', { lhs: step2, rhs: 4 }); // 12
        const step4 = calculator('D', { lhs: step3, rhs: 3 }); // 4
        assert.strictEqual(step4, 4);
      });
    });
  });
});