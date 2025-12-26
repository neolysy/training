/**
 * Calculates the sum of all prime numbers up to a given number n.
 * Uses the Sieve of Eratosthenes algorithm for efficiency.
 * @param {number} n 
 * @returns {number}
 */
function sumOfPrimes(n) {
    if (n < 2) return 0;
  
    // Create a boolean array "isPrime[0..n]" and initialize
    // all entries it as true. 
    const isPrime = new Array(n + 1).fill(true);
    isPrime[0] = isPrime[1] = false;
  
    for (let p = 2; p * p <= n; p++) {
      // If isPrime[p] is not changed, then it is a prime
      if (isPrime[p]) {
        // Update all multiples of p starting from p * p
        for (let i = p * p; i <= n; i += p) {
          isPrime[i] = false;
        }
      }
    }
  
    // Sum all indices that remained true
    return isPrime.reduce((sum, primeStatus, index) => {
      return primeStatus ? sum + index : sum;
    }, 0);
  }
  
  // Example usage:
  console.log(sumOfPrimes(10)); // Output: 17 (2 + 3 + 5 + 7)