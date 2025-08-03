// Starter examples (function output expectations are provided in README)

// Start coding here...
// Task 1
function makeMultiplier(factor) {
  return function (number) {
    return number * factor;
  };
}

const double = makeMultiplier(2);
const multiplierResult = double(5); 

document.getElementById("multiplierResult").textContent = `double(5) = ${multiplierResult}`;

// Task 2
function makeGreeter(greeting) {
  return function (name) {
    return `${greeting}, ${name}!`;
  };
}

const sayHi = makeGreeter("Hi");
const greeterResult = sayHi("Mia"); 

document.getElementById("greeterResult").textContent = greeterResult;