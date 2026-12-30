---
title: "HTML Elements"
slug: html-elements
track: html
description: "How HTML elements work - opening and closing tags, nesting, empty elements, block vs inline elements, and the most common elements you'll use every day."
keywords: [html elements, html tags, html nesting, block vs inline elements, empty html elements]
updated: 2026-12-27
faq:
  - q: "What is the difference between a tag and an element?"
    a: "A tag is the markup itself, such as <p> or </p>. An element is the whole thing - the opening tag, the content and the closing tag."
  - q: "What is the difference between block and inline elements?"
    a: "Block elements such as <p>, <div> and <h1> start on a new line and take the full width. Inline elements such as <a>, <strong> and <span> sit inside a line of text."
  - q: "Are HTML tags case-sensitive?"
    a: "No, but lowercase is the convention and is what every modern style guide uses."
---

An HTML **element** is everything from the start tag to the end tag:

```html
<h1>My Heading</h1>
<p>My paragraph.</p>
```

## Nesting elements

Elements can contain other elements. Close them in the **reverse order** you opened them:

```html tryit
<!doctype html>
<html>
<body>
  <h1>Cloud <em>made</em> simple</h1>
  <p>Learn <strong>AWS</strong>, <strong>Azure</strong> and <strong>Google Cloud</strong>.</p>
</body>
</html>
```

## Empty elements

Some elements have no content and no closing tag:

```html tryit
<!doctype html>
<html>
<body>
  <p>Line one<br>Line two</p>
  <hr>
  <img src="https://thecodelens.github.io/icon-192.png" alt="The Code Lens logo" width="96">
</body>
</html>
```

## Block vs inline

```html tryit
<!doctype html>
<html>
<body>
  <div style="background:#ffe7b3">A div is a block: it takes the full width.</div>
  <p style="background:#cdeffd">A paragraph is also a block.</p>
  <p>Inline elements like <span style="background:#ffe7b3">span</span>,
     <a href="#">links</a> and <strong>strong text</strong> stay in the line.</p>
</body>
</html>
```

## Elements you'll use most

| Element | Purpose |
| --- | --- |
| `<h1>`–`<h6>` | Headings |
| `<p>` | Paragraph |
| `<a>` | Link |
| `<img>` | Image |
| `<ul>`, `<ol>`, `<li>` | Lists |
| `<div>`, `<span>` | Generic containers (block / inline) |
| `<strong>`, `<em>` | Important / emphasised text |
| `<header>`, `<main>`, `<footer>`, `<section>` | Page structure (semantic) |

> **Common mistake:** overlapping tags such as `<strong><em>text</strong></em>`. Browsers try to guess what you meant, but the result is unpredictable. Always close inner elements first: `<strong><em>text</em></strong>`.

## Practice

Build a short "About me" section: a heading, a paragraph with one **bold** and one *italic* word, and a horizontal line.
