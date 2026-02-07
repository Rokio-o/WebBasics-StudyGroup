// Variables
let variable1 = "Hello";
const variable2 = 123;

// Functions
function myFunction() {
    // Code to run when this function is called
    console.log("This is myFunction running!");
}

// Events
function onButtonClick() {
    console.log("Button was clicked!");
}

// DOM Manipulation
// Example: Change text inside an element
function changeHeading() {
    document.querySelector("h1").textContent = "New Heading Text";
}

// Execution (Code that runs automatically)
window.onload = function() {
    console.log("Page loaded, JS is ready!");
    myFunction();
};

