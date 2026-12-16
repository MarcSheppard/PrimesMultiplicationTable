export function generateListOfPrimes(n) {
    const primes = [2];

    if (n < 1) {
        return [];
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