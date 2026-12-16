import { test, expect } from 'vitest';
import { generateListOfPrimes, generateMultiplicationTable } from '../PrimesTable.js';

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

test('generateListOfPrimes throws an error for n < 0', () => {
    expect(() => generateListOfPrimes(-5)).toThrow('Input must be a positive integer');
});

test('generateListOfPrimes throws an error for non-integer input', () => {
    expect(() => generateListOfPrimes(5.5)).toThrow('Input must be a positive integer');
});

test('generateListOfPrimes throws an error for non-number input', () => {
    expect(() => generateListOfPrimes('10')).toThrow('Input must be a positive integer');
});

test('generateMultiplicationTable returns the correct multiplication table for a list of numbers', () => {
    const numbersList = [2];
    const expectedTable = [
        [1, 2],
        [2, 4]
    ];
    expect(generateMultiplicationTable(numbersList)).toEqual(expectedTable);
});

test('generateMultiplicationTable returns the correct multiplication table for a list of numbers', () => {
    const numbersList = [2, 3];
    const expectedTable = [
        [1, 2, 3],
        [2, 4, 6],
        [3, 6, 9]
    ];
    expect(generateMultiplicationTable(numbersList)).toEqual(expectedTable);
});

test('generateMultiplicationTable returns the correct multiplication table for a list of numbers', () => {
    const numbersList = [2, 3, 5];
    const expectedTable = [
        [1, 2, 3, 5],
        [2, 4, 6, 10],
        [3, 6, 9, 15],
        [5, 10, 15, 25]
    ];
    expect(generateMultiplicationTable(numbersList)).toEqual(expectedTable);
});

test('generateMultiplicationTable returns the correct multiplication table for a list of numbers', () => {
    const numbersList = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const expectedTable = [
        [1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        [1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        [2, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20],
        [3, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30],
        [4, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40],
        [5, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50],
        [6, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60],
        [7, 7, 14, 21, 28, 35, 42, 49, 56, 63, 70],
        [8, 8, 16, 24, 32, 40, 48, 56, 64, 72, 80],
        [9, 9, 18, 27, 36, 45, 54, 63, 72, 81, 90],
        [10, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
    ];
    expect(generateMultiplicationTable(numbersList)).toEqual(expectedTable);
});

test('generateMultiplicationTable returns an empty table for an empty list of numbers', () => {
    const numbersList = [];
    const expectedTable = [];
    expect(generateMultiplicationTable(numbersList)).toEqual(expectedTable);
});

test('generateMultiplicationTable throws an error for a list containing non-numbers', () => {
    const numbersList = [1, 2, '3', 4];
    expect(() => generateMultiplicationTable(numbersList)).toThrow('All elements in the list must be numbers');
});