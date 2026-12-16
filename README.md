# PrimesMultiplicationTable
A small coding project for a technical assesment to showcase my coding and problem solving skills.
It's a commandline program that takes an integer n bigger than or equal to one and outputs a primes multiplaction table of size n+1 x n+1.

## Requirements
Node.js (LTS version recommended)
npm (included with Node.js)

## Installation
Clone the repository:

git clone <repository-url>

Navigate to the project directory:

cd <project-directory>

Install dependencies:

npm install

## Usage
Run the application using:

node index.js <number>

Replace <number> with the integer to use when generating the prime numbers.

For example:

node index.js 10

## Example output
|       |2      |3      |5      |7      |11
|2      |4      |6      |10     |14     |22
|3      |6      |9      |15     |21     |33
|5      |10     |15     |25     |35     |55
|7      |14     |21     |35     |49     |77
|11     |22     |33     |55     |77     |121

## Input validation
Run the application using:

node index.js <number>

Replace <number> with the maximum value to use when generating the prime numbers.

For example:

node index.js 10

## Example output

    |2   |3   |5   |7
|2  |4   |6   |10  |14
|3  |6   |9   |15  |21
|5  |10  |15  |25  |35
|7  |14  |21  |35  |49

## Running the tests

The project uses Vitest for unit testing.

Run the test suite using:

npm test

To run tests in watch mode:

npm run test:watch

## Input validation

The application validates its input to ensure that it is a valid integer within the supported range.

Invalid inputs are rejected with an appropriate error message.

## Project structure

.
├── index.js
├── PrimesTable.js
├── package.json
├── package-lock.json
├── tests/
│   └── PrimesTable.test.js
├── .gitignore
└── README.md

## Implementation notes

Prime numbers are generated using previously identified primes to check divisibility, giving it a sub exponential running time.

The multiplication table is generated from the resulting prime number list.

The output is formatted for display in the terminal.

Unit tests cover the expected functionality and relevant edge cases.

## possible improvments

If the expected inputs were to be quite large say bigger than or equal to 10000 then 
it might be worth optimising the prime generation algorithm for large lists.