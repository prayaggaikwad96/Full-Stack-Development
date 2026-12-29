// Loose equality (==) coerces types in surprising ways

const input = "0";

if (input == 0) {
    console.log('"0" == 0 is true because of coercion');
}

if (input === 0) {
    console.log("This does not run because string !== number");
}

if ("" == false) {
    console.log('"" == false is true');
}

if ("" === false) {
    console.log("This does not run");
}