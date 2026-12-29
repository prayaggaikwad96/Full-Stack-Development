// If 0 is a valid value (such as a discount of ₹0 or index 0), if (discount) treats 0 as missing/false. Check explicitly against null/undefined or use ?? when needed.

const discountPercent = 0;

if (discountPercent) {
    console.log("0 is falsy, so this does not run");
}

if (discountPercent !== undefined && discountPercent !== null) {
    console.log(`Discount is ${discountPercent}%`);
}