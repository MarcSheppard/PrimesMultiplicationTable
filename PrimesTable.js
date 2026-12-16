export function generateListOfPrimes(n) {
    const primes = [2];

    // Validate the input
    if (n === 0) {
        return [];
    }
    else if (typeof n !== 'number' || !Number.isInteger(n) || n < 0) {
        throw new Error('Input must be a positive integer');
    }

    // Check for odd numbers starting from 3 up to n
    let number = 3;
    while(primes.length < n) {
        let isPrime = true;
        // Check divisibility against previously found primes up to the square root of the current number
        // we only check odd numbers, so we can skip the first prime (2) and start checking from the second prime (3)
        for (let primesIndex = 1; primesIndex < primes.length && primes[primesIndex] <= Math.sqrt(number); primesIndex++) {
            if (number % primes[primesIndex] === 0) {
                isPrime = false;
                break;
            }  
        }
        if (isPrime) {
            primes.push(number);
        }
        number += 2; // Increment by 2 to check only odd numbers
    }
    return primes;
}

// takes a list of numbers and returns a multiplication table for those numbers with the row and column headers
export function generateMultiplicationTable(numbersList) {
    const table = [];
    if (numbersList.length === 0) {
        return table;
    }

    // Add headders to the table
    const row = [1];
    for (let i = 0; i < numbersList.length; i++) {
        // Validate that each element in the list is a number
        if (typeof numbersList[i] !== 'number') {
            throw new Error('All elements in the list must be numbers');
        }

        row.push(numbersList[i]);
    }
    table.push(row);

    // Fill in the multiplication results rows
    for (let i = 0; i < numbersList.length; i++) {
        const row = [];
        row.push(numbersList[i]);   // Add the row header

        // Add the multiplication results for the current row
        for (let j = 0; j < numbersList.length; j++) {
            row.push(numbersList[i] * numbersList[j]);
        }
        table.push(row);
    }
    return table;
}

export function generatePrimesMultiplicationTable(n) {
    // Validate the input
    if (n === 0) {
        return [];
    }
    else if (typeof n !== 'number' || !Number.isInteger(n) || n < 0) {
        throw new Error('Input must be a positive integer');
    }

    const primes = generateListOfPrimes(n);
    return generateMultiplicationTable(primes);
}

export function printTable(table) {
    if (table.length === 0) {
        return 'No primes to display.';
    }

    return table
        .map((row, index) => {
            const formattedRow = [...row];

            if (index === 0) {
                formattedRow[0] = '';
            }

            return "|" + formattedRow.join('\t|');
        })
        .join('\n');
}