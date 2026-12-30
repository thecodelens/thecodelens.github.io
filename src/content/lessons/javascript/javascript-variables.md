---
title: "JavaScript Variables"
slug: javascript-variables
track: javascript
description: "Declare variables in JavaScript with let and const (and why to avoid var), naming rules, block scope and when to use each keyword."
keywords: [javascript variables, let vs const, let vs var, javascript const, javascript block scope]
updated: 2026-12-27
faq:
  - q: "What is the difference between let and const?"
    a: "let creates a variable you can reassign later. const creates a binding that cannot be reassigned. Both are block-scoped."
  - q: "Should I use var in JavaScript?"
    a: "Not in modern code. var is function-scoped and hoisted in confusing ways. Use const by default and let when the value must change."
  - q: "Can a const array be changed?"
    a: "Its contents can. const stops you from reassigning the variable to a new array, but you can still push to or edit the array it points to."
---

Variables store values so you can use them later. Modern JavaScript has two keywords: **`const`** and **`let`**.

```javascript tryit
const siteName = "The Code Lens";
let visitors = 10;

visitors = visitors + 5;
console.log(siteName, visitors);
```

## const by default, let when it changes

```javascript tryit
const pi = 3.14159;
let score = 0;

score += 10;       // fine
console.log(score);

try {
  pi = 3;          // not allowed
} catch (e) {
  console.error(e.message);
}
```

## const objects can still change inside

```javascript tryit
const servers = ["web-1"];
servers.push("web-2");       // allowed: same array, new item
console.log(servers);

const user = { name: "Zara" };
user.name = "Zara Ali";      // allowed
console.log(user);
```

## Block scope

`let` and `const` only exist inside the `{ }` block where they are declared:

```javascript tryit
let region = "global";
if (true) {
  let region = "asia";   // a different variable
  console.log("inside:", region);
}
console.log("outside:", region);
```

## Why not var?

`var` ignores block scope and is "hoisted", which causes bugs:

```javascript tryit
for (var i = 0; i < 3; i++) {}
console.log("i leaked out:", i);   // 3

for (let j = 0; j < 3; j++) {}
// console.log(j);  // ReferenceError: j is not defined
```

## Naming rules

- Letters, digits, `_` and `$`; can't start with a digit.
- Case-sensitive: `total` ≠ `Total`.
- Convention: **camelCase** (`maxRetries`, `userName`).
- Can't use reserved words such as `class`, `return`, `const`.

> **Common mistake:** declaring the same `let` twice in one scope (`let x = 1; let x = 2;`) is a `SyntaxError`. Reassign instead: `x = 2`.

## Practice

Create a `const` for your birth year and a `let` for the current year, then log your age. Change the current year and log again.
