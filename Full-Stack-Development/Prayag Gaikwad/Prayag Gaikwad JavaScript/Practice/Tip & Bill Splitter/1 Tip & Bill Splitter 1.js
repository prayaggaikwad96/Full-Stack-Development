
// Inputs
let bill = 2400;
let tipPercent = 10;
let people = 4;

// Validate inputs
bill = bill > 0 ? bill : 0;
tipPercent = tipPercent >= 0 ? tipPercent : 15;
people = people > 0 ? people : 1;

// Calculate bill
let tip = bill * tipPercent / 100;
let total = bill + tip;
let eachPerson = total / people;

// Check equal splitting
let isEven = (total * 100) % people === 0;

// Display result
console.log("Bill: ₹" + bill);
console.log("Tip: ₹" + tip);
console.log("Total Bill: ₹" + total);
console.log("Each Person Pays: ₹" + eachPerson);
console.log("Can be split equally? " + isEven);
