---
title: "Python Strings"
slug: python-strings
track: python
description: "Working with text in Python - creating strings, f-strings, indexing and slicing, and the most useful string methods like upper, strip, replace, split and join."
keywords: [python strings, python f-string, python string slicing, python string methods, python split join]
updated: 2026-12-27
faq:
  - q: "What is an f-string in Python?"
    a: "A string with an f before the opening quote, such as f\"Hello {name}\". Expressions inside curly braces are evaluated and inserted into the text."
  - q: "How do I get part of a string in Python?"
    a: "Use slicing with text[start:stop], where start is included and stop is not. For example \"cloud\"[0:3] is \"clo\", and \"cloud\"[-1] is \"d\"."
  - q: "Can you change a character in a Python string?"
    a: "No. Strings are immutable. Create a new string instead, for example with replace() or by joining slices."
---

A **string** (`str`) is a sequence of characters. Use single or double quotes; triple quotes allow several lines.

```python tryit
a = 'single quotes'
b = "double quotes"
c = """several
lines"""
print(a, b, c, sep="\n")
```

## f-strings: the best way to build text

```python tryit
name = "Byte"
lessons = 240
print(f"{name} will teach {lessons} lessons.")
print(f"That's {lessons / 30:.1f} months of videos.")
print(f"{'left':<8}|{'right':>8}|")
```

Inside `{}` you can put any expression and a format such as `.1f` (one decimal) or `<8` (pad to 8 characters).

## Indexing and slicing

Each character has a position (index), starting at **0**. Negative indexes count from the end.

```python tryit
word = "computing"
print(word[0])      # c
print(word[-1])     # g
print(word[0:4])    # comp  (stop index not included)
print(word[3:])     # puting
print(word[::-1])   # reversed
print(len(word))    # 9
```

## Useful string methods

```python tryit
text = "  Learn Cloud Computing  "
print(text.strip())                 # remove outer spaces
print(text.lower())
print(text.upper())
print(text.replace("Cloud", "AWS"))
print("cloud" in text.lower())      # True

csv = "aws,azure,gcp"
parts = csv.split(",")
print(parts)
print(" | ".join(parts))
print("ec2-instance".startswith("ec2"))
```

## Escape characters

| Code | Meaning |
| --- | --- |
| `\n` | New line |
| `\t` | Tab |
| `\\` | Backslash |
| `\"` | Double quote |

For Windows paths or regular expressions, raw strings ignore escapes: `r"C:\new\folder"`.

> **Common mistake:** joining a string and a number with `+`, as in `"Day " + 5`. That raises a `TypeError`. Use an f-string: `f"Day {5}"`.

## Practice

Ask for a full name in a variable, then print it in capitals, print the initials, and print how many characters it has without spaces.
