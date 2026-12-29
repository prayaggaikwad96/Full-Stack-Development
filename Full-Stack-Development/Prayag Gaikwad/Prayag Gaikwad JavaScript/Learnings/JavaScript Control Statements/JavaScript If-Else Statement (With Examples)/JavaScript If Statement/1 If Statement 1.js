// Remove this line if running plain browser JS; "react" isn't needed for DOM or console.log
const { use } = require("react");

// Declare a block-scoped variable 'a' and assign it the number 20
let a = 20;

// Check if 'a' is greater than 10 (20 > 10 evaluates to true, so the block runs)
if (a > 10) {
    // Build a template literal string for the page UI using the value of 'a'
    const uiMessage = `${a} is greater than 10.`;

    // Build a template literal string for debugging logs showing 'a' and the check
    const logMessage = `Condition passed: a = ${a} (> 10)`;

    // Find the HTML element with id="output" and set its plain text to uiMessage
    document.getElementById("output").textContent = uiMessage;

    // Print logMessage to the browser's developer console
    console.log(logMessage);
}