---
title: "Python Variables"
slug: python-variables
track: python
description: "How to create and name variables in Python, assign several values at once, and understand that variables are labels pointing to objects in memory."
keywords: [python variables, python variable naming, python assignment, python multiple assignment, python variable rules]
updated: 2026-12-27
faq:
  - q: "How do you declare a variable in Python?"
    a: "You don't need a declaration keyword. Assign a value with the equals sign, for example city = \"Lahore\", and the variable is created."
  - q: "What are the rules for Python variable names?"
    a: "Names can contain letters, digits and underscores, must not start with a digit, are case-sensitive, and cannot be Python keywords such as if, for or class."
  - q: "Can a Python variable change type?"
    a: "Yes. Python is dynamically typed, so the same name can point to an integer and later to a string. Doing this often makes code harder to read, though."
---

A **variable** is a name that refers to a value. In Python you create one simply by assigning to it.

```python tryit
city = "Karachi"
population = 20_000_000
is_coastal = True

print(city, population, is_coastal)
```

## What really happens inside

Python creates an **object** in memory (the value) and the variable is a **label** pointing to it. Two labels can point to the same object:

```python tryit
a = [1, 2, 3]
b = a          # b points to the SAME list
b.append(4)
print(a)       # [1, 2, 3, 4]
print(a is b)  # True
```

Because `a` and `b` label one list, changing it through `b` also changes what you see through `a`. This surprises many beginners.

## Naming rules

- Letters, digits and underscores only: `total_price`, `item2`.
- Can't start with a digit: `2items` is invalid.
- Case-sensitive: `score` ≠ `Score`.
- Can't be a keyword: `class`, `for`, `if`, `def`, …

By convention (PEP 8), Python uses **snake_case**: `user_name`, `max_retries`.

## Assigning several variables

```python tryit
x, y, z = 1, 2, 3
print(x, y, z)

a = b = c = 0
print(a, b, c)

# Swap two values in one line
x, y = y, x
print(x, y)
```

## Changing a variable

```python tryit
count = 10
count = count + 5
count += 1     # shorthand for count = count + 1
print(count)   # 16
```

## Constants

Python has no true constants. By convention, names in CAPITALS mean "don't change this":

```python
MAX_USERS = 100
```

> **Common mistake:** using a variable before assigning it. `print(total)` before `total = ...` raises `NameError: name 'total' is not defined`.

## Practice

Create variables for your name, age and city, then print one sentence that uses all three.
