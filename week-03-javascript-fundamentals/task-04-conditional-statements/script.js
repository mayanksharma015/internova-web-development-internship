// 1. Compare a number with zero.
const number = -5;
if (number > 0) {
  console.log("Number sign:", number, "is positive.");
} else if (number < 0) {
  console.log("Number sign:", number, "is negative.");
} else {
  console.log("Number sign:", number, "is zero.");
}

// 2. An even integer leaves no remainder when divided by 2.
const integer = 8;
if (integer % 2 === 0) {
  console.log("Even or odd:", integer, "is even.");
} else {
  console.log("Even or odd:", integer, "is odd.");
}

// 3. Use 18 as the minimum voting age for this example.
const age = 18;
if (age >= 18) {
  console.log("Voting eligibility: Eligible at age", age);
} else {
  console.log("Voting eligibility: Ineligible at age", age);
}

// 4. Track the greatest value, then check whether it occurs more than once.
const firstNumber = 12;
const secondNumber = 7;
const thirdNumber = 12;
let greatestNumber = firstNumber;

if (secondNumber > greatestNumber) {
  greatestNumber = secondNumber;
}
if (thirdNumber > greatestNumber) {
  greatestNumber = thirdNumber;
}

if (firstNumber === greatestNumber && secondNumber === greatestNumber && thirdNumber === greatestNumber) {
  console.log("Greatest number:", greatestNumber, "(all three are equal)");
} else if (
  (firstNumber === greatestNumber && secondNumber === greatestNumber) ||
  (firstNumber === greatestNumber && thirdNumber === greatestNumber) ||
  (secondNumber === greatestNumber && thirdNumber === greatestNumber)
) {
  console.log("Greatest number:", greatestNumber, "(two numbers tie)");
} else {
  console.log("Greatest number:", greatestNumber);
}

// 5. Check that marks are valid before applying the grade cutoffs.
const marks = 85;
if (marks >= 0 && marks <= 100) {
  if (marks >= 90) {
    console.log("Grade:", marks, "earns an A.");
  } else if (marks >= 80) {
    console.log("Grade:", marks, "earns a B.");
  } else if (marks >= 70) {
    console.log("Grade:", marks, "earns a C.");
  } else if (marks >= 60) {
    console.log("Grade:", marks, "earns a D.");
  } else {
    console.log("Grade:", marks, "earns an F.");
  }
} else {
  console.log("Grade: Marks must be between 0 and 100.");
}
