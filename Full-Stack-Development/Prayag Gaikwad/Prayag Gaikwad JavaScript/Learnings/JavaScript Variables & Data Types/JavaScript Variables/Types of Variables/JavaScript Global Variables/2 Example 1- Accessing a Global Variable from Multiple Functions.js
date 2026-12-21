//Global scope
let myVal = 20;
function addOne() {
    myVal = myVal + 1;
}
function print(val) {
    console.log("value is :" + myVal);
}

addOne();
print(); //output => value is 21