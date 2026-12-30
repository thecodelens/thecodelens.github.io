---
title: "HTML Introduction"
slug: html-introduction
track: html
description: "What HTML is, how a web page is built from elements and tags, the structure of an HTML document, and how to make your first web page."
keywords: [html introduction, what is html, html for beginners, html document structure, first html page]
updated: 2026-12-27
faq:
  - q: "What does HTML stand for?"
    a: "HyperText Markup Language. It describes the structure and content of web pages."
  - q: "Is HTML a programming language?"
    a: "No. HTML is a markup language. It describes what content is (a heading, a paragraph, a link) but has no logic such as loops or conditions. JavaScript adds the logic."
  - q: "What is the latest version of HTML?"
    a: "HTML is now a \"living standard\" maintained by WHATWG and updated continuously. The doctype <!doctype html> is all you need."
---

**HTML** (HyperText Markup Language) is the standard language for creating web pages. Every website you visit is built on HTML.

- **HTML** = structure (headings, paragraphs, images, links)
- **CSS** = style (colours, layout, fonts)
- **JavaScript** = behaviour (clicks, updates, logic)

## Your first web page

Press **Try it yourself**, change the text and press **Run**.

```html tryit
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>My First Page</title>
</head>
<body>
  <h1>Hello, world!</h1>
  <p>This is my first web page.</p>
</body>
</html>
```

## What each part means

| Code | Meaning |
| --- | --- |
| `<!doctype html>` | Tells the browser this is a modern HTML document |
| `<html lang="en">` | The root element; `lang` helps screen readers and search engines |
| `<head>` | Information about the page (title, character set, styles) |
| `<title>` | The text in the browser tab and in search results |
| `<body>` | Everything visible on the page |
| `<h1>` | The main heading |
| `<p>` | A paragraph |

## Tags and elements

Most elements have an **opening tag**, **content** and a **closing tag**:

```html
<p>This is a paragraph.</p>
```

Some elements are **empty** and have no closing tag, such as `<br>` (line break) and `<img>`.

## How browsers use HTML

The browser downloads the HTML file, reads it top to bottom, builds a tree of elements called the **DOM** (Document Object Model), and draws it on screen. Search engines and AI assistants read the same HTML to understand your page, which is why good structure matters for SEO.

## Making a page on your computer

1. Open a text editor such as VS Code.
2. Paste the example above and save it as `index.html`.
3. Double-click the file to open it in your browser.

> **Common mistake:** forgetting `<meta charset="utf-8">`. Without it, characters like é, ₹ or emoji may show as strange symbols.

## Practice

Make a page with your name as the main heading and two paragraphs about what you want to learn.
