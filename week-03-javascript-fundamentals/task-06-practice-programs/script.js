const largestSafeInteger = 9_007_199_254_740_991;

// 1. Factorial. Values up to 18 keep the result within the safe integer range.
const factorialNumber = 5;
let factorial = 1;

if (factorialNumber % 1 !== 0 || factorialNumber < 0 || factorialNumber > 18) {
  console.log("Factorial: Enter a whole number from 0 to 18.");
} else {
  for (let factor = 2; factor <= factorialNumber; factor++) {
    factorial *= factor;
  }
  console.log(`Factorial of ${factorialNumber}: ${factorial}`);
}

// 2. Prime check. Any composite number has a factor at or below its square root.
const primeNumber = 29;

if (primeNumber % 1 !== 0 || primeNumber < -largestSafeInteger || primeNumber > largestSafeInteger) {
  console.log("Prime check: Enter a safe integer.");
} else {
  let isPrime = primeNumber >= 2;
  for (let divisor = 2; isPrime && divisor * divisor <= primeNumber; divisor++) {
    if (primeNumber % divisor === 0) {
      isPrime = false;
    }
  }
  console.log(`Is ${primeNumber} prime? ${isPrime}`);
}

// 3. Reverse the digits, then restore the original sign.
const numberToReverse = -1204;

if (numberToReverse % 1 !== 0 || numberToReverse < -largestSafeInteger || numberToReverse > largestSafeInteger) {
  console.log("Number reversal: Enter a safe integer.");
} else {
  let remainingDigits = numberToReverse;
  let reversedNumber = 0;

  if (remainingDigits < 0) {
    remainingDigits = -remainingDigits;
  }
  while (remainingDigits > 0) {
    const lastDigit = remainingDigits % 10;
    reversedNumber = reversedNumber * 10 + lastDigit;
    remainingDigits = (remainingDigits - lastDigit) / 10;
  }
  if (numberToReverse < 0) {
    reversedNumber = -reversedNumber;
  }

  if (reversedNumber < -largestSafeInteger || reversedNumber > largestSafeInteger) {
    console.log("Number reversal: The result is outside the safe integer range.");
  } else {
    console.log(`Reverse of ${numberToReverse}: ${reversedNumber}`);
  }
}

// 4. Leap year. Century years must be divisible by 400.
const year = 2000;

if (year % 1 !== 0 || year < 1 || year > largestSafeInteger) {
  console.log("Leap year check: Enter a positive safe integer.");
} else {
  const isLeapYear = year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
  console.log(`Is ${year} a leap year? ${isLeapYear}`);
}

// 5. Build the first 10 Fibonacci terms, starting at zero.
const termCount = 10;
let currentTerm = 0;
let nextTerm = 1;
let fibonacciSeries = "";

for (let term = 1; term <= termCount; term++) {
  if (term > 1) {
    fibonacciSeries += ", ";
  }
  fibonacciSeries += currentTerm;

  const followingTerm = currentTerm + nextTerm;
  currentTerm = nextTerm;
  nextTerm = followingTerm;
}
console.log(`First ${termCount} Fibonacci terms: ${fibonacciSeries}`);
