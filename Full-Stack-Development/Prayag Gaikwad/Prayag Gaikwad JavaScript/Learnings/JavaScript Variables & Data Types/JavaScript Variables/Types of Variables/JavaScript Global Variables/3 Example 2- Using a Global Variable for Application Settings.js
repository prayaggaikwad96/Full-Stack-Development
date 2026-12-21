let themeVal = "dark";
function darkTheme() {
    //code logics to make theme dark
    console.log("current value of theme is :" + themeVal);
}
function lightTheme() {
    //code logics to make theme light
    console.log("current value of theme is :" + themeVal);
}
if (themeVal === "dark") {
    darkTheme();
}
if (themeVal === "light") {
    lightTheme();
}
darkTheme();
lightTheme();