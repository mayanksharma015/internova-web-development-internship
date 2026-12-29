// Task 2: JavaScript Arrays

// 1. Create an array of student names.
const studentNames = ["Aarav", "Mira", "Kabir"];
console.log("Starting student list:", studentNames);

// 2. Array indexes start at 0.
console.log("First student (index 0):", studentNames[0]);
console.log("Second student (index 1):", studentNames[1]);

// 3. Add students to the end and beginning of the array.
studentNames.push("Diya");
studentNames.unshift("Rohan");
console.log("After push() and unshift():", studentNames);

// 4. Remove one student from the end and one from the beginning.
const lastStudent = studentNames.pop();
const firstStudent = studentNames.shift();
console.log("Removed with pop():", lastStudent);
console.log("Removed with shift():", firstStudent);
console.log("After pop() and shift():", studentNames);

// 5. Update an element by assigning a new value at its index.
studentNames[1] = "Kavya";
console.log("After updating index 1:", studentNames);

// 6. Iterate through the array with a for loop.
console.log("Students listed with a for loop:");
for (let index = 0; index < studentNames.length; index++) {
  console.log(`${index + 1}. ${studentNames[index]}`);
}

// Iterate through the same array with forEach().
console.log("Students listed with forEach():");
studentNames.forEach((studentName) => {
  console.log(studentName);
});

// 7. Check whether a name exists, find its index, and read array length.
console.log("Includes Mira:", studentNames.includes("Mira"));
console.log("Index of Kabir:", studentNames.indexOf("Kabir"));
console.log("Number of students:", studentNames.length);
