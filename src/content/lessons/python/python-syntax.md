---
title: "Python Syntax"
slug: python-syntax
track: python
description: "The basic rules of writing Python code - indentation, comments, statements, case sensitivity and how Python reads your program line by line."
keywords: [python syntax, python indentation, python comments, python rules, python basics]
updated: 2026-12-27
faq:
  - q: "Why does Python use indentation?"
    a: "Python uses indentation to show which lines belong to a block, such as the body of an if statement or a loop. It replaces the curly braces used by languages like JavaScript and Java."
  - q: "How many spaces should I use for indentation in Python?"
    a: "Four spaces per level is the standard recommended by PEP 8, Python's style guide. Never mix tabs and spaces in the same file."
  - q: "How do I write a comment in Python?"
    a: "Start the line, or the end of a line, with the hash symbol (#). Python ignores everything after it."
---

Python syntax is the set of rules for how Python code must be written. It is deliberately simple.

## One statement per line

Python reads your program **top to bottom**, one line at a time. No semicolons are needed.

```python tryit
print("Line 1 runs first")
print("Line 2 runs second")
x = 5
print("x is", x)
```

## Indentation defines blocks

Lines that belong together are **indented** by the same amount, usually 4 spaces. A colon `:` starts a new block.

```python tryit
age = 20

if age >= 18:
    print("You can vote.")
    print("This line is also inside the if block.")

print("This line always runs.")
```

If indentation is wrong, Python stops with an `IndentationError`:

```python tryit
if True:
print("Not indented!")
```

## Comments

Comments explain code to humans. Python ignores them.

```python tryit
# This is a full-line comment
price = 120  # a comment at the end of a line

"""
Triple-quoted text is often used for longer notes
and for documenting functions (docstrings).
"""
print(price)
```

## Python is case-sensitive

`name`, `Name` and `NAME` are three different variables, and `Print` is not the same as `print`.

```python tryit
name = "Ayesha"
Name = "Omar"
print(name, Name)
```

## Long lines

Inside brackets, a statement can continue on the next line:

```python tryit
total = (10 +
         20 +
         30)
print(total)
```

> **Common mistake:** mixing tabs and spaces. It can look fine in your editor but break in Python. Set your editor to insert 4 spaces when you press Tab.

## Practice

Write a program with a comment on top, then an `if` block that prints two indented lines when a number is greater than 100.
