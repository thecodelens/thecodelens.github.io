---
title: "HTML Attributes"
slug: html-attributes
track: html
description: "HTML attributes give elements extra information - href, src, alt, width, id, class, style, lang and title - with rules and examples."
keywords: [html attributes, html href, html alt attribute, html id and class, html style attribute]
updated: 2026-12-27
faq:
  - q: "What is an HTML attribute?"
    a: "Extra information written inside an opening tag as name=\"value\", such as href on a link or src on an image."
  - q: "Why is the alt attribute important?"
    a: "Screen readers read it aloud for people who can't see the image, it shows if the image fails to load, and search engines use it to understand the image."
  - q: "What is the difference between id and class?"
    a: "An id must be unique on the page and identifies one element. A class can be shared by many elements and is mainly used for styling with CSS."
---

**Attributes** add information to elements. They go in the opening tag as `name="value"`.

```html
<a href="https://www.youtube.com/@thecodelens">Our YouTube channel</a>
```

## Common attributes

| Attribute | Used on | Purpose |
| --- | --- | --- |
| `href` | `<a>` | Where the link goes |
| `src` | `<img>`, `<script>`, `<video>` | File to load |
| `alt` | `<img>` | Text description of the image |
| `width`, `height` | `<img>`, `<video>` | Size in pixels |
| `id` | any | Unique name for one element |
| `class` | any | Group name for styling |
| `style` | any | Inline CSS |
| `title` | any | Tooltip text |
| `lang` | `<html>` | Page language |

## Examples

```html tryit
<!doctype html>
<html lang="en">
<body>
  <a href="https://thecodelens.github.io" title="Free tutorials" target="_blank">Visit The Code Lens</a>

  <p><img src="https://thecodelens.github.io/icon-192.png" alt="The Code Lens logo, a lens with curly braces" width="80" height="80"></p>

  <p id="intro" class="highlight" style="color: #b96f00; font-weight: bold;">
    Attributes customise elements.
  </p>
</body>
</html>
```

## Boolean attributes

Some attributes need no value; being present means "on":

```html tryit
<!doctype html>
<html>
<body>
  <input type="text" placeholder="Disabled box" disabled>
  <input type="checkbox" checked> Subscribed
</body>
</html>
```

## Rules

- Write attribute names in lowercase.
- Always quote values: `width="80"`.
- `target="_blank"` opens a new tab. Modern browsers add `rel="noopener"` protection automatically, but adding it yourself is still good practice.

> **Common mistake:** leaving `alt` out or writing `alt="image"`. Describe what the image shows. For purely decorative images, use an empty value: `alt=""`.

## Practice

Create a link to your favourite website that opens in a new tab and has a tooltip, and an image with a useful `alt` text.
