---
title: "CSS Flexbox"
slug: css-flexbox
track: css
description: "Lay out items in a row or column with CSS Flexbox - display flex, justify-content, align-items, gap, flex-wrap and flex-grow - with live examples."
keywords: [css flexbox, flexbox tutorial, justify-content, align-items, css center div, flex-wrap]
updated: 2026-12-27
faq:
  - q: "How do I center a div with flexbox?"
    a: "Put display flex, justify-content center and align-items center on the parent. The child will be centred horizontally and vertically."
  - q: "What is the difference between justify-content and align-items?"
    a: "justify-content aligns items along the main axis (horizontal in a row). align-items aligns them along the cross axis (vertical in a row)."
  - q: "When should I use Grid instead of Flexbox?"
    a: "Use Flexbox for one-dimensional layouts such as a row of buttons or a nav bar. Use Grid for two-dimensional layouts with rows and columns."
---

**Flexbox** arranges items in a row or a column and handles spacing and alignment for you. Turn it on with `display: flex` on the **parent**.

```html tryit
<!doctype html>
<html>
<head>
<style>
  .row { display: flex; gap: 12px; padding: 12px; background: #0b1426; }
  .item { background: #ffb020; padding: 16px 20px; border-radius: 10px; font: 600 16px system-ui; }
</style>
</head>
<body>
  <div class="row">
    <div class="item">AWS</div>
    <div class="item">Azure</div>
    <div class="item">GCP</div>
  </div>
</body>
</html>
```

## Main axis and cross axis

- `flex-direction: row` (default): the **main axis** is horizontal.
- `flex-direction: column`: the main axis is vertical.

`justify-content` works on the main axis; `align-items` on the cross axis.

## justify-content

```html tryit
<!doctype html>
<html>
<head>
<style>
  .row { display: flex; background: #e8edf7; margin: 8px 0; padding: 8px; font: 14px system-ui; }
  .row div { background: #38bdf8; padding: 10px 14px; border-radius: 8px; margin: 2px; }
</style>
</head>
<body>
  <div class="row" style="justify-content: flex-start"><div>start</div><div>B</div><div>C</div></div>
  <div class="row" style="justify-content: center"><div>center</div><div>B</div><div>C</div></div>
  <div class="row" style="justify-content: space-between"><div>space-between</div><div>B</div><div>C</div></div>
  <div class="row" style="justify-content: space-evenly"><div>space-evenly</div><div>B</div><div>C</div></div>
</body>
</html>
```

## Centring anything

```html tryit
<!doctype html>
<html>
<head>
<style>
  .stage { display: flex; justify-content: center; align-items: center; height: 220px; background: #0b1426; }
  .box { background: #ffb020; padding: 20px 28px; border-radius: 12px; font: 700 18px system-ui; }
</style>
</head>
<body><div class="stage"><div class="box">Perfectly centred</div></div></body>
</html>
```

## Wrapping and growing

```html tryit
<!doctype html>
<html>
<head>
<style>
  .cards { display: flex; flex-wrap: wrap; gap: 12px; font: 15px system-ui; }
  .card { flex: 1 1 180px; background: #cdeffd; padding: 16px; border-radius: 10px; }
</style>
</head>
<body>
  <div class="cards">
    <div class="card">Compute</div><div class="card">Storage</div><div class="card">Networking</div>
    <div class="card">Databases</div><div class="card">Security</div>
  </div>
</body>
</html>
```

`flex: 1 1 180px` means: grow if there's space, shrink if needed, start at 180px. Combined with `flex-wrap: wrap`, this makes a responsive card grid with no media queries.

> **Common mistake:** putting `display: flex` on the items instead of their parent. Flexbox properties like `justify-content` belong on the container.

## Practice

Build a navigation bar with the logo on the left and three links on the right, using a single flex container and `justify-content: space-between`.
