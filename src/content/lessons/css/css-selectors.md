---
title: "CSS Selectors"
slug: css-selectors
track: css
description: "Target exactly the elements you want with CSS selectors - element, class, id, descendant, child, attribute, grouping and pseudo-class selectors - plus specificity."
keywords: [css selectors, css class selector, css id selector, css descendant selector, css specificity]
updated: 2026-12-27
faq:
  - q: "What is the difference between a class and an id selector?"
    a: "A class selector (.name) can match many elements. An id selector (#name) should match one unique element and has higher specificity."
  - q: "What does the > selector do in CSS?"
    a: "It is the child combinator. ul > li matches li elements that are direct children of a ul, not deeper descendants."
  - q: "How is CSS specificity calculated?"
    a: "Count ids, then classes/attributes/pseudo-classes, then elements. A selector with more ids wins; if equal, more classes wins, and so on."
---

A **selector** chooses which HTML elements a rule styles.

## Basic selectors

| Selector | Matches | Example |
| --- | --- | --- |
| `p` | every `<p>` | `p { color: gray; }` |
| `.card` | elements with `class="card"` | `.card { padding: 16px; }` |
| `#hero` | the element with `id="hero"` | `#hero { height: 60vh; }` |
| `*` | every element | `* { box-sizing: border-box; }` |
| `h1, h2` | both (grouping) | `h1, h2 { font-weight: 800; }` |

## Combinators

```html tryit
<!doctype html>
<html>
<head>
<style>
  nav a { color: #0284c7; }              /* descendant: any a inside nav */
  ul > li { list-style: square; }        /* child: direct li of ul */
  h2 + p { font-weight: bold; }          /* adjacent: p right after h2 */
  .tag.live { background: #ffb020; }     /* both classes */
  .tag { display: inline-block; padding: 2px 8px; border-radius: 6px; background: #eee; }
</style>
</head>
<body>
  <nav><a href="#">Home</a> <a href="#">Tutorials</a></nav>
  <ul><li>Direct child</li><li>Direct child <ol><li>Nested (not square)</li></ol></li></ul>
  <h2>Heading</h2>
  <p>Bold: first paragraph after the heading.</p>
  <p>Normal paragraph.</p>
  <span class="tag">tag</span> <span class="tag live">live tag</span>
</body>
</html>
```

## Attribute selectors

```css
a[target="_blank"] { text-decoration: underline dotted; }
input[type="email"] { border-color: #38bdf8; }
a[href^="https"] { color: green; }   /* starts with */
```

## Pseudo-classes

```html tryit
<!doctype html>
<html>
<head>
<style>
  button:hover { background: #ffb020; }
  input:focus { outline: 3px solid #38bdf8; }
  li:nth-child(odd) { background: #f2ece0; }
  li:first-child { font-weight: bold; }
</style>
</head>
<body>
  <button>Hover me</button> <input placeholder="Click into me">
  <ul><li>One</li><li>Two</li><li>Three</li><li>Four</li></ul>
</body>
</html>
```

## Specificity, quickly

`#id` (1-0-0) beats `.class` (0-1-0) beats `p` (0-0-1). Keep selectors short and class-based; long chains like `div#main ul li a.link` are hard to override later.

> **Common mistake:** writing `.card .title` (title *inside* card) when you meant `.card.title` (one element with both classes). The space changes the meaning.

## Practice

Style only the links inside a `footer`, make every even table row light grey, and highlight inputs when focused.
