---
title: "CSS Introduction"
slug: css-introduction
track: css
description: "What CSS is, how it styles HTML, CSS syntax with selectors, properties and values, and the three ways to add CSS to a page."
keywords: [css introduction, what is css, css syntax, how to add css, css for beginners]
updated: 2026-12-27
faq:
  - q: "What does CSS stand for?"
    a: "Cascading Style Sheets. \"Cascading\" refers to how the browser decides which rule wins when several rules style the same element."
  - q: "What is the best way to add CSS to a website?"
    a: "An external stylesheet linked with <link rel=\"stylesheet\" href=\"styles.css\">. One file can style every page and the browser caches it."
  - q: "Which CSS rule wins if two rules conflict?"
    a: "The more specific selector wins. If specificity is equal, the rule that comes later wins. Inline styles beat stylesheet rules, and !important overrides normal rules."
---

**CSS** (Cascading Style Sheets) controls how HTML looks: colours, fonts, spacing, layout and animation.

```html tryit
<!doctype html>
<html>
<head>
<style>
  body { font-family: system-ui, sans-serif; background: #0b1426; color: #e8edf7; padding: 24px; }
  h1 { color: #ffb020; }
  p { font-size: 18px; line-height: 1.6; }
</style>
</head>
<body>
  <h1>Styled with CSS</h1>
  <p>Change the colours in the style block and press Run.</p>
</body>
</html>
```

## CSS syntax

```css
h1 {
  color: #ffb020;
  font-size: 32px;
}
```

- `h1` is the **selector**: which elements to style.
- `color` and `font-size` are **properties**.
- `#ffb020` and `32px` are **values**.
- Each declaration ends with a semicolon `;`.

## Three ways to add CSS

1. **External stylesheet** (best):

```html
<link rel="stylesheet" href="styles.css">
```

2. **Internal** `<style>` block in the `<head>` (fine for one page).
3. **Inline** `style` attribute (avoid except for quick tests):

```html
<p style="color: red;">Inline style</p>
```

## The cascade

When rules conflict, the browser decides by:

1. **Importance**: `!important` beats normal rules.
2. **Specificity**: `#id` > `.class` > `element`.
3. **Order**: the later rule wins.

```html tryit
<!doctype html>
<html>
<head>
<style>
  p { color: gray; }
  .note { color: royalblue; }
  #special { color: crimson; }
</style>
</head>
<body>
  <p>Gray (element rule)</p>
  <p class="note">Blue (class beats element)</p>
  <p class="note" id="special">Red (id beats class)</p>
</body>
</html>
```

> **Common mistake:** forgetting a semicolon. `color: red font-size: 20px;` silently breaks both declarations.

## Practice

Style a page with a dark background, a coloured `h1`, and paragraphs with 1.6 line height.
