
// 1. Inputs
let rawBill = 2400;
let rawTipPercent = 10;
let rawPeople = 4;

// 2. Validate inputs
const bill = rawBill > 0 ? rawBill : 0;
const tipPercent = rawTipPercent == null ? 15 : rawTipPercent >= 0 ? rawTipPercent : 0;
const people = rawPeople >= 1 ? rawPeople : 1;

// 3. Calculate bill
const tipAmount = bill * tipPercent / 100;
const totalBill = bill + tipAmount;
const perPerson = totalBill / people;

// 4. Round to 2 decimal places
const tipClean = Math.round(tipAmount * 100) / 100;
const totalClean = Math.round(totalBill * 100) / 100;
const splitClean = Math.round(perPerson * 100) / 100;

// 5. Check equal splitting
const isSplitEvenly = (totalClean * 100) % people === 0 && people > 1;

// 6. Display output
console.log("Base Bill: ₹" + bill);
console.log("Tip (" + tipPercent + "%): ₹" + tipClean);
console.log("Total Bill: ₹" + totalClean);
console.log("Each Person Pays: ₹" + splitClean);
console.log("Splits into exact rupees? " + isSplitEvenly);
