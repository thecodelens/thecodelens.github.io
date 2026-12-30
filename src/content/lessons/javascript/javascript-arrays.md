---
title: "JavaScript Arrays"
slug: javascript-arrays
track: javascript
description: "Store lists of values in JavaScript arrays - create, read, add and remove items, loop over them, and use length, includes, indexOf, spread and destructuring."
keywords: [javascript arrays, javascript array push, javascript array loop, javascript array length, javascript destructuring]
updated: 2026-12-27
faq:
  - q: "How do I add an item to a JavaScript array?"
    a: "Use push() to add to the end or unshift() to add to the start. Use the spread syntax [...arr, item] to create a new array instead."
  - q: "How do I check whether an array contains a value?"
    a: "Use includes(), for example [\"aws\", \"gcp\"].includes(\"aws\") returns true."
  - q: "How do I copy an array in JavaScript?"
    a: "Use the spread syntax [...arr] or arr.slice(). Assigning const b = a does not copy; both names point to the same array."
---

An **array** holds an ordered list of values in one variable.

```javascript tryit
const clouds = ["AWS", "Azure", "Google Cloud"];

console.log(clouds[0]);          // first item (index 0)
console.log(clouds.at(-1));      // last item
console.log(clouds.length);      // 3
```

## Adding and removing items

```javascript tryit
const queue = ["job-1", "job-2"];

queue.push("job-3");       // add to end
queue.unshift("job-0");    // add to start
console.log(queue);

const last = queue.pop();      // remove from end
const first = queue.shift();   // remove from start
console.log(first, last, queue);

queue.splice(1, 0, "urgent");  // insert at index 1
console.log(queue);
```

## Looping

```javascript tryit
const regions = ["asia-south1", "europe-west3", "us-central1"];

for (const r of regions) {
  console.log("Deploying to", r);
}

regions.forEach((r, i) => console.log(i + 1, r));
```

## Finding items

```javascript tryit
const services = ["ec2", "s3", "lambda", "rds"];
console.log(services.includes("s3"));   // true
console.log(services.indexOf("rds"));   // 3
console.log(services.indexOf("eks"));   // -1 (not found)
console.log(services.find((s) => s.length > 3));   // "lambda"
```

## Spread and destructuring

```javascript tryit
const web = ["html", "css"];
const full = [...web, "javascript"];      // copy + add
console.log(full);

const [main, second, ...rest] = ["python", "js", "sql", "go"];
console.log(main, second, rest);
```

## Arrays can hold anything

```javascript tryit
const vm = ["web-1", 2, true, { zone: "a" }, ["tag1", "tag2"]];
console.log(vm[3].zone, vm[4][1]);
```

> **Common mistake:** thinking `const b = a` copies an array. Both names point to the same array, so changing `b` changes `a`. Copy with `[...a]`.

## Practice

Create an array of five cities. Add one at the end, remove the first, then log the list joined with `" → "` using `join()`.
