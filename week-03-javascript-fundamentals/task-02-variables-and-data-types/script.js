const courseName = "JavaScript Basics";
const isEnrolled = true;
console.log("Course name:", courseName, typeof courseName);
console.log("Enrolled:", isEnrolled, typeof isEnrolled);

let lessonsCompleted;
console.log("Before assignment:", lessonsCompleted, typeof lessonsCompleted);

lessonsCompleted = 0;
console.log("Lessons completed:", lessonsCompleted, typeof lessonsCompleted);

lessonsCompleted = 1;
console.log("After completing a lesson:", lessonsCompleted, typeof lessonsCompleted);

const completionDate = null;
// A bug in early JavaScript made typeof null return "object" for the null primitive.
// JavaScript keeps this behavior for compatibility with existing code.
console.log("Completion date:", completionDate, typeof completionDate);
