// Task 3: JavaScript Objects

// 1. Create student objects with useful properties and sample values.
const studentOne = {
  name: "Aarav Sharma",
  rollNumber: 101,
  age: 18,
  marks: 86,
};

const studentTwo = {
  name: "Mira Patel",
  rollNumber: 102,
  age: 17,
  marks: 92,
};

const studentThree = {
  name: "Kabir Singh",
  rollNumber: 103,
  age: 18,
  marks: 78,
};

console.log("Created student objects:");
console.log(studentOne);
console.log(studentTwo);
console.log(studentThree);

// 2-3. Properties are defined in each object and can be accessed with dot or bracket notation.
console.log("Student 1 name (dot notation):", studentOne.name);
console.log("Student 2 roll number (bracket notation):", studentTwo["rollNumber"]);
console.log("Student 3 marks (dot notation):", studentThree.marks);

// 4. Update an existing property by assigning it a new value.
studentOne.marks = 90;
console.log("Student 1 marks after update:", studentOne.marks);

// 5. Add a new property to an existing object.
studentTwo.grade = "A";
console.log("Student 2 new grade property:", studentTwo.grade);

// 6. Remove a property with the delete operator.
delete studentThree.age;
console.log("Student 3 age after delete:", studentThree.age);

// 7. Display the current values of all three student objects.
console.log("Final student details:");
console.log("Student 1:", studentOne);
console.log("Student 2:", studentTwo);
console.log("Student 3:", studentThree);
