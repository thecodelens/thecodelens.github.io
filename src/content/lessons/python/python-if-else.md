---
title: "Python If Else"
slug: python-if-else
track: python
description: "Make decisions in Python with if, elif and else, comparison and logical operators, nested conditions and the one-line conditional expression."
keywords: [python if else, python elif, python conditions, python comparison operators, python ternary]
updated: 2026-12-27
faq:
  - q: "What is elif in Python?"
    a: "Short for \"else if\". It checks another condition when the previous if or elif was false. Python checks the branches top to bottom and runs only the first one that is true."
  - q: "Does Python have a switch statement?"
    a: "Python 3.10 added match-case, which is similar. For simple choices, if-elif-else or a dictionary lookup is usually clearer."
  - q: "How do I write a one-line if else in Python?"
    a: "Use a conditional expression, value_if_true if condition else value_if_false, for example status = \"adult\" if age >= 18 else \"minor\"."
---

Programs need to make choices. Python uses `if`, `elif` and `else`.

```python tryit
cpu = 87

if cpu > 90:
    print("🔥 Critical: add servers now")
elif cpu > 70:
    print("⚠️ High: consider scaling")
else:
    print("✅ Normal")
```

Python checks each condition **top to bottom** and runs only the **first** block that is true.

## Comparison operators

| Operator | Meaning |
| --- | --- |
| `==` | equal to |
| `!=` | not equal to |
| `>` / `<` | greater / less than |
| `>=` / `<=` | greater or equal / less or equal |
| `in` | is inside (a string, list, …) |

## Combining conditions

```python tryit
region = "asia-south1"
budget = 40

if region.startswith("asia") and budget < 50:
    print("Cheap Asian region plan")

if budget < 10 or budget > 1000:
    print("Unusual budget")

if not region == "us-central1":
    print("Not in the US")
```

## Nested conditions

```python tryit
logged_in = True
is_admin = False

if logged_in:
    if is_admin:
        print("Welcome to the admin panel")
    else:
        print("Welcome back!")
else:
    print("Please sign in")
```

## One-line conditional expression

```python tryit
age = 16
status = "adult" if age >= 18 else "minor"
print(status)
```

## Truthy and falsy values

An empty string, `0`, `None` and empty collections count as `False`:

```python tryit
servers = []
if not servers:
    print("No servers running")
```

> **Common mistake:** using `=` (assignment) instead of `==` (comparison) in a condition. `if x = 5:` is a `SyntaxError`.

## Practice

Write a grading program: 90+ prints "A", 80–89 "B", 70–79 "C", and anything lower "Keep practising".
