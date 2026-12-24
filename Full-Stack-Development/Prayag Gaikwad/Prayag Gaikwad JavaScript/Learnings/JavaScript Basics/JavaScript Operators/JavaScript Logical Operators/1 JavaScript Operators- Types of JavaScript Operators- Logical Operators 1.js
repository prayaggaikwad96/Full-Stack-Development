// ==========================================
// 1. Logical AND (&&) — 2 Number Examples
// ==========================================

// Example 1: Both numbers are non-zero (truthy), so it returns the second value
const availableSeats = 4;
const requestedSeats = 2;
console.log(availableSeats && requestedSeats); // 2 — both are non-zero, returns last operand

// Example 2: First number is 0 (falsy), so it short-circuits and returns 0
const walletBalance = 0;
const itemPrice = 250;
console.log(walletBalance && itemPrice); // 0 — first operand is 0 (falsy)


// ==========================================
// 2. Logical OR (||) — 2 Number Examples
// ==========================================

// Example 1: First number is 0 (falsy), so it returns the second non-zero number
const primaryDiscount = 0;
const festivalDiscount = 15;
console.log(primaryDiscount || festivalDiscount); // 15 — first is 0, returns 15

// Example 2: First number is non-zero (truthy), so it returns the first number
const customLimit = 5000;
const defaultLimit = 1000;
console.log(customLimit || defaultLimit); // 5000 — first is non-zero, returns 5000


// ==========================================
// 3. Logical NOT (!) — 2 Number Examples
// ==========================================

// Example 1: Non-zero number is truthy, so ! returns false
const score = 85;
console.log(!score); // false — 85 is non-zero (truthy), ! flips it to false

// Example 2: 0 is falsy, so ! returns true
const pendingItems = 0;
console.log(!pendingItems); // true — 0 is falsy, ! flips it to true