// Arithmetic operators
console.log("Total items (8 + 4):", 8 + 4);
console.log("Items left (8 - 4):", 8 - 4);
console.log("Items in 3 boxes of 4 (3 * 4):", 3 * 4);
console.log("Items per box (12 / 3):", 12 / 3);
console.log("Items left over (13 % 4):", 13 % 4);
console.log("Area of a square with side 4 (4 ** 2):", 4 ** 2);

// Assignment operators update the same variable in sequence.
let points = 10;
console.log("Starting points (= 10):", points);
points += 5;
console.log("After += 5:", points);
points -= 3;
console.log("After -= 3:", points);
points *= 2;
console.log("After *= 2:", points);
points /= 2;
console.log("After /= 2:", points);
points %= 5;
console.log("After %= 5:", points);

// Loose equality can convert types. Strict equality requires matching types.
const ticketNumber = 7;
const enteredTicketNumber = "7";
console.log("7 == '7':", ticketNumber == enteredTicketNumber);
console.log("7 === '7':", ticketNumber === enteredTicketNumber);
console.log("7 != '7':", ticketNumber != enteredTicketNumber);
console.log("7 !== '7':", ticketNumber !== enteredTicketNumber);

// Compare a score with the passing score.
const score = 60;
const passingScore = 60;
console.log("60 > 60:", score > passingScore);
console.log("60 < 60:", score < passingScore);
console.log("60 >= 60:", score >= passingScore);
console.log("60 <= 60:", score <= passingScore);

// Logical operators combine or reverse boolean values.
const hasTicket = true;
const hasGuestPass = false;
console.log("Has both a ticket and a guest pass (&&):", hasTicket && hasGuestPass);
console.log("Has a ticket or a guest pass (||):", hasTicket || hasGuestPass);
console.log("Has no ticket (!):", !hasTicket);

// Prefix returns the updated value. Postfix returns the previous value.
let attendees = 10;
console.log("Prefix increment (++attendees):", ++attendees);
console.log("Postfix increment (attendees++):", attendees++);
console.log("Attendee count after postfix increment:", attendees);

// Decrease the count by one when someone leaves.
attendees--;
console.log("Attendee count after attendees--:", attendees);
