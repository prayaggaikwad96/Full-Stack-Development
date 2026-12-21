let a = 3;
let b = 5;

// 1. == (Equal to - checks value, allows type coercion)
let result1 = (a == 3);
console.log(result1); // Output: true (3 equals 3)
let result2 = (a == b);
console.log(result2); // Output: false (3 is not equal to 5)

// 2. != (Not equal to - checks value inequality, allows type coercion)
let result3 = (a != b);
console.log(result3); // Output: true (3 is not equal to 5)
let result4 = (b != 5);
console.log(result4); // Output: false (5 is equal to 5)

// 3. > (Greater than - left value greater than right value)
let result5 = (a > b);
console.log(result5); // Output: false (3 is not greater than 5)
let result6 = (b > a);
console.log(result6); // Output: true (5 is greater than 3)

// 4. < (Less than - left value less than right value)
let result7 = (a < b);
console.log(result7); // Output: true (3 is less than 5)
let result8 = (b < a);
console.log(result8); // Output: false (5 is not less than 3)

// 5. >= (Greater than or equal to)
let result9 = (a >= 3);
console.log(result9); // Output: true (3 is equal to 3)
let result10 = (a >= b);
console.log(result10); // Output: false (3 is neither greater than nor equal to 5)

// 6. <= (Less than or equal to)
let result11 = (a <= b);
console.log(result11); // Output: true (3 is less than 5)
let result12 = (b <= 4);
console.log(result12); // Output: false (5 is neither less than nor equal to 4)

// 7. === (Strictly equal to - checks both value and data type)
let result13 = (a === "3");
console.log(result13); // Output: false (number 3 and string "3" have different types)
let result14 = (b === 5);
console.log(result14); // Output: true (both value 5 and type number match)

// 8. !== (Strictly not equal to - checks value or data type difference)
let result15 = (a !== "3");
console.log(result15); // Output: true (number 3 is not strictly equal to string "3")
let result16 = (b !== 5);
console.log(result16); // Output: false (both value 5 and type number are the same)