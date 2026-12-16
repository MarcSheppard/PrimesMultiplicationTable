import { test, expect } from 'vitest';
import { generateListOfPrimes } from '../PrimesTable.js';

test('generateListOfPrimes returns the first prime numbers', () => {
    const expectedPrimes = [2];
    expect(generateListOfPrimes(1)).toEqual(expectedPrimes);
});

test('generateListOfPrimes returns the first 3 prime numbers', () => {
    const expectedPrimes = [2, 3, 5];
    expect(generateListOfPrimes(3)).toEqual(expectedPrimes);
});

test('generateListOfPrimes returns the first 10 prime numbers', () => {
    const expectedPrimes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
    expect(generateListOfPrimes(10)).toEqual(expectedPrimes);
});

test('generateListOfPrimes returns an empty array for n = 0', () => {
    expect(generateListOfPrimes(0)).toEqual([]);
});

test('generateListOfPrimes returns an empty array for n < 0', () => {
    expect(generateListOfPrimes(-5)).toEqual([]);
});