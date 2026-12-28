// Declare a constant variable named 'age' and assign it the numeric value 10.
// 'const' means this variable cannot be reassigned later in the program.
const age = 10;

// Use a nested ternary operator (? :) to check multiple age thresholds in order:
// 1. If age is 60 or above, assign "Senior".
// 2. Otherwise, if age is 18 or above, assign "Major".
// 3. Otherwise (both 60+ and 18+ checks are false), assign "Minor".
const userStatus = age >= 60 ? "Senior" : age >= 18 ? "Major" : "Minor";

// Print the value of 'userStatus' to the console.
// Output: Minor
console.log(userStatus);

// Declare multiple variables with 'let' and print their values.
// Output: 10 20 30
const a = 10, b = 20, c = 30;
console.log(a, b, c);