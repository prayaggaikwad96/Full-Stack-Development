// Declare a block-scoped variable named 'a' and assign it the number 20
let a = 20;

// Evaluate whether 'a' is greater than 10; 20 > 10 is true, so the block runs
if (a > 10) {
    // Store a template literal string in 'message' with 'a' interpolated as 20
    const message = `${a} is greater than 10.`;

    // Select the HTML element with id="output" and set its text to 'message'
    document.getElementById("output").textContent = message;

    // Print the same 'message' string to the browser console
    console.log(message);
}