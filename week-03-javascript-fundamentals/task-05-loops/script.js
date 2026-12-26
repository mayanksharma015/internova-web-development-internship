console.log("1. Numbers from 1 to 10");
for (let number = 1; number <= 10; number++) {
  console.log(number);
}

// Start at 2 and advance by 2 to stay on even numbers.
console.log("2. Even numbers from 1 to 20");
let evenNumber = 2;
while (evenNumber <= 20) {
  console.log(evenNumber);
  evenNumber += 2;
}

// A do...while loop runs its body before checking the condition.
console.log("3. Odd numbers from 1 to 20");
let oddNumber = 1;
do {
  console.log(oddNumber);
  oddNumber += 2;
} while (oddNumber <= 20);

console.log("4. Multiplication table of 5");
const tableNumber = 5;
for (let multiplier = 1; multiplier <= 10; multiplier++) {
  console.log(`${tableNumber} x ${multiplier} = ${tableNumber * multiplier}`);
}

// Add each number to the running total.
let sum = 0;
for (let number = 1; number <= 10; number++) {
  sum += number;
}
console.log("5. Sum of numbers from 1 to 10:", sum);

console.log("6. Numbers from 10 to 1");
let countdown = 10;
while (countdown >= 1) {
  console.log(countdown);
  countdown--;
}
