
// ==============================
// Example 1
// ==============================

// Arithmetic Operators
const add1 = 3 + 6;                 // Addition: 9
const sub1 = 3 - (-6) - 9;          // Subtraction: 0
const multiply1 = 3 * 6;            // Multiplication: 18
const divide1 = 3 / 9;              // Division: 0.333333...
const modulus1 = 2 % 6 + 9;        // Modulus: 9

// Increment Operator
let a1 = 5;
a1++;
const increment1 = a1;              // Increment: 6

// Decrement Operator
let b1 = 10;
--b1;
const decrement1 = b1;              // Decrement: 9

// Operator Precedence
const d1 = 9 + 6 * 3;               // 27
const e1 = 3 - 6 * 9;               // -51
const f1 = 9;                       // 9


// ==============================
// Example 2
// ==============================

// Arithmetic Operators
const add2 = 10 + 5;                // Addition: 15
const sub2 = 20 - (-5) - 10;        // Subtraction: 15
const multiply2 = 4 * 5;            // Multiplication: 20
const divide2 = 10 / 2;             // Division: 5
const modulus2 = 20 % 3 + 5;        // Modulus: 7

// Increment Operator
let a2 = 10;
a2++;
const increment2 = a2;              // Increment: 11

// Decrement Operator
let b2 = 20;
--b2;
const decrement2 = b2;              // Decrement: 19

// Operator Precedence
const d2 = 10 + 5 * 2;              // 20
const e2 = 30 - 5 * 4;              // 10
const f2 = 15;                      // 15


// ==============================
// Display Results
// ==============================

console.log("========== Example 1 ==========")

console.log(
    "Addition:", add1,
    "Subtraction:", sub1,
    "Multiplication:", multiply1,
    "Division:", divide1,
    "Modulus:", modulus1,
    "Increment:", increment1,
    "Decrement:", decrement1,
    "Precedence 1:", d1,
    "Precedence 2:", e1,
    "Value:", f1
)

console.log("========== Example 2 ==========")

console.log(
    "Addition:", add2,
    "Subtraction:", sub2,
    "Multiplication:", multiply2,
    "Division:", divide2,
    "Modulus:", modulus2,
    "Increment:", increment2,
    "Decrement:", decrement2,
    "Precedence 1:", d2,
    "Precedence 2:", e2,
    "Value:", f2
)
