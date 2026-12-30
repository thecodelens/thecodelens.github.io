---
title: "HTML Headings and Paragraphs"
slug: html-headings-and-paragraphs
track: html
description: "Use HTML headings h1 to h6 to build a clear page outline, write paragraphs, and why heading order matters for accessibility and SEO."
keywords: [html headings, html h1 to h6, html paragraphs, html heading structure seo, html line break]
updated: 2026-12-27
faq:
  - q: "How many h1 headings should a page have?"
    a: "Use one <h1> for the main topic of the page. It isn't a strict rule of HTML, but one clear h1 is best for accessibility and search engines."
  - q: "Can I skip heading levels, like h2 to h4?"
    a: "Avoid it. Screen-reader users navigate by headings, and a skipped level makes the outline confusing. Go down one level at a time."
  - q: "How do I make a heading smaller without changing its level?"
    a: "Use CSS, such as h2 { font-size: 1.2rem; }. Choose the heading level for meaning, not for size."
---

## Headings

HTML has six heading levels, from `<h1>` (most important) to `<h6>` (least important).

```html tryit
<!doctype html>
<html>
<body>
  <h1>Cloud Computing Course</h1>
  <h2>Module 1: Basics</h2>
  <h3>What is the cloud?</h3>
  <h3>Data centres</h3>
  <h2>Module 2: Networking</h2>
  <h3>IP addresses</h3>
</body>
</html>
```

Think of headings as a **table of contents**. Search engines, AI assistants and screen readers all use them to understand your page.

## Paragraphs

`<p>` defines a paragraph. Browsers ignore extra spaces and line breaks in your code:

```html tryit
<!doctype html>
<html>
<body>
  <p>This paragraph
     has line breaks
     in the code,     but they     disappear.</p>

  <p>Use a <br> tag<br>to break<br>a line.</p>

  <pre>
  Pre-formatted text
     keeps   spaces
  and line breaks.
  </pre>
</body>
</html>
```

## Good structure vs bad structure

| ✅ Good | ❌ Bad |
| --- | --- |
| One `<h1>` describing the page | Several `<h1>` tags for big text |
| `h1 → h2 → h3` in order | Jumping `h2 → h5` |
| Headings that describe the section | "Section 1", "More" |
| Short paragraphs | One giant paragraph |

> **Common mistake:** choosing a heading level because of its size. Pick the level for its meaning, then change the size with CSS.

## Practice

Write the outline of a recipe page: an `h1` with the dish name, `h2` sections for Ingredients and Steps, and paragraphs under each.
