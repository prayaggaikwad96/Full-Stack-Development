// NaN fails an if (value) check, and comparing it with === also returns false. Use Number.isNaN() instead.

const parsed = Number("abc"); // NaN

if (!parsed) {
    console.log("NaN is falsy");
}

if (parsed === NaN) {
    console.log("This never runs");
}

if (Number.isNaN(parsed)) {
    console.log("Detected NaN properly");
}