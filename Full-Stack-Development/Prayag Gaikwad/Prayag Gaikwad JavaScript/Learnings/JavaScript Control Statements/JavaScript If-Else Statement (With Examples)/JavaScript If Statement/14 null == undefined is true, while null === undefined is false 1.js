// Loose equality treats null and undefined as equal to each other, whereas strict equality keeps them separate.

let middleName; // undefined
const nickname = null;

if (middleName == nickname) {
    console.log("undefined == null is true");
}

if (middleName === nickname) {
    console.log("This does not run");
}