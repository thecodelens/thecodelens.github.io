---
title: "JavaScript Data Types"
slug: javascript-data-types
track: javascript
description: "JavaScript's data types - string, number, bigint, boolean, undefined, null, symbol and object - plus typeof, type conversion and the == vs === difference."
keywords: [javascript data types, javascript typeof, javascript null vs undefined, javascript == vs ===, javascript type conversion]
updated: 2026-12-27
faq:
  - q: "How many data types does JavaScript have?"
    a: "Eight. Seven primitives (string, number, bigint, boolean, undefined, null and symbol) and object, which includes arrays, functions and dates."
  - q: "What is the difference between == and ===?"
    a: "=== compares value and type with no conversion. == converts types first, so 0 == \"0\" is true. Always use === unless you have a specific reason."
  - q: "What is the difference between null and undefined?"
    a: "undefined means a variable has been declared but not given a value. null is a value you assign on purpose to mean \"nothing here\"."
---

Every value in JavaScript has a type. Use `typeof` to check it.

```javascript tryit
const values = ["cloud", 42, 3.14, 10n, true, undefined, null, Symbol("id"), { a: 1 }, [1, 2], () => 1];
for (const v of values) {
  console.log(String(v).padEnd(16), typeof v);
}
```

## The eight types

| Type | Example | Notes |
| --- | --- | --- |
| string | `"hello"`, `` `hi ${name}` `` | Text |
| number | `42`, `3.14`, `NaN`, `Infinity` | All numbers are floating point |
| bigint | `9007199254740993n` | Very large whole numbers |
| boolean | `true`, `false` | Yes/no |
| undefined | `undefined` | Declared but no value |
| null | `null` | Intentionally empty |
| symbol | `Symbol("id")` | Unique identifiers |
| object | `{}`, `[]`, functions, dates | Everything else |

`typeof null` returns `"object"`. That is a famous bug from 1995 kept for compatibility. Use `value === null` to check for null, and `Array.isArray()` for arrays.

## Type conversion

```javascript tryit
console.log(Number("42") + 1);   // 43
console.log("42" + 1);           // "421"  (string joining!)
console.log("42" - 1);           // 41     (minus converts to number)
console.log(String(99) + " users");
console.log(parseFloat("19.99 USD"));
console.log(Boolean(""), Boolean("0"), Boolean(0), Boolean([]));
```

## == vs ===

```javascript tryit
console.log(0 == "0");    // true  (converts types)
console.log(0 === "0");   // false (different types)
console.log(null == undefined, null === undefined);
```

Use **`===`** and **`!==`** in your code.

## Floating-point surprise

```javascript tryit
console.log(0.1 + 0.2);                     // 0.30000000000000004
console.log((0.1 + 0.2).toFixed(2));        // "0.30"
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON);
```

For money, store whole cents (`1999`) instead of decimals (`19.99`).

> **Common mistake:** reading a number from an input box and adding to it. Input values are strings, so `"5" + 1` gives `"51"`. Convert with `Number(value)` first.

## Practice

Log the `typeof` of `[]`, `null` and `NaN`, and explain in a comment why each answer is surprising.
