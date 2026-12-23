// ============================================================================
// 1. INPUTS
// `const` is a declaration keyword (not an operator) that creates a read-only
// binding so these starting values cannot be reassigned later.
// Each line uses the assignment operator (`=`) to store a number value on the right
// into the constant name on the left.
// ============================================================================
const billInput = 100;       // Assignment (`=`): sets base restaurant bill to 100 rupees
const tipPercentInput = 10;  // Assignment (`=`): sets tip rate to 10 (meaning 10%)
const peopleInput = 2;       // Assignment (`=`): sets number of people splitting the bill to 2

// ============================================================================
// 2. INPUT VALIDATION & SANITIZATION
// `let` is a declaration keyword (not an operator) that creates a reassignable variable.
// Each line combines:
//   - Less-than operator (`<`): compares left operand to right operand, returning `true` or `false`
//   - Conditional / ternary operator (`condition ? exprIfTrue : exprIfFalse`): evaluates `condition`
//     first; if `true`, evaluates and returns `exprIfTrue`, else evaluates and returns `exprIfFalse`
//   - Assignment operator (`=`): assigns the resulting value to the `let` variable
// Note: `0` is a numeric literal (not an operator).
// ============================================================================

// Checks `billInput < 0` (`<`). If `true`, ternary (`? :`) returns `0` to prevent a negative bill;
// otherwise it returns `billInput`. Assignment (`=`) stores the result in `bill`.
let bill = billInput < 0 ? 0 : billInput;

// Checks `tipPercentInput < 0` (`<`). If `true`, ternary (`? :`) falls back to `15` (15%);
// otherwise it keeps `tipPercentInput` (allowing `0` for no tip). Assignment (`=`) stores it in `tipPercent`.
let tipPercent = tipPercentInput < 0 ? 15 : tipPercentInput;

// Checks `peopleInput < 1` (`<`). If `true`, ternary (`? :`) defaults to `1` person to avoid dividing
// by zero or a negative count; otherwise it keeps `peopleInput`. Assignment (`=`) stores it in `people`.
let people = peopleInput < 1 ? 1 : peopleInput;

// ============================================================================
// 3. TIP, TOTAL, AND PER-PERSON SHARE CALCULATIONS
// Operators used:
//   - Grouping operator (`()`): forces subexpressions inside parentheses to evaluate first
//   - Multiplication operator (`*`): multiplies two numbers
//   - Division operator (`/`): divides left number by right number
//   - Addition operator (`+`): adds two numbers
//   - Assignment operator (`=`): stores each computed result in its constant
// ============================================================================

// Grouping `()` evaluates `bill * tipPercent` (`*`) first (100 * 10 = 1000), then division (`/`)
// divides by 100 (1000 / 100 = 10). Assignment (`=`) stores `10` in `tip`.
const tip = (bill * tipPercent) / 100;

// Addition operator (`+`) adds `bill` and `tip` (100 + 10 = 110).
// Assignment operator (`=`) stores `110` in `total`.
const total = bill + tip;

// Division operator (`/`) divides `total` by `people` (110 / 2 = 55).
// Assignment operator (`=`) stores `55` in `eachPerson`.
const eachPerson = total / people;

// ============================================================================
// 4. EVEN SPLIT CHECK
// Operators used:
//   - Remainder operator (`%`): returns the remainder after dividing left operand by right operand
//     (in JavaScript, `%` is the remainder operator, not a modulo operator for negative numbers)
//   - Strict equality operator (`===`): checks if both value and type are identical with no type
//     coercion; returns `true` or `false`
//   - Assignment operator (`=`): stores the boolean result in `canSplitEqually`
// ============================================================================

// Remainder operator (`%`) computes `110 % 2`, which evaluates to `0` (no remainder).
// Strict equality operator (`===`) checks `0 === 0`, which evaluates to `true`.
// Assignment operator (`=`) stores `true` in `canSplitEqually`.
const canSplitEqually = total % people === 0;

// ============================================================================
// 5. CONSOLE OUTPUT
// Syntax & operators used:
//   - Member access operator (`.`): accesses the `log` property/method on `console`
//   - Function call syntax (`(...)`): invokes `console.log` with the argument inside parentheses
//     (note: `(...)` on a function call is call syntax, not a binary/unary operator; `console.log`
//     prints to the console as a side effect and returns `undefined`)
//   - Template literal (`...`) with placeholder interpolation (`${...}`): embeds expressions inside
//     backtick strings (note: backticks and `${}` are template literal syntax, not operators)
// ============================================================================
console.log(`Bill: ₹${bill}`);                          // Prints: Bill: ₹100
console.log(`Tip (${tipPercent}%): ₹${tip}`);            // Prints: Tip (10%): ₹10
console.log(`Total Bill: ₹${total}`);                            // Prints: Total Bill: ₹110
console.log(`Each Person Pays: ₹${eachPerson}`);                 // Prints: Each Person Pays: ₹55
console.log(`Can be split equally? ${canSplitEqually}`); // Prints: Can be split equally? true