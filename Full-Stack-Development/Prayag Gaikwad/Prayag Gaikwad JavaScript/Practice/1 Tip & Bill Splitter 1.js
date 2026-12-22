// 1. Inputs (Try changing these values or passing 0 / null)
let rawBill = 2400; // e.g., ₹2400
let rawTipPercent = 10; // e.g., 10%
let rawPeople = 4; // e.g., 4 people

// 2. Fallback & Safety Checks (Logical OR || and Ternary ? :)
// Ensures bill is at least 0, tip defaults to 15 if omitted/null, and people is at least 1
const bill = (rawBill > 0 ? rawBill : 0);
const tipPercent = (rawTipPercent ?? 15) >= 0 ? (rawTipPercent ?? 15) : 0;
const people = (rawPeople >= 1) ? rawPeople : 1;

// 3. Core Calculations (Arithmetic Operators: *, /, +)
const tipAmount = bill * (tipPercent / 100);
const totalBill = bill + tipAmount;
const perPerson = totalBill / people;

// 4. Rounding to 2 decimal places using only math operators (Modulo % and Subtraction -)
// Equivalent to Math.round(num * 100) / 100 without using Math methods
const tipScaled = tipAmount * 100;
const tipClean = (tipScaled - (tipScaled % 1) + ((tipScaled % 1) >= 0.5 ? 1 : 0)) / 100;

const totalScaled = totalBill * 100;
const totalClean = (totalScaled - (totalScaled % 1) + ((totalScaled % 1) >= 0.5 ? 1 : 0)) / 100;

const splitScaled = perPerson * 100;
const splitClean = (splitScaled - (splitScaled % 1) + ((splitScaled % 1) >= 0.5 ? 1 : 0)) / 100;

// 5. Status Flag (Comparison & Logical AND &&)
const isSplitEvenly = (totalClean * 100) % people === 0 && people > 1;

// 6. Output (String Concatenation +)
console.log("Base Bill: ₹" + bill);
console.log("Tip (" + tipPercent + "%): ₹" + tipClean);
console.log("Total Bill: ₹" + totalClean);
console.log("Each Person Pays: ₹" + splitClean);
console.log("Splits into exact rupees? " + isSplitEvenly);