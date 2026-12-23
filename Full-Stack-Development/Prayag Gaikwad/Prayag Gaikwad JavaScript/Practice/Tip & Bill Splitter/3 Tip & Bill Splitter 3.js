// Declare a constant for the starting bill amount in rupees -> sets billAmount to 100
const billAmount = 100;

// Declare a constant for the requested tip percentage (10 means 10%) -> sets tipPercentInput to 10
const tipPercentInput = 10;

// Declare a constant for how many people are splitting the bill -> sets splitCount to 2
const splitCount = 5;

// If billAmount is less than 0, clamp it to 0; otherwise keep billAmount -> bill is 100
const bill = billAmount < 0 ? 0 : billAmount;

// If tipPercentInput is less than 0, default to 15; otherwise keep tipPercentInput (0 is allowed) -> tipPercent is 10
const tipPercent = tipPercentInput < 0 ? 15 : tipPercentInput;

// If splitCount is less than 1, default to 1 person to prevent division by zero or a negative count -> people is 2
const people = splitCount < 1 ? 1 : splitCount;

// Multiply bill by tipPercent first, then divide by 100 to get the tip amount (100 * 10 / 100 = 10) -> tip is 10
const tip = (bill * tipPercent) / 100;

// Add the tip to the bill to get the total payable amount (100 + 10 = 110) -> total is 110
const total = bill + tip;

// Divide the total by the number of people to get each person's share (110 / 2 = 55) -> perPerson is 55
const perPerson = total / people;

// Check whether the remainder of total divided by people is strictly equal to 0 (110 % 2 === 0 -> true) -> dividesEvenly is true
const dividesEvenly = total % people === 0;

// Print the validated bill amount to the console -> outputs: Bill: ₹100
console.log(`Bill: ₹${bill}`);

// Print the tip percentage and calculated tip amount to the console -> outputs: Tip (10%): ₹10
console.log(`Tip (${tipPercent}%): ₹${tip}`);

// Print the total bill including tip to the console -> outputs: Total: ₹110
console.log(`Total: ₹${total}`);

// Print each person's share to the console -> outputs: Each person pays: ₹55
console.log(`Each person pays: ₹${perPerson}`);

// Print whether the total splits evenly with no remainder (true or false) -> outputs: Divides evenly: true
console.log(`Divides evenly: ${dividesEvenly}`);