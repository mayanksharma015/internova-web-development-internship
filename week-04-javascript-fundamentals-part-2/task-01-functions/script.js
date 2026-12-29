// Task 1: JavaScript Functions

// 1. Function declaration: define a reusable function with a name.
function createGreeting(studentName) {
  return `Hello, ${studentName}! Welcome to the class.`;
}

console.log("Function declaration:", createGreeting("Aarav"));

// 2. Function parameters are the names listed in the function definition.
// 3. Function arguments are the actual values passed when calling the function.
function calculateMark(subjectName, marks) {
  console.log(`${subjectName} marks: ${marks}`);
}

console.log("Function parameters and arguments:");
calculateMark("Mathematics", 86);

// 4. Return values let a function send a result back to its caller.
function calculateTotal(firstMark, secondMark, thirdMark) {
  return firstMark + secondMark + thirdMark;
}

const totalMarks = calculateTotal(86, 92, 78);
console.log("Return value - total marks:", totalMarks);

// 5. Multiple functions can work together to calculate a student's results.
function calculatePercentage(markTotal, numberOfSubjects, marksPerSubject) {
  const maximumMarks = numberOfSubjects * marksPerSubject;
  return (markTotal / maximumMarks) * 100;
}

function calculateAverage(markTotal, numberOfSubjects) {
  return markTotal / numberOfSubjects;
}

const subjectCount = 3;
const marksPerSubject = 100;
const percentage = calculatePercentage(totalMarks, subjectCount, marksPerSubject);
const averageMarks = calculateAverage(totalMarks, subjectCount);

console.log("Student results:");
console.log("Total marks:", totalMarks);
console.log("Percentage:", `${percentage.toFixed(2)}%`);
console.log("Average marks:", averageMarks.toFixed(2));

// 6. Arrow functions provide a concise way to write functions.
const createShortGreeting = (studentName) => `Hi, ${studentName}!`;

console.log("Arrow function:", createShortGreeting("Mira"));
