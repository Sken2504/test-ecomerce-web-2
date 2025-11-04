import { sum } from '../../src/utils/calculator';

describe('Calculator', () => {
  test('should return the sum of two numbers', () => {
    expect(sum(1, 2)).toBe(3);
  });

  test('should return the sum of negative numbers', () => {
    expect(sum(-1, -1)).toBe(-2);
  });

  test('should return the sum of a number and zero', () => {
    expect(sum(5, 0)).toBe(5);
  });
});