---
title: "CSS Box Model"
slug: css-box-model
track: css
description: "Every element is a box - learn content, padding, border and margin, how width is calculated, and why box-sizing border-box makes layouts easier."
keywords: [css box model, css padding vs margin, css box-sizing, css border, css margin collapse]
updated: 2026-12-27
faq:
  - q: "What is the difference between padding and margin?"
    a: "Padding is space inside the border, between the content and the border. Margin is space outside the border, between the element and its neighbours."
  - q: "What does box-sizing border-box do?"
    a: "It makes width and height include padding and border, so a 300px-wide box stays 300px wide when you add padding."
  - q: "What is margin collapse?"
    a: "When two vertical margins touch, for example between two paragraphs, they combine into one margin equal to the larger of the two instead of adding up."
---

In CSS, **every element is a rectangular box** made of four layers:

1. **Content**: the text or image.
2. **Padding**: space inside the border.
3. **Border**: the line around the padding.
4. **Margin**: space outside, between boxes.

```html tryit
<!doctype html>
<html>
<head>
<style>
  .box {
    width: 260px;
    padding: 20px;
    border: 6px solid #ffb020;
    margin: 30px;
    background: #cdeffd;
    font-family: system-ui;
  }
</style>
</head>
<body>
  <div class="box">Content area. Inspect me with F12 to see the box model.</div>
</body>
</html>
```

## How wide is that box?

By default (`box-sizing: content-box`), `width` is only the content:

**260 + 20 + 20 (padding) + 6 + 6 (border) = 312px** on screen.

## border-box fixes the maths

```html tryit
<!doctype html>
<html>
<head>
<style>
  div { width: 260px; padding: 20px; border: 6px solid #ffb020; margin: 10px 0; font-family: system-ui; }
  .content { box-sizing: content-box; background: #fde2e2; }
  .border  { box-sizing: border-box;  background: #d9f99d; }
</style>
</head>
<body>
  <div class="content">content-box: 312px wide</div>
  <div class="border">border-box: exactly 260px wide</div>
</body>
</html>
```

Most modern sites start with:

```css
*, *::before, *::after { box-sizing: border-box; }
```

## Shorthand values

```css
margin: 10px;                 /* all four sides */
margin: 10px 20px;            /* top/bottom, left/right */
margin: 10px 20px 30px 40px;  /* top, right, bottom, left (clockwise) */
margin: 0 auto;               /* centre a block with a width */
```

## Margin collapse

Vertical margins between blocks don't add up; the larger one wins. Two paragraphs with `margin: 20px` are 20px apart, not 40px. Padding never collapses.

> **Common mistake:** using margin to create space inside a coloured box. Margin is outside the background; use padding for inner space.

## Practice

Make three cards side by side with equal 16px padding, a 2px border, rounded corners and 12px between them, all exactly 200px wide.
