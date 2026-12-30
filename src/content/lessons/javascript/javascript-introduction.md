---
title: "JavaScript Introduction"
slug: javascript-introduction
track: javascript
description: "What JavaScript is, where it runs (browsers, servers with Node.js, apps), what you can build with it, and your first JavaScript program."
keywords: [javascript introduction, what is javascript, javascript for beginners, first javascript program, javascript tutorial]
updated: 2026-12-27
faq:
  - q: "Is JavaScript the same as Java?"
    a: "No. They are different languages with different designs. The similar name was a marketing decision in 1995."
  - q: "Where does JavaScript run?"
    a: "In every web browser, on servers with Node.js, Deno or Bun, in mobile and desktop apps, and in cloud functions such as AWS Lambda and Cloudflare Workers."
  - q: "Should I learn HTML and CSS before JavaScript?"
    a: "Basic HTML and CSS help, because most beginner JavaScript changes web pages. You can still learn the core language first using the console."
---

JavaScript (JS) is the programming language of the web. HTML gives a page structure, CSS gives it style, and **JavaScript makes it do things**.

## What you can build

- **Interactive websites**: menus, forms, games, live updates.
- **Web apps** with frameworks such as React, Vue and Svelte.
- **Back ends and APIs** with Node.js.
- **Mobile and desktop apps** with React Native and Electron.
- **Serverless cloud functions**: AWS Lambda, Azure Functions and Google Cloud Run functions all support JavaScript.

## Your first program

`console.log()` prints a value. Press **Try it yourself**, edit, and **Run**.

```javascript tryit
console.log("Hello, The Code Lens!");
console.log(2 + 3);
console.log("Today is", new Date().toDateString());
```

## JavaScript changing a page

```html tryit
<!doctype html>
<html>
<body>
  <h2 id="title">Click the button</h2>
  <button onclick="document.getElementById('title').textContent = 'JavaScript changed me! ✨'">
    Click me
  </button>
</body>
</html>
```

## A quick look at the language

```javascript tryit
const course = "JavaScript";
let lessons = 24;

function welcome(name) {
  return `Welcome to ${name}, ${lessons} lessons await!`;
}

console.log(welcome(course));
```

You'll learn every part of this in the next lessons: `const`/`let` (variables), template strings, and functions.

## Where to write JavaScript

1. **Here**, in the Try-it editor and the [Playground](/playground/).
2. In your browser's **developer console**: press F12 and open the Console tab.
3. In a `.js` file run with **Node.js**: `node app.js`.

> **Common mistake:** forgetting that JavaScript is case-sensitive. `Console.log()` or `console.Log()` throws an error; it must be `console.log()`.

## Practice

Log your name, then log the number of seconds in a day (`60 * 60 * 24`).
