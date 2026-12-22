
// 1. Inputs
let rawBill = 2400;
let rawTipPercent = 10;
let rawPeople = 4;

// 2. Validate inputs using operators
const bill = rawBill > 0 ? rawBill : 0;
const tipPercent = rawTipPercent ?? 15;
const tip = tipPercent >= 0 ? tipPercent : 0;
const people = rawPeople >= 1 ? rawPeople : 1;

// 3. Calculate
const tipAmount = bill * tip / 100;
const totalBill = bill + tipAmount;
const perPerson = totalBill / people;

// 4. Round to 2 decimal places
const tipClean = Math.round(tipAmount * 100) / 100;
const totalClean = Math.round(totalBill * 100) / 100;
const splitClean = Math.round(perPerson * 100) / 100;

// 5. Check exact splitting
const isSplitEvenly = (totalClean * 100) % people === 0 && people > 1;

// 6. Output
console.log("Base Bill: ₹" + bill);
console.log("Tip (" + tip + "%): ₹" + tipClean);
console.log("Total Bill: ₹" + totalClean);
console.log("Each Person Pays: ₹" + splitClean);
console.log("Splits into exact rupees? " + isSplitEvenly);
