; var Grade = "B";
// Declaring global variable outside the function
myFunction();
// Global variable accessed from 
// Within a function
function myFunction() {
    console.log("global value of Grade is: ", Grade);
}
// Changing value of global
// Variable from outside of function
{
    Grade = "A";
    console.log("local value of Grade is: ", Grade);
}