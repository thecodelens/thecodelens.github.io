---
title: "JavaScript Functions"
slug: javascript-functions
track: javascript
description: "Write reusable code with JavaScript functions - declarations, parameters, default values, return, arrow functions, callbacks and scope."
keywords: [javascript functions, javascript arrow functions, javascript return, javascript default parameters, javascript callbacks]
updated: 2026-12-27
faq:
  - q: "What is an arrow function?"
    a: "A shorter function syntax, for example const double = n => n * 2. Arrow functions don't have their own this, which makes them ideal for callbacks."
  - q: "What does a function return if there is no return statement?"
    a: "undefined."
  - q: "What is a callback function?"
    a: "A function you pass to another function so it can call it later, for example the function you give to setTimeout, addEventListener or array.map."
---

A **function** is a reusable block of code. Define it once, call it as many times as you like.

```javascript tryit
function greet(name) {
  return `Hello, ${name}!`;
}

console.log(greet("Ayesha"));
console.log(greet("Liam"));
```

## Parameters and default values

```javascript tryit
function monthlyCost(hourlyPrice, hours = 730) {
  return (hourlyPrice * hours).toFixed(2);
}

console.log(monthlyCost(0.0104));       // uses the default 730 hours
console.log(monthlyCost(0.0104, 100));
```

## return stops the function

```javascript tryit
function checkAge(age) {
  if (age < 0) return "Invalid age";
  if (age < 18) return "Minor";
  return "Adult";
}
console.log(checkAge(-3), checkAge(12), checkAge(30));
```

## Arrow functions

```javascript tryit
const double = (n) => n * 2;
const add = (a, b) => a + b;
const log = (msg) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${msg}`);
};

console.log(double(21), add(2, 3));
log("Server started");
```

## Functions as values (callbacks)

```javascript tryit
const prices = [10, 25, 40];

const withTax = prices.map((p) => p * 1.18);
console.log(withTax);

setTimeout(() => console.log("Ran after 1 second"), 1000);
console.log("This prints first");
```

## Scope

Variables created inside a function only exist inside it:

```javascript tryit
function counter() {
  let count = 0;
  return () => ++count;     // a closure remembers count
}
const next = counter();
console.log(next(), next(), next());   // 1 2 3
```

> **Common mistake:** forgetting `return`. A function like `function sum(a, b) { a + b }` returns `undefined`. Write `return a + b;`.

## Practice

Write a function `celsiusToFahrenheit(c)` and an arrow-function version. Test both with 0, 37 and 100.
