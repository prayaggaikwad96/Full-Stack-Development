// In JavaScript, all objects (including arrays and plain objects) evaluate to true in a boolean context—even when empty.

const emptyArray = [];
const emptyObject = {};

if (emptyArray) {
    console.log("Empty array is truthy");
}

if (emptyObject) {
    console.log("Empty object is truthy");
}

if (emptyArray.length > 0) {
    console.log("This will not run");
}