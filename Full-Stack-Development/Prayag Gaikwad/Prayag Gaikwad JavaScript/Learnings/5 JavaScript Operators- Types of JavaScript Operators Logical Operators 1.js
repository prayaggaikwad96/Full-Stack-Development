// ==========================================
// 1. && (Logical AND)
// ==========================================

// Example 1: 10 && 25
// Step 1: Evaluate left side (10). Non-zero numbers are truthy in JavaScript.
// Step 2: Since 10 is truthy, evaluate and return the right side (25).
console.log(10 && 25); // Output: 25

// Example 2: 0 && 25
// Step 1: Evaluate left side (0). 0 is falsy in JavaScript.
// Step 2: Stop early (short-circuit) and return 0 without checking 25.
console.log(0 && 25); // Output: 0


// ==========================================
// 2. || (Logical OR)
// ==========================================

// Example 1: 0 || 500
// Step 1: Evaluate left side (0). 0 is falsy, so || cannot stop here.
// Step 2: Evaluate and return the right side (500).
console.log(0 || 500); // Output: 500

// Example 2: 150 || 500
// Step 1: Evaluate left side (150). 150 is truthy.
// Step 2: Stop early (short-circuit) and return 150 without checking 500.
console.log(150 || 500); // Output: 150


// ==========================================
// 3. ! (Logical NOT)
// ==========================================

// Example 1: !0
// Step 1: Check truthiness of 0 -> falsy.
// Step 2: Flip boolean value with ! -> true.
console.log(!0); // Output: true

// Example 2: !7
// Step 1: Check truthiness of 7 -> truthy.
// Step 2: Flip boolean value with ! -> false.
console.log(!7); // Output: false


// ==========================================
// 4. ?? (Nullish Coalescing)
// ==========================================

// Example 1: 0 ?? 40
// Step 1: Check if left side (0) is null or undefined -> false (0 is a valid number).
// Step 2: Keep and return 0; ignore fallback 40.
console.log(0 ?? 40); // Output: 0

// Example 2: null ?? 10
// Step 1: Check if left side (null) is null or undefined -> true.
// Step 2: Fall back to and return 10.
console.log(null ?? 10); // Output: 10

// Example 3: undefined ?? 20
// Step 1: Check if left side (undefined) is null or undefined -> true.
// Step 2: Fall back to and return 20.
console.log(undefined ?? 20); // Output: 20


// ==========================================
// 5. &&=, ||=, ??= (Logical Assignment)
// ==========================================

// Example 1: a ||= 50
// Step 1: Start with a = 0 (falsy).
// Step 2: Because a is falsy, ||= assigns 50 to a.
let a = 0;
a ||= 50;
console.log("||=:", a); // Output: ||= : 50

// Example 2: b ??= 3
// Step 1: Start with b = 0 (not null or undefined).
// Step 2: Because b is not nullish, ??= does not assign 3; b stays 0.
let b = 0;
b ??= 3;
console.log("??=:", b); // Output: ??= : 0

// Example 3: c &&= 150
// Step 1: Start with c = 120 (truthy).
// Step 2: Because c is truthy, &&= updates c to 150.
let c = 120;
c &&= 150;
console.log("&&=:", c); // Output: &&= : 150


// ==========================================
// 6. Short-Circuiting (&& and ||)
// ==========================================

// Example 1: 0 && (peakUsers = 100)
// Step 1: peakUsers starts as 25.
// Step 2: Left side is 0 (falsy), so && skips (peakUsers = 100).
// Step 3: peakUsers remains 25.
let peakUsers = 25;
0 && (peakUsers = 100);
console.log("Peak users:", peakUsers); // Output: Peak users: 25

// Example 2: 0 || 0 || 8080
// Step 1: First 0 is falsy -> move to next operand.
// Step 2: Second 0 is falsy -> move to next operand.
// Step 3: 8080 is truthy (and last) -> assign 8080 to serverPort.
const serverPort = 0 || 0 || 8080;
console.log("Server port:", serverPort); // Output: Server port: 8080


// ==========================================
// 7. !! (Double NOT Boolean Conversion)
// ==========================================

// Example 1: !!3
// Step 1: Inner !3 coerces truthy 3 to false.
// Step 2: Outer ! flips false to strict boolean true.
console.log(!!3); // Output: true

// Example 2: !!0
// Step 1: Inner !0 coerces falsy 0 to true.
// Step 2: Outer ! flips true to strict boolean false.
console.log(!!0); // Output: false


// ==========================================
// 8 & 9. Short-Circuiting Helper Functions
// ==========================================

let calls = 0;
function getBonus() {
    // Runs only when called: increments calls by 1 and returns 25.
    calls += 1;
    return 25;
}

// Step A: 0 is falsy -> && skips getBonus(). Result is 0, calls stays 0.
console.log(0 && getBonus()); // Output: 0

// Step B: 100 is truthy -> && calls getBonus(). Result is 25, calls becomes 1.
console.log(100 && getBonus()); // Output: 25

// Step C: 50 is truthy -> || skips getBonus(). Result is 50, calls stays 1.
console.log(50 || getBonus()); // Output: 50

// Step D: 0 is not null/undefined -> ?? skips getBonus(). Result is 0, calls stays 1.
console.log(0 ?? getBonus()); // Output: 0

// Step E: null is nullish -> ?? calls getBonus(). Result is 25, calls becomes 2.
console.log(null ?? getBonus()); // Output: 25

// Step F: Prints total times getBonus() actually executed (2).
console.log("Total helper calls:", calls); // Output: Total helper calls: 2